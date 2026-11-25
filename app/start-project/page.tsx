import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ProjectBriefForm } from "@/components/project-brief-form";
import { MarketingPage } from "@/components/page-shell";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";
import briefStyles from "./brief.module.css";
import { PROJECT_TYPES } from "@/lib/project-enquiry";

const pageTitle = "Start a 2-Minute Website Project Brief";
const pageDescription =
  "Share your website or web app brief and get a clear next step from Watermelon Web in the coming days.";
const pagePath = "/start-project";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default async function StartProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ idea?: string | string[]; type?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialIdea =
    typeof params.idea === "string" ? params.idea.slice(0, 1000) : "";
  const initialType =
    PROJECT_TYPES.find((type) => type.value === params.type)?.value ?? "";
  return (
    <MarketingPage>
      <section className={briefStyles.top} aria-labelledby="brief-title">
        <div className={`${styles.shell} ${briefStyles.grid}`}>
          <div className={briefStyles.intro}>
            <h1 id="brief-title">Start a project</h1>
            <p className={briefStyles.lede}>
              I’ll reply within a few days. You get a written scope, timeline and
              price before any work starts.
            </p>
          </div>

          <div className={briefStyles.formWrap}>
            <ProjectBriefForm
              initialIdea={initialIdea}
              initialType={initialType}
            />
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
