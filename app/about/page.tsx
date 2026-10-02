import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import {
  FinalCta,
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";

const pageTitle = "About Watermelon Web";
const pageDescription =
  "Watermelon Web is a one-person web design and development studio for clean websites, small web apps, upgrades, and launch support.";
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
        overline={about.eyebrow}
        title="One person, start to finish."
        description={about.description}
      />

      <PageSection>
        <SectionHeading
          overline="Why solo"
          title="Why work with a one-person studio"
          description="You deal directly with the person designing and building your site, so nothing gets lost between a salesperson, a designer and a developer."
        />
        <div className={styles.cardGrid}>
          {about.points.map((point) => (
            <article key={point} className={styles.card}>
              <h3>{point}</h3>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection alt>
        <SectionHeading
          overline="How I work"
          title="Rules I stick to"
          description="These shape every project, big or small."
        />
        <div className={styles.rowList}>
          {about.manifesto.map((line) => (
            <div key={line} className={styles.row}>
              <div>
                <strong>{line}</strong>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      <FinalCta title="Want to work together?" />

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
