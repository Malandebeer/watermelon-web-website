"use client";

import { useId, useState } from "react";
import Plus from "lucide-react/dist/esm/icons/plus.mjs";
import styles from "@/components/ui/ui.module.css";

type FaqItem = { readonly question: string; readonly answer: string };

/** Independent answers keep the clicked question anchored in place. */
export function StudioFaq({ items }: { items: readonly FaqItem[] }) {
  const baseId = useId();
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set([0]));

  return (
    <div className={styles.faq}>
      {items.map((item, index) => {
        const open = openItems.has(index);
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
                onClick={() => setOpenItems((current) => {
                  const next = new Set(current);
                  if (next.has(index)) next.delete(index);
                  else next.add(index);
                  return next;
                })}
              >
                {item.question}
                <span className={styles.faqIcon} aria-hidden="true">
                  <Plus />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              inert={!open}
              data-open={open}
              className={styles.faqPanel}
            >
              <div className={styles.faqPanelClip}>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
