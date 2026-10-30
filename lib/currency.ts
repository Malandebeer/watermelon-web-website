const EUROZONE = [
  "AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
  "PT", "SK", "SI", "ES", "AD", "MC", "SM", "VA", "ME", "XK",
];

/** Country ISO 3166-1 alpha-2 → ISO 4217 currency code. Unlisted countries see USD. */
const COUNTRY_CURRENCY: Record<string, string> = {
  ...Object.fromEntries(EUROZONE.map((country) => [country, "EUR"])),
  // Southern Africa
  // The rand is legal tender in the Common Monetary Area, so these see rand.
  ZA: "ZAR",
  NA: "ZAR",
  LS: "ZAR",
  SZ: "ZAR",
  BW: "BWP",
  ZW: "USD",
  MZ: "MZN",
  ZM: "ZMW",
  MW: "MWK",
  AO: "AOA",
  MU: "MUR",
  MG: "MGA",
  // Rest of Africa
  NG: "NGN",
  KE: "KES",
  GH: "GHS",
  TZ: "TZS",
  UG: "UGX",
  RW: "RWF",
  ET: "ETB",
  EG: "EGP",
  MA: "MAD",
  TN: "TND",
  // Americas
  US: "USD",
  CA: "CAD",
  MX: "MXN",
  BR: "BRL",
  AR: "ARS",
  CL: "CLP",
  CO: "COP",
  PE: "PEN",
  UY: "UYU",
  // Europe outside the eurozone
  GB: "GBP",
  CH: "CHF",
  LI: "CHF",
  SE: "SEK",
  NO: "NOK",
  DK: "DKK",
  IS: "ISK",
  PL: "PLN",
  CZ: "CZK",
  HU: "HUF",
  RO: "RON",
  BG: "BGN",
  RS: "RSD",
  UA: "UAH",
  TR: "TRY",
  // Middle East
  AE: "AED",
  SA: "SAR",
  QA: "QAR",
  KW: "KWD",
  BH: "BHD",
  OM: "OMR",
  IL: "ILS",
  // Asia Pacific
  AU: "AUD",
  NZ: "NZD",
  IN: "INR",
  PK: "PKR",
  BD: "BDT",
  LK: "LKR",
  NP: "NPR",
  SG: "SGD",
  MY: "MYR",
  TH: "THB",
  ID: "IDR",
  PH: "PHP",
  VN: "VND",
  HK: "HKD",
  TW: "TWD",
  KR: "KRW",
  JP: "JPY",
  CN: "CNY",
};

/** Fallback rates: 1 ZAR = X units of foreign currency (approximate, Oct 2026). */
const FALLBACK_RATES_FROM_ZAR: Record<string, number> = {
  ZAR: 1,
  USD: 0.06,
  EUR: 0.054,
  GBP: 0.045,
  AUD: 0.086,
  CAD: 0.084,
  NZD: 0.1,
  CHF: 0.05,
  SEK: 0.6,
  NOK: 0.63,
  DKK: 0.4,
  PLN: 0.23,
  INR: 5.7,
  SGD: 0.078,
  HKD: 0.47,
  JPY: 9.4,
  CNY: 0.4,
  AED: 0.22,
  SAR: 0.23,
  BRL: 0.3,
  MXN: 1.1,
  BWP: 0.87,
  MZN: 3.85,
  NGN: 81,
  KES: 7.8,
  GHS: 0.65,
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

/** English with the visitor's regional conventions, e.g. "€25", "₹3,000", "300 kr". */
export function localeForCountry(countryCode: string): string {
  const candidate = `en-${countryCode.toUpperCase()}`;
  try {
    return Intl.NumberFormat.supportedLocalesOf(candidate).length > 0 ? candidate : "en";
  } catch {
    return "en";
  }
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { next: { revalidate: 3600 } });
  if (!response.ok) throw new Error(`Rate fetch failed: ${response.status} ${url}`);
  return (await response.json()) as T;
}

async function fetchRatesFromZar(): Promise<Record<string, number>> {
  const now = Date.now();
  if (rateCache && now - rateCache.fetchedAt < RATE_CACHE_TTL_MS) {
    return rateCache.rates;
  }

  try {
    // ExchangeRate-API's open endpoint covers ~160 currencies (incl. NGN, KES, AED), daily.
    const data = await fetchJson<{ result?: string; rates?: Record<string, number> }>(
      "https://open.er-api.com/v6/latest/ZAR",
    );
    if (data.result !== "success" || !data.rates?.USD) throw new Error("Unexpected rate payload");
    const rates: Record<string, number> = { ...data.rates, ZAR: 1 };
    rateCache = { rates, fetchedAt: now };
    return rates;
  } catch {
    // Fall through to the ECB-backed source.
  }

  try {
    // Frankfurter (ECB reference rates): ~30 major currencies.
    const data = await fetchJson<{ rates?: Record<string, number> }>(
      "https://api.frankfurter.dev/v1/latest?from=ZAR",
    );
    if (!data.rates?.USD) throw new Error("Unexpected rate payload");
    const rates: Record<string, number> = { ...FALLBACK_RATES_FROM_ZAR, ...data.rates, ZAR: 1 };
    rateCache = { rates, fetchedAt: now };
    return rates;
  } catch {
    return { ...FALLBACK_RATES_FROM_ZAR };
  }
}

async function findRateFromZar(currency: string): Promise<number | null> {
  const code = currency.toUpperCase();
  if (code === "ZAR") return 1;

  const rates = await fetchRatesFromZar();
  const rate = rates[code] ?? FALLBACK_RATES_FROM_ZAR[code];
  return rate && rate > 0 ? rate : null;
}

export async function getRateFromZar(currency: string): Promise<number> {
  return (
    (await findRateFromZar(currency)) ??
    (await findRateFromZar("USD")) ??
    FALLBACK_RATES_FROM_ZAR.USD
  );
}

export async function getCurrencyContext(headers: Headers): Promise<CurrencyContext> {
  const countryCode = detectCountryFromHeaders(headers);
  const locale = localeForCountry(countryCode);
  const currency = currencyForCountry(countryCode);
  const rate = await findRateFromZar(currency);

  // No rate for the local currency: show dollars rather than a wrong conversion.
  if (rate === null) {
    return { countryCode, currency: "USD", rateFromZar: await getRateFromZar("USD"), locale };
  }

  return { countryCode, currency, rateFromZar: rate, locale };
}

export function zarToLocal(amountZar: number, rateFromZar: number): number {
  return amountZar * rateFromZar;
}

export function localToZar(amountLocal: number, rateFromZar: number): number {
  if (rateFromZar <= 0) return amountLocal;
  return amountLocal / rateFromZar;
}

export function formatMoney(amount: number, currency: string, locale: string): string {
  if (currency === "ZAR" && amount % 1 === 0) return formatRand(amount);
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

/**
 * Rounds a converted price to something a person would say out loud:
 * two significant figures, snapped to fives from 20 up.
 * 30.09 → 30, 26.9 → 25, 115.6 → 120, 2858 → 3000, 4721 → 4500.
 */
export function roundFriendly(amount: number): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  if (amount < 10) return Math.max(1, Math.round(amount));

  const magnitude = 10 ** (Math.floor(Math.log10(amount)) - 1);
  const leading = amount / magnitude;
  const step = leading < 20 ? 1 : 5;
  return Math.round(leading / step) * step * magnitude;
}

/** A rand amount in the visitor's currency, rounded. Rand stays exact. */
export function zarToFriendlyLocal(amountZar: number, context: CurrencyContext): number {
  if (context.currency === "ZAR") return amountZar;
  return roundFriendly(zarToLocal(amountZar, context.rateFromZar));
}

export function isRandPriced(context: CurrencyContext): boolean {
  return context.currency === "ZAR";
}

/** "R499" in rand-using countries (the site's own style), "$30", "€25", "£25" elsewhere. */
export function formatZarPrice(amountZar: number, context: CurrencyContext): string {
  if (isRandPriced(context)) return formatRand(amountZar);
  return formatMoney(zarToFriendlyLocal(amountZar, context), context.currency, context.locale);
}

/** Rand in the site's house style: "R499", "R2 000". */
export function formatRand(amountZar: number): string {
  return `R${Math.round(amountZar).toLocaleString("en-ZA")}`;
}

/** Swaps rand amounts written in copy ("R499", "R2000", "R2 000") for the visitor's currency. */
export function localizeRandText(text: string, context: CurrencyContext): string {
  if (isRandPriced(context)) return text;
  return text.replace(/\bR(\d{1,3}(?:[ \u00a0,]?\d{3})*)\b/g, (_match, digits: string) =>
    formatZarPrice(Number(digits.replace(/[ \u00a0,]/g, "")), context),
  );
}

/** Base support presets in ZAR (PayFast settlement currency). */
export const SUPPORT_PRESETS_ZAR = [50, 100, 250, 500, 1000] as const;

export const SUPPORT_MIN_ZAR = 5;
export const SUPPORT_MAX_ZAR = 100_000;
