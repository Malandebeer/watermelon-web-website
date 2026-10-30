import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import { siteContent } from "@/data/site";
import styles from "./closing-invitation.module.css";

/** The large typographic invitation that closes each marketing page. */
export function ClosingInvitation() {
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <Link href={siteContent.contact.projectStartHref} className={styles.link}>
        <h2 id="closing-title" data-motion="heading" data-link-title>
          Start your project
        </h2>
        <ArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
}
