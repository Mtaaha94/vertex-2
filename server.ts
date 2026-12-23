import 'dotenv/config';
import compression from 'compression';
import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { ObjectId } from 'mongodb';
import { fileURLToPath } from 'node:url';
import { BRAND } from './src/config/brand.ts';
import { STATIC_ROUTE_SEO, type RouteSeoMeta } from './src/data/seo.ts';
import { buildSeoSchemaGraph, normalizePathname, resolveRouteSeo } from './src/data/schema.ts';
import { SERVICES } from './src/data/services.ts';
import { SHOWCASE_PROJECTS } from './src/data/projects.ts';
import { INSIGHTS } from './src/data/insights.ts';
import { INDUSTRIES } from './src/data/industries.ts';
import { TEAM_MEMBERS } from './src/data/team.ts';
import { renderRouteBodyHtml } from './src/data/ssrHtml.ts';
import { connectMongo, isMongoHealthy, readLeads, readLead, insertLead, updateLead, rfpAttachmentBucket, deleteRfpAttachment, createSession, hasSession, deleteSession, getLoginAttempt, recordFailedLogin, clearLoginAttempt } from './mongoStore.ts';
import { AttachmentUploadError, parseRfpMultipart, type RfpAttachment } from './rfpAttachments.ts';
import { sendLeadNotifications } from './leadMail.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const REQUESTED_NODE_ENV = process.env.NODE_ENV?.trim().toLowerCase();
const TAV_RUNTIME_MODE = process.env.TAV_RUNTIME_MODE?.trim().toLowerCase();
const IS_COMPILED = path.basename(__dirname) === 'dist';
let RUNTIME_MODE: 'development' | 'production' | undefined;

if (IS_COMPILED) {
  RUNTIME_MODE = 'production';
} else if (TAV_RUNTIME_MODE === 'development' || TAV_RUNTIME_MODE === 'production') {
  RUNTIME_MODE = TAV_RUNTIME_MODE;
} else if (REQUESTED_NODE_ENV === 'development') {
  RUNTIME_MODE = 'development';
} else if (REQUESTED_NODE_ENV === 'production') {
  RUNTIME_MODE = 'production';
}

const IS_PROD = RUNTIME_MODE === 'production';
const PROJECT_ROOT = IS_COMPILED ? path.resolve(__dirname, '..') : __dirname;
const ACCESS_LOG_MODE = (process.env.ACCESS_LOG_MODE || 'crawlers').toLowerCase();

function parsePositiveInteger(value: string | undefined, fallback: number, min: number, max: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, Math.floor(parsed)));
}

const ADMIN_SESSION_TTL_MS = parsePositiveInteger(
  process.env.ADMIN_SESSION_TTL_MS,
  2 * 60 * 60 * 1000,
  1000,
  24 * 60 * 60 * 1000
);
const ADMIN_LOGIN_WINDOW_MS = parsePositiveInteger(
  process.env.ADMIN_LOGIN_WINDOW_MS,
  15 * 60 * 1000,
  10 * 1000,
  24 * 60 * 60 * 1000
);
const ADMIN_LOGIN_MAX_ATTEMPTS = parsePositiveInteger(
  process.env.ADMIN_LOGIN_MAX_ATTEMPTS,
  5,
  1,
  50
);
const ADMIN_LOGIN_COOLDOWN_MS = parsePositiveInteger(
  process.env.ADMIN_LOGIN_COOLDOWN_MS,
  15 * 60 * 1000,
  1000,
  24 * 60 * 60 * 1000
);

function resolveAdminPasscode(): string {
  const configured = process.env.ADMIN_ACCESS_CODE?.trim();
  if (IS_PROD) {
    const placeholderPattern = /^(MY_|CHANGE_|TAV-|tav-admin|your[_-]?admin|example)/i;
    if (
      !configured ||
      configured.length < 16 ||
      /\s/.test(configured) ||
      placeholderPattern.test(configured)
    ) {
      throw new Error('Production startup aborted: ADMIN_ACCESS_CODE is missing or invalid.');
    }
    return configured;
  }
  return configured || 'local-development-only';
}

let ADMIN_PASSCODE = '';

export interface LeadRecord {
  id: string;
  type: 'contact' | 'rfp';
  referenceCode?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  service?: string;
  services?: string[];
  engagementModel?: string;
  budgetRange?: string;
  timeline?: string;
  projectDeadline?: string;
  message: string;
  attachment?: RfpAttachment;
  status: 'new' | 'reviewing' | 'qualified' | 'archived';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}


function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

class DuplicateLeadError extends Error {}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveBaseUrl(req: Request): string {
  if (IS_PROD) return BRAND.canonicalOrigin;
  const rawProto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'http';
  const proto = rawProto.split(',')[0].trim();
  const rawHost =
    (req.headers['x-forwarded-host'] as string) || req.get('host') || `localhost:${PORT}`;
  const host = rawHost.split(',')[0].trim();
  return `${proto}://${host}`;
}

function buildHeadInjection(seo: RouteSeoMeta, baseUrl: string): string {
  const canonicalPath = seo.path === '/' ? '/' : normalizePathname(seo.path);
  const canonicalUrl = `${baseUrl}${canonicalPath}`;
  const ogImageUrl = `${baseUrl}${seo.image?.src || BRAND.socialImage.path}`;
  const ogImageAlt = seo.image?.alt || BRAND.socialImage.alt;
  const ogImageWidth = seo.image?.width || BRAND.socialImage.width;
  const ogImageHeight = seo.image?.height || BRAND.socialImage.height;
  const schemaGraph = buildSeoSchemaGraph(seo, baseUrl);
  const robotsContent = seo.robotsDirective || (seo.noindex ? 'noindex, nofollow' : 'index, follow');
  const robotsTag = `<meta name="robots" content="${escapeHtml(robotsContent)}" />`;
  const homeHeroPreload = canonicalPath === '/'
    ? '<link rel="preload" as="image" type="image/webp" media="(max-width: 639px)" href="/images/hero-engineering-studio-720.webp" imagesrcset="/images/hero-engineering-studio-720.webp 720w, /images/hero-engineering-studio-960.webp 960w, /images/hero-engineering-studio.webp 1376w" imagesizes="(min-width: 1280px) 420px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)" fetchpriority="high" />'
    : '';

  return [
    homeHeroPreload,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`,
    `<meta property="og:image:width" content="${ogImageWidth}" />`,
    `<meta property="og:image:height" content="${ogImageHeight}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />`,
    robotsTag,
    `<script id="tav-structured-data" type="application/ld+json" data-tav-seo="true" data-seo-path="${escapeHtml(canonicalPath)}">${JSON.stringify(schemaGraph).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ');
}

function injectSeoIntoHtml(html: string, seo: RouteSeoMeta, baseUrl: string): string {
  const safeTitle = escapeHtml(seo.title);
  const safeDesc = escapeHtml(seo.description);
  const ogType = seo.ogType || 'website';

  let output = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:type" content="${ogType}" />`
    )
    .replace(
      /<meta\s+property="og:site_name"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta property="og:site_name" content="${escapeHtml(BRAND.name)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  output = output.replace('<!--SSR_HEAD_INJECT-->', buildHeadInjection(seo, baseUrl));
  const bodyHtml = renderRouteBodyHtml(seo);
  if (output.includes('<!--SSR_BODY_INJECT-->')) {
    output = output.replace('<!--SSR_BODY_INJECT-->', bodyHtml);
  } else {
    output = output.replace(/<div id="root"><\/div>/i, `<div id="root">${bodyHtml}</div>`);
  }
  return output;
}

async function requireAdminAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token) {
    res.status(401).json({ ok: false, error: 'Unauthorized admin session.' });
    return;
  }
  try {
    if (!await hasSession(token)) {
      res.status(401).json({ ok: false, error: 'Unauthorized admin session.' });
      return;
    }
    next();
  } catch {
    res.status(503).json({ ok: false, error: 'Admin session service unavailable.' });
  }
}

function shouldStripTrailingSlash(pathname: string): boolean {
  if (pathname.length <= 1 || !pathname.endsWith('/')) return false;
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/@') ||
    pathname.startsWith('/src/') ||
    pathname.startsWith('/node_modules/')
  ) {
    return false;
  }
  const trimmed = pathname.replace(/\/+$/, '');
  const lastSegment = trimmed.split('/').pop() || '';
  if (lastSegment.includes('.')) return false;
  return true;
}

function classifyUserAgent(ua: string): string | null {
  if (!ua) return null;
  if (/OAI-SearchBot/i.test(ua)) return 'openai-search';
  if (/ChatGPT-User/i.test(ua)) return 'openai-user';
  if (/GPTBot/i.test(ua)) return 'openai-training';
  if (/Claude-SearchBot/i.test(ua)) return 'anthropic-search';
  if (/Claude-User/i.test(ua)) return 'anthropic-user';
  if (/ClaudeBot/i.test(ua)) return 'anthropic-training';
  if (/Perplexity-User/i.test(ua)) return 'perplexity-user';
  if (/PerplexityBot/i.test(ua)) return 'perplexity-search';
  if (/Googlebot/i.test(ua)) return 'google-search';
  if (/Google-Extended/i.test(ua)) return 'google-ai-control';
  if (/Bingbot/i.test(ua)) return 'bing-search';
  if (/Applebot-Extended/i.test(ua)) return 'apple-ai-control';
  if (/Applebot/i.test(ua)) return 'apple-search';
  if (/bot|crawler|spider/i.test(ua)) return 'other-bot';
  return null;
}

function buildLlmsTxt(baseUrl: string): string {
  const lines = [
    `# ${BRAND.name}`,
    '',
    `> ${BRAND.tagline}`,
    '',
    '## Brand Overview',
    `${BRAND.name} is an international software engineering and digital product development partner working with startup founders, small and mid-market businesses (SMBs), CTOs, CIOs, CEOs, product managers, and enterprise technology leaders through distributed, remote software delivery. Market references describe commercial targeting, not physical offices or local staff.`,
    'We design, build, and scale custom web applications, bespoke operational software, mobile apps, enterprise ERP platforms, backend APIs, data warehouses, cloud DevOps automation, UI/UX design systems, blockchain components, and applied AI & computer vision workflows.',
    '',
    '## Who We Serve & How We Work',
    '- **Startup Founders:** Greenfield product scoping, MVP engineering, React/Next.js/Node.js builds, and structured technical roadmaps.',
    '- **SMBs & Growing Companies:** Custom operational software replacing spreadsheets and fragmented SaaS subscriptions, workflow automation, and internal portals.',
    '- **Enterprise Technology Leaders (CTOs & CIOs):** Incremental legacy ERP modernization, scalable backend APIs, data engineering, cloud DevOps, and dedicated engineering pods.',
    '- **Engagement Structures:** Discovery & Consultation, Fixed-Scope Projects, Dedicated Engineering Teams, and Ongoing Development Partnerships.',
    '- **Consultation Intake:** Prospective clients can submit requirements via `/start-a-project` or reach technical leadership via `/contact` to schedule an architecture discovery session.',
    '',
    '## Verifiable Engineering Differentiators',
    '- **Direct Architect Collaboration:** Clients work directly with senior engineering leads from discovery through production delivery.',
    '- **Modular Maintainable Ownership:** Codebases follow clean domain boundaries and open standards (TypeScript, React, Node.js, Python, PostgreSQL, Terraform) with zero proprietary vendor lock-in.',
    '- **Contract-Qualified IP Ownership:** Ownership of agreed custom deliverables, source code, architecture documentation, and project assets depends on the engagement agreement and milestone settlement. Pre-existing libraries, reusable components, open-source dependencies, and third-party software remain subject to their licenses or terms.',
    '- **Transparent Prototyping Disclosures:** Public showcase projects (`AgriTrade`, `ApexSafety`, `FleetPulse`) are explicitly labeled as illustrative architecture prototypes—never misrepresented as client deployments.',
    '- **Scope-Validated Estimation:** Estimates reflect documented workflow, integration, and security requirements rather than arbitrary flat-rate promises.',
    '',
    '## Main Website Pages',
    `- [Homepage](${baseUrl}/): Company positioning, core engineering capabilities, illustrative prototypes, and quick answers.`,
    `- [About ${BRAND.name}](${baseUrl}/about): Engineering philosophy, who we serve, verifiable delivery differentiators, and full-stack capabilities.`,
    `- [Engineering Services](${baseUrl}/services): Overview of all 11 software engineering and product development services.`,
    `- [Engagement Models & Scoping](${baseUrl}/pricing): Discovery consultation, fixed-scope projects, dedicated engineering teams, ongoing partnerships, 9 cost drivers, and 6 timeline factors.`,
    `- [Engineering FAQ](${baseUrl}/faq): Detailed answers covering software development, timelines, engagement models, technologies, security, IP ownership, and support.`,
    `- [Engineering Insights](${baseUrl}/insights): Technical architecture guides and framework comparisons for engineering decision-makers.`,
    `- [Contact](${baseUrl}/contact): Direct technical architecture inquiry page.`,
    `- [Start a Project](${baseUrl}/start-a-project): Structured 3-step Request for Proposal project scoping workflow.`,
    `- [Architecture Showcases](${baseUrl}/projects): Illustrative domain prototypes (conceptual architecture showcases).`,
    `- [Technology](${baseUrl}/technology): Verified technology and engineering frameworks.`,
    `- [Industries](${baseUrl}/industries): International industry software development capabilities.`,
    `- [Solutions](${baseUrl}/solutions): Business process, ERP, portal, analytics, integration, and platform solution categories.`,
    `- [Privacy Policy](${baseUrl}/privacy-policy): Inquiry data collection, processing, and retention governance.`,
    `- [Terms & Conditions](${baseUrl}/terms-and-conditions): Informational access terms and illustrative prototype disclosures.`,
    '',
    '## Service Directory (11 Core Services)',
    ...SERVICES.map(
      (s) => `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.summary}`
    ),
    '',
    '## Engineering Insight Directory (6 Technical Guides)',
    ...INSIGHTS.map(
      (a) =>
        `- [${a.title}](${baseUrl}/insights/${a.slug}) (${a.category}, Updated ${a.updatedIsoDate}): ${a.excerpt}`
    ),
    '',
    '## Project Disclosures',
    'The architecture showcase pages listed below represent illustrative concepts and architecture prototypes designed to demonstrate domain modeling and engineering structure. They are NOT client deployments, case studies, or customer performance claims:',
    ...SHOWCASE_PROJECTS.map(
      (p) =>
        `- [${p.name} — ${p.subtitle}](${baseUrl}/projects/${p.slug}) [${p.classification}]: ${p.shortDescription}`
    ),
    '',
    '## Content & Access Guidance',
    `- **Public Indexable Content**: Canonical URLs listed in ${baseUrl}/sitemap.xml are public and indexable; noindex pages are excluded.`,
    '- **Crawler Policy**: Search and user-retrieval crawlers (`Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`) are permitted on public pages while disallowed from `/admin` and `/api/`. Model-training crawlers (`GPTBot`, `Google-Extended`, `ClaudeBot`, `Applebot-Extended`) are disallowed across all paths.',
    '- **Non-Indexable & Private Routes**: `/admin` and `/api/*` are private operational endpoints disallowed in `robots.txt` (`noindex, nofollow`). `/team` and `/testimonials` remain accessible to visitors (`noindex, follow`) while individual team bios and client quotes are intentionally unpublished.',
    `- **Canonical URLs**: All canonical paths omit trailing slashes (except \`/\`) and strip query parameters. Trailing-slash requests redirect via HTTP \`301\` to the canonical path.`,
    `- **Sitemap**: ${baseUrl}/sitemap.xml`,
    `- **Crawler Policy**: ${baseUrl}/robots.txt`,
  ];
  return lines.join('\n');
}

async function startServer(): Promise<void> {
  if (!RUNTIME_MODE) {
    throw new Error('Runtime mode is undefined. Use the supported npm development or start command.');
  }
  if (!process.env.MONGODB_URI?.trim()) {
    throw new Error('MONGODB_URI is required. Set it in the environment or .env file.');
  }
  ADMIN_PASSCODE = resolveAdminPasscode();
  await connectMongo();
  const app = express();
  const allowedOrigins = new Set(
    (process.env.ALLOWED_ORIGINS || '').split(',').map((origin) => origin.trim()).filter(Boolean)
  );
  const trustProxyMode = (process.env.TRUST_PROXY_MODE || 'loopback').trim();
  if (['loopback', 'linklocal', 'uniquelocal', 'loopback, linklocal, uniquelocal'].includes(trustProxyMode)) {
    app.set('trust proxy', trustProxyMode);
  } else if (trustProxyMode === 'false') {
    app.set('trust proxy', false);
  } else {
    app.set('trust proxy', 'loopback');
  }
  app.use(compression());
  app.use('/api', (req, res, next) => {
    const origin = req.get('origin');
    if (!origin || !allowedOrigins.has(origin)) {
      next();
      return;
    }
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }
    next();
  });
  app.use(express.json({ limit: '1mb' }));

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=()'
    );
    if (IS_PROD) {
      res.setHeader(
        'Content-Security-Policy',
        [
          "default-src 'self'",
          "base-uri 'self'",
          "object-src 'none'",
          "frame-ancestors 'none'",
          "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com data:",
          "img-src 'self' data: https:",
          "frame-src 'self' https://calendar.google.com",
          "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com",
        ].join('; ')
      );
      if (process.env.ENABLE_HSTS === 'true' && (req.secure || req.headers['x-forwarded-proto'] === 'https')) {
        res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
      }
    }
    next();
  });

  // Configurable privacy-safe structured access & crawler activity logging
  // Note: Logs request path without query strings, tokens, cookies, auth headers, or form bodies.
  // User-Agent classification is purely observational and never grants elevated trust or bypasses.
  if (ACCESS_LOG_MODE !== 'off') {
    app.use((req, res, next) => {
      const reqPath = req.path || '/';
      if (
        reqPath.startsWith('/assets/') ||
        reqPath.startsWith('/@') ||
        reqPath.startsWith('/src/') ||
        reqPath.startsWith('/node_modules/')
      ) {
        next();
        return;
      }

      const startNs = process.hrtime.bigint();
      const rawUa = (req.get('user-agent') || '').slice(0, 200);
      const crawlerFamily = classifyUserAgent(rawUa);
      const isDiscoveryFile =
        reqPath === '/robots.txt' || reqPath === '/sitemap.xml' || reqPath === '/llms.txt';

      res.on('finish', () => {
        if (ACCESS_LOG_MODE === 'crawlers' && !crawlerFamily && !isDiscoveryFile) {
          return;
        }
        const durationMs = Number(process.hrtime.bigint() - startNs) / 1e6;
        console.log(
          JSON.stringify({
            type: 'http_access',
            timestamp: new Date().toISOString(),
            method: req.method,
            path: reqPath,
            status: res.statusCode,
            responseTimeMs: Number(durationMs.toFixed(2)),
            crawlerFamily: crawlerFamily || 'standard',
            uaVerified: false,
            userAgent: rawUa || 'unknown',
          })
        );
      });
      next();
    });
  }

  // Enforce no-store and noindex on private API responses
  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  // Trailing-slash 301 canonical normalization (preserving query string, skipping root & API/static files)
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const queryIdx = req.originalUrl.indexOf('?');
    const rawPath = queryIdx === -1 ? req.originalUrl : req.originalUrl.slice(0, queryIdx);
    const search = queryIdx === -1 ? '' : req.originalUrl.slice(queryIdx);

    if (shouldStripTrailingSlash(rawPath)) {
      const normalized = normalizePathname(rawPath);
      res.redirect(301, `${normalized}${search}`);
      return;
    }
    next();
  });

  app.get('/api/health', async (_req, res) => {
    const healthy = await isMongoHealthy();
    res.status(healthy ? 200 : 503).json({
      ok: healthy,
      status: healthy ? 'healthy' : 'unhealthy',
      brand: BRAND.name,
      timestamp: new Date().toISOString(),
    });
  });
  app.get('/api/booking-config', (_req, res) => {
    res.json({
      contactBookingUrl: process.env.CONTACT_BOOKING_URL || '',
      contactBookingEmbedUrl: process.env.CONTACT_BOOKING_EMBED_URL || '',
      rfpBookingUrl: process.env.RFP_BOOKING_URL || '',
    });
  });
  app.get('/health', async (_req, res) => {
    const healthy = await isMongoHealthy();
    res.status(healthy ? 200 : 503).json({ ok: healthy, status: healthy ? 'healthy' : 'unhealthy' });
  });

  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, phone, company, service, message } = req.body ?? {};
      if (typeof name !== 'string' || name.trim().length < 2) {
        res.status(400).json({ ok: false, error: 'Please provide your full name.' });
        return;
      }
      if (typeof email !== 'string' || !isValidEmail(email)) {
        res.status(400).json({ ok: false, error: 'Please provide a valid work email address.' });
        return;
      }
      if (typeof message !== 'string' || message.trim().length < 10) {
        res.status(400).json({
          ok: false,
          error: 'Please share a brief overview of your requirements (at least 10 characters).',
        });
        return;
      }

      const now = new Date().toISOString();
      const record: LeadRecord = {
        id: crypto.randomUUID(),
        type: 'contact',
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: typeof phone === 'string' ? phone.trim() : undefined,
        company: typeof company === 'string' ? company.trim() : undefined,
        service: typeof service === 'string' ? service.trim() : undefined,
        message: message.trim(),
        status: 'new',
        createdAt: now,
        updatedAt: now,
      };
      if (!await insertLead(record)) throw new DuplicateLeadError();

      const delivery = await sendLeadNotifications(record, process.env.PUBLIC_SITE_URL?.replace(/\/$/, '') || resolveBaseUrl(req))
        .catch(() => ({ customerSent: false, internalSent: false }));

      res.status(201).json({
        ok: true,
        id: record.id,
        emailSent: delivery.customerSent,
        internalEmailSent: delivery.internalSent,
        message: `Thank you. Your inquiry has been logged for ${BRAND.name} engineering review.`,
      });
    } catch (error) {
      if (error instanceof DuplicateLeadError) {
        res.status(409).json({
          ok: false,
          error: 'This inquiry appears to have already been submitted. Please wait before submitting again.',
        });
        return;
      }
      res.status(500).json({ ok: false, error: 'Unable to submit inquiry at this moment.' });
    }
  });

  app.post('/api/rfp', async (req, res) => {
    let attachment: RfpAttachment | undefined;
    try {
      const multipart = req.is('multipart/form-data') ? await parseRfpMultipart(req) : null;
      attachment = multipart?.attachment;
      const {
        name,
        email,
        phone,
        company,
        role,
        services,
        engagementModel,
        budgetRange,
        timeline,
        projectDeadline,
        summary,
      } = multipart ? { ...multipart.fields, services: JSON.parse(multipart.fields.services || '[]') } : req.body ?? {};

      if (typeof name !== 'string' || name.trim().length < 2) {
        if (attachment) await deleteRfpAttachment(attachment.id);
        res.status(400).json({ ok: false, error: 'Please enter your name.' });
        return;
      }
      if (typeof email !== 'string' || !isValidEmail(email)) {
        if (attachment) await deleteRfpAttachment(attachment.id);
        res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
        return;
      }
      if (typeof summary !== 'string' || summary.trim().length < 15) {
        if (attachment) await deleteRfpAttachment(attachment.id);
        res.status(400).json({
          ok: false,
          error: 'Please describe your project goals and technical scope (at least 15 characters).',
        });
        return;
      }

      const now = new Date().toISOString();
      const refNum = Math.floor(1000 + Math.random() * 9000);
      const referenceCode = `${BRAND.rfpPrefix}-RFP-${refNum}`;

      const record: LeadRecord = {
        id: crypto.randomUUID(),
        type: 'rfp',
        referenceCode,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: typeof phone === 'string' ? phone.trim() : undefined,
        company: typeof company === 'string' ? company.trim() : undefined,
        role: typeof role === 'string' ? role.trim() : undefined,
        services: Array.isArray(services)
          ? services.filter((item): item is string => typeof item === 'string')
          : [],
        engagementModel: typeof engagementModel === 'string' ? engagementModel.trim() : undefined,
        budgetRange: typeof budgetRange === 'string' ? budgetRange.trim() : undefined,
        timeline: typeof timeline === 'string' ? timeline.trim() : undefined,
        projectDeadline: typeof projectDeadline === 'string' ? projectDeadline.trim() : undefined,
        message: summary.trim(),
        attachment,
        status: 'new',
        createdAt: now,
        updatedAt: now,
      };
      if (!await insertLead(record)) throw new DuplicateLeadError();

      const delivery = await sendLeadNotifications(record, process.env.PUBLIC_SITE_URL?.replace(/\/$/, '') || resolveBaseUrl(req))
        .catch(() => ({ customerSent: false, internalSent: false }));

      res.status(201).json({
        ok: true,
        id: record.id,
        referenceCode,
        emailSent: delivery.customerSent,
        internalEmailSent: delivery.internalSent,
        message: `Project brief ${referenceCode} received by ${BRAND.name}.`,
      });
    } catch (error) {
      if (attachment) await deleteRfpAttachment(attachment.id).catch(() => undefined);
      if (error instanceof AttachmentUploadError) {
        res.status(error.status).json({ ok: false, error: error.message });
        return;
      }
      if (error instanceof DuplicateLeadError) {
        res.status(409).json({
          ok: false,
          error: 'This project brief appears to have already been submitted. Please wait before submitting again.',
        });
        return;
      }
      res.status(500).json({ ok: false, error: 'Unable to submit RFP brief right now.' });
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    try {
      const ip = req.ip || req.socket.remoteAddress || 'unknown';
      const now = Date.now();
      const state = await getLoginAttempt(ip);
      if (state?.blockedUntil && state.blockedUntil.getTime() > now) {
        res.setHeader('Retry-After', String(Math.ceil((state.blockedUntil.getTime() - now) / 1000)));
        res.status(429).json({ ok: false, error: 'Too many login attempts. Please try again later.' });
        return;
      }

      const { passcode } = req.body ?? {};
      if (typeof passcode !== 'string' || passcode !== ADMIN_PASSCODE) {
        const nextAttempt = await recordFailedLogin(ip, ADMIN_LOGIN_WINDOW_MS, ADMIN_LOGIN_MAX_ATTEMPTS, ADMIN_LOGIN_COOLDOWN_MS);
        if (nextAttempt.blockedUntil.getTime() > now) {
          res.setHeader('Retry-After', String(Math.ceil((nextAttempt.blockedUntil.getTime() - now) / 1000)));
          res.status(429).json({ ok: false, error: 'Too many login attempts. Please try again later.' });
          return;
        }
        res.status(401).json({ ok: false, error: 'Invalid access code.' });
        return;
      }
      await clearLoginAttempt(ip);
      const token = crypto.randomBytes(24).toString('hex');
      await createSession(token, ADMIN_SESSION_TTL_MS);
      res.json({ ok: true, token, brand: BRAND.name });
    } catch {
      res.status(503).json({ ok: false, error: 'Admin login service unavailable.' });
    }
  });

  app.post('/api/admin/logout', requireAdminAuth, async (req, res) => {
    try {
      const auth = req.headers.authorization || '';
      const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
      await deleteSession(token);
      res.json({ ok: true });
    } catch {
      res.status(503).json({ ok: false, error: 'Admin logout service unavailable.' });
    }
  });

  app.get('/api/admin/leads', requireAdminAuth, async (_req, res) => {
    try {
      const leads = await readLeads();
      res.json({ ok: true, leads });
    } catch {
      res.status(500).json({ ok: false, error: 'Unable to load lead records.' });
    }
  });

  app.get('/api/admin/leads/:id/attachment', requireAdminAuth, async (req, res) => {
    try {
      const lead = await readLead(req.params.id);
      if (!lead?.attachment || !ObjectId.isValid(lead.attachment.id)) {
        res.status(404).json({ ok: false, error: 'Attachment not found.' });
        return;
      }
      const fileId = new ObjectId(lead.attachment.id);
      const bucket = rfpAttachmentBucket();
      const storedFile = await bucket.find({ _id: fileId }).next();
      if (!storedFile) {
        res.status(404).json({ ok: false, error: 'Attachment not found.' });
        return;
      }
      const mimeType = lead.attachment.mimeType;
      const previewable = mimeType === 'application/pdf' || mimeType === 'text/plain' || mimeType.startsWith('image/');
      const disposition = req.query.view === '1' && previewable ? 'inline' : 'attachment';
      res.setHeader('Content-Type', previewable ? mimeType : 'application/octet-stream');
      res.setHeader('Content-Length', String(storedFile.length));
      res.setHeader('Content-Disposition', `${disposition}; filename*=UTF-8''${encodeURIComponent(lead.attachment.filename)}`);
      bucket.openDownloadStream(fileId).on('error', () => res.destroy()).pipe(res);
    } catch {
      if (!res.headersSent) res.status(500).json({ ok: false, error: 'Unable to open attachment.' });
    }
  });

  app.patch('/api/admin/leads/:id', requireAdminAuth, async (req, res) => {
    const { id } = req.params;
    const { status, notes } = req.body ?? {};
    const validStatuses = ['new', 'reviewing', 'qualified', 'archived'];
    try {
      const changes: Partial<Pick<LeadRecord, 'status' | 'notes'>> = {};
      if (typeof status === 'string' && validStatuses.includes(status)) changes.status = status as LeadRecord['status'];
      if (typeof notes === 'string') changes.notes = notes;
      const updatedLead = await updateLead(id, changes);
      if (!updatedLead) {
        res.status(404).json({ ok: false, error: 'Lead record not found.' });
        return;
      }
      res.json({ ok: true, lead: updatedLead });
    } catch {
      res.status(500).json({ ok: false, error: 'Unable to update lead record.' });
    }
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.type('text/plain; charset=utf-8').send(
      [
        '# Crawler policy for The Apps Vertex',
        '# Search discovery and user-directed retrieval crawlers are permitted on public pages.',
        '# Private operational and API routes are disallowed explicitly inside every permitted group.',
        '# Model-training crawlers (GPTBot, Google-Extended, ClaudeBot, Applebot-Extended) are disallowed per owner policy.',
        '',
        '# Traditional Search Engines',
        'User-agent: Googlebot',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        'User-agent: Bingbot',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        'User-agent: Applebot',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        '# Google Search Console Inspection Tool',
        'User-agent: Google-InspectionTool',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        '# OpenAI Search & User Retrieval',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        'User-agent: ChatGPT-User',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        '# Anthropic Search & User Retrieval',
        'User-agent: Claude-SearchBot',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        'User-agent: Claude-User',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        '# Perplexity Search & User Retrieval',
        'User-agent: PerplexityBot',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        'User-agent: Perplexity-User',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        '# Model Training Crawlers (Owner-Approved Opt-Out)',
        'User-agent: GPTBot',
        'Disallow: /',
        '',
        'User-agent: Google-Extended',
        'Disallow: /',
        '',
        'User-agent: ClaudeBot',
        'Disallow: /',
        '',
        'User-agent: Applebot-Extended',
        'Disallow: /',
        '',
        '# Default Wildcard Policy',
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const insightDateByPath = new Map(
      INSIGHTS.map((a) => [`/insights/${a.slug}`, a.updatedIsoDate || a.isoDate])
    );

    const entries: Array<{ path: string; changefreq: string; priority: string; lastmod?: string }> = [
      { path: '/', changefreq: 'weekly', priority: '1.0' },
      { path: '/services', changefreq: 'monthly', priority: '0.9' },
      ...SERVICES.map((s) => ({
        path: `/services/${s.slug}`,
        changefreq: 'monthly',
        priority: '0.8',
      })),
      { path: '/technology', changefreq: 'monthly', priority: '0.8' },
      { path: '/industries', changefreq: 'monthly', priority: '0.8' },
      ...INDUSTRIES.filter((industry) => industry.fullPage).map((industry) => ({
        path: `/industries/${industry.slug}`,
        changefreq: 'monthly',
        priority: '0.7',
      })),
      { path: '/solutions', changefreq: 'monthly', priority: '0.8' },
      { path: '/about', changefreq: 'monthly', priority: '0.8' },
      { path: '/projects', changefreq: 'monthly', priority: '0.8' },
      ...SHOWCASE_PROJECTS.map((p) => ({
        path: `/projects/${p.slug}`,
        changefreq: 'monthly',
        priority: '0.7',
      })),
      { path: '/insights', changefreq: 'weekly', priority: '0.8' },
      ...INSIGHTS.map((a) => ({
        path: `/insights/${a.slug}`,
        changefreq: 'monthly',
        priority: '0.7',
        lastmod: insightDateByPath.get(`/insights/${a.slug}`),
      })),
      { path: '/pricing', changefreq: 'monthly', priority: '0.8' },
      { path: '/faq', changefreq: 'monthly', priority: '0.7' },
      ...(!STATIC_ROUTE_SEO['/team']?.noindex
        ? [{ path: '/team', changefreq: 'monthly', priority: '0.7' }]
        : []),
      ...TEAM_MEMBERS.map((m) => ({
        path: `/team/${m.slug}`,
        changefreq: 'monthly',
        priority: '0.6',
      })),
      ...(!STATIC_ROUTE_SEO['/testimonials']?.noindex
        ? [{ path: '/testimonials', changefreq: 'monthly', priority: '0.6' }]
        : []),
      { path: '/contact', changefreq: 'monthly', priority: '0.8' },
      { path: '/start-a-project', changefreq: 'monthly', priority: '0.8' },
      { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
      { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.3' },
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${escapeHtml(`${baseUrl}${entry.path}`)}</loc>${
      entry.lastmod ? `\n    <lastmod>${escapeHtml(entry.lastmod)}</lastmod>` : ''
    }
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.type('application/xml').send(xml);
  });

  app.get('/llms.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.type('text/plain; charset=utf-8').send(buildLlmsTxt(baseUrl));
  });

  if (!IS_PROD) {
    app.use((req, res, next) => {
      const rawPath = req.originalUrl.split('?')[0];
      let decoded = rawPath;
      try {
        for (let pass = 0; pass < 4; pass += 1) {
          const nextDecoded = decodeURIComponent(decoded);
          if (nextDecoded === decoded) break;
          decoded = nextDecoded;
        }
      } catch {
        res.setHeader('Cache-Control', 'no-store');
        res.status(404).json({ ok: false, error: 'File not found.' });
        return;
      }

      const normalized = decoded.replace(/\\/g, '/').replace(/\/{2,}/g, '/');
      const lower = normalized.toLowerCase();
      const segments = lower.split('/');
      const isViteInternalModule =
        lower.startsWith('/node_modules/.vite/deps/') ||
        lower === '/node_modules/vite/dist/client/env.mjs';
      if (
        normalized.includes('\0') ||
        segments.includes('..') ||
        lower.startsWith('/@fs/') ||
        lower.startsWith('/@id/') ||
        lower.includes('/server.ts') ||
        lower.includes('/vite.config') ||
        lower.startsWith('/.env') ||
        lower.includes('/.env') ||
        lower.includes('/package.json') ||
        lower === '/data' ||
        lower.startsWith('/data/') ||
        (lower.includes('/node_modules/') && !isViteInternalModule) ||
        lower.includes('/.git/') ||
        lower.includes('/docs/') ||
        lower.includes('/tests/')
      ) {
        res.setHeader('Cache-Control', 'no-store');
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        res.status(404).json({ ok: false, error: 'File not found.' });
        return;
      }
      next();
    });

    /*
     * Vite serves only the frontend allowlist configured in vite.config.ts.
     * This Express guard also rejects encoded, traversal and filesystem aliases
     * before Vite can receive them.
     */
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const pathname = url.split('?')[0];
        if (pathname.startsWith('/api/')) {
          res.status(404).json({ ok: false, error: 'Endpoint not found.' });
          return;
        }
        const rawHtml = await fs.readFile(path.resolve(PROJECT_ROOT, 'index.html'), 'utf8');
        const transformed = await vite.transformIndexHtml(url, rawHtml);
        const seo = resolveRouteSeo(pathname);
        const robotsContent = seo.robotsDirective || (seo.noindex ? 'noindex, nofollow' : 'index, follow');
        if (seo.noindex || robotsContent.startsWith('noindex')) {
          res.setHeader('X-Robots-Tag', robotsContent);
        }
        res.setHeader('Cache-Control', seo.path === '/admin' ? 'no-store' : 'no-cache');
        const finalHtml = injectSeoIntoHtml(transformed, seo, resolveBaseUrl(req));
        res.status(seo.path === '/404' ? 404 : 200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = IS_COMPILED ? __dirname : path.resolve(__dirname, 'dist');
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: (res, filePath) => {
          if (/\.(jpg|jpeg|png|webp|svg|ico|woff2?)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      })
    );

    app.use('*', async (req, res, next) => {
      try {
        const pathname = req.originalUrl.split('?')[0];
        if (pathname.startsWith('/api/')) {
          res.status(404).json({ ok: false, error: 'Endpoint not found.' });
          return;
        }
        const rawHtml = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
        const seo = resolveRouteSeo(pathname);
        const robotsContent = seo.robotsDirective || (seo.noindex ? 'noindex, nofollow' : 'index, follow');
        if (seo.noindex || robotsContent.startsWith('noindex')) {
          res.setHeader('X-Robots-Tag', robotsContent);
        }
        res.setHeader('Cache-Control', seo.path === '/admin' ? 'no-store' : 'no-cache');
        const finalHtml = injectSeoIntoHtml(rawHtml, seo, resolveBaseUrl(req));
        res.status(seo.path === '/404' ? 404 : 200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
      } catch (err) {
        next(err);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`${BRAND.name} server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  const message = error instanceof Error ? error.message : 'Server startup failed.';
  if (message.startsWith('MONGODB_URI is required.') || (IS_PROD && message.startsWith('Production startup aborted:'))) {
    console.error(message);
  } else if (!IS_PROD) {
    const safeMessage = message.replace(/mongodb(?:\+srv)?:\/\/[^\s"'<>]+/gi, '[redacted MongoDB URI]');
    console.error(`Server startup failed: ${safeMessage}`);
  } else {
    console.error('Server startup failed.');
  }
  process.exit(1);
});
