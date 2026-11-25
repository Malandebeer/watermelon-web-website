"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/app/legal.module.css";

type ContentsItem = { id: string; number?: string; title: string };

/** Distance from the viewport top at which a clause counts as "current". */
const READING_LINE = 160;

/**
 * Sticky table of contents that marks the clause being read. Without JavaScript
 * it is a plain list of in-page links; the highlight is an enhancement only.
 */
export function LegalContents({ items }: { items: ContentsItem[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);
    if (targets.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const node of targets) {
        if (node.getBoundingClientRect().top <= READING_LINE) current = node.id;
        else break;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  // Keep the current link visible when the list itself needs to scroll.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (!list || !link) return;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = Math.max(0, top - list.clientHeight / 2);
    }
  }, [active]);

  return (
    <nav className={styles.toc} aria-label="Sections on this page">
      <p className={styles.tocTitle}>On this page</p>
      <ol ref={listRef} className={styles.tocList}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.number && <span className={styles.tocNum}>{item.number}</span>}
              <span>{item.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
