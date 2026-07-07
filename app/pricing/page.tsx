import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { getPricingPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "../minimal.module.css";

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
    <>
      <main id="main" className={styles.page}>
        <section className={`${styles.pageHero} ${styles.pageHeroCompact}`}>
          <div className="shell">
            <p className={styles.kicker}>{cta.eyebrow}</p>
            <h1>{cta.title}</h1>
            <p>{cta.description}</p>
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <div className={styles.priceList}>
            {cta.pricing.map((tier) => (
              <article
                key={tier.slug}
                className={`${styles.priceCard} ${tier.featured ? styles.priceCardFeatured : ""}`}
              >
                <div className={styles.priceCardHead}>
                  <p>{tier.label}</p>
                  <span className={styles.tag}>{tier.tag}</span>
                </div>
                <strong>{tier.value}</strong>
                <span className={styles.priceDetail}>{tier.valueSuffix}</span>
                <p className={styles.priceDetail}>{tier.detail}</p>
                <ul className={styles.featureList}>
                  {tier.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link
                  href={siteContent.contact.projectStartHref}
                  className={`${styles.button} ${tier.featured ? styles.buttonLight : styles.buttonDark}`}
                >
                  {tier.cta}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>What&apos;s included</p>
              <h2>Everything you actually need.</h2>
            </div>
            <p className={styles.sectionAside}>
              Every project covers the boring-but-important parts: discovery, responsive build,
              SEO foundations, and a clean launch. No extras disguised as line items.
            </p>
          </div>

          <div className={styles.manifestoList}>
            {includedItems.map((line, index) => (
              <article key={line} className={styles.manifestoItem}>
                <small>{String(index + 1).padStart(2, "0")}</small>
                <span>{line}</span>
              </article>
            ))}
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>Common questions</p>
              <h2>Pricing, explained plainly.</h2>
            </div>
          </div>

          <div className={styles.faqList}>
            {home.pricingPreview.faq.map((item) => (
              <article key={item.question} className={styles.faqItem}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.final}>
          <div className={`shell ${styles.finalInner}`}>
            <p className={styles.kicker}>Need a custom scope?</p>
            <h2>Let&apos;s talk it through.</h2>
            <div className={styles.actions}>
              <Link href={siteContent.contact.projectStartHref} className={`${styles.button} ${styles.buttonLight}`}>
                Start a project
              </Link>
              <Link href="/services" className={`${styles.button} ${styles.buttonLight}`}>
                See services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <JsonLd id="watermelon-pricing-page-structured-data" data={getPricingPageStructuredData()} />
      <SiteFooter />
    </>
  );
}