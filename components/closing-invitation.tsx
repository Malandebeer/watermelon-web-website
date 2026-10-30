import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import { siteContent } from "@/data/site";
import styles from "./closing-invitation.module.css";

/** The forest-green field that closes each marketing page. */
export function ClosingInvitation() {
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <div className={styles.inner}>
        <h2 id="closing-title" data-motion="heading">
          Let’s build your website.
        </h2>
        <div className={styles.actions}>
          <Link
            href={siteContent.contact.projectStartHref}
            className={styles.start}
          >
            Start a project <ArrowRight aria-hidden="true" />
          </Link>
          <a href={siteContent.contact.emailHref} className={styles.email}>
            Or email me
          </a>
        </div>
      </div>
    </section>
  );
}
