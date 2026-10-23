import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ProjectBriefForm } from "@/components/project-brief-form";
import { MarketingPage } from "@/components/page-shell";
import { SliceBand } from "@/components/ui/primitives";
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

export default function StartProjectPage() {
  return (
    <MarketingPage>
      <section className={briefStyles.top} aria-labelledby="brief-title">
        <SliceBand height="var(--brief-band)" seed={5} />
        <div className={`${styles.shell} ${briefStyles.grid}`}>
          <div className={briefStyles.intro}>
            <h1 id="brief-title">Tell me about your project.</h1>
            <p className={briefStyles.lede}>
              A few lines about what you need is enough. You’ll hear back from the person who
              would design and build it.
            </p>
          </div>

          <div className={briefStyles.formWrap}>
            <ProjectBriefForm />
          </div>

          <aside className={briefStyles.story} aria-labelledby="brief-next-title">
            <h2 id="brief-next-title">What happens next</h2>
            <ol className={briefStyles.points}>
              {projectBriefSteps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <span>{step.copy}</span>
                </li>
              ))}
            </ol>
          </aside>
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
