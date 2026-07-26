import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { AsciiField } from "@/components/ascii-field";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { siteContent } from "@/data/site";
import styles from "@/app/studio.module.css";

type PageHeroProps = {
  overline?: string;
  title: React.ReactNode;
  description: string;
  actions?: React.ReactNode;
  pills?: string[];
};

export function PageHero({ overline, title, description, actions, pills }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <AsciiField className={styles.heroAscii} />
      <div className={styles.heroScrim} aria-hidden="true" />
      <div className={`${styles.shell} ${styles.heroInner}`}>
        <Reveal>
          {overline ? <p className={styles.kicker}>{overline}</p> : null}
          <h1>{title}</h1>
          <p className={styles.lede}>{description}</p>
          {pills?.length ? (
            <div className={styles.pills}>
              {pills.map((pill) => (
                <span key={pill} className={styles.pill}>
                  {pill}
                </span>
              ))}
            </div>
          ) : null}
          {actions ? <div className={styles.heroActions}>{actions}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}

type PageSectionProps = {
  children: React.ReactNode;
  id?: string;
  alt?: boolean;
  dark?: boolean;
  melon?: boolean;
  wide?: boolean;
};

export function PageSection({ children, id, alt, dark, melon, wide }: PageSectionProps) {
  const tone = dark
    ? styles.sectionDark
    : melon
      ? styles.sectionMelon
      : alt
        ? styles.sectionAlt
        : "";

  return (
    <section
      id={id}
      className={`${styles.section}${tone ? ` ${tone}` : ""}`}
    >
      <div className={wide ? styles.shellWide : styles.shell}>{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  overline?: string;
  title: React.ReactNode;
  description?: string;
};

export function SectionHeading({ overline, title, description }: SectionHeadingProps) {
  return (
    <div className={styles.sectionHead}>
      {overline ? <p className={styles.kicker}>{overline}</p> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

type FinalCtaProps = {
  overline?: string;
  title: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function FinalCta({
  overline,
  title,
  secondaryHref = "/services",
  secondaryLabel = "See services",
}: FinalCtaProps) {
  return (
    <section className={styles.ctaBand}>
      <div className={`${styles.shell} ${styles.ctaInner}`}>
        <div>
          {overline ? <p className={styles.kicker}>{overline}</p> : null}
          <h2>{title}</h2>
        </div>
        <div className={styles.ctaActions}>
          <Link
            className={`${styles.btn} ${styles.btnCoral}`}
            href={siteContent.contact.buyNowHref}
          >
            {siteContent.contact.buyNowLabel} <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className={`${styles.btn} ${styles.btnGhostLight}`} href={secondaryHref}>
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MarketingPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={styles.page}>
        <main id="main">{children}</main>
      </div>
      <SiteFooter />
    </>
  );
}
