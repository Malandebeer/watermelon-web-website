"use client";

import { useState } from "react";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Menu from "lucide-react/dist/esm/icons/menu.mjs";
import X from "lucide-react/dist/esm/icons/x.mjs";
import { Logo } from "@/components/logo";
import { siteContent } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__brand" href="/" aria-label="Watermelon Web home"><span className="site-header__mark"><Logo size={48} title="" /></span><span>Watermelon Web</span></Link>
        <nav className="site-header__nav" aria-label="Primary navigation">{siteContent.navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
        <a className="site-header__cta" href={siteContent.contact.projectFormHref} target="_blank" rel="noreferrer">Start a project <b><ArrowUpRight aria-hidden="true" /></b></a>
        <button className="site-header__menu-button" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        <nav className={`site-header__mobile-nav${open ? " is-open" : ""}`} aria-label="Mobile navigation">
          {siteContent.navigation.map(item => <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
          <a href={siteContent.contact.projectFormHref} target="_blank" rel="noreferrer">Start a project <ArrowUpRight aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}
