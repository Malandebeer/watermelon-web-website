import type { ProjectEnquiry } from "@/lib/project-enquiry";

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

function row(label: string, value: string) {
  const display = value.trim() ? value : "—";
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #e4e4e9;width:140px;vertical-align:top;color:#55555c;font-size:14px;">${escapeHtml(label)}</td>
      <td style="padding:10px 0;border-bottom:1px solid #e4e4e9;vertical-align:top;color:#1d1d1f;font-size:15px;font-weight:500;">${escapeHtml(display)}</td>
    </tr>
  `;
}

function shell(preview: string, title: string, bodyHtml: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f3f3f6;color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preview)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f3f6;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e4e4e9;border-radius:20px;overflow:hidden;">
          <tr>
            <td style="height:6px;background:linear-gradient(90deg,#ff3358,#ff6a5c,#ff9a7a,#0f8a4e);"></td>
          </tr>
          <tr>
            <td style="padding:32px 28px 36px;">
              <p style="margin:0 0 8px;color:#86868b;font-size:13px;font-weight:600;letter-spacing:-0.01em;">Watermelon Web</p>
              <h1 style="margin:0 0 20px;font-size:24px;line-height:1.2;letter-spacing:-0.03em;font-weight:600;">${escapeHtml(title)}</h1>
              ${bodyHtml}
            </td>
          </tr>
        </table>
        <p style="margin:18px 0 0;color:#86868b;font-size:12px;line-height:1.5;">Sent by watermelon-web.com</p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildOwnerNotificationEmail(enquiry: ProjectEnquiry) {
  const subject = `New project brief from ${enquiry.name.slice(0, 80)}`;
  const preview = `${enquiry.projectTypeLabel} · ${enquiry.email}`;

  const html = shell(
    preview,
    "New project brief",
    `
      <p style="margin:0 0 22px;color:#55555c;font-size:15px;line-height:1.55;">
        A client submitted the on-site project brief. Reply to this email to answer them directly.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        ${row("Name", enquiry.name)}
        ${row("Email", enquiry.email)}
        ${row("Business", enquiry.business)}
        ${row("Project type", enquiry.projectTypeLabel)}
        ${row("Website", enquiry.website)}
        ${row("Timeline", enquiry.timeline)}
        ${row("Submitted", formatWhen(enquiry.submittedAt))}
        ${row("Reference", enquiry.id)}
      </table>
      <p style="margin:24px 0 8px;color:#55555c;font-size:13px;font-weight:600;">Brief</p>
      <div style="padding:16px 18px;border-radius:14px;background:#f3f3f6;color:#1d1d1f;font-size:15px;line-height:1.6;">
        ${multilineToHtml(enquiry.message)}
      </div>
    `,
  );

  const text = [
    "New project brief — Watermelon Web",
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Business: ${enquiry.business || "—"}`,
    `Project type: ${enquiry.projectTypeLabel}`,
    `Website: ${enquiry.website || "—"}`,
    `Timeline: ${enquiry.timeline || "—"}`,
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
  const subject = "Got your project brief — Watermelon Web";
  const preview = "Thanks. I’ll reply in the coming days.";

  const html = shell(
    preview,
    "Thanks — your brief is in.",
    `
      <p style="margin:0 0 16px;color:#55555c;font-size:15px;line-height:1.6;">
        Hi ${escapeHtml(firstName)},
      </p>
      <p style="margin:0 0 16px;color:#55555c;font-size:15px;line-height:1.6;">
        Thanks for sending your project details. I’ve received your brief and will reply in the coming days with a clear next step.
      </p>
      <p style="margin:0 0 22px;color:#55555c;font-size:15px;line-height:1.6;">
        You’re dealing with me directly — one person for planning, design, and build.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 22px;">
        ${row("Project type", enquiry.projectTypeLabel)}
        ${row("Reference", enquiry.id.slice(0, 8).toUpperCase())}
      </table>
      <p style="margin:0;color:#55555c;font-size:15px;line-height:1.6;">
        If anything is urgent, reply to this email and I’ll see it.
      </p>
      <p style="margin:28px 0 0;color:#1d1d1f;font-size:15px;line-height:1.5;font-weight:600;">
        — Watermelon Web
      </p>
    `,
  );

  const text = [
    `Hi ${firstName},`,
    "",
    "Thanks for sending your project details. I’ve received your brief and will reply in the coming days with a clear next step.",
    "",
    "You’re dealing with me directly — one person for planning, design, and build.",
    "",
    `Project type: ${enquiry.projectTypeLabel}`,
    `Reference: ${enquiry.id.slice(0, 8).toUpperCase()}`,
    "",
    "If anything is urgent, reply to this email and I’ll see it.",
    "",
    "— Watermelon Web",
  ].join("\n");

  return { subject, html, text };
}
