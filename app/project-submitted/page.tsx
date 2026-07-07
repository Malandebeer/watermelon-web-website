import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "../minimal.module.css";

export const metadata: Metadata = createSeoMetadata({
  title: "Enquiry received",
  description:
    "Thanks for sending the Watermelon Web project brief. Reply within one business day.",
  path: "/project-submitted",
  noIndex: true,
});

export default function ProjectSubmittedPage() {
  return (
    <>
      <main id="main" className={styles.page}>
        <section className={`${styles.pageHero} ${styles.pageHeroCompact}`}>
          <div className="shell">
            <p className={styles.kicker}>Enquiry received</p>
            <h1>Thanks. I&apos;ll be in touch.</h1>
            <p>
              Your project enquiry has landed. I&apos;ll review the details and reply within
              one business day. If anything is urgent, WhatsApp is open.
            </p>
            <div className={styles.actions}>
              <Link href="/" className={`${styles.button} ${styles.buttonDark}`}>
                Back to site
              </Link>
              <a
                href={siteContent.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className={styles.button}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}