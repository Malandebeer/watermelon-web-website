import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "../minimal.module.css";

const pageTitle = "Start a Website Project";
const pageDescription =
  "Send Watermelon Web your website or web app brief and get a clear next step within one business day.";
const pagePath = "/start-project";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const nextSteps = [
  "Share your business goals, pages, and timeline.",
  "Get a direct response with the clearest next step.",
  "Kick off with scope, timeline, and delivery plan.",
];

const fitChecks = [
  "Best for small businesses that want a premium first impression.",
  "Website builds, upgrades, and custom web apps.",
  "Direct collaboration with one person from discovery to launch.",
];

export default function StartProjectPage() {
  return (
    <>
      <main id="main" className={styles.page}>
        <section className={`${styles.pageHero} ${styles.pageHeroCompact}`}>
          <div className="shell">
            <p className={styles.kicker}>Start a project</p>
            <h1>Let&apos;s scope your next site.</h1>
            <p>
              Send your brief and I&apos;ll reply within one business day with the clearest
              next step. No sales team, no account managers, no bloated process.
            </p>
            <div className={styles.actions}>
              <a
                href={siteContent.contact.projectFormHref}
                target="_blank"
                rel="noreferrer"
                className={`${styles.button} ${styles.buttonDark}`}
              >
                Open project form
              </a>
              <a href={siteContent.contact.emailHref} className={styles.button}>
                Email directly
              </a>
            </div>
            <div className={styles.trustRow}>
              <span className={styles.trustItem}>Reply in 1 business day</span>
              <span className={styles.trustItem}>Built in 4-6 weeks</span>
              <span className={styles.trustItem}>Direct with the builder</span>
            </div>
          </div>
        </section>

        <section className={`shell ${styles.section}`}>
          <div className={styles.twoUp}>
            <article className={styles.infoCard}>
              <p className={styles.kicker}>01</p>
              <h3>What happens next</h3>
              <ul className={styles.featureList}>
                {nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </article>
            <article className={styles.infoCard}>
              <p className={styles.kicker}>02</p>
              <h3>Best fit projects</h3>
              <ul className={styles.featureList}>
                {fitChecks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      </main>
      <JsonLd
        id="watermelon-start-project-page-structured-data"
        data={getWebPageStructuredData({
          path: pagePath,
          name: pageTitle,
          description: pageDescription,
          breadcrumbs: [
            { name: "Home", url: absoluteUrl("/") },
            { name: "Start a project", url: absoluteUrl(pagePath) },
          ],
        })}
      />
      <SiteFooter />
    </>
  );
}