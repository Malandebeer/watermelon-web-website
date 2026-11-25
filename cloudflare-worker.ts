import handler from "vinext/server/app-router-entry";
import { withByteRange } from "./lib/range-response";
declare const __FOOTER_VIDEO_BYTES__: Record<string, number>;

/**
 * Resized images are cached at the edge, so only the first visitor to ask for a
 * size and format waits for the Images binding to transform it.
 */
async function cachedImage(request: Request, url: URL, env: Env, ctx: ExecutionContext) {
  const accept = request.headers.get("Accept") ?? "";
  const format = accept.includes("image/avif") ? "avif" : accept.includes("image/webp") ? "webp" : "original";
  const key = new URL(url);
  key.searchParams.set("_format", format);
  const cache = (caches as unknown as { default: Cache }).default;
  const hit = await cache.match(key.toString());
  if (hit) return hit;
  const response = await handler.fetch(request, env, ctx);
  if (response.ok) {
    const stored = new Response(response.body, response);
    stored.headers.set("Cache-Control", "public, max-age=31536000, immutable");
    stored.headers.append("Vary", "Accept");
    ctx.waitUntil(cache.put(key.toString(), stored.clone()));
    return stored;
  }
  return response;
}

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    if (url.hostname === "watermelon-web.com") {
      url.hostname = "www.watermelon-web.com";
      return Response.redirect(url, 308);
    }
    const videoBytes = Object.hasOwn(__FOOTER_VIDEO_BYTES__, url.pathname) ? __FOOTER_VIDEO_BYTES__[url.pathname] : undefined;
    if (videoBytes !== undefined && ["GET", "HEAD"].includes(request.method)) {
      return withByteRange(request, await env.ASSETS.fetch(request), videoBytes);
    }
    if (url.pathname === "/_next/image" && request.method === "GET") {
      return cachedImage(request, url, env, ctx);
    }
    const response = await handler.fetch(request, env, ctx);
    if (url.hostname === "www.watermelon-web.com" && response.headers.get("Content-Type")?.includes("text/html")) {
      return new HTMLRewriter().on("body", { element(element) {
        element.append('<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"d5640bd912774eb3897db83e52c5f27d"}\'></script>', { html: true });
      } }).transform(response);
    }
    return response;
  },
};
export default worker;
