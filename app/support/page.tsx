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
              Support is entirely optional. A contribution helps a one-person studio pay for
              tools, experiments and the time to do careful work.
            </p>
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
                    Contributions pay for hosting experiments, better tools and the time to keep
                    free work useful.
                  </p>
                  <p>
                    Amounts are shown in your local currency. PayFast settles every payment in
                    rand.
                  </p>
                </div>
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
