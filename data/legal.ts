export const legalConfig = {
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
  {
    href: "/terms",
    label: "Terms & Conditions",
    shortLabel: "Terms",
    lastUpdated: "November 2026",
  },
  {
    href: "/privacy",
    label: "Privacy Policy",
    shortLabel: "Privacy",
    lastUpdated: "November 2026",
  },
  {
    href: "/refunds-cancellations",
    label: "Refunds & Cancellation Policy",
    shortLabel: "Refunds & cancellations",
    lastUpdated: "November 2026",
  },
] as const;

export const lateInvoicePolicy =
  "If your invoice is still unpaid 7 calendar days after we send it, we’ll send you a final warning giving you 3 more days to pay. " +
  "If the invoice is still unpaid 10 calendar days after we sent it, we’ll temporarily pause your website. " +
  "We’ll restore your website once you’ve paid the invoice in full.";
