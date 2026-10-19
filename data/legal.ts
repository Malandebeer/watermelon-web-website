export const legalConfig = {
  lastUpdated: "July 2026",
  contactEmail: "watermelon.web.build@gmail.com",
  contactEmailHref:
    "mailto:watermelon.web.build@gmail.com?subject=Question%20about%20Watermelon%20Web%20policies",
  website: "https://www.watermelon-web.com",
  businessDetails: [
    { label: "Trading name", value: "WATERMELON WEB" },
    { label: "Legal status", value: "Sole proprietorship" },
    {
      label: "Physical / legal address",
      value:
        "Aalwyn Fleur area, Riversdale — exact street address not published (residential).",
    },
    { label: "VAT number", value: "Not applicable" },
    { label: "Tax number", value: "9381684233" },
    {
      label: "Business registration number",
      value: "Not yet registered; formal business registration is planned for a later stage.",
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
