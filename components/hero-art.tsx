"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import styles from "@/app/home.module.css";

export function HeroArt() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 45, damping: 18, mass: 0.8 });
  const springY = useSpring(pointerY, { stiffness: 45, damping: 18, mass: 0.8 });
  const artX = useTransform(springX, [-1, 1], [-18, 18]);
  const artY = useTransform(springY, [-1, 1], [-10, 10]);
  const seedX = useTransform(springX, [-1, 1], [13, -13]);
  const seedY = useTransform(springY, [-1, 1], [8, -8]);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  }

  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div className={styles.heroArt} onPointerMove={handlePointerMove} onPointerLeave={resetPointer} aria-hidden="true">
      <motion.div className={styles.heroArtImage} style={reduceMotion ? undefined : { x: artX, y: artY }}>
        <Image
          src="/images/watermelon-original-hero.png"
          alt=""
          fill
          fetchPriority="high"
          sizes="100vw"
        />
      </motion.div>
      <motion.div className={styles.heroSeed} style={reduceMotion ? undefined : { x: seedX, y: seedY }} />
      <div className={styles.heroSeal}>
        <span>Strategy · Design · Code ·</span>
        <b>W</b>
      </div>
    </div>
  );
}
