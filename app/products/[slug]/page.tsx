import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/chevron-right.mjs";
import { PricingPlans } from "@/components/pricing-plans";
import { JsonLd } from "@/components/json-ld";
import {
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import { ProjectStudies } from "@/components/project-studies";
import { ClosingInvitation } from "@/components/closing-invitation";
import {
  getPricingPlanBySlug,
  getProductPageStructuredData,
} from "@/data/structured-data";
import { servicePages, getServicePage, servicePath } from "@/data/services";
import { createSeoMetadata, notFoundMetadata } from "@/data/seo";
import { localizeRandText } from "@/lib/currency";
import { getRequestCurrency } from "@/lib/request-currency";
import styles from "@/app/studio.module.css";
import editorial from "@/components/editorial.module.css";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return notFoundMetadata;
  return createSeoMetadata({
    title: service.title,
    description: service.description,
    path: servicePath(service.slug),
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const plan = getPricingPlanBySlug(slug);
  const service = getServicePage(slug);
  if (!plan || !service) notFound();
  const currency = await getRequestCurrency();

  return (
    <MarketingPage>
      <PageHero
        title={service.heading}
        description={service.introduction}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.name },
        ]}
        actions={
          <>
            <PricingCtaLink
              plan={plan}
              className={`${styles.btn} ${styles.btnPrimary}`}
            >
              Discuss your project <ArrowRight aria-hidden="true" />
            </PricingCtaLink>
            <Link
              className={`${styles.btn} ${styles.btnGhost}`}
              href="#service-pricing"
            >
              View pricing
            </Link>
          </>
        }
      />
      <PageSection>
        <SectionHeading title="What’s included" />
        <ul className={editorial.rows}>
          {service.deliverables.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </PageSection>
      <PageSection id="service-pricing">
        <SectionHeading
          title="Pricing"
        />
        <PricingPlans headingLevel="h3" planSlug={service.slug} />
        <Link href="/pricing" className={editorial.textLink}>
          Compare all pricing <ArrowRight aria-hidden="true" />
        </Link>
      </PageSection>
      {service.slug !== "custom-web-apps" && (
        <PageSection>
            <SectionHeading title="Examples" />
            <ProjectStudies />
        </PageSection>
      )}
      <PageSection alt>
        <SectionHeading title="Questions" />
        <div className={editorial.faq}>
          {service.faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{localizeRandText(item.answer, currency)}</p>
            </details>
          ))}
        </div>
      </PageSection>
      <PageSection>
        <SectionHeading title="Other services" />
        <nav className={editorial.links} aria-label="Related services">
          {servicePages
            .filter((item) => item.slug !== service.slug)
            .map((item) => (
              <Link key={item.slug} href={servicePath(item.slug)}>
                {item.name}
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
        </nav>
      </PageSection>
      <ClosingInvitation />
      <JsonLd
        id="watermelon-product-structured-data"
        data={getProductPageStructuredData(plan)}
      />
    </MarketingPage>
  );
}
