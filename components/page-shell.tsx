import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/primitives";
import { siteContent } from "@/data/site";
import styles from "@/app/studio.module.css";

type PageHeroProps = {
  overline?: string;
  title: React.ReactNode;
  description: string;
  actions?: React.ReactNode;
  pills?: string[];
};

/** The shared opening: generous white space and a broad forest-green title. */
export function PageHero({
  title,
  description,
  actions,
  pills,
}: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={`${styles.shell} ${styles.heroInner}`}>
        <h1 className={styles.heroTitle}>{title}</h1>
        <p className={styles.lede}>{description}</p>
        {pills?.length ? (
          <ul className={styles.pills}>
            {pills.map((pill) => (
              <li key={pill}>{pill}</li>
            ))}
          </ul>
        ) : null}
        {actions ? <div className={styles.heroActions}>{actions}</div> : null}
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

export function PageSection({
  children,
  id,
  alt,
  dark,
  melon,
  wide,
}: PageSectionProps) {
  const tone = dark
    ? styles.sectionDark
    : melon
      ? styles.sectionMelon
      : alt
        ? styles.sectionAlt
        : "";

  return (
    <section id={id} className={`${styles.section}${tone ? ` ${tone}` : ""}`}>
      <div className={wide ? styles.shellWide : styles.shell}>{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  overline?: string;
  title: React.ReactNode;
  description?: string;
};

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className={styles.sectionHead}>
      <h2 data-motion="heading">{title}</h2>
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

/** A quiet closing invitation with the next step. */
export function FinalCta({
  title,
  secondaryHref = "/#work",
  secondaryLabel = "See the work",
}: FinalCtaProps) {
  return (
    <section className={styles.ctaBand}>
      <div className={`${styles.shell} ${styles.ctaInner}`}>
        <h2 data-motion="heading">{title}</h2>
        <div className={styles.ctaActions}>
          <Button href={siteContent.contact.buyNowHref} size="large">
            {siteContent.contact.buyNowLabel}
          </Button>
          <Button
            href={secondaryHref}
            variant="secondary"
            size="large"
            icon={false}
          >
            {secondaryLabel}
          </Button>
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
