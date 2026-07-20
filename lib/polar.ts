/**
 * Polar checkout configuration for Watermelon Web.
 *
 * Buy buttons use NEXT_PUBLIC_POLAR_CHECKOUT_* env vars (checkout link URLs)
 * and open Polar's embedded checkout (dark theme) via @polar-sh/checkout.
 *
 * Success / return URLs are configured on each Polar Checkout Link in the dashboard.
 */

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.watermelon-web.com"
).replace(/\/$/, "");

function absolute(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Shared return URL — Polar checkout "back" button. */
export const polarReturnUrl = absolute("/pricing");

/**
 * Success URL after payment.
 * Polar substitutes {CHECKOUT_ID} when you include checkout_id={CHECKOUT_ID}.
 */
export function polarSuccessUrl(plan: "new-website-build" | "upgrade-existing-site") {
  return absolute(
    `/checkout/success?plan=${encodeURIComponent(plan)}&checkout_id={CHECKOUT_ID}`,
  );
}

export const polarProducts = {
  "new-website-build": {
    label: "New Website Build",
    envKey: "NEXT_PUBLIC_POLAR_CHECKOUT_NEW_WEBSITE",
    checkoutUrl: process.env.NEXT_PUBLIC_POLAR_CHECKOUT_NEW_WEBSITE?.trim() || "",
    successUrl: polarSuccessUrl("new-website-build"),
    returnUrl: polarReturnUrl,
  },
  "upgrade-existing-site": {
    label: "Upgrade Existing Site",
    envKey: "NEXT_PUBLIC_POLAR_CHECKOUT_SITE_UPGRADE",
    checkoutUrl: process.env.NEXT_PUBLIC_POLAR_CHECKOUT_SITE_UPGRADE?.trim() || "",
    successUrl: polarSuccessUrl("upgrade-existing-site"),
    returnUrl: polarReturnUrl,
  },
} as const;

export type PolarProductSlug = keyof typeof polarProducts;
