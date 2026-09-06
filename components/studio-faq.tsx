"use client";

import { useId, useState } from "react";
import Plus from "lucide-react/dist/esm/icons/plus.mjs";
import { motion, useReducedMotion } from "motion/react";
import styles from "@/app/v0-home.module.css";

type FaqItem = { readonly question: string; readonly answer: string };

export function StudioFaq({ items }: { items: readonly FaqItem[] }) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={styles.faqList}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${id}-question-${index}`;
        const panelId = `${id}-answer-${index}`;
        return (
          <div key={item.question} className={styles.faqItem}>
            <button
              type="button"
              id={buttonId}
              aria-expanded={open}
              aria-controls={panelId}
              className={styles.faqTrigger}
              onClick={() => setOpenIndex(current => current === index ? null : index)}
            >
              <span>{item.question}</span>
              <motion.span
                className={styles.faqIcon}
                aria-hidden="true"
                animate={{ rotate: open ? 45 : 0 }}
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 22 }}
              ><Plus size={18} /></motion.span>
            </button>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              inert={!open}
              className={styles.faqPanel}
              initial={false}
              animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : {
                height: { duration: .45, ease: [.22, 1, .36, 1] },
                opacity: { duration: .25, delay: open ? .06 : 0 },
              }}
            >
              <div className={styles.faqAnswer}><p>{item.answer}</p></div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

