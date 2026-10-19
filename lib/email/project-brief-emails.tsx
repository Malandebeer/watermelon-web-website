import type { ReactNode } from "react";
import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Text,
} from "react-email";
import type { ProjectEnquiry } from "@/lib/project-enquiry";
import { ASSETS, C, FONT, SITE_URL, STUDIO_ADDRESS } from "@/lib/email/brand";

/**
 * Both emails are written to read like a person sent them: plain text on
 * white, one small mark, no cards, chips or buttons.
 */

const SIGNATURE_NAME = "Malan";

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

function shortReference(id: string) {
  return id.slice(0, 8).toUpperCase();
}

function websiteHref(website: string) {
  const trimmed = website.trim();
  if (!trimmed) return undefined;
  return trimmed.includes("://") ? trimmed : `https://${trimmed}`;
}

function firstName(name: string) {
  return name.split(/\s+/).filter(Boolean)[0] || name;
}

function projectSummary(enquiry: ProjectEnquiry) {
  return [enquiry.projectTypeLabel, enquiry.timeline.trim(), enquiry.business.trim()]
    .filter(Boolean)
    .join(" · ");
}

const text = {
  margin: "0 0 16px",
  fontFamily: FONT,
  fontSize: 16,
  lineHeight: "1.6",
  color: C.ink,
} as const;

const meta = {
  margin: 0,
  fontFamily: FONT,
  fontSize: 13,
  lineHeight: "1.6",
  color: C.ink3,
} as const;

const link = { color: C.ink, textDecoration: "underline" } as const;

function Paragraphs({ children }: { children: string }) {
  const lines = children.trim().split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={`${i}-${line.slice(0, 12)}`}>
          {line}
          {i < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </>
  );
}

/** Their words, set off by a thin rule rather than a box. */
function Quoted({ children, muted = false }: { children: string; muted?: boolean }) {
  return (
    <Text
      style={{
        ...text,
        margin: "0 0 12px",
        paddingLeft: 14,
        borderLeft: `2px solid ${C.hairlineStrong}`,
        color: muted ? C.ink2 : C.ink,
      }}
    >
      <Paragraphs>{children}</Paragraphs>
    </Text>
  );
}

function Shell({
  preview,
  title,
  children,
}: {
  preview: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <meta name="color-scheme" content="light only" />
        <meta name="supported-color-schemes" content="light" />
        <title>{title}</title>
      </Head>
      <Preview>{preview}</Preview>
      <Body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: C.raised,
          color: C.ink,
          fontFamily: FONT,
          WebkitTextSizeAdjust: "100%",
        }}
      >
        <Container style={{ maxWidth: 520, width: "100%", padding: "32px 24px 40px" }}>
          <Link href={SITE_URL}>
            <Img
              src={ASSETS.logo}
              width={40}
              height={21}
              alt="Watermelon Web"
              style={{ display: "block", border: 0, outline: "none", margin: "0 0 28px" }}
            />
          </Link>
          {children}
          <Hr style={{ borderTop: `1px solid ${C.hairline}`, margin: "32px 0 16px" }} />
          <Text style={meta}>
            Watermelon Web ·{" "}
            <Link href={SITE_URL} style={{ color: C.ink3, textDecoration: "underline" }}>
              watermelon-web.com
            </Link>
            <br />
            {STUDIO_ADDRESS}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export function OwnerNotificationEmail({ enquiry }: { enquiry: ProjectEnquiry }) {
  const site = websiteHref(enquiry.website);

  return (
    <Shell
      preview={`${projectSummary(enquiry)}: ${enquiry.message.replace(/\s+/g, " ").slice(0, 90)}`}
      title="New project brief"
    >
      <Text style={{ ...text, margin: "0 0 4px", fontWeight: 600 }}>{enquiry.name}</Text>
      <Text style={{ ...text, margin: "0 0 4px", color: C.ink2, fontSize: 15 }}>
        <Link href={`mailto:${enquiry.email}`} style={link}>
          {enquiry.email}
        </Link>
        {site ? (
          <>
            {" · "}
            <Link href={site} style={link}>
              {enquiry.website.trim()}
            </Link>
          </>
        ) : null}
      </Text>
      <Text style={{ ...text, margin: "0 0 24px", color: C.ink2, fontSize: 15 }}>
        {projectSummary(enquiry)}
      </Text>

      <Quoted>{enquiry.message}</Quoted>

      <Text style={{ ...meta, marginTop: 24 }}>
        Hit reply to answer {firstName(enquiry.name)} directly.
        <br />
        Sent {formatWhen(enquiry.submittedAt)} · Ref {shortReference(enquiry.id)}
      </Text>
    </Shell>
  );
}

export function ClientConfirmationEmail({ enquiry }: { enquiry: ProjectEnquiry }) {
  return (
    <Shell
      preview="Thanks, I’ve got it. I’ll be in touch in the coming days."
      title="Thanks for your project brief"
    >
      <Text style={text}>Hi {firstName(enquiry.name)},</Text>
      <Text style={text}>
        Thanks for sending this through. I’ve got your brief and I’ll read it
        properly, then get back to you in the coming days with my honest take
        and what I’d suggest next.
      </Text>
      <Text style={text}>
        If you think of anything else in the meantime, just reply to this
        email. It comes straight to me.
      </Text>
      <Text style={{ ...text, margin: "24px 0 32px" }}>
        {SIGNATURE_NAME}
        <br />
        <span style={{ color: C.ink3 }}>Watermelon Web</span>
      </Text>

      <Text style={{ ...meta, margin: "0 0 10px" }}>
        What you sent · {enquiry.projectTypeLabel}
        {enquiry.timeline.trim() ? ` · ${enquiry.timeline.trim()}` : ""}
      </Text>
      <Quoted muted>{enquiry.message}</Quoted>
      <Text style={meta}>Ref {shortReference(enquiry.id)}</Text>
    </Shell>
  );
}

export function ownerPlainText(enquiry: ProjectEnquiry) {
  return [
    enquiry.name,
    [enquiry.email, enquiry.website.trim()].filter(Boolean).join(" · "),
    projectSummary(enquiry),
    "",
    enquiry.message.trim(),
    "",
    `Hit reply to answer ${firstName(enquiry.name)} directly.`,
    `Sent ${formatWhen(enquiry.submittedAt)} · Ref ${shortReference(enquiry.id)}`,
  ].join("\n");
}

export function clientPlainText(enquiry: ProjectEnquiry) {
  return [
    `Hi ${firstName(enquiry.name)},`,
    "",
    "Thanks for sending this through. I’ve got your brief and I’ll read it properly, then get back to you in the coming days with my honest take and what I’d suggest next.",
    "",
    "If you think of anything else in the meantime, just reply to this email. It comes straight to me.",
    "",
    SIGNATURE_NAME,
    "Watermelon Web",
    "",
    "---",
    `What you sent · ${enquiry.projectTypeLabel}${enquiry.timeline.trim() ? ` · ${enquiry.timeline.trim()}` : ""}`,
    "",
    enquiry.message.trim(),
    "",
    `Ref ${shortReference(enquiry.id)}`,
    "",
    `Watermelon Web · ${SITE_URL}`,
    STUDIO_ADDRESS,
  ].join("\n");
}
