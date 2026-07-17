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
        title={
          <>
            One studio. One person. <em>High-touch work.</em>
          </>
        }
        description={about.description}
        pills={["Direct with the builder", "Design + code", "SA → worldwide"]}
      />

      <PageSection>
        <SectionHeading
          overline="Why solo"
          title={
            <>
              No middlemen. <em>Just the work.</em>
            </>
          }
          description="The best small-studio advantage is focus. You work directly with the person thinking through the design, writing the interface structure, and building the finished site."
        />
        <div className={styles.cardGrid}>
          {about.points.map((point, index) => (
            <article key={point} className={styles.card}>
              <span className={styles.cardNum}>{String(index + 1).padStart(2, "0")}</span>
              <h3>{point}</h3>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection alt>
        <SectionHeading
          overline="How I work"
          title={
            <>
              A few rules <em>I stick to.</em>
            </>
          }
          description="Strong enough to be memorable, quiet enough to be usable, and built well enough that launch day is not the end of the story."
        />
        <div className={styles.rowList}>
          {about.manifesto.map((line, index) => (
            <div key={line} className={styles.row}>
              <span className={styles.rowNum}>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>{line}</strong>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      <FinalCta title="Bring me the site your business deserves." />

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
