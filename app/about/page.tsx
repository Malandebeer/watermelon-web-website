import type { Metadata } from "next";
import Image from "next/image";
import { ClosingInvitation } from "@/components/closing-invitation";
import { JsonLd } from "@/components/json-ld";
import {
  MarketingPage,
  PageHero,
  SectionHeading,
} from "@/components/page-shell";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";

const pageTitle = "Web Design Studio in Riversdale, South Africa";
const pageDescription =
  "Meet Watermelon Web, an independent web design studio in Riversdale, Western Cape. Work directly with your designer and developer wherever you’re based.";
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
        title="About Watermelon Web"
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
          </figure>
          <div className={styles.aboutStory}>
            <SectionHeading title="What you get" />
            <ul className={styles.aboutPoints}>
              {about.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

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
