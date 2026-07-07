import Link from "next/link";
import { Logo } from "@/components/logo";
import { legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { footer, contact, brand } = siteContent;

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__grid">
          <div>
            <Logo size={42} className="site-footer__logo" />
            <p className="body" style={{ marginTop: 20, maxWidth: "32ch" }}>
              {footer.blurb}
            </p>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><Link href={contact.projectStartHref}>Start a project</Link></li>
              <li><a href={contact.emailHref}>{contact.email}</a></li>
              <li><a href={contact.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a></li>
              <li><a href={contact.instagramHref} target="_blank" rel="noreferrer">{brand.instagramHandle}</a></li>
            </ul>
          </div>
          <div>
            <h4>Direct</h4>
            <ul>
              <li className="muted mono-sm">Reply within 1 business day</li>
              <li className="muted mono-sm">Based in South Africa</li>
              <li className="muted mono-sm">Working worldwide</li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              {legalPages.map((page) => (
                <li key={page.href}><Link href={page.href}>{page.label}</Link></li>
              ))}
              <li><Link href={contact.projectStartHref}>Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {year} Watermelon Web</span>
          <span>{footer.note}</span>
        </div>
      </div>
    </footer>
  );
}
