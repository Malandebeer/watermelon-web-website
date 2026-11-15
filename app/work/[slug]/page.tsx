import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import {
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { ClosingInvitation } from "@/components/closing-invitation";
import { JsonLd } from "@/components/json-ld";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { getServicePage, servicePath } from "@/data/services";
import { createSeoMetadata, notFoundMetadata } from "@/data/seo";
import { getCaseStudyStructuredData } from "@/data/structured-data";
import styles from "@/components/editorial.module.css";
import studio from "@/app/studio.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) return notFoundMetadata;
  const metadata = createSeoMetadata({
    title: study.title,
    description: study.description,
    path: `/work/${study.slug}`,
  });
  const image = {
    url: study.project.image,
    width: study.imageWidth,
    height: study.imageHeight,
    alt: `${study.project.title} website by Watermelon Web`,
  };
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, images: [image] },
    twitter: { ...metadata.twitter, images: [{ url: image.url, alt: image.alt }] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  return (
    <MarketingPage>
      <PageHero
        title={study.heading}
        description={study.introduction}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Work", href: "/work" },
          { name: study.project.title },
        ]}
        actions={
          <a
            href={study.project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${studio.btn} ${studio.btnGhost}`}
          >
            Visit the website
            <span className="visually-hidden"> (opens in a new tab)</span>
            <ArrowRight aria-hidden="true" />
          </a>
        }
      />
      <PageSection>
        <figure className={styles.featureImage}>
          <Image
            src={study.project.image}
            alt={`${study.project.title} website showing its homepage and navigation`}
            width={1348}
            height={926}
            sizes="90vw"
            loading="eager"
          />
        </figure>
      </PageSection>
      <PageSection>
        <div className={studio.split}>
          <SectionHeading title="The business and the approach" />
          <div className={styles.prose}>
            <p>{study.context}</p>
            <p>{study.approach}</p>
          </div>
        </div>
      </PageSection>
      <PageSection alt>
        <SectionHeading title="What the website does" />
        <ul className={styles.rows}>
          {study.features.map((feature) => (
            <li key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </li>
          ))}
        </ul>
      </PageSection>
      <PageSection>
        <SectionHeading
          title="The finished site"
          description={study.conclusion}
        />
        <nav className={styles.links} aria-label="Related work and services">
          {study.serviceSlugs.map((slug) => (
            <Link key={slug} href={servicePath(slug)}>
              Explore {getServicePage(slug)?.name.toLowerCase()}
              <ArrowRight aria-hidden="true" />
            </Link>
          ))}
          {caseStudies
            .filter((s) => s.slug !== study.slug)
            .map((s) => (
              <Link key={s.slug} href={`/work/${s.slug}`}>
                Next: {s.project.title}
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          <Link href="/work">
            All projects
            <ArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </PageSection>
      <ClosingInvitation />
      <JsonLd
        id="watermelon-case-study-structured-data"
        data={getCaseStudyStructuredData(study)}
      />
    </MarketingPage>
  );
}
