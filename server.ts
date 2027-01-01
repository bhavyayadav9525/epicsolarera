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
const RATE_LIMIT_MAX_REQUESTS = 20;

const requestCounts = new Map<string, { count: number; resetAt: number }>();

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

// Periodically clear expired entries to avoid unbounded memory growth.
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of requestCounts.entries()) {
    if (now >= value.resetAt) {
      requestCounts.delete(key);
    }
  }
}, RATE_LIMIT_WINDOW_MS).unref();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface DomainDnsInfo {
  mxRecordsFound: boolean;
  mxSample: string[];
  dnsStatus: 'found' | 'not_found' | 'lookup_failed';
}

async function lookupDomainMx(domain: string): Promise<DomainDnsInfo> {
  try {
    const records = await Promise.race([
      dns.resolveMx(domain),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('DNS timeout')), 4000)
      ),
    ]);
    if (Array.isArray(records) && records.length > 0) {
      const sorted = [...records]
        .sort((a, b) => a.priority - b.priority)
        .slice(0, 3)
        .map((r) => r.exchange);
      return { mxRecordsFound: true, mxSample: sorted, dnsStatus: 'found' };
    }
    return { mxRecordsFound: false, mxSample: [], dnsStatus: 'not_found' };
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code ?? '';
    if (code === 'ENOTFOUND' || code === 'ENODATA' || code === 'ESERVFAIL') {
      return { mxRecordsFound: false, mxSample: [], dnsStatus: 'not_found' };
    }
    return { mxRecordsFound: false, mxSample: [], dnsStatus: 'lookup_failed' };
  }
}

interface EmailCheckResponse {
  status: 'likely_valid' | 'needs_review' | 'invalid';
  isDisposable: boolean;
  isRoleAccount: boolean;
  hasValidDomain: boolean;
  domainType: 'personal' | 'business' | 'disposable' | 'invalid' | 'unknown';
  suggestedEmail: string | null;
  summary: string;
  checks: {
    syntaxValid: boolean;
    mxRecordsFound: boolean;
    dnsStatus: 'found' | 'not_found' | 'lookup_failed';
  };
}

function sanitizeSuggestedEmail(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned || cleaned.length > 254 || !EMAIL_PATTERN.test(cleaned)) {
    return null;
  }
  return cleaned;
}

function buildJsonSchema() {
  return {
    type: 'object',
    properties: {
      status: {
        type: 'string',
        enum: ['likely_valid', 'needs_review', 'invalid'],
        description:
          'likely_valid if syntax is valid, DNS MX exists (or lookup failed temporarily for a well-known domain), and not disposable/typo. needs_review if disposable, suspicious, role-based, or likely typo. invalid if domain has no MX records, is a fake/example domain, or clearly malformed.',
      },
      isDisposable: {
        type: 'boolean',
        description: 'True if the domain is a known temporary or disposable inbox provider.',
      },
      isRoleAccount: {
        type: 'boolean',
        description:
          'True if the local part is a shared role mailbox like info, admin, sales, support, noreply.',
      },
      domainType: {
        type: 'string',
        enum: ['personal', 'business', 'disposable', 'invalid', 'unknown'],
      },
      suggestedEmail: {
        type: 'string',
        description:
          'If there is an obvious typo in the domain (e.g., gmial.com -> gmail.com), provide the corrected full email address; otherwise return an empty string "".',
      },
      summary: {
        type: 'string',
        description:
          'One concise plain-language sentence (max 24 words) explaining the verification assessment. Never claim to have confirmed inbox ownership.',
      },
    },
    required: ['status', 'isDisposable', 'isRoleAccount', 'domainType', 'suggestedEmail', 'summary'],
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/check-email', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many email checks. Please wait a moment and try again.',
      });
      return;
    }

    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!rawEmail || rawEmail.length > 254 || !EMAIL_PATTERN.test(rawEmail)) {
      const invalidPayload: EmailCheckResponse = {
        status: 'invalid',
        isDisposable: false,
        isRoleAccount: false,
        hasValidDomain: false,
        domainType: 'invalid',
        suggestedEmail: null,
        summary: 'This email address format is not valid. Please check for missing characters.',
        checks: {
          syntaxValid: false,
          mxRecordsFound: false,
          dnsStatus: 'not_found',
        },
      };
      res.status(200).json(invalidPayload);
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Email verification assistant is currently unavailable.',
      });
      return;
    }

    const [, domain = ''] = rawEmail.split('@');
    const dnsInfo = await lookupDomainMx(domain);

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'You are an email quality and deliverability checker for a B2B solar engineering inquiry form. Analyze the provided email address and real server-side DNS MX lookup result. Be accurate and conservative: flag known disposable domains, fake/placeholder domains (like example.com, test.com, mailinator.com), obvious domain typos (like gmial.com, yaho.com, outlok.com), and domains with dnsStatus "not_found" as invalid or needs_review. Never state that the inbox exists or that ownership is cryptographically verified; describe it strictly as a domain and quality check.',
        input: JSON.stringify({
          email: rawEmail,
          domain,
          syntaxValid: true,
          dnsMxCheck: dnsInfo,
        }),
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: buildJsonSchema(),
        },
        store: false,
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'Unable to complete the email check right now. Please try again.',
        });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        status?: unknown;
        isDisposable?: unknown;
        isRoleAccount?: unknown;
        domainType?: unknown;
        suggestedEmail?: unknown;
        summary?: unknown;
      };

      const allowedStatuses = new Set(['likely_valid', 'needs_review', 'invalid']);
      const allowedDomainTypes = new Set([
        'personal',
        'business',
        'disposable',
        'invalid',
        'unknown',
      ]);

      const safeStatus =
        typeof parsed.status === 'string' && allowedStatuses.has(parsed.status)
          ? (parsed.status as EmailCheckResponse['status'])
          : dnsInfo.mxRecordsFound
            ? 'likely_valid'
            : 'needs_review';

      const safeDomainType =
        typeof parsed.domainType === 'string' && allowedDomainTypes.has(parsed.domainType)
          ? (parsed.domainType as EmailCheckResponse['domainType'])
          : 'unknown';

      const suggestedEmail = sanitizeSuggestedEmail(parsed.suggestedEmail);
      const summaryText =
        typeof parsed.summary === 'string' && parsed.summary.trim().length > 0
          ? parsed.summary.trim().slice(0, 220)
          : dnsInfo.mxRecordsFound
            ? 'Email format and mail domain records look valid.'
            : 'Could not confirm mail records for this domain.';

      const result: EmailCheckResponse = {
        status: dnsInfo.dnsStatus === 'not_found' && safeStatus === 'likely_valid'
          ? 'invalid'
          : safeStatus,
        isDisposable: Boolean(parsed.isDisposable),
        isRoleAccount: Boolean(parsed.isRoleAccount),
        hasValidDomain: dnsInfo.mxRecordsFound,
        domainType: safeDomainType,
        suggestedEmail: suggestedEmail && suggestedEmail !== rawEmail ? suggestedEmail : null,
        summary: summaryText,
        checks: {
          syntaxValid: true,
          mxRecordsFound: dnsInfo.mxRecordsFound,
          dnsStatus: dnsInfo.dnsStatus,
        },
      };

      res.status(200).json(result);
    } catch (err) {
      const status = (err as { status?: number })?.status;
      if (status === 429) {
        res.status(429).json({
          error: 'Email check service is busy. Please wait a moment and try again.',
        });
        return;
      }
      res.status(502).json({
        error: 'Unable to complete the email check right now. Please try again.',
      });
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
