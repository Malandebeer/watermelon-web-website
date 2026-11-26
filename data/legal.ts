export const legalConfig = {
  contactEmail: "watermelon.web.build@gmail.com",
  contactEmailHref:
    "mailto:watermelon.web.build@gmail.com?subject=Question%20about%20Watermelon%20Web%20policies",
  website: "https://www.watermelon-web.com",
  businessDetails: [
    { label: "Trading name", value: "WATERMELON WEB" },
    { label: "Legal status", value: "Sole proprietorship" },
    {
      label: "Physical address",
      value: "Aalwyn Fleur area, Riversdale. The street address is not published because it is a home address.",
    },
    { label: "VAT number", value: "Not applicable" },
    { label: "Tax number", value: "9381684233" },
    {
      label: "Business registration number",
      value: "None yet. We plan to register the business formally later.",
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
  "If an invoice or payment link is still unpaid 7 calendar days after we send it, we will send you a final warning giving you 3 more days to pay. " +
  "If it is still unpaid 10 calendar days after we sent it, we will temporarily pause your website. " +
  "We will restore your website once the amount is paid in full.";
