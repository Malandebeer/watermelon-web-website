import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import {
  absoluteUrl,
  getCanvaProductUrl,
  getPricingPlanBySlug,
  getProductUrl,
} from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata, notFoundMetadata } from "@/data/seo";
import styles from "../../minimal.module.css";

type CanvaProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return siteContent.cta.pricing.map((plan) => ({ slug: plan.slug }));
}

function getCanvaProductStructuredData(plan: NonNullable<ReturnType<typeof getPricingPlanBySlug>>) {
  const canvaUrl = getCanvaProductUrl(plan);
  const offer = {
    "@type": "Offer",
    url: canvaUrl,
    priceCurrency: plan.priceCurrency,
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: {
      "@type": "Organization",
      name: siteContent.brand.name,
      url: siteContent.seo.siteUrl,
    },
    ...(plan.priceAmount === null
      ? {
          description: `${plan.value}. ${plan.valueSuffix}. ${plan.detail}`,
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: plan.priceCurrency,
            description: plan.valueSuffix,
          },
        }
      : {
          price: plan.priceAmount.toString(),
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: plan.priceAmount,
            priceCurrency: plan.priceCurrency,
            unitText: plan.unitText,
          },
        }),
  };

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canvaUrl}#product`,
    name: plan.label,
    description: plan.detail,
    url: canvaUrl,
    image: [absoluteUrl(siteContent.seo.ogImage), absoluteUrl("/watermelon-logo.png")],
    brand: { "@type": "Brand", name: siteContent.brand.name },
    category: "Website design and development",
    additionalProperty: plan.features.map((feature) => ({
      "@type": "PropertyValue",
      name: "Included",
      value: feature,
    })),
    offers: offer,
  };
}

export async function generateMetadata({ params }: CanvaProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const plan = getPricingPlanBySlug(slug);
  if (!plan) return notFoundMetadata;
  const title = `${plan.label} product link`;
  const description = `${plan.detail} ${plan.value} ${plan.valueSuffix}.`;
  return {
    ...createSeoMetadata({
      title,
      description,
      path: `/canva/${plan.slug}`,
      noIndex: true,
    }),
  };
}

export default async function CanvaProductPage({ params }: CanvaProductPageProps) {
  const { slug } = await params;
  const plan = getPricingPlanBySlug(slug);
  if (!plan) notFound();

  return (
    <main id="main" className={styles.page}>
      <article
        className={`shell ${styles.section}`}
        itemScope
        itemType="https://schema.org/Product"
      >
        <JsonLd id="watermelon-canva-product-structured-data" data={getCanvaProductStructuredData(plan)} />
        <meta itemProp="brand" content={siteContent.brand.name} />
        <meta itemProp="description" content={plan.detail} />
        <meta itemProp="image" content={absoluteUrl(siteContent.seo.ogImage)} />

        <p className={styles.kicker}>Watermelon Web / Product</p>
        <h1 itemProp="name">{plan.label}</h1>
        <p className={styles.sectionAside} style={{ marginTop: 24 }}>{plan.detail}</p>

        <ul className={styles.featureList} style={{ marginTop: 32 }}>
          {plan.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <div
          itemProp="offers"
          itemScope
          itemType="https://schema.org/Offer"
          style={{ marginTop: 40, borderTop: "1px solid var(--page-line)", paddingTop: 24 }}
        >
          <meta itemProp="url" content={getCanvaProductUrl(plan)} />
          <meta itemProp="priceCurrency" content={plan.priceCurrency} />
          {plan.priceAmount !== null && <meta itemProp="price" content={plan.priceAmount.toString()} />}
          <link itemProp="availability" href="https://schema.org/InStock" />
          <p className={styles.kicker}>{plan.tag}</p>
          <strong style={{ fontFamily: "var(--font-display)", fontSize: "3rem", lineHeight: 0.9 }}>{plan.value}</strong>
          <p className={styles.priceDetail}>{plan.valueSuffix}</p>
          <Link href={getProductUrl(plan)} className={styles.textLink}>
            View product page
          </Link>
        </div>
      </article>
    </main>
  );
}
