import Link from "next/link";
import Image from "next/image";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import {
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { ClosingInvitation } from "@/components/closing-invitation";
import { ProjectStudies } from "@/components/project-studies";
import { JsonLd } from "@/components/json-ld";
import { caseStudies } from "@/data/case-studies";
import { projects } from "@/components/home/projects";
import { createSeoMetadata } from "@/data/seo";
import { getCollectionPageStructuredData } from "@/data/structured-data";
import styles from "@/components/editorial.module.css";

const title = "Website Design Portfolio & Case Studies";
const description =
  "Explore Watermelon Web’s work for South African shops, professional practices and growing businesses, including Nieu-Script and Eloff Prokureurs in Riversdale.";
export const metadata = createSeoMetadata({
  title,
  description,
  path: "/work",
});

export default function WorkPage() {
  return (
    <MarketingPage>
      <PageHero
        title="Websites for real businesses."
        description="A selection of website design and development work, from local shops and professional practices to a guesthouse booking app."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Work" }]}
      />
      <PageSection>
        <SectionHeading
          title="A closer look"
          description="Two projects from Riversdale, with the content, structure and practical details that make each site useful."
        />
        <ProjectStudies />
      </PageSection>
      <PageSection>
        <SectionHeading title="More selected work" />
        <div className={styles.projectGrid}>
          {projects.slice(2, 4).map((project) => (
            <article className={styles.project} key={project.title}>
              <div className={styles.projectImage}>
                <Image
                  src={project.image}
                  alt={`${project.title} website`}
                  width={1348}
                  height={926}
                  sizes="(max-width: 767px) 90vw, 45vw"
                />
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <a
                className={styles.textLink}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit {project.title}
                <span className="visually-hidden"> (opens in a new tab)</span>
                <ArrowRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <div className={styles.links}>
          <Link href="/services">
            Explore the services
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </PageSection>
      <ClosingInvitation />
      <JsonLd
        id="watermelon-work-structured-data"
        data={getCollectionPageStructuredData({
          path: "/work",
          name: title,
          description,
          items: caseStudies.map((s) => ({
            name: s.project.title,
            path: `/work/${s.slug}`,
          })),
        })}
      />
    </MarketingPage>
  );
}
