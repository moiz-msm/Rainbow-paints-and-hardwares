import type { IncomingMessage, ServerResponse } from "http";
import {
  handleApiFastPathGuard,
  handleNotFoundPageRequest,
  normalizeApiPath,
} from "../server/botProtection.js";

let cachedAppPromise: Promise<any> | null = null;

async function getApiApp() {
  if (!cachedAppPromise) {
    cachedAppPromise = import("../server/apiApp.js").then((m) => m.default || m.app);
  }
  return cachedAppPromise;
}

/**
 * Vercel Serverless Function entry point for all /api/* requests and rewritten 404 paths.
 * 1. Handles rewritten invalid numeric routes (e.g. /blog/1, /blog/2, /blog/3) with genuine HTTP 404.
 * 2. Restores the original /api/<path> when Vercel rewrites requests to /api/index.
 * 3. Fast-path validates bot policy, allowlisted paths, OPTIONS, and HTTP methods BEFORE
 *    loading Express, Gemini SDK, or parsing JSON bodies.
 * 4. Lazily loads and reuses the single shared Express API app for legitimate API routes.
 */
export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.url) {
    try {
      const parsed = new URL(req.url, "http://localhost");
      const notFoundPath = parsed.searchParams.get("__not_found_path");
      if (notFoundPath !== null) {
        const cleanNotFoundPath = notFoundPath.startsWith("/") ? notFoundPath : `/${notFoundPath}`;
        handleNotFoundPageRequest(req, res, cleanNotFoundPath);
        return;
      }

      const apiPath = parsed.searchParams.get("__api_path");

      if (apiPath !== null) {
        parsed.searchParams.delete("__api_path");
        const remainingQuery = parsed.searchParams.toString();
        const querySuffix = remainingQuery ? `?${remainingQuery}` : "";

        if (
          parsed.pathname === "/api/index" ||
          parsed.pathname === "/api" ||
          parsed.pathname === "/"
        ) {
          const normalizedSegment = apiPath.replace(/^\/+/, "");
          const candidatePath = new URL(
            normalizedSegment ? `/api/${normalizedSegment}` : "/api",
            "http://localhost"
          ).pathname;
          const restoredPath =
            candidatePath === "/api" || candidatePath.startsWith("/api/")
              ? candidatePath
              : "/api";
          req.url = `${restoredPath}${querySuffix}`;
        } else {
          // Vercel preserved the original /api/... pathname; strip internal rewrite param only
          req.url = `${parsed.pathname}${querySuffix}`;
        }
      }
    } catch {
      // Fall through with original req.url if URL parsing fails
    }
  }

  const normalizedPath = normalizeApiPath(req.url || "/api");
  if (handleApiFastPathGuard(req, res, normalizedPath)) {
    return;
  }

  const app = await getApiApp();
  return app(req as any, res as any);
}
