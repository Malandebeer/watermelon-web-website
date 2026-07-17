import { createHash } from "node:crypto";
import { siteContent } from "@/data/site";

export type PayfastFieldMap = Record<string, string>;

export type PayfastCheckoutInput = {
  amountZar: number;
  itemName?: string;
  itemDescription?: string;
  mPaymentId?: string;
  emailAddress?: string;
  nameFirst?: string;
  /** Absolute origin override (e.g. http://localhost:3000 in dev). */
  siteOrigin?: string;
};

/** PayFast attribute order for form posts and signature strings. */
const FIELD_ORDER = [
  "merchant_id",
  "merchant_key",
  "return_url",
  "cancel_url",
  "notify_url",
  "name_first",
  "name_last",
  "email_address",
  "cell_number",
  "m_payment_id",
  "amount",
  "item_name",
  "item_description",
  "custom_int1",
  "custom_int2",
  "custom_int3",
  "custom_int4",
  "custom_int5",
  "custom_str1",
  "custom_str2",
  "custom_str3",
  "custom_str4",
  "custom_str5",
  "email_confirmation",
  "confirmation_address",
  "payment_method",
] as const;

function env(name: string) {
  return process.env[name]?.trim() || "";
}

export function getSiteOrigin(override?: string) {
  if (override?.startsWith("http")) {
    return override.replace(/\/$/, "");
  }

  const fromEnv =
    env("NEXT_PUBLIC_SITE_URL") ||
    env("SITE_URL") ||
    siteContent.seo.siteUrl;

  return fromEnv.replace(/\/$/, "");
}

export function getPayfastConfig() {
  const merchantId = env("PAYFAST_MERCHANT_ID");
  const merchantKey = env("PAYFAST_MERCHANT_KEY");
  const passphrase = env("PAYFAST_PASSPHRASE");
  const sandbox = env("PAYFAST_SANDBOX") === "true" || env("PAYFAST_SANDBOX") === "1";
  const paymentLink = env("PAYFAST_PAYMENT_LINK") || env("NEXT_PUBLIC_PAYFAST_PAYMENT_LINK");

  return {
    merchantId,
    merchantKey,
    passphrase,
    sandbox,
    paymentLink,
    isConfigured: Boolean(merchantId && merchantKey) || Boolean(paymentLink),
    processUrl: sandbox
      ? "https://sandbox.payfast.co.za/eng/process"
      : "https://www.payfast.co.za/eng/process",
  };
}

/** PHP-style urlencode used by PayFast (spaces as +, uppercase hex). */
function payfastEncode(value: string) {
  return encodeURIComponent(value.trim())
    .replace(/%20/g, "+")
    .replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`)
    .replace(/%[a-f0-9]{2}/gi, (match) => match.toUpperCase());
}

/**
 * PayFast signature from non-blank fields in attribute order.
 * Required when a passphrase is enabled on the merchant account.
 * @see https://developers.payfast.co.za/docs#step_2_signature
 */
export function generatePayfastSignature(data: PayfastFieldMap, passphrase = ""): string {
  const pairs: string[] = [];

  for (const key of FIELD_ORDER) {
    const value = data[key];
    if (value === undefined || value === null || value === "") continue;
    pairs.push(`${key}=${payfastEncode(String(value))}`);
  }

  const known = new Set<string>(FIELD_ORDER);
  for (const key of Object.keys(data).sort()) {
    if (known.has(key) || key === "signature") continue;
    const value = data[key];
    if (value === undefined || value === null || value === "") continue;
    pairs.push(`${key}=${payfastEncode(String(value))}`);
  }

  let paramString = pairs.join("&");
  if (passphrase) {
    paramString += `&passphrase=${payfastEncode(passphrase)}`;
  }

  return createHash("md5").update(paramString).digest("hex");
}

export function formatPayfastAmount(amountZar: number): string {
  return amountZar.toFixed(2);
}

function orderedFields(data: PayfastFieldMap): PayfastFieldMap {
  const ordered: PayfastFieldMap = {};
  for (const key of FIELD_ORDER) {
    if (data[key]) ordered[key] = data[key];
  }
  for (const [key, value] of Object.entries(data)) {
    if (key === "signature" || ordered[key] || !value) continue;
    ordered[key] = value;
  }
  if (data.signature) ordered.signature = data.signature;
  return ordered;
}

export function buildPayfastCheckoutFields(input: PayfastCheckoutInput): {
  action: string;
  fields: PayfastFieldMap;
  returnUrl: string;
  cancelUrl: string;
} {
  const config = getPayfastConfig();

  if (!config.merchantId || !config.merchantKey) {
    throw new Error("PayFast merchant credentials are not configured.");
  }

  const siteOrigin = getSiteOrigin(input.siteOrigin);
  const paymentId = (input.mPaymentId || `support-${Date.now()}`).slice(0, 100);
  const amount = formatPayfastAmount(input.amountZar);

  // Absolute HTTPS URLs so PayFast can redirect the browser after payment.
  const returnUrl = `${siteOrigin}/support/thanks?ref=${encodeURIComponent(paymentId)}&status=success`;
  const cancelUrl = `${siteOrigin}/support?cancelled=1&ref=${encodeURIComponent(paymentId)}`;
  const notifyUrl = env("PAYFAST_NOTIFY_URL") || `${siteOrigin}/api/support/notify`;

  const fields: PayfastFieldMap = {
    merchant_id: config.merchantId,
    merchant_key: config.merchantKey,
    return_url: returnUrl,
    cancel_url: cancelUrl,
    notify_url: notifyUrl,
    amount,
    item_name: (input.itemName || "Support Watermelon Web").slice(0, 100),
    m_payment_id: paymentId,
    custom_str1: "support",
    email_confirmation: "1",
  };

  if (input.itemDescription) {
    fields.item_description = input.itemDescription.slice(0, 255);
  }

  if (input.emailAddress) {
    fields.email_address = input.emailAddress;
    fields.confirmation_address = input.emailAddress;
  }

  if (input.nameFirst) {
    fields.name_first = input.nameFirst.slice(0, 100);
  }

  // Only attach a signature when a passphrase is configured.
  // Accounts without a passphrase accept unsigned posts; a wrong signature fails hard.
  if (config.passphrase) {
    fields.signature = generatePayfastSignature(fields, config.passphrase);
  }

  return {
    action: config.processUrl,
    fields: orderedFields(fields),
    returnUrl,
    cancelUrl,
  };
}

/** HTML page that immediately POSTs the buyer to PayFast (most reliable handoff). */
export function buildPayfastAutoSubmitHtml(action: string, fields: PayfastFieldMap): string {
  const inputs = Object.entries(fields)
    .map(
      ([name, value]) =>
        `<input type="hidden" name="${escapeHtml(name)}" value="${escapeHtml(value)}" />`,
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex" />
  <title>Redirecting to PayFast…</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center;
      font-family: "Avenir Next", Avenir, Helvetica, Arial, sans-serif;
      background: #f8f7f1; color: #17392e; }
    .card { text-align: center; padding: 2rem; max-width: 28rem; }
    p { color: #50685d; line-height: 1.5; }
    .spin { width: 28px; height: 28px; margin: 0 auto 1rem; border: 3px solid #dce9dc;
      border-top-color: #f17969; border-radius: 50%; animation: s 0.8s linear infinite; }
    @keyframes s { to { transform: rotate(360deg); } }
    noscript button { margin-top: 1rem; padding: 0.75rem 1.25rem; border: 0; border-radius: 999px;
      background: #17392e; color: #f7f4ed; font-weight: 700; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <div class="spin" aria-hidden="true"></div>
    <h1 style="font-size:1.25rem;font-weight:700;margin:0 0 0.5rem">Taking you to secure checkout</h1>
    <p>You are being redirected to PayFast to complete your support payment. This only takes a moment.</p>
    <form id="payfast" action="${escapeHtml(action)}" method="post" accept-charset="utf-8">
      ${inputs}
      <noscript>
        <p>JavaScript is off — tap below to continue to PayFast.</p>
        <button type="submit">Continue to PayFast</button>
      </noscript>
    </form>
  </div>
  <script>
    (function () {
      var form = document.getElementById("payfast");
      if (form) form.submit();
    })();
  </script>
</body>
</html>`;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * When only a dashboard payment link is configured (no merchant keys),
 * append amount if the host is a PayFast URL.
 */
export function buildPaymentLinkUrl(amountZar: number, paymentLink: string): string {
  try {
    const url = new URL(paymentLink);
    url.searchParams.set("amount", formatPayfastAmount(amountZar));
    if (!url.searchParams.get("item_name")) {
      url.searchParams.set("item_name", "Support Watermelon Web");
    }
    return url.toString();
  } catch {
    return paymentLink;
  }
}
