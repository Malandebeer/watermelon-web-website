import type { Metadata } from "next";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import CheckCircle2 from "lucide-react/dist/esm/icons/check-circle-2.mjs";
import { SiteFooter } from "@/components/site-footer";
import { createSeoMetadata } from "@/data/seo";
import { siteContent } from "@/data/site";
import styles from "../support.module.css";

const pageTitle = "Thank you";
const pageDescription = "Thanks for supporting Watermelon Web.";
const pagePath = "/support/thanks";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  noIndex: true,
});

export default async function SupportThanksPage({
  searchParams,
}: {
  searchParams?: Promise<{ ref?: string; status?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const ref = typeof params.ref === "string" ? params.ref : "";
  const isSuccess = params.status === "success" || Boolean(ref);

  return (
    <>
      <main id="main" className={styles.page}>
        <section className={`${styles.shell} ${styles.thanksHero}`}>
          <div className={styles.thanksIcon} aria-hidden="true">
            <CheckCircle2 />
          </div>
          <p className={styles.kicker} style={{ justifyContent: "center" }}>
            {isSuccess ? "Payment complete" : "Support"}
          </p>
          <h1>{isSuccess ? "Thank you — truly." : "Thank you."}</h1>
          <p>
            {isSuccess
              ? "PayFast sent you back here after checkout. Your contribution keeps a small studio independent and the work careful."
              : "If you just paid via PayFast, you’re in the right place. Your contribution means a lot."}
          </p>
          {ref ? <p className={styles.thanksRef}>Reference · {ref}</p> : null}
          <div className={styles.thanksActions}>
            <Link className={styles.thanksPrimary} href="/">
              Back home
            </Link>
            <Link className={styles.thanksGhost} href={siteContent.contact.projectStartHref}>
              Start a project <ArrowUpRight aria-hidden="true" width={16} height={16} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
