import { cache } from "react";
import { headers } from "next/headers";
import { getCurrencyContext } from "@/lib/currency";

/**
 * The visitor's currency, from the host's IP-country header (Vercel or
 * Cloudflare). No prompt, no cookie. Memoised per request so the pricing
 * grid and the FAQ share one lookup. Reading headers makes the route dynamic.
 */
export const getRequestCurrency = cache(async () => getCurrencyContext(await headers()));
