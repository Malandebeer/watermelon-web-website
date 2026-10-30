import type { Metadata } from "next";
import { headers } from "next/headers";
import Info from "lucide-react/dist/esm/icons/info.mjs";
import { SiteFooter } from "@/components/site-footer";
import { SupportForm } from "@/components/support-form";
import { Button } from "@/components/ui/primitives";
import { createSeoMetadata } from "@/data/seo";
import { siteContent } from "@/data/site";
import { getCurrencyContext, SUPPORT_PRESETS_ZAR } from "@/lib/currency";
import { getPayfastConfig } from "@/lib/payfast";
import styles from "./support.module.css";

const pageTitle = "Support Watermelon Web";
const pageDescription =
  "Optional support for Watermelon Web. Pick any amount in your currency and pay securely with PayFast.";
const pagePath = "/support";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const points = [
  {
    title: "Your choice",
    copy: "Choose a suggested amount or enter your own.",
  },
  {
    title: "Your currency",
    copy: "Amounts show in your local currency, based on your region. PayFast settles in ZAR.",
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
            <h1 id="support-title">If the work helped, you can support it.</h1>
            <p className={styles.lede}>
              Optional. No strings. A small contribution keeps a one-person studio going: tools,
              experiments, and the freedom to ship careful work.
            </p>
            <ul className={styles.trustRow}>
              <li>Optional</li>
              <li>Shown in your currency</li>
              <li>Secure PayFast checkout</li>
            </ul>
          </div>
        </section>

        <section className={styles.main} aria-label="Support form">
          <div className={styles.shell}>
            {cancelled ? (
              <div className={styles.banner} role="status">
                <Info aria-hidden="true" width={18} height={18} />
                <p>
                  <strong>Payment cancelled.</strong> Nothing was charged. You can try again whenever
                  you like.
                </p>
              </div>
            ) : null}

            <div className={styles.grid}>
              <div className={styles.cardWrap}>
                <SupportForm
                  currency={currency}
                  presetsZar={SUPPORT_PRESETS_ZAR}
                  configured={configured}
                />
              </div>
              <section className={styles.story} aria-labelledby="support-story-title">
                <div className={styles.storyBlock}>
                  <h2 id="support-story-title">Where the money goes</h2>
                  <p>
                    Watermelon Web is a solo design-and-build studio. Tips fund the unglamorous
                    bits: hosting experiments, better tools, and time to keep free work useful.
                  </p>
                </div>

                <ul className={styles.points}>
                  {points.map((point) => (
                    <li key={point.title}>
                      <div>
                        <strong>{point.title}</strong>
                        <span>{point.copy}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className={styles.note}>
                  Prefer to hire instead? A project brief is always welcome. Support is just an
                  extra door, not the main one.
                </p>
              </section>


            </div>
          </div>
        </section>

        <section className={styles.bottom}>
          <div className={`${styles.shell} ${styles.bottomInner}`}>
            <div>
              <h2>Need a website instead?</h2>
            </div>
            <div className={styles.bottomActions}>
              <Button href={siteContent.contact.buyNowHref} size="large">
                {siteContent.contact.buyNowLabel}
              </Button>
              <Button href="/pricing" variant="secondary" size="large" icon={false}>
                See pricing
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
