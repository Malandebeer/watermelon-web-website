import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { VerifiedBadge } from "@/components/ui/verified-badge";
import { lateInvoicePolicy, legalConfig } from "@/data/legal";
import { createSeoMetadata } from "@/data/seo";
import styles from "../legal.module.css";

const pageTitle = "Terms & Conditions";
const pageDescription =
  "Plain-language terms for Watermelon Web website design, development, subscriptions, hosting support, maintenance, and custom web app services.";
const pagePath = "/terms";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default function TermsPage() {
  return (
    <LegalPage
      title={pageTitle}
      eyebrow="Legal"
      heading={
        <>
          Terms <em>& Conditions.</em>
        </>
      }
      description="How Watermelon Web works with clients: projects, payments, support, ownership, and what each side can expect. Written in plain language."
      path={pagePath}
    >
      <LegalSection id="who-we-are" title="1. Who we are">
        <p>
          Watermelon Web is a South African web design and web app service. We work with local
          businesses and can also work with clients elsewhere in South Africa and worldwide.
        </p>
        <dl className={styles.details}>
          <div>
            <dt>Website</dt>
            <dd><a href={legalConfig.website}>{legalConfig.website}</a></dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd><a href={legalConfig.contactEmailHref}>{legalConfig.contactEmail}</a></dd>
          </div>
          {legalConfig.businessDetails.map((detail) => (
            <div key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      </LegalSection>

      <LegalSection id="services" title="2. Services">
        <p>
          We provide website strategy, design and development, hosting setup, maintenance,
          support, updates, and custom web app features when they are specifically agreed. A
          service may be supplied as a once-off project, a monthly package, or a custom agreement.
        </p>
      </LegalSection>

      <LegalSection id="scope" title="3. Quotes, acceptance, and scope">
        <p>
          Work begins only after the client accepts a written quote, package, invoice, payment or
          subscription request, or confirms the work in a recorded WhatsApp or email conversation.
          Those records, together with these terms, form the agreed scope.
        </p>
        <p>
          Anything not listed in the agreed scope is extra work and may be quoted, scheduled, or
          billed separately. We will try to flag scope changes before doing the additional work.
        </p>
      </LegalSection>

      <LegalSection id="client-responsibilities" title="4. Client responsibilities">
        <p>The client agrees to provide, where needed:</p>
        <ul>
          <li>accurate business information, text, logos, photos, and other project content;</li>
          <li>access to domains, hosting, email, platforms, or third-party accounts;</li>
          <li>clear approvals, decisions, and feedback within a reasonable time; and</li>
          <li>a contact person who is authorised to make project decisions.</li>
        </ul>
        <p>
          Missing content, access, approvals, or slow feedback may move the timeline or launch date.
          The client confirms that they have permission to use every logo, photo, text, trademark,
          media item, and piece of business information they supply, and that our use of it for the
          project will not infringe another person&apos;s rights.
        </p>
      </LegalSection>

      <LegalSection
        id="payments"
        title="5. Payments and subscriptions"
        headingAccessory={<VerifiedBadge href="https://stitch.money/" provider="Stitch" />}
      >
        <p>
          Prices, deposits, due dates, and billing frequency will be shown in the accepted quote,
          invoice, package, or payment request. We use <a href="https://stitch.money/">Stitch</a>,
          a South African payment gateway, to collect client payments. Your invoice or payment
          request will tell you how to pay. We may agree to another payment method in writing.
        </p>
        <p>
          The monthly website plan has no minimum term. It includes the new website, domain,
          hosting and all future website changes for the monthly fee. The client can cancel
          with 30 days&apos; written notice.
        </p>
        <p>
          Approving a subscription authorises recurring billing at the agreed amount and frequency
          until it is cancelled in line with the applicable agreement and our Refunds &amp;
          Cancellation Policy. Your payment provider handles your payment details. Watermelon Web
          does not store full card details.
        </p>
      </LegalSection>

      <LegalSection id="late-payment" title="6. Late or failed payments">
        <p>{lateInvoicePolicy}</p>
        <p>
          If a payment outside the invoice process fails or becomes overdue, we will give you a
          reasonable chance to fix it. After reasonable notice, we may pause updates, support,
          hosting-related services, or the website until your account is up to date.
        </p>
      </LegalSection>

      <LegalSection id="domains-hosting" title="7. Domains, hosting, and third-party costs">
        <p>
          The monthly website plan includes the domain and hosting. For once-off projects and
          custom web apps, domain, hosting and other third-party costs follow the accepted quote.
        </p>
        <p>
          If a client cancels, we can discuss a reasonable domain transfer or site export where the
          service and technology allow it. Amounts already due must be settled first, and the client
          may need to open or pay for their own replacement accounts.
        </p>
      </LegalSection>

      <LegalSection id="revisions" title="8. Revisions and ongoing updates">
        <p>
          All future changes to the website are included while the monthly website subscription
          is paid. Once-off upgrades and custom web apps follow their agreed scope and revision
          arrangements.
        </p>
      </LegalSection>

      <LegalSection id="approval" title="9. Review, approval, and launch">
        <p>
          The client will have a reasonable opportunity to review the project before launch. Once
          the client approves the work or starts using it publicly, the project is treated as
          accepted, except for genuine bugs or items recorded as incomplete. A preference change or
          new request after approval is not automatically a bug.
        </p>
      </LegalSection>

      <LegalSection id="ownership" title="10. Ownership and intellectual property">
        <p>
          The client keeps ownership of content they supply. Watermelon Web owns the website
          provided through the monthly plan. The client can use it for their business and request
          changes for as long as the subscription is paid. The monthly subscription does not
          transfer ownership of the website. Use under this plan ends on the confirmed
          cancellation date.
        </p>
        <p>
          For once-off projects and custom web apps, use and ownership arrangements follow the
          accepted written quote.
        </p>
        <p>
          Watermelon Web may keep ownership of reusable code, frameworks, templates, components,
          tools, methods, processes, and general know-how used across projects. Third-party assets
          remain subject to their own licences. We may show the completed project in our portfolio
          and marketing unless the client asks us in writing not to.
        </p>
      </LegalSection>

      <LegalSection id="results" title="11. No guarantee of business results">
        <p>
          We can design, build, and maintain the agreed website or app, but we cannot guarantee
          sales, leads, revenue, search rankings, a specific Google position, traffic, or social
          media results. Those outcomes depend on many factors outside the website itself.
        </p>
      </LegalSection>

      <LegalSection id="third-parties" title="12. Third-party services">
        <p>
          Websites often depend on services outside our control, including Stitch, Vercel,
          Supabase, domain registrars, hosting providers, Google, WhatsApp, email providers, and
          other platforms. We are not responsible for their outages, price or policy changes,
          security incidents, account restrictions, or service decisions, although we will
          reasonably assist with issues where that support is included.
        </p>
      </LegalSection>

      <LegalSection id="acceptable-use" title="13. Acceptable use">
        <p>
          Clients may not use our work or services for illegal, fraudulent, harmful, abusive,
          hateful, infringing, deceptive, or malicious activity. We may refuse, pause, or end work
          connected to this kind of use, subject to applicable law and reasonable notice where
          appropriate.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="14. Reasonable limitation of liability">
        <p>
          We will perform the agreed services with reasonable care. To the extent legally allowed,
          Watermelon Web&apos;s total liability for a claim connected to an affected service is limited
          to the amount the client paid us for that affected service. We are not liable for indirect
          or consequential loss that was not reasonably foreseeable.
        </p>
        <p>
          Nothing in these terms excludes or limits liability for fraud, gross negligence, or any
          liability or consumer right that South African law does not allow us to exclude or limit.
        </p>
      </LegalSection>

      <LegalSection id="authority" title="15. Authority to accept">
        <p>
          The person accepting a quote, invoice, package, payment request, or subscription confirms
          that they have legal capacity and are authorised to act for the client or business. Where
          the law requires it, acceptance must be confirmed by a parent, guardian, or another duly
          authorised representative.
        </p>
      </LegalSection>

      <LegalSection id="changes-law" title="16. Changes and governing law">
        <p>
          These are general website terms and may be updated as our services or legal obligations
          change. The latest version published here applies from the “Last updated” date, while any
          separately agreed written terms continue to apply to the extent stated in that agreement.
        </p>
        <p>
          South African law applies to these terms. The parties should first try to resolve any
          concern in good faith and may use any consumer or legal remedies available under South
          African law.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
