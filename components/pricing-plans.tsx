import Check from "lucide-react/dist/esm/icons/check.mjs";
import Link from "next/link";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import { siteContent } from "@/data/site";
import { getServicePage } from "@/data/services";
import { formatRand, formatZarPrice, isRandPriced } from "@/lib/currency";
import { getRequestCurrency } from "@/lib/request-currency";
import styles from "./pricing-plans.module.css";

/**
 * Each plan is a comparison row with its scope, price and next step.
 *
 * Prices are set in rand and shown in the visitor's currency, rounded.
 */
export async function PricingPlans({
  headingLevel = "h3",
  compact = false,
  planSlug,
}: {
  headingLevel?: "h2" | "h3";
  compact?: boolean;
  planSlug?: string;
}) {
  const Heading = headingLevel;
  const plans = siteContent.cta.pricing.filter((plan) => !planSlug || plan.slug === planSlug);
  const currency = await getRequestCurrency();
  const randSummary = plans
    .flatMap((plan) =>
      plan.priceAmount === null
        ? []
        : `${formatRand(plan.priceAmount)} ${plan.unitText === "month" ? "a month" : "once-off"}`,
    )
    .join(", ");

  return (
    <div className={`${styles.grid} ${compact ? styles.compact : ""}`}>
      {plans.map((plan) => (
        <article
          key={plan.slug}
          className={`${styles.plan}${plan.featured ? ` ${styles.featured}` : ""}`}
        >
          <div className={styles.head}>
            <Heading className={styles.name}>{plan.label}</Heading>
            <p className={styles.detail}>{plan.detail}</p>
            {!planSlug ? <Link className={styles.serviceLink} href={`/products/${plan.slug}`}>Explore {getServicePage(plan.slug)?.name.toLowerCase()}</Link> : null}
          </div>
          {!compact ? <ul className={styles.features}>
            {plan.features.map((feature) => (
              <li key={feature}>
                <Check aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul> : null}
          <div className={styles.decision}>
            <p className={styles.price}>
              <strong>
                {plan.priceAmount === null
                  ? "Quoted"
                  : formatZarPrice(plan.priceAmount, currency)}
              </strong>
              <span>
                {plan.priceAmount === null
                  ? "after a short scoping call"
                  : plan.unitText === "month"
                    ? "per month"
                    : "once-off"}
              </span>
            </p>
            <PricingCtaLink plan={plan} className={styles.cta}>
              {plan.cta}
            </PricingCtaLink>
          </div>
          {plan.unitText === "month" ? (
            <p className={styles.terms}>
              Watermelon Web owns the website. You can use it for your business
              and request changes for as long as your subscription is paid. No
              minimum term; cancel with 30 days’ written notice.
            </p>
          ) : null}
        </article>
      ))}

      {isRandPriced(currency) ? null : (
        <p className={styles.note}>
          Shown in {currency.currency} and rounded. In rand: {randSummary}.
        </p>
      )}
    </div>
  );
}
