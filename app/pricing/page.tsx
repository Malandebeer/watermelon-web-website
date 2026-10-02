import type { Metadata } from "next";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { JsonLd } from "@/components/json-ld";
import {
  FinalCta,
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import { StudioFaq } from "@/components/studio-faq";
import { getPricingPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";

const pageTitle = "Website Pricing";
const pageDescription =
  "Simple Watermelon Web pricing for new websites from R499 per month, existing site upgrades from R2000, and quoted custom web apps.";
const pagePath = "/pricing";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const includedItems = [
  "Direct work with the person designing and building the site.",
  "Modern stack: Next.js, Tailwind, accessible, fast by default.",
  "Mobile-first layouts and clean, considered interactions.",
  "Indexable structure, metadata, sitemap, OG tags, robots: handled.",
  "One revision round per stage, more if the work needs it.",
  "Launch support, domain setup, deploy, post-launch tidy-up.",
];

export default function PricingPage() {
  const { cta, home } = siteContent;

  return (
    <MarketingPage>
      <PageHero
        overline={cta.eyebrow}
        title="What a website costs."
        description={cta.description}
      />

      <PageSection>
        <div className={styles.priceGrid}>
          {cta.pricing.map((tier) => (
            <article
              key={tier.slug}
              className={`${styles.priceCard}${tier.featured ? ` ${styles.priceFeatured}` : ""}`}
            >
              {tier.featured ? (
                <div className={styles.priceTop}>
                  <span className={styles.priceBadge}>Most common</span>
                </div>
              ) : null}
              <h3>{tier.label}</h3>
              <div className={styles.priceValue}>
                <strong>{tier.value}</strong>
                <span>{tier.valueSuffix}</span>
              </div>
              <p>{tier.detail}</p>
              <ul>
                {tier.features.map((feature) => (
                  <li key={feature}>
                    <Check aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <PricingCtaLink plan={tier}>
                {tier.cta} <ArrowUpRight aria-hidden="true" width={16} height={16} />
              </PricingCtaLink>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection alt>
        <SectionHeading
          overline="What's included"
          title="Included in every project"
          description="Every website covers planning, design, a responsive build, search basics and launch."
        />
        <div className={styles.cardGrid2}>
          {includedItems.map((line) => (
            <article key={line} className={styles.card}>
              <p style={{ margin: 0, color: "inherit", fontSize: "1.0625rem", lineHeight: 1.6 }}>
                {line}
              </p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className={styles.faqGrid}>
          <SectionHeading
            overline="Common questions"
            title={
              <>
                Pricing questions
              </>
            }
          />
          <StudioFaq items={home.pricingPreview.faq} />
        </div>
      </PageSection>

      <FinalCta
        overline="Need a custom scope?"
        title="Let's talk it through."
        secondaryHref="/#services"
        secondaryLabel="See services"
      />

      <JsonLd id="watermelon-pricing-page-structured-data" data={getPricingPageStructuredData()} />
    </MarketingPage>
  );
}
