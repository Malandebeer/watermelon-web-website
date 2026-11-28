import type { ReactNode } from "react";
import { Body, Container, Head, Heading, Html, Link, Section, Text } from "react-email";
import type { ProjectEnquiry } from "@/lib/project-enquiry";
import { C, FONT, DISPLAY_FONT } from "@/lib/email/brand";

/*
 * Both emails mirror the contact form: one narrow column, a title, then the
 * words. They deliberately carry no images, buttons, marketing footer or hidden
 * preview padding, so inbox filters read them as personal, transactional mail.
 * Keep it that way.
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

function firstName(name: string) {
  return name.split(/\s+/).filter(Boolean)[0] || name;
}

/** The plan is only worth showing when the visitor arrived from one. */
function chosenPlan(enquiry: ProjectEnquiry) {
  return enquiry.projectType ? enquiry.projectTypeLabel : "";
}

// Email-safe tokens: fixed pixels and inline styles.
const type = {
  heading: { fontFamily: DISPLAY_FONT, fontSize: 28, lineHeight: "1.2", fontWeight: 400, color: C.rind, margin: "0 0 24px" },
  body: { fontFamily: FONT, fontSize: 16, lineHeight: "1.6", color: C.ink, margin: "0 0 16px", overflowWrap: "anywhere" as const },
  label: { fontFamily: FONT, fontSize: 14, lineHeight: "1.4", fontWeight: 600, color: C.ink, margin: "0 0 6px" },
  meta: { fontFamily: FONT, fontSize: 13, lineHeight: "1.6", color: C.ink2, margin: 0, overflowWrap: "anywhere" as const },
};

function Shell({ title, children }: { title: string; children: ReactNode }) {
  return <Html lang="en" dir="ltr">
    <Head>
      <meta name="color-scheme" content="light only" />
      <meta name="supported-color-schemes" content="light" />
    </Head>
    <Body style={{ margin: 0, padding: 0, backgroundColor: C.raised, color: C.ink, fontFamily: FONT, WebkitTextSizeAdjust: "100%" }}>
      <Container style={{ maxWidth: 496, width: "100%" }}>
        <Section style={{ padding: "32px 20px" }}>
          <Heading as="h1" style={type.heading}>{title}</Heading>
          {children}
        </Section>
      </Container>
    </Body>
  </Html>;
}

/** A read-only echo of one form field. */
function Field({ label, children }: { label: string; children: ReactNode }) {
  return <Section style={{ marginBottom: 16 }}>
    <Text style={type.label}>{label}</Text>
    <Section style={{ border: `1px solid ${C.hairlineStrong}`, borderRadius: 4, padding: "12px 14px" }}>
      <Text style={{ ...type.body, margin: 0 }}>{children}</Text>
    </Section>
  </Section>;
}

function Lines({ children }: { children: string }) {
  return children.trim().split("\n").map((line, index) => <span key={index}>{index > 0 ? <br /> : null}{line}</span>);
}

export function OwnerNotificationEmail({ enquiry }: { enquiry: ProjectEnquiry }) {
  const plan = chosenPlan(enquiry);
  return <Shell title="New message">
    <Field label="Name">{enquiry.name}</Field>
    <Field label="Email"><Link href={`mailto:${enquiry.email}`} style={{ color: C.ink, textDecoration: "underline" }}>{enquiry.email}</Link></Field>
    {plan ? <Field label="Plan">{plan}</Field> : null}
    <Field label="Message"><Lines>{enquiry.message}</Lines></Field>
    <Text style={{ ...type.body, marginTop: 24 }}>Reply to this email to answer {firstName(enquiry.name)}.</Text>
    <Text style={type.meta}>{formatWhen(enquiry.submittedAt)} (SAST) · Ref {shortReference(enquiry.id)}</Text>
  </Shell>;
}

// The receipt goes to an address nobody has verified, so it never repeats
// anything the visitor typed.
const CLIENT = {
  title: "Thanks, I got your message.",
  greeting: "Hi there,",
  reply: "I’ll reply within a few days. You’ll get a written scope, timeline and price before any work starts.",
  more: "If you want to add anything, just reply to this email.",
  reason: "This was sent because your email address was entered on the Watermelon Web contact form. If that wasn’t you, you can ignore it.",
} as const;

export function ClientConfirmationEmail({ enquiry }: { enquiry: ProjectEnquiry }) {
  const plan = chosenPlan(enquiry);
  return <Shell title={CLIENT.title}>
    <Text style={type.body}>{CLIENT.greeting}</Text>
    <Text style={type.body}>{CLIENT.reply}</Text>
    {plan ? <Text style={type.body}>You asked about: {plan}.</Text> : null}
    <Text style={type.body}>{CLIENT.more}</Text>
    <Text style={{ ...type.body, margin: "24px 0 32px" }}>{SIGNATURE_NAME}<br />Watermelon Web</Text>
    <Text style={type.meta}>{CLIENT.reason}</Text>
  </Shell>;
}

export function ownerPlainText(enquiry: ProjectEnquiry) {
  const plan = chosenPlan(enquiry);
  return [
    "New message",
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    ...(plan ? [`Plan: ${plan}`] : []),
    "",
    "Message:",
    enquiry.message.trim(),
    "",
    `Reply to this email to answer ${firstName(enquiry.name)}.`,
    `${formatWhen(enquiry.submittedAt)} (SAST) · Ref ${shortReference(enquiry.id)}`,
  ].join("\n");
}

export function clientPlainText(enquiry: ProjectEnquiry) {
  const plan = chosenPlan(enquiry);
  return [
    CLIENT.title,
    "",
    CLIENT.greeting,
    "",
    CLIENT.reply,
    "",
    ...(plan ? [`You asked about: ${plan}.`, ""] : []),
    CLIENT.more,
    "",
    SIGNATURE_NAME,
    "Watermelon Web",
    "",
    CLIENT.reason,
  ].join("\n");
}
