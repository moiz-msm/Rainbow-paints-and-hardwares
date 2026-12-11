import type { IncomingMessage, ServerResponse } from "http";
import app from "../server/apiApp.js";

/**
 * Vercel Serverless Function entry point for all /api/* requests.
 * Reuses the single shared Express API app without duplicating initialization,
 * and safely restores the original /api/<path> when Vercel rewrites requests
 * to /api/index.
 */
export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.url) {
    try {
      const parsed = new URL(req.url, "http://localhost");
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

  return app(req as any, res as any);
}
