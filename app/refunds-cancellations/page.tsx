import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { lateInvoicePolicy, legalConfig } from "@/data/legal";
import { createSeoMetadata } from "@/data/seo";
import styles from "../legal.module.css";

const pageTitle = "Refunds & Cancellation Policy";
const pageDescription =
  "How to cancel Watermelon Web services, manage PayFast subscriptions, understand notice periods, and request a fair refund for undelivered work.";
const pagePath = "/refunds-cancellations";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default function RefundsCancellationsPage() {
  return (
    <LegalPage
      title={pageTitle}
      eyebrow="Simple and fair"
      heading={
        <>
          Refunds <em>& cancellations.</em>
        </>
      }
      description="This policy explains how cancellations, subscription billing, refunds, and handover arrangements work for Watermelon Web projects and ongoing services."
      path={pagePath}
    >
      <LegalSection id="summary" title="1. The short version">
        <p className={styles.summary}>
          The monthly website plan has no minimum term. Give 30 days&apos; written notice to cancel.
          We confirm the end date and stop recurring billing from that date.
        </p>
      </LegalSection>

      <LegalSection id="cancel" title="2. How to cancel">
        <p>
          Send your cancellation by email, WhatsApp, or another written message we can keep as a
          record. Email is best: <a href={legalConfig.contactEmailHref}>{legalConfig.contactEmail}</a>.
        </p>
        <p>
          Please include the business name and website or domain. You may include a reason if you
          want to, but you do not have to. We will confirm receipt, any notice period, the effective
          end date, amounts still due, and practical hosting, domain, or handover steps.
        </p>
      </LegalSection>

      <LegalSection id="payfast" title="3. PayFast subscriptions">
        <p>
          If you pay through a PayFast subscription, Watermelon Web can cancel the subscription from
          the PayFast dashboard after receiving your written request. You may also be able to manage
          or cancel it through your PayFast buyer account where PayFast makes that option available.
        </p>
        <p>
          Cancelling the PayFast payment alone does not automatically close every service obligation
          or practical arrangement. Please also send written notice to Watermelon Web so billing,
          website, domain, hosting, support, and handover arrangements can be closed properly.
        </p>
      </LegalSection>

      <LegalSection id="notice" title="4. Notice periods">
        <p>
          The monthly website plan can be cancelled at any time with 30 days&apos; written notice.
          There is no minimum term. The service continues through the notice period, subject to
          the late-payment policy below. Amounts due up to the confirmed cancellation date remain
          payable.
        </p>
        <p>
          Where the Consumer Protection Act applies to a fixed-term agreement, the client may cancel
          with 20 business days&apos; written notice and remains responsible for amounts due up to the
          cancellation date. A reasonable cancellation charge may apply only where the law allows
          it, taking account of the circumstances and value already provided. Nothing here creates an
          unlawful lock-in or removes a statutory cancellation right.
        </p>
      </LegalSection>

      <LegalSection id="refunds" title="5. Refunds">
        <p>
          Once design, development, support, hosting, domain, or setup work has started, amounts for
          work already done and non-recoverable third-party costs may be non-refundable. This can
          include domain registrations, hosting, paid plugins, templates, integrations, licences,
          transaction fees, and setup costs already committed for the client.
        </p>
        <p>
          If a client paid in advance for work that has not started or a service that has not been
          delivered, we may provide a full or partial refund after deducting work already performed
          and reasonable third-party costs already incurred. We will explain the calculation clearly.
          Any refund or cooling-off right required by law will still be respected.
        </p>
      </LegalSection>

      <LegalSection id="cooling-off" title="6. Direct marketing cooling-off rights">
        <p>
          If an agreement resulted from direct marketing and the Consumer Protection Act gives the
          client a cooling-off right, the client may cancel within the applicable cooling-off period
          by written notice. Any refund required by the Act will be handled within the legally
          required period. This clause does not narrow any other cooling-off right that may apply.
        </p>
      </LegalSection>

      <LegalSection id="failed-payments" title="7. Late or failed payments">
        <p>{lateInvoicePolicy}</p>
        <p>
          If a subscription payment fails outside the invoice process, we will try to contact you
          and give you a reasonable opportunity to correct the payment. Continued non-payment may
          lead to paused support, updates, or temporary website suspension after reasonable notice.
        </p>
      </LegalSection>

      <LegalSection id="after-cancellation" title="8. What happens after cancellation">
        <ul>
          <li>Recurring billing stops from the confirmed cancellation date.</li>
          <li>Support and included updates stop on the confirmed cancellation date.</li>
          <li>Use of the website under the monthly plan ends on that date. Ownership remains with Watermelon Web.</li>
          <li>Invoices and other amounts already due remain payable.</li>
          <li>Hosting, domain transfer, and a site export or handover can be discussed.</li>
          <li>The client may need to arrange and pay for replacement hosting or third-party accounts.</li>
        </ul>
        <p>
          If the client does not transfer the site or arrange ongoing hosting, we may remove hosted
          services after reasonable written notice. We will try to allow enough time for a practical
          handover, subject to security, provider limits, and unpaid amounts.
        </p>
      </LegalSection>

      <LegalSection id="fees-changes" title="9. No surprise fees and policy changes">
        <p>
          Any cancellation, administration, export, or domain-transfer fee must be reasonable,
          connected to actual work or cost, and communicated before it is charged. There is no hidden
          penalty simply for asking to cancel.
        </p>
        <p>
          This is a general website policy and may be updated as our services or legal obligations
          change. The latest version applies from the “Last updated” date, subject to any rights or
          written terms that already apply to an existing agreement.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

