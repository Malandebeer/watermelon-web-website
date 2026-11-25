import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/breadcrumbs";
import styles from "@/app/studio.module.css";

type PageHeroProps = {
  overline?: string;
  title: React.ReactNode;
  description?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  breadcrumbs?: readonly BreadcrumbItem[];
};

/** The shared opening: generous white space and a broad forest-green title. */
export function PageHero({
  title,
  description,
  actions,
  children,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className={styles.hero}>
      {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
      <div className={`${styles.shell} ${styles.heroInner}`}>
        <h1 className={styles.heroTitle}>{title}</h1>
        {description ? <p className={styles.lede}>{description}</p> : null}
        {children}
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
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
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
