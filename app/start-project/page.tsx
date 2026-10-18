import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ProjectBriefForm } from "@/components/project-brief-form";
import { MarketingPage, PageHero, PageSection, SectionHeading } from "@/components/page-shell";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { projectBriefSteps } from "@/data/project-brief";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";
import briefStyles from "./brief.module.css";

const pageTitle = "Start a 2-Minute Website Project Brief";
const pageDescription =
  "Share your website or web app brief and get a clear next step from Watermelon Web in the coming days.";
const pagePath = "/start-project";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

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
  return (
    <MarketingPage>
      <PageHero
        title="Tell me about your project."
        description="A few lines about what you need is enough. You’ll hear back from the person who would design and build it."
        pills={["About two minutes", "Reply in the coming days", "Written price before any work"]}
      />

      <section className={briefStyles.main} aria-label="Project brief form">
        <div className={styles.shell}>
          <div className={briefStyles.grid}>
            <aside className={briefStyles.story}>
              <div className={briefStyles.storyBlock}>
                <h2>What happens next</h2>
                <p>One person reads it, plans it and builds it. Here’s how it goes.</p>
              </div>
              <ol className={briefStyles.points}>
                {projectBriefSteps.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}</strong>
                    <span>{step.copy}</span>
                  </li>
                ))}
              </ol>
            </aside>

            <div className={briefStyles.formWrap}>
              <ProjectBriefForm />
            </div>
          </div>
        </div>
      </section>

      <PageSection alt>
        <SectionHeading title="Best fit projects" />
        <ul
          className={styles.statementList}
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
        >
          {fitChecks.map((item) => (
            <li key={item.title}>
              {item.title}
              <span>{item.copy}</span>
            </li>
          ))}
        </ul>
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
