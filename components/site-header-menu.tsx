"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Menu from "lucide-react/dist/esm/icons/menu.mjs";
import X from "lucide-react/dist/esm/icons/x.mjs";
import styles from "./site-header.module.css";

type NavigationItem = { label: string; href: string };

export function SiteHeaderMenu({
  navigation,
  ctaHref,
  ctaLabel = "Contact Me",
}: {
  navigation: NavigationItem[];
  ctaHref: string;
  ctaLabel?: string;
}) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const firstLink = rootRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpenPath(null);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div className={styles.mobileRoot} ref={rootRef}>
      <button
        ref={buttonRef}
        className={styles.menuButton}
        type="button"
        onClick={() => setOpenPath(value => value === pathname ? null : pathname)}
        aria-controls={menuId}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id={menuId} className={styles.mobileNav} aria-label="Mobile navigation" hidden={!open}>
        {navigation.map((item, index) => (
          <Link href={item.href} key={item.href} onClick={() => setOpenPath(null)}>
            <span>{item.label}</span><small>{String(index + 1).padStart(2, "0")}</small>
          </Link>
        ))}
        <Link className={styles.mobileCta} href={ctaHref} onClick={() => setOpenPath(null)}>
          {ctaLabel} <ArrowUpRight aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
