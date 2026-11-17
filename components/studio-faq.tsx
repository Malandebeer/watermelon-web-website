"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Plus from "lucide-react/dist/esm/icons/plus.mjs";
import { gsap, motion, useGSAP } from "@/lib/motion";
import styles from "@/components/ui/ui.module.css";

type FaqItem = { readonly question: string; readonly answer: ReactNode };

function Answer({ item }: { item: FaqItem }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const icon = useRef<HTMLSpanElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  useGSAP(
    () => {
      const node = panel.current!;
      animation.current?.kill();
      const duration = matchMedia(motion.query).matches ? motion.disclosure : 0;
      gsap.set(node, { visibility: "visible" });
      animation.current = gsap
        .timeline({
          defaults: { duration, ease: "power2.inOut" },
          onComplete: () => {
            gsap.set(node, {
              height: open ? "auto" : 0,
              visibility: open ? "visible" : "hidden",
            });
            document.dispatchEvent(new Event("disclosure-settled"));
          },
        })
        .to(node, { height: open ? node.scrollHeight : 0 }, 0)
        .to(
          node.firstElementChild,
          { opacity: open ? 1 : 0.7, y: open ? 0 : -4 },
          0,
        )
        .to(icon.current, { rotation: open ? 45 : 0 }, 0);
    },
    { dependencies: [open], scope: root },
  );
  useEffect(() => {
    const preference = matchMedia(motion.query);
    const settle = () => {
      if (!preference.matches) animation.current?.progress(1);
    };
    preference.addEventListener("change", settle);
    return () => preference.removeEventListener("change", settle);
  }, []);

  return (
    <div className={styles.faqItem} ref={root}>
      <h3 style={{ margin: 0 }}>
        <button
          id={`${id}-q`}
          type="button"
          className={styles.faqButton}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((value) => !value)}
        >
          {item.question}
          <span ref={icon} className={styles.faqIcon} aria-hidden="true">
            <Plus />
          </span>
        </button>
      </h3>
      <div
        ref={panel}
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        aria-hidden={!open}
        inert={!open}
        className={styles.faqPanel}
      >
        <div className={styles.faqPanelClip}>
          <p className={styles.faqAnswer}>{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

/** Independent answers preserve the position of the question being opened. */
export function StudioFaq({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className={styles.faq}>
      {items.map((item) => (
        <Answer key={item.question} item={item} />
      ))}
    </div>
  );
}
