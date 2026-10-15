"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Plus from "lucide-react/dist/esm/icons/plus.mjs";
import styles from "@/components/ui/ui.module.css";

type FaqItem = { readonly question: string; readonly answer: string };

/** One-open-at-a-time FAQ. Panels animate via grid-template-rows (no layout thrash). */
export function StudioFaq({ items }: { items: readonly FaqItem[] }) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={styles.faq}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;
        return (
          <div key={item.question} className={styles.faqItem}>
            <h3 style={{ margin: 0, font: "inherit" }}>
              <button
                id={buttonId}
                type="button"
                className={styles.faqButton}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                {item.question}
                <span className={styles.faqIcon} aria-hidden="true">
                  <Plus />
                </span>
              </button>
            </h3>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              inert={!open ? true : undefined}
              className={styles.faqPanel}
              initial={false}
              animate={
                open
                  ? { gridTemplateRows: "1fr", opacity: 1 }
                  : { gridTemplateRows: "0fr", opacity: 0 }
              }
              transition={{ duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: "grid" }}
            >
              <div className={styles.faqPanelClip}>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
