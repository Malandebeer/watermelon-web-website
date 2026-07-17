"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import styles from "@/app/home.module.css";

type FaqItem = readonly [string, string];

type HomeFaqProps = {
  items: readonly FaqItem[];
};

/**
 * Buttery FAQ accordion — height + opacity animated open/close.
 */
export function HomeFaq({ items }: HomeFaqProps) {
  const baseId = useId();
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={styles.questions}>
      {items.map(([question, answer], index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-btn-${index}`;

        return (
          <div key={question} className={`${styles.faqItem}${open ? ` ${styles.faqItemOpen}` : ""}`}>
            <button
              id={buttonId}
              type="button"
              className={styles.faqTrigger}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? -1 : index)}
            >
              <span className={styles.faqQuestion}>{question}</span>
              <span className={styles.faqIcon} aria-hidden="true">
                <i />
                <i />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={styles.faqPanel}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { height: { duration: 0.42, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.28 } }
                  }
                >
                  <div className={styles.faqPanelInner}>
                    <p>{answer}</p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
