import { randomUUID } from "node:crypto";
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

  if (
    isRateLimited("project-enquiry", clientIp, {
      windowMs: RATE_LIMIT_WINDOW_MS,
      max: RATE_LIMIT_MAX_REQUESTS,
    })
  ) {
    return NextResponse.json(
      {
        message:
          "Too many enquiries in a short period. Please try again later or email me directly.",
      },
      { status: 429 },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Please send a valid project brief." },
      { status: 400 },
    );
  }

  const parsed = parseProjectEnquiryPayload(payload);

  if (!parsed.ok) {
    return NextResponse.json(
      { message: parsed.message, field: parsed.field },
      { status: 400 },
    );
  }

  if (parsed.honeypot) {
    return NextResponse.json({ message: THANKS_MESSAGE }, { status: 202 });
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
      return NextResponse.json({ message: THANKS_MESSAGE, id: enquiry.id }, { status: 202 });
    }

    console.error("Watermelon project enquiry blocked: Resend is not configured in production");
    return NextResponse.json(
      {
        message:
          "Something went wrong while sending your enquiry. Please email me directly.",
      },
      { status: 503 },
    );
  }

  if (!result.ok) {
    return NextResponse.json(
      {
        message:
          "Something went wrong while sending your enquiry. Please email me directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    message: THANKS_MESSAGE,
    id: enquiry.id,
  });
}
