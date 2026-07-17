/** Country ISO 3166-1 alpha-2 → ISO 4217 currency code. */
const COUNTRY_CURRENCY: Record<string, string> = {
  ZA: "ZAR",
  NA: "NAD",
  BW: "BWP",
  LS: "LSL",
  SZ: "SZL",
  ZW: "USD",
  MZ: "MZN",
  US: "USD",
  CA: "CAD",
  MX: "MXN",
  GB: "GBP",
  IE: "EUR",
  DE: "EUR",
  FR: "EUR",
  NL: "EUR",
  BE: "EUR",
  ES: "EUR",
  IT: "EUR",
  PT: "EUR",
  AT: "EUR",
  AU: "AUD",
  NZ: "NZD",
  IN: "INR",
  SG: "SGD",
  HK: "HKD",
  JP: "JPY",
  CN: "CNY",
  AE: "AED",
  SA: "SAR",
  NG: "NGN",
  KE: "KES",
  GH: "GHS",
  BR: "BRL",
  CH: "CHF",
  SE: "SEK",
  NO: "NOK",
  DK: "DKK",
  PL: "PLN",
};

/** Fallback rates: 1 ZAR = X units of foreign currency (approximate). */
const FALLBACK_RATES_FROM_ZAR: Record<string, number> = {
  ZAR: 1,
  USD: 0.055,
  EUR: 0.051,
  GBP: 0.043,
  AUD: 0.084,
  CAD: 0.075,
  NZD: 0.091,
  INR: 4.6,
  SGD: 0.074,
  HKD: 0.43,
  JPY: 8.2,
  CNY: 0.4,
  AED: 0.2,
  SAR: 0.21,
  NGN: 85,
  KES: 7.1,
  GHS: 0.85,
  BRL: 0.31,
  CHF: 0.049,
  SEK: 0.58,
  NOK: 0.59,
  DKK: 0.38,
  PLN: 0.22,
  NAD: 1,
  BWP: 0.74,
  LSL: 1,
  SZL: 1,
  MZN: 3.5,
  MXN: 1.05,
};

const RATE_CACHE_TTL_MS = 60 * 60 * 1000;
let rateCache: { rates: Record<string, number>; fetchedAt: number } | null = null;

export type CurrencyContext = {
  countryCode: string;
  currency: string;
  /** Multiply ZAR by this to get local currency. */
  rateFromZar: number;
  locale: string;
};

export function currencyForCountry(countryCode: string): string {
  const code = countryCode.toUpperCase();
  return COUNTRY_CURRENCY[code] ?? "USD";
}

export function detectCountryFromHeaders(headers: Headers): string {
  const candidates = [
    headers.get("x-vercel-ip-country"),
    headers.get("cf-ipcountry"),
    headers.get("x-country-code"),
    headers.get("cloudfront-viewer-country"),
  ];

  for (const value of candidates) {
    const code = value?.trim().toUpperCase();
    if (code && code.length === 2 && code !== "XX" && code !== "T1") {
      return code;
    }
  }

  return "ZA";
}

export function localeForCurrency(currency: string, countryCode: string): string {
  if (currency === "ZAR") return "en-ZA";
  if (currency === "USD" && countryCode === "US") return "en-US";
  if (currency === "GBP") return "en-GB";
  if (currency === "EUR") return "en-IE";
  if (currency === "AUD") return "en-AU";
  if (currency === "CAD") return "en-CA";
  return "en";
}

async function fetchRatesFromZar(): Promise<Record<string, number>> {
  const now = Date.now();
  if (rateCache && now - rateCache.fetchedAt < RATE_CACHE_TTL_MS) {
    return rateCache.rates;
  }

  try {
    // Prefer ZAR base; fall back to EUR-derived rates if needed.
    const zarBase = await fetch("https://api.frankfurter.app/latest?from=ZAR", {
      next: { revalidate: 3600 },
    });

    if (zarBase.ok) {
      const data = (await zarBase.json()) as { rates?: Record<string, number> };
      const rates: Record<string, number> = { ZAR: 1, ...(data.rates ?? {}) };
      rateCache = { rates, fetchedAt: now };
      return rates;
    }

    const eurBase = await fetch("https://api.frankfurter.app/latest?from=EUR", {
      next: { revalidate: 3600 },
    });

    if (!eurBase.ok) {
      throw new Error(`Rate fetch failed: ${eurBase.status}`);
    }

    const eurData = (await eurBase.json()) as { rates?: Record<string, number> };
    const eurRates = eurData.rates ?? {};
    const zarPerEur = eurRates.ZAR;

    if (!zarPerEur || zarPerEur <= 0) {
      throw new Error("Missing ZAR rate in EUR base response");
    }

    const rates: Record<string, number> = { ZAR: 1, EUR: 1 / zarPerEur };
    for (const [code, eurValue] of Object.entries(eurRates)) {
      if (code === "ZAR") continue;
      // 1 ZAR = (EUR/ZAR)^-1 * (currency/EUR) = currencyPerEur / zarPerEur
      rates[code] = eurValue / zarPerEur;
    }

    rateCache = { rates, fetchedAt: now };
    return rates;
  } catch {
    return { ...FALLBACK_RATES_FROM_ZAR };
  }
}

export async function getRateFromZar(currency: string): Promise<number> {
  const code = currency.toUpperCase();
  if (code === "ZAR") return 1;

  const rates = await fetchRatesFromZar();
  return rates[code] ?? FALLBACK_RATES_FROM_ZAR[code] ?? FALLBACK_RATES_FROM_ZAR.USD;
}

export async function getCurrencyContext(headers: Headers): Promise<CurrencyContext> {
  const countryCode = detectCountryFromHeaders(headers);
  const currency = currencyForCountry(countryCode);
  const rateFromZar = await getRateFromZar(currency);
  const locale = localeForCurrency(currency, countryCode);

  return { countryCode, currency, rateFromZar, locale };
}

export function zarToLocal(amountZar: number, rateFromZar: number): number {
  return amountZar * rateFromZar;
}

export function localToZar(amountLocal: number, rateFromZar: number): number {
  if (rateFromZar <= 0) return amountLocal;
  return amountLocal / rateFromZar;
}

export function formatMoney(amount: number, currency: string, locale: string): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "JPY" ? 0 : 2,
      minimumFractionDigits: currency === "JPY" ? 0 : amount % 1 === 0 ? 0 : 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

/** Base support presets in ZAR (PayFast settlement currency). */
export const SUPPORT_PRESETS_ZAR = [50, 100, 250, 500, 1000] as const;

export const SUPPORT_MIN_ZAR = 5;
export const SUPPORT_MAX_ZAR = 100_000;
