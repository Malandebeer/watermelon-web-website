import handler from "vinext/server/app-router-entry";
import { withByteRange } from "./lib/range-response";
declare const __FOOTER_VIDEO_BYTES__: number;

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    if (url.hostname === "watermelon-web.com") {
      url.hostname = "www.watermelon-web.com";
      return Response.redirect(url, 308);
    }
    if (url.pathname === "/art/footer-video.5a6f80759c7b.mp4" && ["GET", "HEAD"].includes(request.method)) {
      return withByteRange(request, await env.ASSETS.fetch(request), __FOOTER_VIDEO_BYTES__);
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
