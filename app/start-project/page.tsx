import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { MarketingPage, PageHero, PageSection, SectionHeading } from "@/components/page-shell";
import { Button, SliceBand } from "@/components/ui/primitives";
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
        title="Tell me about your project."
        description="What you need, where you are now, and what the website has to do. I’ll reply within one business day with next steps."
        pills={["Takes about two minutes", "Reply within one business day"]}
        actions={
          <>
            <Button href={contact.projectFormHref} external size="large" magnetic>
              Start a project
            </Button>
            <Button href={contact.emailHref} variant="secondary" size="large" icon={false} onSlice>
              Email directly
            </Button>
          </>
        }
      />

      <PageSection>
        <div className={styles.split}>
          <SectionHeading
            title="What happens next"
            description="You hear back from the person who would design and build it."
          />
          <ol className={styles.timeline}>
            {nextSteps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.copy}</span>
              </li>
            ))}
          </ol>
        </div>
      </PageSection>

      <PageSection alt>
        <SectionHeading title="Best fit projects" />
        <ul className={styles.statementList} style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          {fitChecks.map((item) => (
            <li key={item.title}>
              {item.title}
              <span>{item.copy}</span>
            </li>
          ))}
        </ul>
      </PageSection>

      <section className={styles.ctaBand} aria-labelledby="brief-cta-title">
        <SliceBand slab seed={5} />
        <div className={`${styles.shell} ${styles.ctaInner}`}>
          <h2 id="brief-cta-title">It takes about two minutes.</h2>
          <div className={styles.ctaActions}>
            <Button href={contact.projectFormHref} external size="large" magnetic>
              Start a project
            </Button>
          </div>
        </div>
      </section>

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
