import type { ReactNode } from "react";
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "react-email";
import type { ProjectEnquiry } from "@/lib/project-enquiry";
import { projectBriefSteps } from "@/data/project-brief";
import { ASSETS, C, FONT, SITE_URL, STUDIO_ADDRESS } from "@/lib/email/brand";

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

export function shortReference(id: string) {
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

/** ObsidianUI status-bars inspired chip: live dot + label. */
function StatusChip({ label }: { label: string }) {
  return (
    <Section style={{ margin: "0 0 20px" }}>
      <table
        role="presentation"
        cellPadding={0}
        cellSpacing={0}
        border={0}
        style={{ borderCollapse: "collapse" }}
      >
        <tbody>
          <tr>
            <td
              style={{
                backgroundColor: C.statusBg,
                borderRadius: "999px",
                padding: "8px 14px 8px 12px",
              }}
            >
              <table
                role="presentation"
                cellPadding={0}
                cellSpacing={0}
                border={0}
                style={{ borderCollapse: "collapse" }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{
                        width: 10,
                        paddingRight: 8,
                        verticalAlign: "middle",
                      }}
                    >
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "999px",
                          backgroundColor: C.rind,
                          lineHeight: "8px",
                          fontSize: 0,
                        }}
                      >
                        &nbsp;
                      </div>
                    </td>
                    <td
                      style={{
                        fontFamily: FONT,
                        fontSize: 13,
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        color: C.rind,
                        verticalAlign: "middle",
                      }}
                    >
                      {label}
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    </Section>
  );
}

function BrandLockup() {
  return (
    <Section style={{ margin: "0 0 28px" }}>
      <Row>
        <Column style={{ width: 56, verticalAlign: "middle", paddingRight: 14 }}>
          <Link href={SITE_URL}>
            <Img
              src={ASSETS.logo}
              width={52}
              height={27}
              alt=""
              style={{ display: "block", border: 0, outline: "none" }}
            />
          </Link>
        </Column>
        <Column style={{ verticalAlign: "middle" }}>
          <Link
            href={SITE_URL}
            style={{
              fontFamily: FONT,
              fontSize: 18,
              lineHeight: "1.2",
              letterSpacing: "-0.03em",
              fontWeight: 600,
              color: C.ink,
              textDecoration: "none",
            }}
          >
            Watermelon Web
          </Link>
        </Column>
      </Row>
    </Section>
  );
}

/** ObsidianUI Item rows: muted surface, hairline separators, no nested card. */
function DetailPanel({
  rows,
}: {
  rows: Array<{ label: string; value: string; href?: string }>;
}) {
  return (
    <Section
      style={{
        margin: "0 0 28px",
        backgroundColor: C.surface,
        borderRadius: 16,
        overflow: "hidden",
      }}
    >
      {rows.map((row, index) => {
        const isLast = index === rows.length - 1;
        const value = displayOrDash(row.value);
        return (
          <Row key={row.label}>
            <Column
              style={{
                width: "34%",
                padding: "15px 18px",
                borderBottom: isLast ? "none" : `1px solid ${C.hairline}`,
                verticalAlign: "top",
                fontFamily: FONT,
                fontSize: 13,
                lineHeight: "1.4",
                fontWeight: 500,
                color: C.ink3,
              }}
            >
              {row.label}
            </Column>
            <Column
              style={{
                padding: "15px 18px 15px 0",
                borderBottom: isLast ? "none" : `1px solid ${C.hairline}`,
                verticalAlign: "top",
                fontFamily: FONT,
                fontSize: 15,
                lineHeight: "1.45",
                letterSpacing: "-0.01em",
                fontWeight: 500,
                color: C.ink,
              }}
            >
              {row.href ? (
                <Link
                  href={row.href}
                  style={{
                    color: C.melonInk,
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  {value}
                </Link>
              ) : (
                value
              )}
            </Column>
          </Row>
        );
      })}
    </Section>
  );
}

function BriefQuote({ title, children }: { title: string; children: string }) {
  const lines = children.split("\n");
  return (
    <Section style={{ margin: "0 0 16px" }}>
      <Heading
        as="h2"
        style={{
          margin: "0 0 12px",
          fontFamily: FONT,
          fontSize: 13,
          lineHeight: "1.4",
          fontWeight: 600,
          letterSpacing: "-0.01em",
          color: C.ink,
        }}
      >
        {title}
      </Heading>
      <Section
        style={{
          backgroundColor: C.surface,
          borderRadius: 14,
          borderLeft: `3px solid ${C.melon}`,
          padding: "18px 20px",
        }}
      >
        <Text
          style={{
            margin: 0,
            fontFamily: FONT,
            fontSize: 15,
            lineHeight: "1.65",
            letterSpacing: "-0.01em",
            color: C.ink,
          }}
        >
          {lines.map((line, i) => (
            <span key={`${i}-${line.slice(0, 12)}`}>
              {line}
              {i < lines.length - 1 ? <br /> : null}
            </span>
          ))}
        </Text>
      </Section>
    </Section>
  );
}

function EmailFooter() {
  return (
    <Section style={{ marginTop: 36 }}>
      <Hr
        style={{
          borderColor: C.hairline,
          borderTop: `1px solid ${C.hairline}`,
          margin: "0 0 18px",
        }}
      />
      <Text
        style={{
          margin: 0,
          fontFamily: FONT,
          fontSize: 13,
          lineHeight: "1.5",
          color: C.ink3,
        }}
      >
        <Link
          href={SITE_URL}
          style={{
            color: C.melonInk,
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          watermelon-web.com
        </Link>
      </Text>
      <Text
        style={{
          margin: "4px 0 0",
          fontFamily: FONT,
          fontSize: 13,
          lineHeight: "1.5",
          color: C.ink3,
        }}
      >
        One-person studio in South Africa
      </Text>
      <Text
        style={{
          margin: "8px 0 0",
          fontFamily: FONT,
          fontSize: 12,
          lineHeight: "1.5",
          color: C.ink3,
        }}
      >
        {STUDIO_ADDRESS}
      </Text>
    </Section>
  );
}

function EmailShell({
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
          backgroundColor: C.page,
          color: C.ink,
          fontFamily: FONT,
          WebkitTextSizeAdjust: "100%",
        }}
      >
        <div lang="en" dir="ltr">
          <Section
            style={{
              backgroundColor: C.page,
              padding: "32px 16px 48px",
            }}
          >
            {/* ObsidianUI Card: raised surface, border, rounded-xl */}
            <Container
              style={{
                maxWidth: 560,
                width: "100%",
                backgroundColor: C.raised,
                borderRadius: 20,
                border: `1px solid ${C.hairline}`,
                overflow: "hidden",
                boxShadow: "0 1px 2px rgba(29, 29, 31, 0.04)",
              }}
            >
              <Img
                src={ASSETS.sliceBand}
                width={560}
                height={58}
                alt=""
                style={{
                  display: "block",
                  width: "100%",
                  height: "auto",
                  border: 0,
                  outline: "none",
                }}
              />
              <Section style={{ padding: "32px 28px 36px" }}>
                <BrandLockup />
                {children}
                <EmailFooter />
              </Section>
            </Container>
          </Section>
        </div>
      </Body>
    </Html>
  );
}

const leadStyle = {
  margin: "0 0 24px",
  fontFamily: FONT,
  fontSize: 16,
  lineHeight: "1.6",
  letterSpacing: "-0.01em",
  color: C.ink2,
} as const;

const titleStyle = {
  margin: "0 0 12px",
  fontFamily: FONT,
  fontSize: 28,
  lineHeight: "1.15",
  letterSpacing: "-0.03em",
  fontWeight: 600,
  color: C.ink,
} as const;

/** ObsidianUI raised-button craft: ink fill, soft radius, crisp edge. */
const ctaStyle = {
  backgroundColor: C.ink,
  color: C.canvas,
  fontFamily: FONT,
  fontSize: 15,
  fontWeight: 600,
  letterSpacing: "-0.01em",
  lineHeight: "1.2",
  textDecoration: "none",
  borderRadius: 14,
  padding: "14px 24px",
  border: `1px solid ${C.ink}`,
  display: "inline-block",
} as const;

/** Numbered steps, table-based so they line up in every client. */
function StepList() {
  return (
    <Section style={{ margin: "0 0 28px" }}>
      <Heading as="h2" style={sectionLabelStyle}>
        What happens next
      </Heading>
      {projectBriefSteps.map((step, index) => (
        <Row key={step.title} style={{ marginBottom: index === projectBriefSteps.length - 1 ? 0 : 14 }}>
          <Column style={{ width: 36, verticalAlign: "top" }}>
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "999px",
                backgroundColor: index === 0 ? C.rind : C.surface,
                color: index === 0 ? "#ffffff" : C.ink,
                fontFamily: FONT,
                fontSize: 12,
                fontWeight: 600,
                lineHeight: "24px",
                textAlign: "center",
              }}
            >
              {index === 0 ? "✓" : index + 1}
            </div>
          </Column>
          <Column style={{ verticalAlign: "top" }}>
            <Text
              style={{
                margin: 0,
                fontFamily: FONT,
                fontSize: 15,
                lineHeight: "1.45",
                letterSpacing: "-0.01em",
                fontWeight: 600,
                color: C.ink,
              }}
            >
              {index === 0 ? "Brief shared. Done." : step.title}
            </Text>
            {index === 0 ? null : (
              <Text
                style={{
                  margin: "2px 0 0",
                  fontFamily: FONT,
                  fontSize: 14,
                  lineHeight: "1.5",
                  color: C.ink2,
                }}
              >
                {step.copy}
              </Text>
            )}
          </Column>
        </Row>
      ))}
    </Section>
  );
}

const sectionLabelStyle = {
  margin: "0 0 12px",
  fontFamily: FONT,
  fontSize: 13,
  lineHeight: "1.4",
  fontWeight: 600,
  letterSpacing: "-0.01em",
  color: C.ink,
} as const;

export function OwnerNotificationEmail({
  enquiry,
}: {
  enquiry: ProjectEnquiry;
}) {
  const replyHref = `mailto:${enquiry.email}?subject=${encodeURIComponent(
    `Re: ${enquiry.projectTypeLabel} | ${enquiry.name}`,
  )}`;
  const summary = [enquiry.projectTypeLabel, enquiry.timeline.trim(), enquiry.business.trim()]
    .filter(Boolean)
    .join(" · ");

  return (
    <EmailShell
      preview={`${summary}. ${enquiry.message.replace(/\s+/g, " ").slice(0, 90)}`}
      title="New project brief"
    >
      <StatusChip label="New enquiry" />
      <Heading as="h1" style={titleStyle}>
        {enquiry.name}
      </Heading>
      <Text style={leadStyle}>{summary}</Text>
      <BriefQuote title="What they need">{enquiry.message}</BriefQuote>
      <Section style={{ margin: "24px 0 32px" }}>
        <Button href={replyHref} style={ctaStyle}>
          {`Reply to ${firstName(enquiry.name)}`}
        </Button>
        <Text
          style={{
            margin: "10px 0 0",
            fontFamily: FONT,
            fontSize: 13,
            lineHeight: "1.5",
            color: C.ink3,
          }}
        >
          Or just hit reply. It goes straight to {enquiry.email}.
        </Text>
      </Section>
      <Heading as="h2" style={sectionLabelStyle}>
        Details
      </Heading>
      <DetailPanel
        rows={[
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
            href: websiteHref(enquiry.website),
          },
          { label: "Timeline", value: enquiry.timeline },
          { label: "Submitted", value: formatWhen(enquiry.submittedAt) },
          { label: "Reference", value: shortReference(enquiry.id) },
        ]}
      />
    </EmailShell>
  );
}

export function ClientConfirmationEmail({
  enquiry,
}: {
  enquiry: ProjectEnquiry;
}) {
  const name = firstName(enquiry.name);

  return (
    <EmailShell
      preview="It’s in my inbox. I’ll reply in the coming days with a clear next step."
      title="Thanks. Your brief is in."
    >
      <StatusChip label="Brief received" />
      <Heading as="h1" style={titleStyle}>
        {`Thanks, ${name}. Your brief is in.`}
      </Heading>
      <Text style={leadStyle}>
        I’ll read it properly and reply in the coming days. You’re dealing with
        me directly: one person for planning, design and build.
      </Text>
      <StepList />
      <BriefQuote title="What you sent">{enquiry.message}</BriefQuote>
      <DetailPanel
        rows={[
          { label: "Project", value: enquiry.projectTypeLabel },
          ...(enquiry.timeline.trim()
            ? [{ label: "Timeline", value: enquiry.timeline }]
            : []),
          { label: "Reference", value: shortReference(enquiry.id) },
        ]}
      />
      <Text style={{ ...leadStyle, marginBottom: 0 }}>
        Forgot something, or it’s urgent? Just reply to this email. It comes
        straight to me.
      </Text>
      <Text
        style={{
          margin: "28px 0 0",
          fontFamily: FONT,
          fontSize: 16,
          lineHeight: "1.45",
          letterSpacing: "-0.01em",
          fontWeight: 600,
          color: C.ink,
        }}
      >
        Watermelon Web
      </Text>
    </EmailShell>
  );
}

export function ownerPlainText(enquiry: ProjectEnquiry) {
  return [
    `New project brief from ${enquiry.name}`,
    "",
    "What they need:",
    enquiry.message,
    "",
    `Reply to this email to answer ${firstName(enquiry.name)} directly.`,
    "",
    `Email: ${enquiry.email}`,
    `Business: ${enquiry.business || "Not provided"}`,
    `Project: ${enquiry.projectTypeLabel}`,
    `Website: ${enquiry.website || "Not provided"}`,
    `Timeline: ${enquiry.timeline || "Not provided"}`,
    `Submitted: ${formatWhen(enquiry.submittedAt)}`,
    `Reference: ${shortReference(enquiry.id)}`,
    "",
    SITE_URL,
    STUDIO_ADDRESS,
  ].join("\n");
}

export function clientPlainText(enquiry: ProjectEnquiry) {
  const name = firstName(enquiry.name);
  return [
    `Thanks, ${name}. Your brief is in.`,
    "",
    "I’ll read it properly and reply in the coming days. You’re dealing with me directly: one person for planning, design and build.",
    "",
    "What happens next:",
    "1. Brief shared. Done.",
    ...projectBriefSteps.slice(1).map((step, i) => `${i + 2}. ${step.title}: ${step.copy}`),
    "",
    "What you sent:",
    enquiry.message,
    "",
    `Project: ${enquiry.projectTypeLabel}`,
    ...(enquiry.timeline.trim() ? [`Timeline: ${enquiry.timeline}`] : []),
    `Reference: ${shortReference(enquiry.id)}`,
    "",
    "Forgot something, or it’s urgent? Just reply to this email. It comes straight to me.",
    "",
    "Watermelon Web",
    SITE_URL,
    STUDIO_ADDRESS,
  ].join("\n");
}
