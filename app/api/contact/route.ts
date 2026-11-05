import { siteContent } from "@/data/site";
import { env } from "cloudflare:workers";
import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { sendProjectEnquiryEmails } from "@/lib/email/send-project-enquiry";
import { parseProjectEnquiryPayload } from "@/lib/project-enquiry";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const THANKS_MESSAGE =
  "Thanks. Your project brief has been received. I’ll reply in the coming days.";

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const contentType = request.headers.get("content-type") ?? "";
  const nativeForm = contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data");
  function respond(body: { message: string; field?: string; id?: string }, init: { status: number } = { status: 200 }) {
    if (!nativeForm) return NextResponse.json(body, init);
    if (init.status < 400) return NextResponse.redirect(new URL("/project-submitted", request.url), 303);
    return new NextResponse(contactErrorPage(body.message), {
      status: init.status,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  if (
    isRateLimited("project-enquiry", clientIp, {
      windowMs: RATE_LIMIT_WINDOW_MS,
      max: RATE_LIMIT_MAX_REQUESTS,
    })
  ) {
    return respond(
      {
        message:
          "Too many enquiries in a short period. Please try again later or email me directly.",
      },
      { status: 429 },
    );
  }

  let payload: unknown;

  try {
    payload = nativeForm ? Object.fromEntries(await request.formData()) : await request.json();
  } catch {
    return respond(
      { message: "Please send a valid project brief." },
      { status: 400 },
    );
  }

  const parsed = parseProjectEnquiryPayload(payload);

  if (!parsed.ok) {
    return respond(
      { message: parsed.message, field: parsed.field },
      { status: 400 },
    );
  }

  if (parsed.honeypot) {
    return respond({ message: THANKS_MESSAGE }, { status: 202 });
  }

  // Prevent bursts targeting a recipient across Worker isolates in the same
  // Cloudflare location. Hash the address to avoid putting the raw email in the limiter key.
  if (env.CONFIRMATION_LIMITER) {
    const key = createHash("sha256").update(parsed.data.email).digest("hex");
    const { success } = await env.CONFIRMATION_LIMITER.limit({ key });
    if (!success) {
      return respond({ message: "Several confirmations were requested for this email address. Please wait a minute, or email me directly." }, { status: 429 });
    }
  }

  const enquiry = {
    id: randomUUID(),
    submittedAt: new Date().toISOString(),
    ...parsed.data,
  };

  const result = await sendProjectEnquiryEmails(enquiry);

  if (!result.ok && result.reason === "not_configured") {
    // Local / preview without keys: accept the brief so UI can be tested.
    if (process.env.NODE_ENV !== "production") {
      return respond({ message: THANKS_MESSAGE, id: enquiry.id }, { status: 202 });
    }

    console.error("Watermelon project enquiry blocked: Cloudflare EMAIL binding is not configured in production");
    return respond(
      {
        message:
          "Something went wrong while sending your enquiry. Please email me directly.",
      },
      { status: 503 },
    );
  }

  if (!result.ok) {
    return respond(
      {
        message:
          "Something went wrong while sending your enquiry. Please email me directly.",
      },
      { status: 502 },
    );
  }

  return respond({
    message: THANKS_MESSAGE,
    id: enquiry.id,
  });
}

/** Useful error recovery for native form submissions, with no input in the URL. */
function contactErrorPage(message: string) {
  const escape = (value: string) => value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
  return `<!doctype html>
<html lang="en-ZA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Check your project brief | Watermelon Web</title>
<style>@font-face{font-family:GeistSerifTriangle;src:url(/fonts/GeistSerif-Triangle.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}body{margin:0;background:#f7f7f2;color:#202b25;font:1.0625rem/1.65 system-ui,sans-serif}main{max-width:38rem;margin:10vh auto;padding:24px}h1{font:400 clamp(2.5rem,7vw,4rem)/1.08 GeistSerifTriangle,Georgia,serif;font-synthesis:none}a{display:inline-flex;align-items:center;min-height:44px;color:#183c31;text-underline-offset:4px}a:focus-visible{outline:2px solid #b84352;outline-offset:4px}nav{display:flex;flex-wrap:wrap;gap:24px}</style></head>
<body><main><h1>Check your project brief.</h1><p>${escape(message)}</p>
<p>Use your browser’s Back button to return to your brief and correct it, or email me directly.</p>
<nav aria-label="Next steps"><a href="/start-project">Start a new brief</a><a href="${escape(siteContent.contact.emailHref)}">Email me</a></nav></main></body></html>`;
}
