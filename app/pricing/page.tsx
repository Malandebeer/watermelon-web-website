import type { Metadata } from "next";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { AdProfiles } from "@/components/ad-profiles";
import { ClosingInvitation } from "@/components/closing-invitation";
import { JsonLd } from "@/components/json-ld";
import {
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { PricingPlans } from "@/components/pricing-plans";
import { StoreLogos } from "@/components/store-logos";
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
  "Work directly with the person designing and building it",
  "Fast, accessible, mobile-first pages",
  "Search basics set up",
  "A revision round at each stage",
];

const mobileAppItems = [
  "Published under my developer name, not yours",
  "Available to the general public on iOS and Android",
  "Priced by quote after a short scoping call",
  "Monthly fees may apply, depending on the order",
];

export default async function PricingPage() {
  const { home } = siteContent;
  const currency = await getRequestCurrency();
  const faq = home.pricingPreview.faq
    .filter((item) => !/minimum term|hosting and domains/i.test(item.question))
    .map((item) => ({
    question: localizeRandText(item.question, currency),
    answer: localizeRandText(item.answer, currency),
  }));

  return (
    <MarketingPage>
      <PageHero
        title="Pricing"
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Pricing" }]}
      />

      <PageSection>
        <PricingPlans headingLevel="h2" />
      </PageSection>

      <PageSection alt>
        <div className={styles.split}>
          <SectionHeading title="iOS and Android apps" />
          <div>
            <p className={styles.lede}>
              I also build mobile apps for iOS and Android. Every app is
              published under my developer name, Watermelon Web, and is
              generally available to the public through the App Store and
              Google Play.
            </p>
            <ul className={styles.checkGrid}>
              {mobileAppItems.map((line) => (
                <li key={line}>
                  <Check aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
            <StoreLogos />
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className={styles.split}>
          <SectionHeading title="Ad profile management" />
          <AdProfiles />
        </div>
      </PageSection>

      <PageSection>
        <SectionHeading title="Included in every project" />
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
          <SectionHeading title="Questions" />
          <StudioFaq
            items={[
              ...faq,
              {
                question: "How do I pay for my website?",
                answer: (
                  <>
                    We use Yoco, a South African payment provider, to collect client payments.
                    Use the details on your invoice or payment request when you{" "}
                    <a href={siteContent.paymentHref}>pay through Yoco</a>.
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
