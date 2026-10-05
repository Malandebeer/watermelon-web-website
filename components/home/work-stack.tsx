"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { Logo } from "@/components/logo";
import { BrowserFrame } from "@/components/ui/primitives";
import type { Project } from "@/components/home/projects";
import styles from "@/app/home.module.css";

/**
 * Each project pins near the top of the viewport. As the next one slides up
 * over it, the one underneath eases back and dims, like a deck being dealt.
 */
export function WorkStack({ projects }: { projects: readonly Project[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <ol ref={ref} className={styles.stack}>
      {projects.map((project, index) => (
        <StackCard
          key={project.title}
          project={project}
          index={index}
          total={projects.length}
          progress={scrollYProgress}
        />
      ))}
    </ol>
  );
}

function StackCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start end", "start start"] });

  const start = index / total;
  const depth = total - 1 - index;
  const scale = useTransform(progress, [start, 1], [1, 1 - depth * 0.05]);
  const dim = useTransform(progress, [start, 1], [0, depth * 0.18]);
  const shotY = useTransform(arrive, [0, 1], ["14%", "0%"]);

  return (
    <li ref={ref} className={styles.stackSlot} style={{ top: `calc(var(--header-h) + 24px + ${index * 18}px)` }}>
      <motion.article className={styles.stackCard} style={reduce ? undefined : { scale }}>
        <div className={styles.stackMeta}>
          <p className={`${styles.stackKind}${project.sister ? ` ${styles.stackSister}` : ""}`}>
            {project.sister ? <Logo size={26} title="" /> : null}
            {project.kind}
          </p>
          <h3 className={styles.stackTitle}>{project.title}</h3>
          <p className={styles.stackSummary}>{project.summary}</p>
          <a
            className={styles.stackLink}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit {project.domain}
            <ArrowUpRight aria-hidden="true" />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
        <motion.div className={styles.stackShot} style={reduce ? undefined : { y: shotY }}>
          <BrowserFrame
            src={project.image}
            domain={project.domain}
            alt={`${project.title} homepage`}
            sizes="(max-width: 900px) 92vw, 60vw"
          />
        </motion.div>
        <motion.span className={styles.stackDim} style={{ opacity: reduce ? 0 : dim }} aria-hidden="true" />
      </motion.article>
    </li>
  );
}
