import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage, PageHero } from "@/components/page-shell";
import { siteContent } from "@/data/site";
import styles from "@/app/studio.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <MarketingPage>
      <PageHero
        overline="404"
        title={
          <>
            This page <em>doesn&apos;t exist.</em>
          </>
        }
        description="The link may have moved, or the page was retired. Head home or start a project if you were looking for something specific."
        actions={
          <>
            <Link className={`${styles.btn} ${styles.btnPrimary}`} href="/">
              Back home
            </Link>
            <Link
              className={`${styles.btn} ${styles.btnGhost}`}
              href={siteContent.contact.buyNowHref}
            >
              {siteContent.contact.buyNowLabel}
            </Link>
          </>
        }
      />
    </MarketingPage>
  );
}
