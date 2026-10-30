import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { PricingPlans } from "@/components/pricing-plans";
import { JsonLd } from "@/components/json-ld";
import { MarketingPage, PageHero, PageSection } from "@/components/page-shell";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import {
  getPricingPlanBySlug,
  getProductPageStructuredData,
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
            <PricingCtaLink plan={plan} className={`${styles.btn} ${styles.btnPrimary}`}>
              {plan.cta} <ArrowUpRight aria-hidden="true" />
            </PricingCtaLink>
            <Link className={`${styles.btn} ${styles.btnGhost}`} href="/pricing">
              All pricing
            </Link>
          </>
        }
      />

      <PageSection>
        <PricingPlans headingLevel="h2" planSlug={plan.slug} />
      </PageSection>

      <JsonLd id="watermelon-product-structured-data" data={getProductPageStructuredData(plan)} />
    </MarketingPage>
  );
}
