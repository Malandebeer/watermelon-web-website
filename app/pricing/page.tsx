import type { Metadata } from "next";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { ClosingInvitation } from "@/components/closing-invitation";
import { JsonLd } from "@/components/json-ld";
import {
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { PricingPlans } from "@/components/pricing-plans";
import { StudioFaq } from "@/components/studio-faq";
import { getPricingPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import { localizeRandText } from "@/lib/currency";
import { getRequestCurrency } from "@/lib/request-currency";
import styles from "@/app/studio.module.css";

const pageTitle = "Website Design Prices in South Africa";
const pageDescription =
  "Simple Watermelon Web pricing for new websites from R499 per month, existing site upgrades from R2\u00a0000, and quoted custom web apps.";
const pagePath = "/pricing";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const includedItems = [
  "Direct work with the person designing and building the site.",
  "Fast-loading pages that work with keyboards and screen readers.",
  "Mobile-first layouts and clean, considered interactions.",
  "Search basics handled: structure, metadata, sitemap, social cards and robots.",
  "One revision round per stage, more if the work needs it.",
  "Launch support and a post-launch tidy-up. The monthly website plan also includes your domain, hosting and all future website changes.",
];

export default async function PricingPage() {
  const { home } = siteContent;
  const currency = await getRequestCurrency();
  const faq = home.pricingPreview.faq.map((item) => ({
    question: localizeRandText(item.question, currency),
    answer: localizeRandText(item.answer, currency),
  }));

  return (
    <MarketingPage>
      <PageHero
        title="What a website costs."
        description="The monthly website plan includes your new site, domain, hosting and all future website changes. No minimum term, with 30 days’ written notice to cancel."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Pricing" }]}
      />

      <PageSection>
        <PricingPlans headingLevel="h2" />
      </PageSection>

      <PageSection>
        <SectionHeading
          title="Included in every project"
          description="Every website covers planning, design, a responsive build, search basics and launch."
        />
        <ul className={styles.checkGrid}>
          {includedItems.map((line) => (
            <li key={line}>
              <Check aria-hidden="true" />
              {line}
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection alt>
        <div className={styles.split}>
          <SectionHeading title="Pricing questions" />
          <StudioFaq
            items={[
              ...faq,
              {
                question: "How do I pay for my website?",
                answer: (
                  <>
                    We use Stitch, a South African payment gateway, to collect client payments.
                    Use the details on your invoice or payment request when you{" "}
                    <a href={siteContent.paymentHref}>pay through Stitch</a>.
                  </>
                ),
              },
            ]}
          />
        </div>
      </PageSection>

      <ClosingInvitation />

      <JsonLd
        id="watermelon-pricing-page-structured-data"
        data={getPricingPageStructuredData()}
      />
    </MarketingPage>
  );
}
