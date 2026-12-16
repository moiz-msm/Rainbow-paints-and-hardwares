import type { IncomingMessage, ServerResponse } from "http";
import type express from "express";

export type BotCategory =
  | "human_or_client"
  | "search_allowed"
  | "controlled_bot"
  | "blocked_training_bot";

export interface BotClassification {
  category: BotCategory;
  matchedBot?: string;
}

/**
 * Exact allowlist of legitimate API routes exposed by server/apiApp.ts.
 * Used both for fast-path 404 rejection before Express/body-parsing and for
 * per-endpoint rate-limit tiers.
 */
export const KNOWN_API_ROUTES: ReadonlyMap<string, ReadonlySet<string>> = new Map([
  ["/api/chat", new Set(["POST"])],
  ["/api/colormind", new Set(["POST"])],
  ["/api/palette", new Set(["POST"])],
  ["/api/delivery/autocomplete", new Set(["GET"])],
  ["/api/delivery/geocode", new Set(["POST"])],
  ["/api/delivery/reverse-geocode", new Set(["POST"])],
  ["/api/delivery/distance", new Set(["POST"])],
  ["/api/delivery/check-delhivery", new Set(["POST"])],
  ["/api/shipping/shiprocket-serviceability", new Set(["POST"])],
  ["/api/notify", new Set(["POST"])],
  ["/api/logs/emails", new Set(["GET"])],
  ["/api/ai/paint-consultant", new Set(["POST"])],
  ["/api/visualizer/detect-surfaces", new Set(["POST"])],
  ["/api/transaction/init", new Set(["POST"])],
  ["/api/transaction/verify", new Set(["POST"])],
  ["/api/transaction/status-update", new Set(["POST"])],
  ["/api/news", new Set(["GET"])],
  ["/api/health", new Set(["GET"])],
]);

// Search engines & useful AI search crawlers (distinct from training scrapers).
// Checked BEFORE blocked bots so e.g. OAI-SearchBot is never confused with GPTBot.
const ALLOWED_SEARCH_BOTS: ReadonlyArray<{ name: string; pattern: RegExp }> = [
  { name: "Googlebot", pattern: /\bGooglebot\b|Googlebot-Image|Google Favicon|Google-InspectionTool|GoogleOther|AdsBot-Google|Storebot-Google/i },
  { name: "Bingbot", pattern: /\bBingbot\b|BingPreview|msnbot/i },
  { name: "OAI-SearchBot", pattern: /\bOAI-SearchBot\b/i },
  { name: "ChatGPT-User", pattern: /\bChatGPT-User\b/i },
  { name: "PerplexityBot", pattern: /\bPerplexityBot\b|Perplexity-User/i },
  { name: "Claude-SearchBot", pattern: /\bClaude-SearchBot\b|Claude-User/i },
  { name: "Meta-ExternalFetcher", pattern: /\bMeta-ExternalFetcher\b/i },
  { name: "facebookexternalhit", pattern: /\bfacebookexternalhit\b|\bFacebot\b/i },
  { name: "Applebot", pattern: /\bApplebot\b/i },
  { name: "DuckDuckBot", pattern: /\bDuckDuckBot\b/i },
  { name: "Slurp", pattern: /\bSlurp\b/i },
  { name: "YandexBot", pattern: /\bYandexBot\b/i },
];

// Bots permitted to crawl public pages at a controlled rate (throttled via 429 Retry-After).
const CONTROLLED_BOTS: ReadonlyArray<{ name: string; pattern: RegExp }> = [
  { name: "ShapBot", pattern: /\bShapBot\b/i },
];

// Bulk AI model-training scrapers & aggressive SEO/data harvesters.
// GPTBot is explicitly separated from OAI-SearchBot and ChatGPT-User above.
// Meta-ExternalAgent (training) is separated from Meta-ExternalFetcher & facebookexternalhit above.
const BLOCKED_TRAINING_BOTS: ReadonlyArray<{ name: string; pattern: RegExp }> = [
  { name: "GPTBot", pattern: /\bGPTBot\b/i },
  { name: "Bytespider", pattern: /\bBytespider\b/i },
  { name: "CCBot", pattern: /\bCCBot\b/i },
  { name: "Meta-ExternalAgent", pattern: /\bMeta-ExternalAgent\b/i },
  { name: "ClaudeBot", pattern: /\bClaudeBot\b/i },
  { name: "PetalBot", pattern: /\bPetalBot\b/i },
  { name: "MJ12bot", pattern: /\bMJ12bot\b/i },
  { name: "DotBot", pattern: /\bDotBot\b/i },
  { name: "BLEXBot", pattern: /\bBLEXBot\b/i },
  { name: "Omgilibot", pattern: /\bOmgilibot\b|\bOmgili\b/i },
  { name: "DataForSeoBot", pattern: /\bDataForSeoBot\b/i },
  { name: "AhrefsBot", pattern: /\bAhrefsBot\b/i },
  { name: "SemrushBot", pattern: /\bSemrushBot\b/i },
];

export function classifyUserAgent(userAgentRaw: string | undefined): BotClassification {
  const ua = (userAgentRaw || "").trim();
  if (!ua) {
    return { category: "human_or_client" };
  }
  for (const bot of ALLOWED_SEARCH_BOTS) {
    if (bot.pattern.test(ua)) {
      return { category: "search_allowed", matchedBot: bot.name };
    }
  }
  for (const bot of CONTROLLED_BOTS) {
    if (bot.pattern.test(ua)) {
      return { category: "controlled_bot", matchedBot: bot.name };
    }
  }
  for (const bot of BLOCKED_TRAINING_BOTS) {
    if (bot.pattern.test(ua)) {
      return { category: "blocked_training_bot", matchedBot: bot.name };
    }
  }
  return { category: "human_or_client" };
}

export function normalizeApiPath(rawUrl: string): string {
  const pathOnly = rawUrl.split("?")[0] || "/";
  if (pathOnly.length > 1 && pathOnly.endsWith("/")) {
    return pathOnly.slice(0, -1);
  }
  return pathOnly;
}

export function getClientIp(req: IncomingMessage): string {
  const cfConnectingIp = req.headers["cf-connecting-ip"];
  if (typeof cfConnectingIp === "string" && cfConnectingIp.trim().length > 0) {
    return cfConnectingIp.trim();
  }
  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim().length > 0) {
    return realIp.trim();
  }
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim().length > 0) {
    return xff.split(",")[0].trim();
  }
  if (Array.isArray(xff) && xff[0]) {
    return xff[0].split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const MAX_BUCKETS = 5000;
const rateLimitStore = new Map<string, RateBucket>();

function pruneExpiredBuckets(now: number) {
  if (rateLimitStore.size < MAX_BUCKETS) return;
  for (const [k, v] of rateLimitStore.entries()) {
    if (v.resetAt <= now) {
      rateLimitStore.delete(k);
    }
  }
  // If still full, evict oldest entries (FIFO insertion order)
  while (rateLimitStore.size >= MAX_BUCKETS) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (!oldestKey) break;
    rateLimitStore.delete(oldestKey);
  }
}

export function consumeRateLimit(
  bucketKey: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const existing = rateLimitStore.get(bucketKey);

  if (!existing || existing.resetAt <= now) {
    pruneExpiredBuckets(now);
    rateLimitStore.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - 1),
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  existing.count += 1;
  const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  if (existing.count > maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    retryAfterSeconds,
  };
}

interface RateTier {
  tier: string;
  maxRequests: number;
  windowMs: number;
}

function getApiRateTier(pathname: string): RateTier | null {
  // Expensive Gemini AI generation endpoints — protect quota from abuse while
  // staying comfortable for genuine shoppers designing rooms
  if (
    pathname === "/api/chat" ||
    pathname === "/api/palette" ||
    pathname === "/api/ai/paint-consultant" ||
    pathname === "/api/visualizer/detect-surfaces"
  ) {
    return { tier: "ai", maxRequests: 30, windowMs: 5 * 60 * 1000 };
  }

  // CRM / Email notification dispatch — protect Resend quota from form spam
  if (pathname === "/api/notify") {
    return { tier: "notify", maxRequests: 15, windowMs: 10 * 60 * 1000 };
  }

  // Admin email log viewer
  if (pathname === "/api/logs/emails") {
    return { tier: "admin_logs", maxRequests: 30, windowMs: 5 * 60 * 1000 };
  }

  // Payment / checkout / transaction endpoints — generous safety cap only
  if (pathname.startsWith("/api/transaction/")) {
    return { tier: "transaction", maxRequests: 40, windowMs: 10 * 60 * 1000 };
  }

  // Delivery / shipping / autocomplete / colormind — very generous for typing & browsing
  if (
    pathname.startsWith("/api/delivery/") ||
    pathname.startsWith("/api/shipping/") ||
    pathname === "/api/colormind"
  ) {
    return { tier: "delivery", maxRequests: 120, windowMs: 5 * 60 * 1000 };
  }

  // Public cached news feed
  if (pathname === "/api/news") {
    return { tier: "news", maxRequests: 60, windowMs: 5 * 60 * 1000 };
  }

  return null;
}

function writeLightweightJson(
  res: ServerResponse,
  statusCode: number,
  body: Record<string, unknown>,
  extraHeaders: Record<string, string> = {}
) {
  const payload = JSON.stringify(body);
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(payload);
}

/**
 * Fast-path guard for Vercel's api/index.ts BEFORE Express or heavy SDKs run.
 * Returns `true` if it already ended the response (unknown route or blocked bot).
 */
export function handleApiFastPathGuard(
  req: IncomingMessage,
  res: ServerResponse,
  normalizedPath: string
): boolean {
  const method = (req.method || "GET").toUpperCase();
  const ua = typeof req.headers["user-agent"] === "string" ? req.headers["user-agent"] : "";
  const bot = classifyUserAgent(ua);

  // 1. Block known bulk training scrapers on all /api/* paths immediately.
  //    CRITICAL: Never allow shared/CDN caching of bot-classified 403 responses.
  if (bot.category === "blocked_training_bot") {
    writeLightweightJson(
      res,
      403,
      { error: "Automated crawler access to API endpoints is not permitted" },
      { "Cache-Control": "private, no-store" }
    );
    return true;
  }

  // 2. Ask ShapBot to back off from /api/* endpoints (ShapBot honors 429 + Retry-After).
  //    CRITICAL: Keep private, no-store so no shared cache ever serves 429 to customers.
  if (bot.category === "controlled_bot") {
    writeLightweightJson(
      res,
      429,
      { error: "API endpoints are not intended for automated crawling" },
      {
        "Retry-After": "600",
        "Cache-Control": "private, no-store",
      }
    );
    return true;
  }

  // 3. Reject unknown /api/* routes immediately without booting Express or parsing JSON
  const allowedMethods = KNOWN_API_ROUTES.get(normalizedPath);
  if (!allowedMethods) {
    const cacheHeader =
      method === "GET" || method === "HEAD"
        ? "public, max-age=300, s-maxage=600, stale-while-revalidate=3600"
        : "private, no-store";
    writeLightweightJson(
      res,
      404,
      {
        error: "API route not found",
        method,
        path: normalizedPath.slice(0, 120),
      },
      { "Cache-Control": cacheHeader }
    );
    return true;
  }

  // 4. Handle OPTIONS preflight cleanly on known routes without booting Express
  const allowHeader = [...allowedMethods, "OPTIONS"].join(", ");
  if (method === "OPTIONS") {
    res.statusCode = 204;
    res.setHeader("Allow", allowHeader);
    res.setHeader("Access-Control-Allow-Methods", allowHeader);
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    res.end();
    return true;
  }

  // 5. Enforce exact HTTP method validation before booting Express (allow HEAD for GET routes)
  const isMethodAllowed =
    allowedMethods.has(method) || (method === "HEAD" && allowedMethods.has("GET"));
  if (!isMethodAllowed) {
    writeLightweightJson(
      res,
      405,
      {
        error: "Method not allowed",
        method,
        path: normalizedPath.slice(0, 120),
        allowedMethods: [...allowedMethods],
      },
      {
        Allow: allowHeader,
        "Cache-Control": "private, no-store",
      }
    );
    return true;
  }

  return false;
}

/**
 * Lightweight genuine HTTP 404 handler for invalid non-API routes rewritten to api/index.ts
 * (such as legacy/bot-invented numeric paths like /blog/1, /blog/2, /blog/3 on Vercel).
 * Executes without loading Express or heavy SDKs, and never caches bot-classified responses.
 */
export function handleNotFoundPageRequest(
  req: IncomingMessage,
  res: ServerResponse,
  requestedPath: string
): void {
  const ua = typeof req.headers["user-agent"] === "string" ? req.headers["user-agent"] : "";
  const bot = classifyUserAgent(ua);
  const safePath = requestedPath.replace(/[<>"'&]/g, "").slice(0, 120);

  if (bot.category === "blocked_training_bot") {
    res.statusCode = 403;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    res.setHeader("Cache-Control", "private, no-store");
    res.end("Access denied for automated training crawler.");
    return;
  }

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>404 - Page Not Found | Rainbow Paints &amp; Hardwares</title>
  <meta name="robots" content="noindex, nofollow" />
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 3rem 1.5rem; background: #faf9f6; color: #18181b; text-align: center; }
    main { max-width: 520px; margin: 4rem auto; background: #fff; border: 1px solid #e4e4e7; border-radius: 16px; padding: 2.5rem 2rem; }
    h1 { font-size: 1.75rem; margin: 0 0 0.75rem; }
    p { color: #52525b; line-height: 1.6; margin: 0 0 1.5rem; }
    a { display: inline-block; margin: 0.25rem 0.5rem; padding: 0.65rem 1.25rem; border-radius: 999px; text-decoration: none; font-weight: 600; font-size: 0.9rem; }
    .primary { background: #18181b; color: #fff; }
    .secondary { border: 1px solid #d4d4d8; color: #18181b; }
  </style>
</head>
<body>
  <main>
    <h1>404 &mdash; Page Not Found</h1>
    <p>The page <code>${safePath}</code> does not exist on Rainbow Paints &amp; Hardwares.</p>
    <a class="primary" href="/blog">Browse Painting Blog</a>
    <a class="secondary" href="/">Go to Homepage</a>
  </main>
</body>
</html>`;

  res.statusCode = 404;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("Cache-Control", "private, no-store");
  if ((req.method || "GET").toUpperCase() === "HEAD") {
    res.end();
    return;
  }
  res.end(html);
}

/**
 * Express middleware mounted on `/api` in server/apiApp.ts.
 * Applies bot enforcement, unknown-route fast exit, X-Robots-Tag, and surgical per-route rate limiting.
 */
export function apiSecurityMiddleware(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  res.setHeader("X-Robots-Tag", "noindex, nofollow");

  const fullPath = normalizeApiPath(req.originalUrl || req.url || "/api");

  // Run fast-path bot & unknown-route checks (covers local Node.js server.ts too)
  if (handleApiFastPathGuard(req, res, fullPath)) {
    return;
  }

  // Allow CORS preflight untouched
  if (req.method === "OPTIONS") {
    return next();
  }

  // Apply per-tier rate limiting (never triggers for normal human browsing/checkout)
  const tier = getApiRateTier(fullPath);
  if (tier) {
    const ip = getClientIp(req);
    const result = consumeRateLimit(`api:${tier.tier}:${ip}`, tier.maxRequests, tier.windowMs);
    res.setHeader("X-RateLimit-Limit", String(tier.maxRequests));
    res.setHeader("X-RateLimit-Remaining", String(result.remaining));

    if (!result.allowed) {
      res.setHeader("Retry-After", String(result.retryAfterSeconds));
      return res.status(429).json({
        error: "Too many requests. Please try again shortly.",
        retryAfterSeconds: result.retryAfterSeconds,
      });
    }
  }

  return next();
}

/**
 * Express middleware for non-API HTML/SSR requests (used in server.ts for Node.js hosting).
 * - Preserves Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot completely.
 * - Controls ShapBot rate (10 req / 60s with 429 Retry-After, which ShapBot honors).
 * - Blocks GPTBot and bulk training scrapers with lightweight 403.
 */
export function pageBotProtectionMiddleware(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  const pathOnly = (req.path || "/").toLowerCase();

  // Always let robots.txt, sitemap.xml, feed.xml, manifests, and static assets pass through cleanly
  if (
    pathOnly === "/robots.txt" ||
    pathOnly === "/sitemap.xml" ||
    pathOnly === "/feed.xml" ||
    pathOnly === "/site.webmanifest" ||
    pathOnly.startsWith("/api") ||
    pathOnly.startsWith("/assets/") ||
    /\.(js|css|webp|avif|png|jpg|jpeg|svg|ico|woff2?|ttf|webmanifest)$/i.test(pathOnly)
  ) {
    return next();
  }

  const bot = classifyUserAgent(req.headers["user-agent"]);

  if (bot.category === "blocked_training_bot") {
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    res.setHeader("Cache-Control", "private, no-store");
    return res.status(403).type("text/plain").send("Access denied for automated training crawler.");
  }

  if (bot.category === "controlled_bot") {
    const ip = getClientIp(req);
    // Allow ShapBot at a controlled pace: max 10 page requests per 60s per IP
    const limit = consumeRateLimit(`bot:${bot.matchedBot}:${ip}`, 10, 60 * 1000);
    if (!limit.allowed) {
      res.setHeader("Retry-After", String(limit.retryAfterSeconds));
      res.setHeader("Cache-Control", "private, no-store");
      return res.status(429).type("text/plain").send("Crawl rate limit exceeded. Please retry later.");
    }
  }

  return next();
}
