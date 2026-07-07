import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "../minimal.module.css";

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
    <>
      <main id="main" className={styles.page}>
        <section className={`${styles.pageHero} ${styles.pageHeroCompact}`}>
          <div className="shell">
            <p className={styles.kicker}>{about.eyebrow}</p>
            <h1>{about.title}</h1>
            <p>{about.description}</p>
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>Why solo</p>
              <h2>No middlemen. Just the work.</h2>
            </div>
            <p className={styles.sectionAside}>
              The best small-studio advantage is focus. You work directly with the person
              thinking through the design, writing the interface structure, and building the
              finished site.
            </p>
          </div>

          <div className={styles.serviceList}>
            {about.points.map((point, index) => (
              <article key={point} className={`${styles.service} ${styles.serviceCompact}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{point}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.kicker}>How I work</p>
              <h2>A few rules I stick to.</h2>
            </div>
            <p className={styles.sectionAside}>
              Strong enough to be memorable, quiet enough to be usable, and built well enough
              that launch day is not the end of the story.
            </p>
          </div>

          <div className={styles.manifestoList}>
            {about.manifesto.map((line, index) => (
              <article key={line} className={styles.manifestoItem}>
                <small>{String(index + 1).padStart(2, "0")}</small>
                <span>{line}</span>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.final}>
          <div className={`shell ${styles.finalInner}`}>
            <p className={styles.kicker}>Start</p>
            <h2>Bring me the site your business deserves.</h2>
            <div className={styles.actions}>
              <Link href={siteContent.contact.projectStartHref} className={`${styles.button} ${styles.buttonLight}`}>
                Start a project
              </Link>
              <Link href="/services" className={`${styles.button} ${styles.buttonLight}`}>
                See services
              </Link>
            </div>
          </div>
        </section>
      </main>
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
      <SiteFooter />
    </>
  );
}