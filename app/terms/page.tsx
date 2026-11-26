import type { Metadata } from "next";
import Link from "next/link";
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

/** A quick orientation only. Each line restates a clause below; the clauses are what apply. */
const keyPoints = [
  { label: "Monthly plan", text: "No minimum term. Cancel with 30 days’ written notice." },
  { label: "Payments", text: "By card through a Yoco payment link we send you. We never charge your card automatically." },
  { label: "Ownership", text: "You own your content. We own the website you use on the monthly plan." },
  { label: "Governing law", text: "South African law applies." },
] as const;

export default function TermsPage() {
  return (
    <LegalPage
      title={pageTitle}
      eyebrow="Legal"
      heading={
        <>
          Terms & Conditions
        </>
      }
      description="The terms for working with Watermelon Web: projects, payments, support and ownership."
      path={pagePath}
      keyPoints={keyPoints}
    >
      <LegalSection id="who-we-are" title="1. Who we are">
        <p>
          Watermelon Web is a South African web design and web app service. We work with
          businesses in South Africa and abroad.
        </p>
        <p>
          In these terms, “we”, “us” and “Watermelon Web” mean WATERMELON WEB, a sole
          proprietorship. “You” and “the client” mean the person or business we do work for.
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
          support and updates. We also build custom web app features where we have specifically
          agreed to. Services may be supplied as a once-off project, a monthly package, or a
          custom agreement.
        </p>
      </LegalSection>

      <LegalSection id="scope" title="3. Quotes, acceptance, and scope">
        <p>
          We start work once you accept a written quote, package, invoice, payment request or
          subscription request, or confirm the work in an email or WhatsApp conversation that we
          can keep as a record. Accepting electronically is valid and binding; you do not need to
          sign a paper copy. That record, together with these terms, forms the agreed scope.
        </p>
        <p>
          Anything outside the agreed scope is extra work. We may quote, schedule and bill it
          separately, and we will try to flag it before we start.
        </p>
      </LegalSection>

      <LegalSection id="client-responsibilities" title="4. What we need from you">
        <p>Where needed, you agree to give us:</p>
        <ul>
          <li>accurate business information, text, logos, photos and other content;</li>
          <li>access to domains, hosting, email, platforms and third-party accounts;</li>
          <li>clear approvals, decisions and feedback within a reasonable time; and</li>
          <li>a contact person who is authorised to make project decisions.</li>
        </ul>
        <p>
          Missing content, access or approvals, or slow feedback, may move the timeline or launch
          date.
        </p>
        <p>
          You confirm that you have permission to use everything you give us, including logos,
          photos, text, trademarks, media and business information, and that our use of it for
          your project will not infringe anyone else’s rights. You give us permission to use that
          content to deliver the services.
        </p>
      </LegalSection>

      <LegalSection
        id="payments"
        title="5. Payments and monthly billing"
        headingAccessory={<VerifiedBadge href="https://www.yoco.com/za/" provider="Yoco" />}
      >
        <p>
          The accepted quote, invoice, package or payment request will show the price, any
          deposit, the due dates and how often you will be billed. We use{" "}
          <a href="https://www.yoco.com/za/">Yoco</a>, a South African payment provider, to collect
          payments. We send you a Yoco payment link by email or WhatsApp, and you pay it by card
          on Yoco’s secure payment page. We may agree to another payment method in writing.
        </p>
        <p>
          The monthly website plan has no minimum term. For the monthly fee, it includes the new
          website, the domain, hosting and all future website changes. You can cancel with 30 days’
          written notice.
        </p>
        <p>
          We never charge your card automatically. For the monthly plan, we send you a new Yoco
          payment link for each billing period, and nothing is charged until you open the link and
          pay it. Your card details are entered on Yoco’s payment page and handled by Yoco under
          its own terms and privacy policy. We do not store your card details.
        </p>
        <p>
          Not paying a link does not cancel the monthly plan. To cancel, give notice under our{" "}
          <Link href="/refunds-cancellations">Refunds &amp; Cancellation Policy</Link>. Amounts that
          fall due up to the confirmed cancellation date remain payable.
        </p>
      </LegalSection>

      <LegalSection id="late-payment" title="6. Late or failed payments" important>
        <p>{lateInvoicePolicy}</p>
        <p>
          If a payment link expires or a card payment is declined, we will send you a new link on
          request. If a payment is still overdue after that, we will give you a reasonable chance
          to put it right. After reasonable notice, we may pause updates,
          support, hosting-related services or the website until your account is up to date.
        </p>
      </LegalSection>

      <LegalSection id="domains-hosting" title="7. Domains, hosting, and third-party costs">
        <p>
          The monthly website plan includes the domain and hosting. For once-off projects and
          custom web apps, domain, hosting and other third-party costs follow the accepted quote.
        </p>
        <p>
          If you cancel, we will discuss a reasonable domain transfer or site export with you,
          where the service and technology allow it. Amounts already due must be settled first,
          and you may need to open and pay for your own replacement accounts.
        </p>
      </LegalSection>

      <LegalSection id="revisions" title="8. Revisions and ongoing updates">
        <p>
          While your monthly website subscription is paid, all future changes to the website are
          included. Once-off upgrades and custom web apps follow the revision arrangements in
          their agreed scope.
        </p>
      </LegalSection>

      <LegalSection id="approval" title="9. Review, approval, and launch">
        <p>
          You will have a reasonable opportunity to review the project before it launches. Once
          you approve it or start using it publicly, we treat it as accepted, except for genuine
          bugs and items recorded as incomplete. A change of mind or a new request after approval
          is not a defect, but we can handle it as an update or as extra work under the agreed
          scope. This does not affect your rights under consumer law.
        </p>
      </LegalSection>

      <LegalSection id="ownership" title="10. Ownership and intellectual property" important>
        <p>You keep ownership of the content you supply.</p>
        <p>
          Watermelon Web owns the website we provide through the monthly plan. While the
          subscription is paid, you may use it for your business and ask us for changes. This is
          a right to use the website, not a transfer of ownership, and it ends on the confirmed
          cancellation date.
        </p>
        <p>
          For once-off projects and custom web apps, ownership and use follow the accepted
          written quote.
        </p>
        <p>
          We keep ownership of reusable code, frameworks, templates, components, tools, methods,
          processes and general know-how that we use across projects. Third-party assets stay
          subject to their own licences. Unless you ask us in writing not to, we may show the
          completed project in our portfolio and marketing.
        </p>
      </LegalSection>

      <LegalSection id="results" title="11. No guarantee of business results">
        <p>
          We will design, build and maintain the agreed website or app, but we cannot guarantee
          sales, leads, revenue, search rankings, a particular Google position, traffic or social
          media results. Those outcomes depend on many factors outside the website itself.
        </p>
      </LegalSection>

      <LegalSection id="third-parties" title="12. Third-party services">
        <p>
          Websites rely on services outside our control, such as payment providers (including
          Yoco), hosting and infrastructure providers, domain registrars, Google, WhatsApp and
          email providers. We are not responsible for their outages, price or policy changes,
          security incidents, account restrictions or other decisions. Where support for the issue
          is included in your plan, we will reasonably help you deal with it.
        </p>
      </LegalSection>

      <LegalSection id="acceptable-use" title="13. Acceptable use">
        <p>
          You may not use our work or services for anything illegal, fraudulent, harmful,
          abusive, hateful, infringing, deceptive or malicious. We may refuse, pause or end work
          connected with that kind of use, giving reasonable notice where appropriate and subject
          to applicable law.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="14. Limitation of liability" important>
        <p>
          We will perform the agreed services with reasonable care and skill. To the extent the
          law allows, our total liability for a claim connected to a service is limited to the
          amount you paid us for that service. We are not liable for indirect or consequential
          loss that was not reasonably foreseeable when we agreed to the work.
        </p>
        <p>
          Nothing in these terms excludes or limits our liability for fraud or gross negligence,
          or any liability or consumer right that South African law does not allow us to exclude
          or limit.
        </p>
      </LegalSection>

      <LegalSection id="authority" title="15. Who can accept these terms">
        <p>
          Whoever accepts a quote, invoice, package, payment request or subscription confirms that
          they have legal capacity and are authorised to act for the client or business. Where the
          law requires it, a parent, guardian or other authorised representative must confirm the
          acceptance.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="16. Changes to these terms">
        <p>
          We may update these terms as our services or legal obligations change. The latest
          version published here applies to new agreements from the “Last updated” date. If a
          change would materially affect an agreement you already have with us, we will give you
          reasonable notice before it applies to you. Separately agreed written terms continue to
          apply to the extent that agreement says so.
        </p>
      </LegalSection>

      <LegalSection id="governing-law" title="17. Governing law and disputes">
        <p>
          South African law governs these terms. If a concern comes up, we ask both sides to try
          to resolve it in good faith first. Either of us may still use the consumer and legal
          remedies available under South African law, including approaching the National Consumer
          Commission or a competent court.
        </p>
      </LegalSection>

      <LegalSection id="general" title="18. General">
        <p>
          These terms, together with any accepted quote or written agreement, are the whole
          agreement between us for the services. If a quote or written agreement conflicts with
          these terms, the quote or agreement applies to that project. If any part of these terms
          is found to be invalid or unenforceable, the rest stays in force. If we do not enforce a
          right straight away, we have not given it up.
        </p>
        <p>
          We will send notices to the email address or WhatsApp number you gave us, so please keep
          your contact details up to date. Please send notices to us at the email address listed
          above.
        </p>
        <p>
          We are not responsible for delay or failure caused by events outside our reasonable
          control, such as power or internet outages, load shedding, provider failures, natural
          disasters or changes in law.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
