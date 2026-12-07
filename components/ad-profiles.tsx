import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { siteContent } from "@/data/site";
import styles from "./ad-profiles.module.css";

/**
 * Body of the "Ad profile management" section, shared by the homepage,
 * pricing and services pages. Each page supplies its own heading.
 */
export function AdProfiles() {
  const { adProfiles } = siteContent;

  return (
    <div className={styles.body}>
      <p className={styles.intro}>{adProfiles.intro}</p>
      <ul className={styles.points}>
        {adProfiles.points.map((point) => (
          <li key={point}>
            <Check aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className={styles.runAds}>
        <h3>{adProfiles.runAds.title}</h3>
        <p>{adProfiles.runAds.text}</p>
      </div>
      <Link href={adProfiles.cta.href} className={styles.link}>
        {adProfiles.cta.label} <ArrowRight aria-hidden="true" />
      </Link>
    </div>
  );
}
