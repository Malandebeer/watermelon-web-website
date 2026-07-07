import Link from "next/link";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { siteContent } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link href="/" className="site-header__brand" aria-label="Watermelon Web - home">
          <Logo className="site-header__brand-mark" size={40} />
          <span className="site-header__brand-text">
            <strong>Watermelon Web</strong>
          </span>
        </Link>

        <NavigationMenu className="site-header__nav" aria-label="Primary">
          <NavigationMenuList className="gap-6">
            {siteContent.navigation.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink href={item.href}>{item.label}</NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="site-header__cta">
          <Link href={siteContent.contact.projectStartHref} className="btn">
            Start a project
          </Link>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
