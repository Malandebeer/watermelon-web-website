import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "../minimal.module.css";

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
    <>
      <main id="main" className={styles.page}>
        <section className={`${styles.pageHero} ${styles.pageHeroCompact}`}>
          <div className="shell">
            <p className={styles.kicker}>{services.eyebrow}</p>
            <h1>{services.title}</h1>
            <p>{services.description}</p>
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <div className={styles.serviceList}>
            {services.items.map((service) => (
              <article key={service.title} className={styles.service}>
                <span>{service.kicker}</span>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>{process.eyebrow}</p>
              <h2>{process.title}</h2>
            </div>
            <p className={styles.sectionAside}>{process.description}</p>
          </div>

          <div className={styles.processGrid}>
            {process.steps.map((step) => (
              <article key={step.number} className={styles.processStep}>
                <span>{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>{cta.eyebrow}</p>
              <h2>{cta.title}</h2>
            </div>
            <p className={styles.sectionAside}>{cta.description}</p>
          </div>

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

        <section className={styles.final}>
          <div className={`shell ${styles.finalInner}`}>
            <p className={styles.kicker}>Next step</p>
            <h2>Let&apos;s build it.</h2>
            <div className={styles.actions}>
              <Link href={siteContent.contact.projectStartHref} className={`${styles.button} ${styles.buttonLight}`}>
                Start a project
              </Link>
              <Link href="/pricing" className={`${styles.button} ${styles.buttonLight}`}>
                See pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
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
      <SiteFooter />
    </>
  );
}