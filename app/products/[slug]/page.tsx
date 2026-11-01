import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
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
import { createSeoMetadata } from "@/data/seo";
import { projects } from "@/components/home/projects";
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
  if (!service) return {};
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
  const appExample = projects[2];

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
        <SectionHeading
          title="What the work covers"
          description={service.fit}
        />
        <ul className={editorial.rows}>
          {service.deliverables.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </PageSection>
      <PageSection alt>
        <SectionHeading title="How we work together" />
        <ol className={editorial.steps}>
          {service.process.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </PageSection>
      <PageSection id="service-pricing">
        <SectionHeading
          title={
            service.slug === "custom-web-apps"
              ? "A quote for your project"
              : "What it costs"
          }
        />
        <PricingPlans headingLevel="h3" planSlug={service.slug} />
        <Link href="/pricing" className={editorial.textLink}>
          Compare all pricing <ArrowRight aria-hidden="true" />
        </Link>
      </PageSection>
      <PageSection>
        {service.slug === "custom-web-apps" ? (
          <>
            <SectionHeading
              title="A website and web app in practice"
              description="Guestlink Connect combines a website and a booking web app for independent guesthouses."
            />
            <article className={editorial.project}>
              <div className={editorial.projectGrid}>
                <div className={editorial.projectImage}>
                  <Image
                    src={appExample.image}
                    alt="Guestlink Connect website and booking web app"
                    width={1348}
                    height={926}
                    sizes="(max-width: 767px) 90vw, 45vw"
                  />
                </div>
                <div>
                  <h3>{appExample.title}</h3>
                  <p>{appExample.summary}</p>
                  <a
                    className={editorial.textLink}
                    href={appExample.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Guestlink Connect{" "}
                    <span className="visually-hidden">
                      (opens in a new tab)
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </>
        ) : (
          <>
            <SectionHeading
              title="Examples of finished websites"
              description="A closer look at two local businesses and the information their websites help customers find."
            />
            <ProjectStudies />
          </>
        )}
      </PageSection>
      <PageSection alt>
        <SectionHeading title="Questions before you start" />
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
        <SectionHeading title="Looking for something else?" />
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
