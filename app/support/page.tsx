import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Heart from "lucide-react/dist/esm/icons/heart.mjs";
import Lock from "lucide-react/dist/esm/icons/lock.mjs";
import Globe from "lucide-react/dist/esm/icons/globe.mjs";
import Sparkles from "lucide-react/dist/esm/icons/sparkles.mjs";
import { SiteFooter } from "@/components/site-footer";
import { SupportForm } from "@/components/support-form";
import { createSeoMetadata } from "@/data/seo";
import { siteContent } from "@/data/site";
import { getCurrencyContext, SUPPORT_PRESETS_ZAR } from "@/lib/currency";
import { getPayfastConfig } from "@/lib/payfast";
import styles from "./support.module.css";

const pageTitle = "Support Watermelon Web";
const pageDescription =
  "Optional support for Watermelon Web — pick any amount in your currency and pay securely with PayFast.";
const pagePath = "/support";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const points = [
  {
    title: "Any amount",
    copy: "Coffee money or a proper tip — you decide. No tiers, no pressure.",
  },
  {
    title: "Your currency",
    copy: "We detect your region and show amounts in local money. PayFast settles in ZAR.",
  },
  {
    title: "Secure checkout",
    copy: "Payment runs on PayFast. Card details never hit this website.",
  },
] as const;

export default async function SupportPage({
  searchParams,
}: {
  searchParams?: Promise<{ cancelled?: string }>;
}) {
  const headerStore = await headers();
  const params = searchParams ? await searchParams : {};
  const currency = await getCurrencyContext(headerStore);
  const configured = getPayfastConfig().isConfigured;
  const cancelled = params.cancelled === "1";

  return (
    <>
      <main id="main" className={styles.page}>
        <section className={styles.hero} aria-labelledby="support-title">
          <div className={`${styles.shell} ${styles.heroInner}`}>
            <p className={styles.kicker}>Support the studio</p>
            <h1 id="support-title">
              If the work helped, <em>you can support it.</em>
            </h1>
            <p className={styles.lede}>
              Optional. No strings. A small contribution keeps a one-person studio sharp — tools,
              experiments, and the freedom to ship careful work.
            </p>
            <div className={styles.trustRow}>
              <span className={styles.trustPill}>
                <Heart aria-hidden="true" /> Optional · no obligation
              </span>
              <span className={styles.trustPill}>
                <Globe aria-hidden="true" /> Local currency display
              </span>
              <span className={styles.trustPill}>
                <Lock aria-hidden="true" /> PayFast secure checkout
              </span>
            </div>
          </div>
        </section>

        <section className={styles.main} aria-label="Support form">
          <div className={styles.shell}>
            {cancelled ? (
              <div className={styles.banner} role="status">
                <Sparkles aria-hidden="true" width={18} height={18} />
                <p>
                  <strong>Payment cancelled.</strong> Nothing was charged. You can try again whenever
                  you like.
                </p>
              </div>
            ) : null}

            <div className={styles.grid}>
              <aside className={styles.story}>
                <div className={styles.storyBlock}>
                  <h2>One person, real shipping.</h2>
                  <p>
                    Watermelon Web is a solo design-and-build studio. Tips fund the unglamorous
                    bits — hosting experiments, better tools, and time to keep free work useful.
                  </p>
                </div>

                <ul className={styles.points}>
                  {points.map((point, index) => (
                    <li key={point.title}>
                      <span className={styles.pointNum}>{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <strong>{point.title}</strong>
                        <span>{point.copy}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className={styles.note}>
                  Prefer to hire instead? A project brief is always welcome — support is just an
                  extra door, not the main one.
                </p>
              </aside>

              <div className={styles.cardWrap}>
                <SupportForm
                  currency={currency}
                  presetsZar={SUPPORT_PRESETS_ZAR}
                  configured={configured}
                />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.bottom}>
          <div className={`${styles.shell} ${styles.bottomInner}`}>
            <div>
              <p className={styles.bottomKicker}>Need a website?</p>
              <h2>Happy to build something for your business.</h2>
            </div>
            <div className={styles.bottomActions}>
              <Link className={styles.btnPrimary} href={siteContent.contact.buyNowHref}>
                {siteContent.contact.buyNowLabel}{" "}
                <ArrowUpRight aria-hidden="true" width={16} height={16} />
              </Link>
              <Link className={styles.btnGhost} href="/pricing">
                See pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
