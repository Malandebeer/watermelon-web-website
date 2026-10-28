import type { ReactNode } from "react";
import { Body, Button, Column, Container, Head, Heading, Hr, Html, Img, Link, Preview, Row, Section, Text } from "react-email";
import type { ProjectEnquiry } from "@/lib/project-enquiry";
import { ASSETS, C, FONT, SITE_URL, STUDIO_ADDRESS } from "@/lib/email/brand";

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

// Email-safe tokens: fixed pixels, inline styles and table-based layout.
const type = {
  body: { fontFamily: FONT, fontSize: 16, lineHeight: "1.65", color: C.ink, margin: "0 0 18px", overflowWrap: "anywhere" as const },
  meta: { fontFamily: FONT, fontSize: 12, lineHeight: "1.6", color: C.ink3, margin: "0", overflowWrap: "anywhere" as const },
  heading: { fontFamily: FONT, fontSize: 40, lineHeight: "1.08", letterSpacing: "-1.5px", fontWeight: 600, color: C.ink, margin: "0 0 28px" },
  section: { fontFamily: FONT, fontSize: 15, lineHeight: "1.4", fontWeight: 600, color: C.ink, margin: "0 0 16px" },
};
const link = { color: C.ink, textDecoration: "underline", textUnderlineOffset: "3px" };
const rule = { border: "none", borderTop: `1px solid ${C.hairline}`, margin: "28px 0" };

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return <Row>
    <Column style={{ width: 100, verticalAlign: "top", padding: "0 12px 12px 0" }}><Text style={type.meta}>{label}</Text></Column>
    <Column style={{ verticalAlign: "top", padding: "0 0 12px", wordBreak: "break-word" }}><Text style={{ ...type.body, fontSize: 14, margin: 0 }}>{children}</Text></Column>
  </Row>;
}

function Brief({ children }: { children: string }) {
  return <Section style={{ borderLeft: `1px solid ${C.melon}`, paddingLeft: 18 }}>
    <Text style={{ ...type.body, margin: 0, color: C.ink2 }}>
      {children.trim().split("\n").map((line, index) => <span key={index}>{index > 0 ? <br /> : null}{line}</span>)}
    </Text>
  </Section>;
}

function Shell({ preview, reference, children }: { preview: string; reference: string; children: ReactNode }) {
  return <Html lang="en" dir="ltr">
    <Head><meta name="color-scheme" content="light only" /><meta name="supported-color-schemes" content="light" /></Head>
    <Body style={{ margin: 0, padding: 0, backgroundColor: C.raised, color: C.ink, fontFamily: FONT, WebkitTextSizeAdjust: "100%" }}>
      <Preview>{preview}</Preview>
      <Container style={{ maxWidth: 600, width: "100%" }}>
        <Img src={ASSETS.sliceBand} width={600} height={62} alt="" style={{ display: "block", width: "100%", maxWidth: 600, height: "auto", border: 0 }} />
        <Section style={{ padding: "32px 24px 40px" }}>
          <Row style={{ marginBottom: 44 }}>
            <Column style={{ width: 40 }}><Link href={SITE_URL}><Img src={ASSETS.logo} alt="Watermelon Web home" width={35} height={18} style={{ display: "block", border: 0 }} /></Link></Column>
            <Column style={{ paddingLeft: 8 }}><Link href={SITE_URL} style={{ fontFamily: FONT, fontSize: 14, fontWeight: 600, color: C.ink, textDecoration: "none" }}>Watermelon Web</Link></Column>
            <Column align="right" style={{ width: 76 }}><Text style={{ ...type.meta, fontSize: 11 }}>Ref {reference}</Text></Column>
          </Row>
          {children}
          <Hr style={{ ...rule, margin: "36px 0 20px" }} />
          <Text style={type.meta}><Link href={SITE_URL} style={{ color: C.ink2, textDecoration: "underline" }}>watermelon-web.com</Link><br />{STUDIO_ADDRESS}</Text>
        </Section>
      </Container>
    </Body>
  </Html>;
}

export function OwnerNotificationEmail({ enquiry }: { enquiry: ProjectEnquiry }) {
  const site = websiteHref(enquiry.website);
  return <Shell preview={`${projectSummary(enquiry)}: ${enquiry.message.replace(/\s+/g, " ").slice(0, 90)}`} reference={shortReference(enquiry.id)}>
    <Heading as="h1" style={type.heading}>A new project brief.</Heading>
    <Text style={{ ...type.body, marginBottom: 4, fontSize: 20, fontWeight: 600, letterSpacing: "-0.4px" }}>{enquiry.name}</Text>
    <Text style={{ ...type.body, fontSize: 14, marginBottom: 24 }}><Link href={`mailto:${enquiry.email}`} style={link}>{enquiry.email}</Link></Text>
    <Section>
      {enquiry.business.trim() ? <Detail label="Business">{enquiry.business}</Detail> : null}
      <Detail label="Project">{enquiry.projectTypeLabel}</Detail>
      {enquiry.timeline.trim() ? <Detail label="Timing">{enquiry.timeline}</Detail> : null}
      {site ? <Detail label="Website"><Link href={site} style={link}>{enquiry.website.trim()}</Link></Detail> : null}
    </Section>
    <Hr style={rule} />
    <Heading as="h2" style={type.section}>In their words</Heading>
    <Brief>{enquiry.message}</Brief>
    <Section style={{ marginTop: 28 }}>
      <Button href={`mailto:${enquiry.email}`} style={{ boxSizing: "border-box", backgroundColor: C.ink, color: C.raised, fontFamily: FONT, fontSize: 14, fontWeight: 600, lineHeight: "20px", textDecoration: "none", borderRadius: 999, padding: "14px 24px", maxWidth: "100%", overflowWrap: "anywhere" }}>Reply to {firstName(enquiry.name)}</Button>
      <Text style={{ ...type.meta, marginTop: 14 }}>You can also reply directly to this email.<br />Received {formatWhen(enquiry.submittedAt)} (SAST)</Text>
    </Section>
  </Shell>;
}

export function ClientConfirmationEmail({ enquiry }: { enquiry: ProjectEnquiry }) {
  return <Shell preview="Thanks, I’ve got your brief. I’ll be in touch in the coming days." reference={shortReference(enquiry.id)}>
    <Heading as="h1" style={type.heading}>Thanks.<br />I’ve got your brief.</Heading>
    <Text style={type.body}>Hi {firstName(enquiry.name)},</Text>
    <Text style={type.body}>Thanks for sending this through. I’ll read your brief properly, then get back to you in the coming days with my honest take and what I’d suggest next.</Text>
    <Text style={{ ...type.body, color: C.ink2 }}>If you think of anything else in the meantime, just reply to this email. It comes straight to me.</Text>
    <Text style={{ ...type.body, margin: "28px 0 0" }}><span style={{ fontWeight: 600 }}>{SIGNATURE_NAME}</span><br /><span style={{ fontSize: 13, color: C.ink3 }}>Watermelon Web</span></Text>
    <Hr style={{ ...rule, margin: "36px 0 24px" }} />
    <Heading as="h2" style={type.section}>Your brief, for reference</Heading>
    <Text style={{ ...type.body, fontSize: 14, marginBottom: 16 }}>{enquiry.projectTypeLabel}{enquiry.timeline.trim() ? <><br /><span style={{ color: C.ink3 }}>{enquiry.timeline}</span></> : null}</Text>
    <Brief>{enquiry.message}</Brief>
  </Shell>;
}

export function ownerPlainText(enquiry: ProjectEnquiry) {
  return [
    "A new project brief.",
    "",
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
    "Thanks. I’ve got your brief.",
    "",
    `Hi ${firstName(enquiry.name)},`,
    "",
    "Thanks for sending this through. I’ll read your brief properly, then get back to you in the coming days with my honest take and what I’d suggest next.",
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
