import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingInvitation } from "@/components/closing-invitation";
import { JsonLd } from "@/components/json-ld";
import {
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";

const pageTitle = "Web Design Studio in Riversdale, South Africa";
const pageDescription =
  "Meet Watermelon Web, an independent web design and development studio in Riversdale, Western Cape, working with small businesses across South Africa and beyond.";
const pagePath = "/about";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default function AboutPage() {
  const { about } = siteContent;

  return (
    <MarketingPage>
      <PageHero
        title="One person, start to finish."
        description={about.description}
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "About" }]}
      />

      <section className={styles.aboutStudio} aria-label="Working with the studio">
        <div className={`${styles.shell} ${styles.aboutStudioGrid}`}>
          <figure className={styles.aboutFigure}>
            <div className={styles.aboutPhoto}>
              <Image
                src="/photography/cape-coast.jpg"
                alt="Rocky cliffs overlooking the Atlantic Ocean in South Africa"
                fill
                loading="eager"
                sizes="(max-width: 600px) 75vw, (max-width: 900px) 40vw, 490px"
              />
            </div>
            <figcaption>
              Cape of Good Hope, South Africa.
              <br />
              The studio is based in Riversdale and works worldwide.
            </figcaption>
          </figure>
          <div className={styles.aboutStory}>
            <SectionHeading
              title="Work directly with me"
              description="You deal directly with the person designing and building your site, so nothing gets lost between a salesperson, a designer and a developer."
            />
            <ul className={styles.aboutPoints}>
              {about.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className={styles.lede}>
              The work ranges from a shop website for Nieu-Script to a professional
              practice website for Eloff Prokureurs. Each starts with what customers
              need to know and how they should get in touch.
            </p>
            <div className={styles.heroActions}>
              <Link href="/work" className={`${styles.btn} ${styles.btnGhost}`}>Explore the work</Link>
              <Link href="/services" className={`${styles.btn} ${styles.btnGhost}`}>Explore the services</Link>
            </div>
          </div>
        </div>
      </section>

      <PageSection alt>
        <SectionHeading title="Rules I stick to" />
        <ul className={styles.statementList}>
          {about.manifesto.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </PageSection>

      <ClosingInvitation />

      <JsonLd
        id="watermelon-about-page-structured-data"
        data={getWebPageStructuredData({
          path: pagePath,
          name: pageTitle,
          description: pageDescription,
          breadcrumbs: [
            { name: "Home", url: absoluteUrl("/") },
            { name: "About", url: absoluteUrl(pagePath) },
          ],
        })}
      />
    </MarketingPage>
  );
}
