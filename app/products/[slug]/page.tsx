import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { getPricingPlanBySlug, getProductPageStructuredData, getProductUrl } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "../../minimal.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return siteContent.cta.pricing.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const plan = getPricingPlanBySlug(slug);

  if (!plan) {
    return {};
  }

  const description = `${plan.detail} ${plan.value} ${plan.valueSuffix}.`;

  return {
    ...createSeoMetadata({
      title: plan.label,
      description,
      path: `/products/${plan.slug}`,
    }),
    other: { "og:price:currency": plan.priceCurrency },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const plan = getPricingPlanBySlug(slug);

  if (!plan) {
    notFound();
  }

  return (
    <>
      <main id="main" className={styles.page}>
        <section className={`${styles.pageHero} ${styles.pageHeroCompact}`}>
          <div className="shell">
            <p className={styles.kicker}>{plan.tag}</p>
            <h1>{plan.label}</h1>
            <p>{plan.detail}</p>
            <div className={styles.actions}>
              <Link href={siteContent.contact.projectStartHref} className={`${styles.button} ${styles.buttonDark}`}>
                {plan.cta}
              </Link>
              <Link href="/pricing" className={styles.button}>
                All pricing
              </Link>
            </div>
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <article
            className={`${styles.priceCard} ${plan.featured ? styles.priceCardFeatured : ""}`}
            itemScope
            itemType="https://schema.org/Service"
            style={{ maxWidth: 560 }}
          >
            <meta itemProp="provider" content={siteContent.brand.name} />
            <meta itemProp="serviceType" content="Website design and development" />
            <meta itemProp="description" content={plan.detail} />
            <div className={styles.priceCardHead}>
              <p itemProp="name">{plan.label}</p>
              <span className={styles.tag}>{plan.tag}</span>
            </div>
            <div itemProp="offers" itemScope itemType="https://schema.org/Offer">
              <meta itemProp="url" content={getProductUrl(plan)} />
              <meta itemProp="priceCurrency" content={plan.priceCurrency} />
              {plan.priceAmount !== null && <meta itemProp="price" content={plan.priceAmount.toString()} />}
              <link itemProp="availability" href="https://schema.org/InStock" />
              <strong>{plan.value}</strong>
              <span className={styles.priceDetail}>{plan.valueSuffix}</span>
            </div>
            <p className={styles.priceDetail}>{plan.detail}</p>
            <ul className={styles.featureList}>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        </section>
      </main>
      <JsonLd id="watermelon-product-structured-data" data={getProductPageStructuredData(plan)} />
      <SiteFooter />
    </>
  );
}