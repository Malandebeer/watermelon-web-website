"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { BrowserFrame } from "@/components/ui/primitives";
import type { Project } from "@/components/home/projects";
import styles from "@/app/home.module.css";

/**
 * Three real client sites, fanned like a product line-up. The fan arrives
 * tilted back (CSS load animation), then flattens and opens up as the visitor
 * scrolls into the page, so the work comes forward to meet them.
 */
export function HeroFan({ projects }: { projects: readonly Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Tied straight to scroll: a spring on top adds lag and a second animation loop on the main thread.
  const { scrollYProgress: progress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const tilt = useTransform(progress, [0.2, 0.55], [18, 0]);
  const lift = useTransform(progress, [0.2, 0.55], [40, 0]);
  const spread = useTransform(progress, [0.2, 0.6], [0, 1]);
  const sideX = useTransform(spread, [0, 1], ["0%", "6%"]);
  const sideXNeg = useTransform(spread, [0, 1], ["0%", "-6%"]);
  const sideRotate = useTransform(spread, [0, 1], [0, 4]);
  const sideRotateNeg = useTransform(spread, [0, 1], [0, -4]);

  const [left, center, right] = [projects[1], projects[0], projects[2]];

  return (
    <div ref={ref} className={styles.fanStage}>
      <motion.div
        className={styles.fan}
        style={reduce ? undefined : { rotateX: tilt, y: lift }}
      >
        <motion.div
          className={`${styles.fanItem} ${styles.fanLeft}`}
          style={reduce ? undefined : { x: sideXNeg, rotateZ: sideRotateNeg }}
        >
          <BrowserFrame
            src={left.image}
            domain={left.domain}
            alt={`${left.title} website, designed and built by Watermelon Web`}
            sizes="(max-width: 768px) 60vw, 34vw"
          />
        </motion.div>
        <motion.div
          className={`${styles.fanItem} ${styles.fanRight}`}
          style={reduce ? undefined : { x: sideX, rotateZ: sideRotate }}
        >
          <BrowserFrame
            src={right.image}
            domain={right.domain}
            alt={`${right.title} website and web app, designed and built by Watermelon Web`}
            sizes="(max-width: 768px) 60vw, 34vw"
          />
        </motion.div>
        <div className={`${styles.fanItem} ${styles.fanCenter}`}>
          <BrowserFrame
            src={center.image}
            domain={center.domain}
            alt={`${center.title} website, designed and built by Watermelon Web`}
            sizes="(max-width: 768px) 92vw, 58vw"
            priority
          />
        </div>
      </motion.div>
    </div>
  );
}
