export const legalConfig = {
  lastUpdated: "July 2026",
  contactEmail: "watermelon.web.build@gmail.com",
  contactEmailHref:
    "mailto:watermelon.web.build@gmail.com?subject=Question%20about%20Watermelon%20Web%20policies",
  website: "https://www.watermelon-web.com",
  businessDetails: [
    { label: "Trading name", value: "WATERMELON WEB" },
    { label: "Legal status", value: "Private company" },
    { label: "Physical / legal address", value: "11 Gazania Street, Riversdale, 6670" },
    { label: "VAT number", value: "Not applicable" },
    { label: "Tax number", value: "9381684233" },
    {
      label: "Business registration number",
      value: "2026 / 378706 / 07",
    },
  ],
} as const;

export const legalPages = [
  { href: "/terms", label: "Terms & Conditions", shortLabel: "Terms" },
  { href: "/privacy", label: "Privacy Policy", shortLabel: "Privacy" },
  {
    href: "/refunds-cancellations",
    label: "Refunds & Cancellation Policy",
    shortLabel: "Refunds & cancellations",
  },
] as const;
