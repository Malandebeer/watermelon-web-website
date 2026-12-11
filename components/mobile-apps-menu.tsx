"use client";

import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

/**
 * Desktop "Mobile apps" disclosure in the header. Opens on click (and on hover
 * for a mouse), closes on Escape, outside click or when focus leaves it.
 */
export function MobileAppsMenu() {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const hover = (next: boolean) => (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(next), next ? 60 : 180);
  };

  return (
    <div
      ref={root}
      className={styles.appsMenu}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className={styles.navLink}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.appsLabelShort}>Apps</span>
        <span className={styles.appsLabelLong}>Mobile apps</span>
        <ChevronDown aria-hidden="true" className={styles.appsChevron} />
      </button>
      <div id={id} className={styles.appsPanel} data-open={open || undefined} hidden={!open}>
        <p className={styles.appsEyebrow}>Published apps</p>
        <ul role="list" className={styles.appsList}>
          {siteContent.mobileApps.map((app) => (
            <li key={app.name} className={styles.appsItem}>
              <p className={styles.appsName}>
                {app.name}
                <span>{app.note}</span>
              </p>
              <div className={styles.appsStores}>
                <StoreLink label="iOS" href={app.ios} name={app.name} />
                <StoreLink label="Android" href={app.android} name={app.name} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A store link, or a quiet "Coming soon" tag while the store page is pending. */
export function StoreLink({
  label,
  href,
  name,
}: {
  label: string;
  href: string | null;
  name: string;
}) {
  if (!href)
    return (
      <span className={styles.storeSoon}>
        {label}
        <em>Coming soon</em>
      </span>
    );
  const store = label === "iOS" ? "the App Store" : "Google Play";
  return (
    <a
      href={href}
      className={styles.storeLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on ${store} (opens in a new tab)`}
    >
      {label === "iOS" ? "App Store" : "Google Play"}
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
