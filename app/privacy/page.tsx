import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { legalConfig } from "@/data/legal";
import { createSeoMetadata } from "@/data/seo";

const pageTitle = "Privacy Policy";
const pageDescription =
  "How Watermelon Web collects, uses, protects, retains, and shares personal information in line with South African privacy principles and POPIA.";
const pagePath = "/privacy";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title={pageTitle}
      eyebrow="Your information"
      heading={
        <>
          Privacy Policy
        </>
      }
      description="This policy explains what personal information Watermelon Web may collect, why we use it, and the choices available to you. It is written with South Africa’s Protection of Personal Information Act (POPIA) in mind."
      path={pagePath}
    >
      <LegalSection id="who-this-applies-to" title="1. Who this policy applies to">
        <p>
          This policy applies when you visit the Watermelon Web website, send an enquiry, request a
          quote, become a client, make a payment, or otherwise communicate or share information with
          us. Watermelon Web is responsible for deciding how the personal information described here
          is used.
        </p>
      </LegalSection>

      <LegalSection id="information" title="2. Personal information we collect">
        <p>Depending on how you interact with us, we may collect:</p>
        <ul>
          <li>your name, business name, email address, phone or WhatsApp number;</li>
          <li>your website, domain, business details, and billing or invoice information;</li>
          <li>project messages, briefs, approvals, and support conversations;</li>
          <li>files, logos, text, photos, images, and other content supplied for a project;</li>
          <li>payment status and transaction references from a payment provider; and</li>
          <li>basic contact-form, cookie, device, or website analytics information where used.</li>
        </ul>
        <p>
          Please avoid sending personal information that is not needed for your enquiry or project.
        </p>
      </LegalSection>

      <LegalSection id="purposes" title="3. Why we use it">
        <p>We use personal information where reasonably needed to:</p>
        <ul>
          <li>respond to enquiries and prepare quotes or project recommendations;</li>
          <li>design, build, host, maintain, and support websites or web apps;</li>
          <li>process payments and manage invoices and business records;</li>
          <li>communicate about projects, approvals, support, security, or service changes;</li>
          <li>operate, secure, understand, and improve our website and services; and</li>
          <li>meet legal, tax, accounting, fraud-prevention, or regulatory obligations.</li>
        </ul>
        <p>
          We process information only where there is an appropriate reason under applicable law,
          such as performing an agreement, taking steps you requested, complying with law, pursuing
          a legitimate business purpose, or relying on consent where consent is required.
        </p>
      </LegalSection>

      <LegalSection id="payments" title="4. Payment information">
        <p>
          We use Yoco for client payments. If you pay through Yoco, its privacy policy, available on the{" "}
          <a href="https://www.yoco.com/za/">Yoco website</a>, explains how it handles your payment
          information. Other agreed providers handle
          payment details under their own privacy terms.
        </p>
        <p>
          Card details are entered on Yoco’s payment page and handled by Yoco, not by Watermelon Web. We do not store card details. We may receive limited information such
          as the payer&apos;s name, payment status, amount, date, and transaction reference so we can
          manage the service and our records.
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="5. When information is shared">
        <p>
          We do not sell personal information. We share it only where reasonably needed with service
          providers such as hosting platforms, domain providers, payment processors, email delivery
          providers, analytics providers, accountants, or technical suppliers. We may also share it when
          required by law, to protect legal rights, or with your instruction or permission.
        </p>
        <p>
          Some providers may process information outside South Africa. Where that happens, we aim to
          use reputable providers and appropriate contractual or legal safeguards as required.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="6. Cookies, forms, and analytics">
        <p>
          Our site may use essential cookies, analytics, and the on-site project brief form
          to keep the site working, understand general usage, prevent abuse, and receive enquiries.
          Project briefs are emailed to us (and confirmed to you) through our email delivery provider.
          The tools in use may change as the website develops. You can control non-essential cookies
          through available site settings or your browser, although blocking some technology may
          affect how the site works.
        </p>
      </LegalSection>

      <LegalSection id="security" title="7. Security">
        <p>
          We use reasonable technical and organisational safeguards suited to the information and
          services involved. These may include access controls, secure providers, software updates,
          backups, and limited access to project information. No website, email system, storage
          service, or internet transmission is 100% secure, so absolute security cannot be promised.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="8. How long we keep information">
        <p>
          We keep personal information only for as long as reasonably needed for the purpose it was
          collected, including project delivery, support, security, legal, tax, accounting, dispute,
          and record-keeping needs. When information is no longer required or authorised to be kept,
          we will take reasonable steps to delete, destroy, or de-identify it.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="9. Your choices and rights">
        <p>
          Subject to POPIA and other applicable law, you may ask us to confirm whether we hold your
          personal information, request access to it, or ask us to correct, update, delete, or destroy
          information that is inaccurate, excessive, out of date, unlawfully obtained, or no longer
          authorised to be kept. You may also object to certain processing where the law allows.
        </p>
        <p>
          We may need to verify your identity before acting on a request, and some information may
          need to be retained where the law or an existing legal obligation requires it. You may also
          lodge a complaint with South Africa&apos;s Information Regulator if you believe your information
          has been handled unlawfully.
        </p>
      </LegalSection>

      <LegalSection id="marketing" title="10. Marketing messages">
        <p>
          Where we send marketing messages, you can opt out at any time by using the unsubscribe
          option provided or asking us to stop. We may still send necessary project, payment,
          security, or service messages that are not marketing.
        </p>
      </LegalSection>

      <LegalSection id="contact-changes" title="11. Contact and policy changes">
        <p>
          To ask a privacy question or exercise a privacy right, email us at{" "}
          <a href={legalConfig.contactEmailHref}>{legalConfig.contactEmail}</a>. Please describe your
          request clearly so we can respond appropriately.
        </p>
        <p>
          This is a general website privacy policy and may be updated when our tools, services, or
          legal duties change. The latest version applies from the “Last updated” date shown above.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

