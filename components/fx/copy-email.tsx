"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Copy from "lucide-react/dist/esm/icons/copy.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";

/** Small icon button that copies an address and confirms in place. */
export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  const swap = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, scale: 0.6, filter: "blur(3px)" },
        animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
        exit: { opacity: 0, scale: 0.6, filter: "blur(3px)" },
      };

  return (
    <button
      type="button"
      className={`fx-copy ${className ?? ""}`}
      onClick={copy}
      aria-label={copied ? "Email address copied" : `Copy ${email}`}
      data-copied={copied || undefined}
    >
      <span className="fx-copy-icon">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={copied ? "done" : "copy"} {...swap} transition={{ duration: 0.18 }}>
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="fx-copy-text" aria-live="polite">
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}
