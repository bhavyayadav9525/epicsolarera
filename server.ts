import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import dns from 'node:dns/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 40;
const CACHE_TTL_MS = 5 * 60_000;
const CACHE_MAX_ENTRIES = 500;
const DNS_TIMEOUT_MS = 1500;

const LOCAL_PART_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const DOMAIN_LABEL_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const TLD_PATTERN = /^[a-z]{2,24}$/;

const requestCounts = new Map<string, { count: number; resetAt: number }>();
const resultCache = new Map<string, { valid: boolean; expiresAt: number }>();

function isStrictlyValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  const atIndex = email.indexOf('@');
  if (atIndex <= 0 || atIndex !== email.lastIndexOf('@')) return false;

  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);

  if (local.length === 0 || local.length > 64) return false;
  if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
  if (!LOCAL_PART_PATTERN.test(local)) return false;

  if (domain.length < 4 || domain.length > 253) return false;
  if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) return false;

  const labels = domain.split('.');
  if (labels.length < 2) return false;
  for (const label of labels) {
    if (!DOMAIN_LABEL_PATTERN.test(label)) return false;
  }
  const tld = labels[labels.length - 1];
  if (!TLD_PATTERN.test(tld)) return false;

  return true;
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = requestCounts.get(ip);
  if (!entry || now >= entry.resetAt) {
    requestCounts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

setInterval(() => {
  const now = Date.now();
  for (const [key, value] of requestCounts.entries()) {
    if (now >= value.resetAt) requestCounts.delete(key);
  }
  for (const [key, value] of resultCache.entries()) {
    if (now >= value.expiresAt) resultCache.delete(key);
  }
}, RATE_LIMIT_WINDOW_MS).unref();

function setCachedResult(email: string, valid: boolean) {
  if (resultCache.size >= CACHE_MAX_ENTRIES) {
    const oldestKey = resultCache.keys().next().value;
    if (oldestKey) resultCache.delete(oldestKey);
  }
  resultCache.set(email, { valid, expiresAt: Date.now() + CACHE_TTL_MS });
}

let cachedClient: { key: string; client: GoogleGenAI } | null = null;

function getAiClient(): GoogleGenAI | null {
  const key = (process.env.GEMINI_API_KEY ?? '').trim();
  if (!key) return null;
  if (!cachedClient || cachedClient.key !== key) {
    cachedClient = {
      key,
      client: new GoogleGenAI({
        apiKey: key,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      }),
    };
  }
  return cachedClient.client;
}

type DnsStatus = 'found' | 'not_found' | 'lookup_failed';

async function lookupDomainMx(domain: string): Promise<DnsStatus> {
  try {
    const records = await Promise.race([
      dns.resolveMx(domain),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('DNS timeout')), DNS_TIMEOUT_MS)
      ),
    ]);
    // Ignore RFC 7505 Null MX records (empty exchange string).
    const hasActiveMx =
      Array.isArray(records) &&
      records.some((r) => typeof r.exchange === 'string' && r.exchange.trim().length > 0);
    return hasActiveMx ? 'found' : 'not_found';
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code ?? '';
    if (code === 'ENOTFOUND' || code === 'ENODATA' || code === 'ESERVFAIL') {
      return 'not_found';
    }
    return 'lookup_failed';
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/check-email', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({ error: 'Too many requests. Please wait a moment.' });
      return;
    }

    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!isStrictlyValidEmail(rawEmail)) {
      res.status(200).json({ valid: false });
      return;
    }

    const cached = resultCache.get(rawEmail);
    if (cached && Date.now() < cached.expiresAt) {
      res.status(200).json({ valid: cached.valid });
      return;
    }

    const [, domain = ''] = rawEmail.split('@');
    const dnsStatus = await lookupDomainMx(domain);

    // Immediately reject domains with no active MX records or Null MX (RFC 7505).
    if (dnsStatus === 'not_found') {
      setCachedResult(rawEmail, false);
      res.status(200).json({ valid: false });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({ error: 'Email check unavailable.' });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        system_instruction:
          'Validate this email address for a business contact form. Return valid=false if the domain is disposable/temporary (mailinator, yopmail, guerrilla, 10minutemail, tempmail, trashmail, etc.), a fake/placeholder domain (example.com, test.com, fake.com, invalid.com, company.com), or an obvious typo of a major provider (gmial.com, gmaill.com, gmail.co, yaho.com, outlok.com, hotmial.com, icloud.co). Otherwise, if dnsStatus is "found" return valid=true. If dnsStatus is "lookup_failed", return valid=true only for well-known legitimate providers.',
        input: JSON.stringify({ email: rawEmail, domain, dnsStatus }),
        generation_config: {
          thinking_level: 'minimal',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              valid: { type: 'boolean' },
            },
            required: ['valid'],
          },
        },
        store: false,
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Email check failed. Try again.' });
        return;
      }

      const parsed = JSON.parse(rawText) as { valid?: unknown };
      const isValid = parsed.valid === true;
      setCachedResult(rawEmail, isValid);
      res.status(200).json({ valid: isValid });
    } catch (err) {
      const status = (err as { status?: number })?.status;
      console.error('Gemini email check failed:', status ?? 'unknown');
      if (status === 429) {
        res.status(429).json({ error: 'Service busy. Try again.' });
        return;
      }
      if (status === 400 || status === 401 || status === 403) {
        res.status(503).json({ error: 'Email check unavailable.' });
        return;
      }
      res.status(502).json({ error: 'Email check failed. Try again.' });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
