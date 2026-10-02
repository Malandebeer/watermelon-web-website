import type { Metadata } from "next";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { JsonLd } from "@/components/json-ld";
import { MarketingPage, PageHero, PageSection, SectionHeading } from "@/components/page-shell";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";

const pageTitle = "Start a 2-Minute Website Project Brief";
const pageDescription =
  "Take two minutes to share your website or web app brief and get a clear next step from Watermelon Web within one business day.";
const pagePath = "/start-project";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const nextSteps = [
  {
    title: "Share the brief",
    copy: "Goals, pages, timeline and where you are now. It takes about two minutes.",
  },
  {
    title: "Get a direct reply",
    copy: "Within one business day: an honest read and the clearest next step.",
  },
  {
    title: "Kick off cleanly",
    copy: "A written scope, timeline and price before any work starts.",
  },
];

const fitChecks = [
  {
    title: "Small businesses",
    copy: "Service businesses, shops and practices that need their website to pull its weight.",
  },
  {
    title: "New sites, upgrades and web apps",
    copy: "A fresh build, a rework of what you have, or a focused custom tool.",
  },
  {
    title: "People who want one point of contact",
    copy: "Planning, design and code all come from the same person.",
  },
];

export default function StartProjectPage() {
  const { contact } = siteContent;

  return (
    <MarketingPage>
      <PageHero
        overline="Start your 2-minute brief"
        title="Tell me about your project."
        description="What you need, where you are now, and what the website has to do. I’ll reply within one business day with next steps."
        pills={["Takes about two minutes", "Reply within one business day"]}
        actions={
          <>
            <Link
              className={`${styles.btn} ${styles.btnPrimary}`}
              href={contact.projectFormHref}
              target="_blank"
              rel="noreferrer"
            >
              Start the 2-minute brief <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className={`${styles.btn} ${styles.btnGhost}`} href={contact.emailHref}>
              Email directly
            </Link>
          </>
        }
      />

      <PageSection>
        <div className={styles.cardGrid2}>
          <div>
            <SectionHeading overline="01" title="What happens next" />
            <div className={styles.rowList}>
              {nextSteps.map((step, index) => (
                <div key={step.title} className={styles.row}>
                  <span className={styles.rowNum}>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <span>{step.copy}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading overline="02" title="Best fit projects" />
            <div className={styles.rowList}>
              {fitChecks.map((item) => (
                <div key={item.title} className={styles.row}>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.copy}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageSection>

      <PageSection alt>
        <SectionHeading
          overline="Ready"
          title="It takes about two minutes."
          description="You’ll get a reply from me within one business day."
        />
        <div className={styles.heroActions}>
          <Link
            className={`${styles.btn} ${styles.btnCoral}`}
            href={contact.projectFormHref}
            target="_blank"
            rel="noreferrer"
          >
            Open the brief <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
      </PageSection>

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
    </MarketingPage>
  );
}
