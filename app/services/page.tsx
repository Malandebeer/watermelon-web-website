import type { Metadata } from "next";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { JsonLd } from "@/components/json-ld";
import {
  FinalCta,
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";

const pageTitle = "Website Design & Development Services";
const pageDescription =
  "Website design, development, small web apps, SEO foundations, launch support, and ongoing care for businesses that need a cleaner online presence.";
const pagePath = "/services";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default function ServicesPage() {
  const { services, process, cta } = siteContent;

  return (
    <MarketingPage>
      <PageHero
        overline={services.eyebrow}
        title={
          <>
            A modern website system, <em>not just pages.</em>
          </>
        }
        description={services.description}
        pills={["Strategy", "Design", "Build", "Launch care"]}
      />

      <PageSection>
        <div className={styles.cardGrid2}>
          {services.items.map((service) => (
            <article key={service.title} className={styles.card}>
              <span className={styles.cardNum}>{service.kicker}</span>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <div className={styles.cardTags}>
                {service.points.map((point) => (
                  <span key={point} className={styles.tag}>
                    {point}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection alt>
        <SectionHeading
          overline={process.eyebrow}
          title={
            <>
              From rough idea to <em>polished launch.</em>
            </>
          }
          description={process.description}
        />
        <div className={styles.cardGrid}>
          {process.steps.map((step) => (
            <article key={step.number} className={styles.card}>
              <span className={styles.cardNum}>Step {step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeading
          overline={cta.eyebrow}
          title={
            <>
              Simple pricing for a <em>serious website.</em>
            </>
          }
          description={cta.description}
        />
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
                  <li key={feature}>· {feature}</li>
                ))}
              </ul>
              <PricingCtaLink plan={tier}>
                {tier.cta} <ArrowUpRight aria-hidden="true" width={16} height={16} />
              </PricingCtaLink>
            </article>
          ))}
        </div>
      </PageSection>

      <FinalCta title="Let's build it." secondaryHref="/pricing" secondaryLabel="See pricing" />

      <JsonLd
        id="watermelon-services-page-structured-data"
        data={getWebPageStructuredData({
          path: pagePath,
          name: pageTitle,
          description: pageDescription,
          breadcrumbs: [
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl(pagePath) },
          ],
        })}
      />
    </MarketingPage>
  );
}
