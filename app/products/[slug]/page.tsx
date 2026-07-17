import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { JsonLd } from "@/components/json-ld";
import { MarketingPage, PageHero, PageSection } from "@/components/page-shell";
import {
  getPricingPlanBySlug,
  getProductPageStructuredData,
  getProductUrl,
} from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";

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
    <MarketingPage>
      <PageHero
        overline={plan.tag}
        title={plan.label}
        description={plan.detail}
        actions={
          <>
            <Link
              className={`${styles.btn} ${styles.btnPrimary}`}
              href={siteContent.contact.projectStartHref}
            >
              {plan.cta} <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className={`${styles.btn} ${styles.btnGhost}`} href="/pricing">
              All pricing
            </Link>
          </>
        }
      />

      <PageSection>
        <article
          className={`${styles.priceCard}${plan.featured ? ` ${styles.priceFeatured}` : ""}`}
          itemScope
          itemType="https://schema.org/Service"
          style={{ maxWidth: 520, margin: "0 auto", minHeight: 0 }}
        >
          <meta itemProp="provider" content={siteContent.brand.name} />
          <meta itemProp="serviceType" content="Website design and development" />
          <meta itemProp="description" content={plan.detail} />

          <div className={styles.priceTop}>
            <span itemProp="name">{plan.label}</span>
            {plan.featured ? <span className={styles.priceBadge}>Most common</span> : null}
          </div>

          <div itemProp="offers" itemScope itemType="https://schema.org/Offer">
            <meta itemProp="url" content={getProductUrl(plan)} />
            <meta itemProp="priceCurrency" content={plan.priceCurrency} />
            {plan.priceAmount !== null ? (
              <meta itemProp="price" content={plan.priceAmount.toString()} />
            ) : null}
            <link itemProp="availability" href="https://schema.org/InStock" />
            <div className={styles.priceValue}>
              <strong>{plan.value}</strong>
              <span>{plan.valueSuffix}</span>
            </div>
          </div>

          <p>{plan.detail}</p>
          <ul>
            {plan.features.map((feature) => (
              <li key={feature}>
                <Check aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <Link href={siteContent.contact.projectStartHref}>
            {plan.cta} <ArrowUpRight aria-hidden="true" width={16} height={16} />
          </Link>
        </article>
      </PageSection>

      <JsonLd id="watermelon-product-structured-data" data={getProductPageStructuredData(plan)} />
    </MarketingPage>
  );
}
