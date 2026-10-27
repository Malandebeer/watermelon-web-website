import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import { siteContent } from "@/data/site";
import { formatRand, formatZarPrice, isRandPriced } from "@/lib/currency";
import { getRequestCurrency } from "@/lib/request-currency";
import styles from "./pricing-plans.module.css";

/**
 * The featured monthly plan gets a full-width dark row; the upgrade and the
 * quoted web app plan sit side by side under it. Not three identical cards.
 *
 * Prices are set in rand and shown in the visitor's currency, rounded.
 */
export async function PricingPlans({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const plans = siteContent.cta.pricing;
  const currency = await getRequestCurrency();
  const randSummary = plans
    .flatMap((plan) =>
      plan.priceAmount === null
        ? []
        : `${formatRand(plan.priceAmount)} ${plan.unitText === "month" ? "a month" : "once-off"}`,
    )
    .join(", ");

  return (
    <div className={styles.grid}>
      {plans.map((plan) => (
        <article
          key={plan.slug}
          className={`${styles.plan}${plan.featured ? ` ${styles.featured}` : ""}`}
        >
          <div className={styles.head}>
            <Heading className={styles.name}>{plan.label}</Heading>
          </div>

          <p className={styles.price}>
            <strong>
              {plan.priceAmount === null
                ? "Quoted"
                : isRandPriced(currency)
                  ? plan.value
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

          <div className={styles.description}>
            <p className={styles.detail}>{plan.detail}</p>
            {plan.unitText === "month" ? (
              <p className={styles.terms}>
                Watermelon Web owns the website. You can use it for your business and request
                changes for as long as your subscription is paid. No minimum term; cancel with
                30 days’ written notice.
              </p>
            ) : null}
          </div>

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

      {isRandPriced(currency) ? null : (
        <p className={styles.note}>
          Shown in {currency.currency} and rounded. In rand: {randSummary}.
        </p>
      )}
    </div>
  );
}
