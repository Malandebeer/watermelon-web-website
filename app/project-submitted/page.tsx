import type { Metadata } from "next";
import Image from "next/image";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { MarketingPage } from "@/components/page-shell";
import { Button } from "@/components/ui/primitives";
import { projectBriefSteps } from "@/data/project-brief";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "./confirmation.module.css";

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
      <section className={styles.confirmation} aria-labelledby="confirmation-title">
        <div className={styles.intro}>
          <h1 id="confirmation-title">
            Thanks.<br />Your brief is in.
          </h1>
          <div className={styles.receipt}>
            <p className={styles.description}>
              It’s in my inbox now, and a confirmation is on its way to yours.
              I’ll read it properly and reply in the coming days.
            </p>
            <ul className={styles.status} aria-label="Project brief status">
              <li><Check aria-hidden="true" />Brief received</li>
              <li><Check aria-hidden="true" />Confirmation email sent</li>
            </ul>
            <div className={styles.actions}>
              <Button href="/#work" size="large" icon={false}>
                See recent work
              </Button>
              <Button href="/" variant="secondary" size="large" icon={false}>
                Back to homepage
              </Button>
            </div>
          </div>
        </div>
        <figure className={styles.artwork}>
          <Image
            src="/art/brief-signal.webp"
            alt="Surreal green-and-white collage of two hands passing an oversized folded message through an architectural space"
            width={1536}
            height={1024}
            sizes="(max-width: 600px) calc(100vw - 48px), 92vw"
            loading="eager"
            fetchPriority="high"
          />
        </figure>
      </section>

      <section className={styles.next} aria-labelledby="next-title">
        <h2 id="next-title">What happens next</h2>
        <ol className={styles.steps}>
          {projectBriefSteps.map((step, index) => (
            <li key={step.title} data-done={index === 0 || undefined}>
              <span className={styles.stepNumber} aria-hidden="true">
                {index === 0 ? <Check /> : `0${index + 1}`}
              </span>
              <h3>{index === 0 ? "Brief shared" : step.title}</h3>
              <p>{index === 0 ? "Done. You’re all set on your side." : step.copy}</p>
            </li>
          ))}
        </ol>
        <p className={styles.note}>
          No confirmation email in a few minutes? Check spam or promotions, or{" "}
          <a href={siteContent.contact.emailHref}>email me directly</a>.
        </p>
      </section>
    </MarketingPage>
  );
}
