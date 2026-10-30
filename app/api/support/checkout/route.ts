import { NextResponse } from "next/server";
import {
  getRateFromZar,
  localToZar,
  SUPPORT_MAX_ZAR,
  SUPPORT_MIN_ZAR,
} from "@/lib/currency";
import {
  buildPayfastAutoSubmitHtml,
  buildPayfastCheckoutFields,
  buildPaymentLinkUrl,
  getPayfastConfig,
  getSiteOrigin,
} from "@/lib/payfast";

type CheckoutBody = {
  amount?: number | string;
  currency?: string;
  email?: string;
  name?: string;
};

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function getNumber(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return NaN;
}

function requestOrigin(request: Request) {
  const url = new URL(request.url);
  // Prefer public production URL for PayFast return redirects (they must be public HTTPS).
  // Localhost return URLs only work if PayFast can reach them — use env override for real domain.
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || url.host;
  const proto = request.headers.get("x-forwarded-proto") || url.protocol.replace(":", "");
  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");

  if (isLocal) {
    // Keep production return/cancel/notify URLs so paid users always land on the live site.
    return getSiteOrigin();
  }

  return `${proto}://${host}`.replace(/\/$/, "");
}

async function parseBody(request: Request): Promise<CheckoutBody> {
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return (await request.json()) as CheckoutBody;
  }

  if (
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data")
  ) {
    const form = await request.formData();
    return {
      amount: getString(form.get("amount")) || undefined,
      currency: getString(form.get("currency")) || undefined,
      email: getString(form.get("email")) || undefined,
      name: getString(form.get("name")) || undefined,
    };
  }

  // Fallback: try JSON, then empty.
  try {
    return (await request.json()) as CheckoutBody;
  } catch {
    return {};
  }
}

function wantsHtml(request: Request, bodyHint?: CheckoutBody) {
  const accept = request.headers.get("accept") || "";
  const contentType = request.headers.get("content-type") || "";
  if (accept.includes("text/html") && !accept.includes("application/json")) return true;
  if (contentType.includes("application/x-www-form-urlencoded")) return true;
  if (contentType.includes("multipart/form-data")) return true;
  // Explicit flag from client form
  if (bodyHint && (bodyHint as { html?: string }).html === "1") return true;
  return false;
}

export async function POST(request: Request) {
  const config = getPayfastConfig();

  if (!config.isConfigured) {
    return NextResponse.json(
      {
        message:
          "Support payments are not configured yet. Please set PayFast credentials on the server.",
      },
      { status: 503 },
    );
  }

  let body: CheckoutBody;

  try {
    body = await parseBody(request);
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const amountLocal = getNumber(body.amount);
  const currency = (getString(body.currency) || "ZAR").toUpperCase();
  const email = getString(body.email);
  const name = getString(body.name);
  const asHtml = wantsHtml(request, body);

  if (!Number.isFinite(amountLocal) || amountLocal <= 0) {
    const message = "Please enter a valid amount.";
    if (asHtml) {
      return new NextResponse(errorPage(message), {
        status: 400,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }
    return NextResponse.json({ message }, { status: 400 });
  }

  const rateFromZar = await getRateFromZar(currency);
  const amountZar = localToZar(amountLocal, rateFromZar);

  if (amountZar < SUPPORT_MIN_ZAR) {
    const message = `Minimum support amount is about R${SUPPORT_MIN_ZAR}.`;
    if (asHtml) {
      return new NextResponse(errorPage(message), {
        status: 400,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }
    return NextResponse.json({ message }, { status: 400 });
  }

  if (amountZar > SUPPORT_MAX_ZAR) {
    const message = `Maximum support amount is R${SUPPORT_MAX_ZAR.toLocaleString("en-ZA")}.`;
    if (asHtml) {
      return new NextResponse(errorPage(message), {
        status: 400,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }
    return NextResponse.json({ message }, { status: 400 });
  }

  const mPaymentId = `support-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const siteOrigin = requestOrigin(request);

  if (config.merchantId && config.merchantKey) {
    try {
      const checkout = buildPayfastCheckoutFields({
        amountZar,
        itemName: "Support Watermelon Web",
        itemDescription: "Optional contribution to Watermelon Web",
        mPaymentId,
        emailAddress: email || undefined,
        nameFirst: name || undefined,
        siteOrigin,
      });

      if (asHtml) {
        return new NextResponse(
          buildPayfastAutoSubmitHtml(checkout.action, checkout.fields),
          {
            status: 200,
            headers: {
              "Content-Type": "text/html; charset=utf-8",
              "Cache-Control": "no-store",
            },
          },
        );
      }

      return NextResponse.json({
        mode: "form" as const,
        action: checkout.action,
        fields: checkout.fields,
        amountZar: Number(amountZar.toFixed(2)),
        returnUrl: checkout.returnUrl,
      });
    } catch (error) {
      console.error("PayFast checkout build failed", error);
      const message = "Could not start PayFast checkout. Please try again later.";
      if (asHtml) {
        return new NextResponse(errorPage(message), {
          status: 500,
          headers: { "Content-Type": "text/html; charset=utf-8" },
        });
      }
      return NextResponse.json({ message }, { status: 500 });
    }
  }

  if (config.paymentLink) {
    const url = buildPaymentLinkUrl(amountZar, config.paymentLink);
    if (asHtml) {
      return NextResponse.redirect(url, 303);
    }
    return NextResponse.json({
      mode: "redirect" as const,
      url,
      amountZar: Number(amountZar.toFixed(2)),
    });
  }

  return NextResponse.json({ message: "PayFast is not configured." }, { status: 503 });
}

function errorPage(message: string) {
  const safe = message
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Payment didn’t start · Watermelon Web</title>
  <style>
    body { margin:0; background:#f7f7f2; color:#202b25; font:1.0625rem/1.65 system-ui,sans-serif; }
    main { max-width:38rem; margin:10vh auto; padding:24px; }
    h1 { font:400 clamp(2.5rem,7vw,4rem)/1.08 Georgia,serif; }
    a { display:inline-flex; align-items:center; min-height:44px; color:#183c31; text-underline-offset:4px; }
    a:focus-visible { outline:2px solid #b84352; outline-offset:4px; }
  </style>
</head>
<body>
  <main>
    <h1>Payment didn’t start.</h1>
    <p>${safe}</p>
    <p>Nothing was charged.</p>
    <a href="/support">Back to the support page</a>
  </main>
</body>
</html>`;
}
