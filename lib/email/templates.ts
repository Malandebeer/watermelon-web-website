import type { ProjectEnquiry } from "@/lib/project-enquiry";

const SITE_URL = "https://www.watermelon-web.com";
const MARK_URL = `${SITE_URL}/watermelon-mark.png`;

/** Brand tokens from DESIGN.md, flattened for email clients. */
const C = {
  canvas: "#fbfbfd",
  surface: "#f3f3f6",
  raised: "#ffffff",
  ink: "#1d1d1f",
  ink2: "#55555c",
  ink3: "#6e6e73",
  hairline: "#e4e4e9",
  melon: "#ff3358",
  melonInk: "#d1123a",
  rind: "#0f8a4e",
  rindPale: "#d9f2c6",
  flesh2: "#ff6a5c",
  flesh3: "#ff9a7a",
  flesh4: "#ffd2c2",
} as const;

const FONT =
  "Geist, -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char] ?? char;
  });
}

function multilineToHtml(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function formatWhen(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-ZA", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Africa/Johannesburg",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function displayOrDash(value: string) {
  return value.trim() ? value : "Not provided";
}

/** Watermelon slice band: stacked solid rows (no CSS gradients / Outlook-safe). */
function sliceBand() {
  const rows = [
    { color: C.melon, height: 18 },
    { color: C.flesh2, height: 14 },
    { color: C.flesh3, height: 10 },
    { color: C.flesh4, height: 8 },
    { color: C.rindPale, height: 6 },
    { color: C.rind, height: 8 },
  ];

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
      ${rows
        .map(
          (row) => `
      <tr>
        <td bgcolor="${row.color}" style="height:${row.height}px;line-height:${row.height}px;font-size:0;background-color:${row.color};">&nbsp;</td>
      </tr>`,
        )
        .join("")}
    </table>`;
}

function brandHeader() {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 32px;">
      <tr>
        <td valign="middle" style="padding:0 12px 0 0;vertical-align:middle;">
          <a href="${SITE_URL}" style="text-decoration:none;">
            <img
              src="${MARK_URL}"
              width="44"
              height="23"
              alt=""
              style="display:block;border:0;outline:none;text-decoration:none;width:44px;height:auto;"
            />
          </a>
        </td>
        <td valign="middle" style="padding:0;vertical-align:middle;">
          <a href="${SITE_URL}" style="font-family:${FONT};font-size:18px;line-height:1.2;letter-spacing:-0.03em;font-weight:600;color:${C.ink};text-decoration:none;">
            Watermelon Web
          </a>
        </td>
      </tr>
    </table>`;
}

function primaryButton(href: string, label: string) {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:28px 0 0;">
      <tr>
        <td bgcolor="${C.ink}" style="border-radius:999px;background-color:${C.ink};">
          <a href="${escapeHtml(href)}" style="display:inline-block;padding:14px 26px;font-family:${FONT};font-size:15px;font-weight:600;line-height:1.2;letter-spacing:-0.01em;color:${C.canvas};text-decoration:none;border-radius:999px;">
            ${escapeHtml(label)}
          </a>
        </td>
      </tr>
    </table>`;
}

function footer() {
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:40px 0 0;">
      <tr>
        <td style="padding:20px 0 0;border-top:1px solid ${C.hairline};">
          <p style="margin:0;font-family:${FONT};font-size:13px;line-height:1.5;color:${C.ink3};">
            <a href="${SITE_URL}" style="color:${C.melonInk};text-decoration:none;font-weight:500;">watermelon-web.com</a>
          </p>
          <p style="margin:4px 0 0;font-family:${FONT};font-size:13px;line-height:1.5;color:${C.ink3};">
            One-person studio in South Africa
          </p>
        </td>
      </tr>
    </table>`;
}

function shell(preview: string, title: string, bodyHtml: string) {
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${C.canvas};color:${C.ink};font-family:${FONT};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    ${escapeHtml(preview)}
  </div>
  <div lang="en" dir="ltr">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.canvas}" style="border-collapse:collapse;background-color:${C.canvas};width:100%;">
      <tr>
        <td align="left" style="padding:0;">
          ${sliceBand()}
        </td>
      </tr>
      <tr>
        <td align="left" style="padding:36px 24px 48px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;max-width:560px;width:100%;">
            <tr>
              <td style="padding:0;">
                ${brandHeader()}
                <h1 style="margin:0 0 20px;font-family:${FONT};font-size:28px;line-height:1.15;letter-spacing:-0.03em;font-weight:600;color:${C.ink};">
                  ${escapeHtml(title)}
                </h1>
                ${bodyHtml}
                ${footer()}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </div>
</body>
</html>`;
}

function detailRows(
  rows: Array<{ label: string; value: string; href?: string }>,
) {
  return rows
    .map(({ label, value, href }, index) => {
      const isLast = index === rows.length - 1;
      const border = isLast ? "none" : `1px solid ${C.hairline}`;
      const safe = escapeHtml(displayOrDash(value));
      const valueHtml = href
        ? `<a href="${escapeHtml(href)}" style="color:${C.melonInk};text-decoration:none;font-weight:500;">${safe}</a>`
        : safe;

      return `
      <tr>
        <th scope="row" align="left" style="padding:12px 16px 12px 0;border-bottom:${border};width:132px;vertical-align:top;font-family:${FONT};font-size:13px;line-height:1.4;font-weight:500;color:${C.ink3};">
          ${escapeHtml(label)}
        </th>
        <td align="left" style="padding:12px 0;border-bottom:${border};vertical-align:top;font-family:${FONT};font-size:15px;line-height:1.45;letter-spacing:-0.01em;font-weight:500;color:${C.ink};">
          ${valueHtml}
        </td>
      </tr>`;
    })
    .join("");
}

export function buildOwnerNotificationEmail(enquiry: ProjectEnquiry) {
  const subject = `New project brief from ${enquiry.name.slice(0, 80)}`;
  const preview = `${enquiry.projectTypeLabel}. Reply to answer ${enquiry.name}.`;
  const replyHref = `mailto:${enquiry.email}?subject=${encodeURIComponent(`Re: ${enquiry.projectTypeLabel} · ${enquiry.name}`)}`;
  const websiteHref = enquiry.website.trim()
    ? enquiry.website.includes("://")
      ? enquiry.website
      : `https://${enquiry.website}`
    : undefined;

  const html = shell(
    preview,
    "New project brief",
    `
      <p style="margin:0 0 24px;font-family:${FONT};font-size:16px;line-height:1.55;letter-spacing:-0.01em;color:${C.ink2};">
        ${escapeHtml(enquiry.name)} submitted the on-site brief. Reply to this email to answer them directly.
      </p>
      <table role="table" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 28px;">
        <caption style="caption-side:top;text-align:left;padding:0 0 10px;font-family:${FONT};font-size:13px;font-weight:600;letter-spacing:-0.01em;color:${C.ink};">
          Enquiry details
        </caption>
        ${detailRows([
          { label: "Name", value: enquiry.name },
          {
            label: "Email",
            value: enquiry.email,
            href: `mailto:${enquiry.email}`,
          },
          { label: "Business", value: enquiry.business },
          { label: "Project", value: enquiry.projectTypeLabel },
          {
            label: "Website",
            value: enquiry.website,
            href: websiteHref,
          },
          { label: "Timeline", value: enquiry.timeline },
          { label: "Submitted", value: formatWhen(enquiry.submittedAt) },
          { label: "Reference", value: enquiry.id },
        ])}
      </table>
      <h2 style="margin:0 0 10px;font-family:${FONT};font-size:13px;line-height:1.4;font-weight:600;letter-spacing:-0.01em;color:${C.ink};">
        Brief
      </h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td bgcolor="${C.surface}" style="padding:18px 20px;background-color:${C.surface};border-left:3px solid ${C.melon};font-family:${FONT};font-size:15px;line-height:1.6;letter-spacing:-0.01em;color:${C.ink};">
            ${multilineToHtml(enquiry.message)}
          </td>
        </tr>
      </table>
      ${primaryButton(replyHref, `Reply to ${enquiry.name.split(/\s+/)[0] || enquiry.name}`)}
    `,
  );

  const text = [
    "New project brief · Watermelon Web",
    "",
    `${enquiry.name} submitted the on-site brief. Reply to this email to answer them directly.`,
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Business: ${enquiry.business || "Not provided"}`,
    `Project: ${enquiry.projectTypeLabel}`,
    `Website: ${enquiry.website || "Not provided"}`,
    `Timeline: ${enquiry.timeline || "Not provided"}`,
    `Submitted: ${formatWhen(enquiry.submittedAt)}`,
    `Reference: ${enquiry.id}`,
    "",
    "Brief:",
    enquiry.message,
  ].join("\n");

  return { subject, html, text };
}

export function buildClientConfirmationEmail(enquiry: ProjectEnquiry) {
  const firstName = enquiry.name.split(/\s+/)[0] || enquiry.name;
  const subject = "Got your project brief | Watermelon Web";
  const preview = "Thanks. I’ll reply in the coming days with a clear next step.";
  const shortRef = enquiry.id.slice(0, 8).toUpperCase();

  const html = shell(
    preview,
    "Thanks. Your brief is in.",
    `
      <p style="margin:0 0 16px;font-family:${FONT};font-size:16px;line-height:1.6;letter-spacing:-0.01em;color:${C.ink2};">
        Hi ${escapeHtml(firstName)},
      </p>
      <p style="margin:0 0 16px;font-family:${FONT};font-size:16px;line-height:1.6;letter-spacing:-0.01em;color:${C.ink2};">
        Thanks for sending your project details. I’ve received your brief and will reply in the coming days with a clear next step.
      </p>
      <p style="margin:0 0 28px;font-family:${FONT};font-size:16px;line-height:1.6;letter-spacing:-0.01em;color:${C.ink2};">
        You’re dealing with me directly. One person for planning, design, and build.
      </p>
      <table role="table" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 8px;">
        ${detailRows([
          { label: "Project", value: enquiry.projectTypeLabel },
          { label: "Reference", value: shortRef },
        ])}
      </table>
      <p style="margin:28px 0 0;font-family:${FONT};font-size:16px;line-height:1.6;letter-spacing:-0.01em;color:${C.ink2};">
        If anything is urgent, reply to this email and I’ll see it.
      </p>
      <p style="margin:32px 0 0;font-family:${FONT};font-size:16px;line-height:1.45;letter-spacing:-0.01em;font-weight:600;color:${C.ink};">
        Watermelon Web
      </p>
    `,
  );

  const text = [
    `Hi ${firstName},`,
    "",
    "Thanks for sending your project details. I’ve received your brief and will reply in the coming days with a clear next step.",
    "",
    "You’re dealing with me directly. One person for planning, design, and build.",
    "",
    `Project: ${enquiry.projectTypeLabel}`,
    `Reference: ${shortRef}`,
    "",
    "If anything is urgent, reply to this email and I’ll see it.",
    "",
    "Watermelon Web",
    SITE_URL,
  ].join("\n");

  return { subject, html, text };
}
