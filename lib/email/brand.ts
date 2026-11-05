/** Brand tokens from DESIGN.md, flattened for email clients. */
export const SITE_URL = "https://www.watermelon-web.com";

/** Location note for CAN-SPAM / deliverability footers (no street address — residential). */
export const STUDIO_ADDRESS =
  "Aalwyn Fleur, Riversdale, South Africa";

export const ASSETS = {
  receipt: `${SITE_URL}/email/studio-paper-seamless.gif`,
  logo: `${SITE_URL}/email/logo.png`,
  sliceIcon: `${SITE_URL}/email/slice-icon.png`,
} as const;

export const C = {
  page: "#f7f7f2", canvas: "#f7f7f2", surface: "#e8eee5", raised: "#ffffff",
  ink: "#202b25", ink2: "#606860", ink3: "#606860",
  hairline: "#d6dbd2", hairlineStrong: "#bec8ba",
  melon: "#b84352", melonInk: "#8d3340", rind: "#183c31",
  rindPale: "#e8eee5", statusBg: "#e8eee5",
} as const;

export const FONT = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";
export const DISPLAY_FONT = "'Geist Serif Triangle', Georgia, 'Times New Roman', serif";
