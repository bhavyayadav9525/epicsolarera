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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;
const CACHE_TTL_MS = 5 * 60_000;
const CACHE_MAX_ENTRIES = 500;

const requestCounts = new Map<string, { count: number; resetAt: number }>();
const resultCache = new Map<string, { valid: boolean; expiresAt: number }>();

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

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

type DnsStatus = 'found' | 'not_found' | 'lookup_failed';

async function lookupDomainMx(domain: string): Promise<DnsStatus> {
  try {
    const records = await Promise.race([
      dns.resolveMx(domain),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('DNS timeout')), 2000)
      ),
    ]);
    return Array.isArray(records) && records.length > 0 ? 'found' : 'not_found';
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
    if (!rawEmail || rawEmail.length > 254 || !EMAIL_PATTERN.test(rawEmail)) {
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

    // Fast-path invalid domains without waiting on Gemini.
    if (dnsStatus === 'not_found') {
      setCachedResult(rawEmail, false);
      res.status(200).json({ valid: false });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({ error: 'Email check unavailable.' });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        system_instruction:
          'Return valid=false for disposable, temporary, fake/example (example.com, test.com), or obvious typo domains (gmial.com, yaho.com, outlok.com). Otherwise return valid=true when dnsStatus is "found" or a real known domain.',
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
      if (status === 429) {
        res.status(429).json({ error: 'Service busy. Try again.' });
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
