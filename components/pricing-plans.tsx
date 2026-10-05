import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { Odometer } from "@/components/fx/odometer";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import { siteContent } from "@/data/site";
import styles from "./pricing-plans.module.css";

/**
 * The featured monthly plan gets the big dark tile; the upgrade and the
 * quoted web app plan stack beside it. Not three identical cards.
 */
export function PricingPlans({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const plans = siteContent.cta.pricing;

  return (
    <div className={styles.grid}>
      {plans.map((plan) => (
        <article
          key={plan.slug}
          className={`${styles.plan}${plan.featured ? ` ${styles.featured}` : ""}`}
        >
          <div className={styles.head}>
            <Heading className={styles.name}>{plan.label}</Heading>
            {plan.featured ? <span className={styles.badge}>Most common</span> : null}
          </div>

          <p className={styles.price}>
            {plan.priceAmount === null ? (
              <strong>Quoted</strong>
            ) : (
              <strong>
                <Odometer value={plan.value} />
              </strong>
            )}
            <span>
              {plan.priceAmount === null
                ? "after a short scoping call"
                : plan.unitText === "month"
                  ? "per month"
                  : "once-off"}
            </span>
          </p>

          <p className={styles.detail}>{plan.detail}</p>

          <ul className={styles.features}>
            {plan.features.map((feature) => (
              <li key={feature}>
                <Check aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <PricingCtaLink plan={plan} className={styles.cta}>
            {plan.cta}
            <ArrowUpRight aria-hidden="true" />
          </PricingCtaLink>
        </article>
      ))}
    </div>
  );
}
