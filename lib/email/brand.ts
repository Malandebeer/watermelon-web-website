/** Brand tokens from DESIGN.md, flattened for email clients. */
export const SITE_URL = "https://www.watermelon-web.com";

/** Location note for CAN-SPAM / deliverability footers (no street address — residential). */
export const STUDIO_ADDRESS =
  "Aalwyn Fleur area, Riversdale, South Africa — exact street address not published (residential)";

export const ASSETS = {
  sliceBand: `${SITE_URL}/email/slice-band.png`,
  logo: `${SITE_URL}/email/logo.png`,
  sliceIcon: `${SITE_URL}/email/slice-icon.png`,
} as const;

export const C = {
  /** Soft page chrome behind the raised card (ObsidianUI surface ladder). */
  page: "#f3f3f6",
  canvas: "#fbfbfd",
  surface: "#f3f3f6",
  raised: "#ffffff",
  ink: "#1d1d1f",
  ink2: "#55555c",
  ink3: "#6e6e73",
  hairline: "#e4e4e9",
  hairlineStrong: "#d2d2d8",
  melon: "#ff3358",
  melonInk: "#d1123a",
  rind: "#0f8a4e",
  rindPale: "#d9f2c6",
  statusBg: "#eaf7ef",
} as const;

export const FONT =
  "Geist, -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";
