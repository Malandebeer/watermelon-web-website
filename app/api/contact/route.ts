import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  business?: string;
  projectType?: string;
  message?: string;
  company?: string;
};

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char] ?? char;
  });
}

function multilineToHtml(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function getClientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  rateLimitStore.set(ip, entry);
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { message: "Too many enquiries in a short period. Please try again later or use WhatsApp." },
      { status: 429 },
    );
  }

  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { message: "Please send valid contact details." },
      { status: 400 },
    );
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json(
      { message: "Please send valid contact details." },
      { status: 400 },
    );
  }

  if (getString(payload.company)) {
    return NextResponse.json(
      {
        message:
          "Thanks. Your enquiry has been received and I'll reply within one business day.",
      },
      { status: 202 },
    );
  }

  const name = getString(payload.name);
  const email = getString(payload.email);
  const business = getString(payload.business);
  const projectType = getString(payload.projectType);
  const message = getString(payload.message);

  if (!name || !email || !message) {
    return NextResponse.json(
      { message: "Name, email and project details are required." },
      { status: 400 },
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { message: "Please use a valid email address." },
      { status: 400 },
    );
  }

  const recipient = process.env.CONTACT_EMAIL;
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!recipient || !resendApiKey) {
    console.info("Watermelon contact enquiry received", {
      name,
      email,
      business,
      projectType,
      message,
    });

    return NextResponse.json(
      {
        message:
          "Thanks. Your enquiry has been received and I'll reply within one business day.",
      },
      { status: 202 },
    );
  }

  const html = `
    <h1>New Watermelon enquiry</h1>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Business:</strong> ${escapeHtml(business || "Not provided")}</p>
    <p><strong>Project type:</strong> ${escapeHtml(projectType || "Not provided")}</p>
    <p><strong>Message:</strong></p>
    <p>${multilineToHtml(message)}</p>
  `;

  let response: Response;

  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Watermelon <onboarding@resend.dev>",
        to: recipient,
        reply_to: email,
        subject: `New enquiry from ${name.slice(0, 80)}`,
        html,
      }),
    });
  } catch (error) {
    console.error("Watermelon contact email request failed", error);

    return NextResponse.json(
      {
        message: "Something went wrong while sending your enquiry. Please try WhatsApp or email directly.",
      },
      { status: 502 },
    );
  }

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Watermelon contact email rejected", {
      status: response.status,
      errorText,
    });

    return NextResponse.json(
      {
        message: "Something went wrong while sending your enquiry. Please try WhatsApp or email directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    message: "Thanks. Your enquiry has been sent successfully.",
  });
}