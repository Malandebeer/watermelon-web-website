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
        title={
          <>
            Simple pricing for a <em>serious website.</em>
          </>
        }
        description={cta.description}
        pills={["No mystery retainers", "Clear scope", "Direct communication"]}
      />

      <PageSection>
        <div className={styles.priceGrid}>
          {cta.pricing.map((tier, index) => (
            <article
              key={tier.slug}
              className={`${styles.priceCard}${tier.featured ? ` ${styles.priceFeatured}` : ""}`}
            >
              <div className={styles.priceTop}>
                <span>
                  {String(index + 1).padStart(2, "0")} / {tier.tag}
                </span>
                {tier.featured ? <span className={styles.priceBadge}>Most common</span> : null}
              </div>
              <h3>{tier.label}</h3>
              <div className={styles.priceValue}>
                <strong>{tier.value}</strong>
                <span>{tier.valueSuffix}</span>
              </div>
              <p>{tier.detail}</p>
              <p className={styles.priceBestFor}>{tier.bestFor}</p>
              <div className={styles.priceTerms} aria-label={`${tier.label} terms`}>
                {tier.terms.map((term) => (
                  <span key={term}>{term}</span>
                ))}
              </div>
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
          title={
            <>
              Everything you <em>actually need.</em>
            </>
          }
          description="Every project covers discovery, responsive build, SEO foundations, and a clean launch. No extras disguised as line items."
        />
        <div className={styles.cardGrid2}>
          {includedItems.map((line, index) => (
            <article key={line} className={styles.card}>
              <span className={styles.cardNum}>{String(index + 1).padStart(2, "0")}</span>
              <p style={{ margin: 0, color: "inherit", fontSize: "0.95rem", lineHeight: 1.55 }}>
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
                Pricing, explained <em>plainly.</em>
              </>
            }
          />
          <div className={styles.faqList}>
            {home.pricingPreview.faq.map((item) => (
              <div key={item.question} className={styles.faqItem}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </PageSection>

      <FinalCta
        overline="Need a custom scope?"
        title="Let's talk it through."
        secondaryHref="/services"
        secondaryLabel="See services"
      />

      <JsonLd id="watermelon-pricing-page-structured-data" data={getPricingPageStructuredData()} />
    </MarketingPage>
  );
}
