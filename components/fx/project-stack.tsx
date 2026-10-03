"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { ScrambleText } from "@/components/fx/scramble-text";

export type StackProject = {
  title: string;
  summary: string;
  domain: string;
  image: string;
  href: string;
  /** Card background. */
  tone: string;
};

type StackProps = {
  projects: StackProject[];
  classes: Record<"stack" | "slot" | "card" | "meta" | "title" | "summary" | "domain" | "shot" | "shade", string>;
};

/**
 * Project cards that pin one after another. As each new card slides up over
 * the last, the ones underneath shrink back and darken, like a deck being dealt.
 * The screenshot inside each card eases from a slight zoom as it arrives.
 */
export function ProjectStack({ projects, classes }: StackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className={classes.stack}>
      {projects.map((project, index) => (
        <StackCard
          key={project.title}
          project={project}
          index={index}
          total={projects.length}
          progress={scrollYProgress}
          classes={classes}
        />
      ))}
    </div>
  );
}

function StackCard({
  project,
  index,
  total,
  progress,
  classes,
}: {
  project: StackProject;
  index: number;
  total: number;
  progress: MotionValue<number>;
  classes: StackProps["classes"];
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start end", "start start"] });

  const start = index / total;
  const depth = total - 1 - index;
  const scale = useTransform(progress, [start, 1], [1, 1 - depth * 0.06]);
  const shade = useTransform(progress, [start, 1], [0, depth * 0.22]);
  const shotScale = useTransform(arrive, [0, 1], [1.18, 1]);
  const shotY = useTransform(arrive, [0, 1], ["8%", "0%"]);

  return (
    <div ref={ref} className={classes.slot} style={{ top: `calc(104px + ${index * 26}px)` }}>
      <motion.a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes.card}
        style={{ background: project.tone, scale: reduce ? 1 : scale }}
      >
        <div className={classes.meta}>
          <h3 className={classes.title}>{project.title}</h3>
          <p className={classes.summary}>{project.summary}</p>
          <span className={classes.domain}>
            <ScrambleText text={project.domain} /> <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </div>
        <div className={classes.shot} data-cursor-label="Visit site">
          <motion.div style={reduce ? undefined : { scale: shotScale, y: shotY }}>
            <Image
              src={project.image}
              alt={`${project.title} website homepage`}
              width={1348}
              height={926}
              sizes="(max-width: 760px) 92vw, 60vw"
            />
          </motion.div>
        </div>
        <motion.span className={classes.shade} style={{ opacity: reduce ? 0 : shade }} aria-hidden="true" />
      </motion.a>
    </div>
  );
}
