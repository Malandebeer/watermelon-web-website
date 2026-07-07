import type { Metadata } from "next";
import Link from "next/link";
import { getCanvaProductUrl } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "../minimal.module.css";

const title = "Canva product links";
const description = "Crawler-friendly Watermelon Web product links for Canva ad creation.";

export const metadata: Metadata = {
  ...createSeoMetadata({
    title,
    description,
    path: "/canva",
    noIndex: true,
  }),
  title,
  description,
};

export default function CanvaLinksPage() {
  return (
    <main id="main" className={styles.page}>
      <section className={`${styles.pageHero} ${styles.pageHeroCompact}`}>
        <div className="shell">
          <p className={styles.kicker}>Canva product links</p>
          <h1>Product links.</h1>
          <p>
            Use these links when Canva asks for a product URL. Each page contains one product,
            its price, offer details, and structured data.
          </p>
        </div>
      </section>

      <section className={`shell ${styles.section}`}>
        <div className={styles.manifestoList}>
          {siteContent.cta.pricing.map((plan) => (
            <Link key={plan.slug} href={`/canva/${plan.slug}`} className={styles.manifestoItem}>
              <small>{plan.tag}</small>
              <span>
                {plan.label}
                <br />
                <small style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--page-faint)", letterSpacing: "0.1em" }}>
                  {getCanvaProductUrl(plan)}
                </small>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}