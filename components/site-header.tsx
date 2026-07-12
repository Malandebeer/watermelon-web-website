import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { Logo } from "@/components/logo";
import { SiteHeaderMenu } from "@/components/site-header-menu";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const navigation = siteContent.navigation.map((item) => ({ label: item.label, href: item.href }));

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="Watermelon Web home">
          <span className={styles.mark}><Logo size={42} light title="" /></span>
          <span>Watermelon Web</span>
        </Link>
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <Link className={styles.cta} href={siteContent.contact.projectStartHref}>
          Start a project <span><ArrowUpRight aria-hidden="true" /></span>
        </Link>
        <SiteHeaderMenu navigation={navigation} ctaHref={siteContent.contact.projectStartHref} />
      </div>
    </header>
  );
}
