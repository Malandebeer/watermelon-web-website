import type { Metadata } from "next";
import Image from "next/image";
import { MarketingPage } from "@/components/page-shell";
import { Button } from "@/components/ui/primitives";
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
            Brief received
          </h1>
          <div className={styles.receipt}>
            <p className={styles.description}>
              A confirmation email is on its way. I’ll reply within a few days.
            </p>
            <p className={styles.note}>
              Nothing arrived? Check spam, or{" "}
              <a href={siteContent.contact.emailHref}>email me directly</a>.
            </p>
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

    </MarketingPage>
  );
}
