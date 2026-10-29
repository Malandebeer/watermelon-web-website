"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import styles from "@/app/home.module.css";

type FaqItem = readonly [string, string];

type HomeFaqProps = {
  items: readonly FaqItem[];
};

/** FAQ accordion — grid-template-rows + opacity (no height layout thrash). */
export function HomeFaq({ items }: HomeFaqProps) {
  const baseId = useId();
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(-1);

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
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
              }
              style={{ display: "grid" }}
            >
              <div className={styles.faqPanelInner}>
                <p>{answer}</p>
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
