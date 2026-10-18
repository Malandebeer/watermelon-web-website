import type { Metadata } from "next";
import { MarketingPage, PageHero, PageSection, SectionHeading } from "@/components/page-shell";
import { Button } from "@/components/ui/primitives";
import { projectBriefSteps } from "@/data/project-brief";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";
import briefStyles from "@/app/start-project/brief.module.css";

export const metadata: Metadata = createSeoMetadata({
  title: "Enquiry received",
  description:
    "Thanks for sending the Watermelon Web project brief. I’ll reply in the coming days.",
  path: "/project-submitted",
  noIndex: true,
});

export default function ProjectSubmittedPage() {
  return (
    <MarketingPage>
      <PageHero
        title="Thanks. Your brief is in."
        description="It’s in my inbox now, and a confirmation is on its way to yours. I’ll read it properly and reply in the coming days."
        pills={["Brief received", "Confirmation email sent"]}
        actions={
          <>
            <Button href="/#work" size="large" icon={false}>
              See recent work
            </Button>
            <Button href="/" variant="secondary" size="large" onSlice icon={false}>
              Back to homepage
            </Button>
          </>
        }
      />

      <PageSection>
        <SectionHeading title="What happens next" />
        <ol className={`${styles.statementList} ${briefStyles.doneSteps}`}>
          {projectBriefSteps.map((step, index) => (
            <li key={step.title} data-done={index === 0 || undefined}>
              {index === 0 ? "Brief shared" : step.title}
              <span>{index === 0 ? "Done. You’re all set on your side." : step.copy}</span>
            </li>
          ))}
        </ol>
        <p className={briefStyles.doneNote}>
          No confirmation email in a few minutes? Check spam or promotions, or{" "}
          <a href={siteContent.contact.emailHref}>email me directly</a>.
        </p>
      </PageSection>
    </MarketingPage>
  );
}
