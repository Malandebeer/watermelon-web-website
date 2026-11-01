"use client";

import { gsap, motion, useGSAP } from "@/lib/motion";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import ArrowLeft from "lucide-react/dist/esm/icons/arrow-left.mjs";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { projects } from "./projects";
import styles from "./project-gallery.module.css";

const work = projects.slice(0, 4);
export function ProjectGallery() {
  const id = useId();
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const progress = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const previous = useRef(0);
  const animation = useRef<gsap.core.Tween | null>(null);
  const glide = useRef<gsap.core.Tween | null>(null);
  const meter = useRef<gsap.QuickToFunc | null>(null);
  const { contextSafe } = useGSAP(() => {
    meter.current = gsap.quickTo(progress.current, "scaleX", {
      duration: 0.24,
      ease: motion.enter,
    });
  });
  useGSAP(
    () => {
      const reduced = !matchMedia(motion.query).matches;
      animation.current?.kill();
      if (!reduced && previous.current !== index)
        animation.current = gsap.fromTo(
          count.current,
          { y: previous.current < index ? 3 : -3, opacity: 0.7 },
          { y: 0, opacity: 1, duration: 0.18, clearProps: "transform,opacity" },
        );
      previous.current = index;
    },
    { dependencies: [index] },
  );
  useEffect(() => {
    const preference = matchMedia(motion.query);
    const settle = () => {
      if (!preference.matches) {
        animation.current?.progress(1);
        glide.current?.progress(1);
      }
    };
    preference.addEventListener("change", settle);
    return () => preference.removeEventListener("change", settle);
  }, []);
  const drag = useRef<{
    x: number;
    left: number;
    from: number;
    active: boolean;
    velocity: number;
    sample: { x: number; t: number };
  } | null>(null);
  const suppressClick = useRef(false);
  useEffect(() => {
    const cancel = () => {
      drag.current = null;
      if (rail.current) delete rail.current.dataset.dragging;
    };
    window.addEventListener("blur", cancel);
    window.addEventListener("pointerup", cancel);
    return () => {
      window.removeEventListener("blur", cancel);
      window.removeEventListener("pointerup", cancel);
    };
  }, []);
  function positions() {
    const node = rail.current!;
    return Array.from(
      node.children,
      (child) =>
        (child as HTMLElement).offsetLeft -
        (node.firstElementChild as HTMLElement).offsetLeft,
    );
  }
  // Glide on the brand curve; any wheel, touch or drag input takes over
  // from the current frame. Snapping pauses only while the glide runs.
  function go(next: number) {
    contextSafe(() => glideTo(next))();
  }
  function glideTo(next: number) {
    const node = rail.current!;
    const left = Math.min(
      positions()[Math.max(0, Math.min(work.length - 1, next))],
      node.scrollWidth - node.clientWidth,
    );
    glide.current?.kill();
    if (!matchMedia(motion.query).matches) {
      node.scrollTo({ left, behavior: "instant" });
      return;
    }
    const settle = () => {
      delete node.dataset.gliding;
      glide.current = null;
    };
    node.dataset.gliding = "true";
    glide.current = gsap.to(node, {
      scrollTo: { x: left, autoKill: true, onAutoKill: settle },
      duration: motion.glide,
      ease: motion.enter,
      onComplete: settle,
    });
  }
  function sync() {
    const node = rail.current!;
    const range = node.scrollWidth - node.clientWidth;
    const ratio = range > 0 ? node.scrollLeft / range : 0;
    // The bar follows the rail continuously, from one card's share to full.
    meter.current?.((1 + ratio * (work.length - 1)) / work.length);
    if (node.scrollLeft >= node.scrollWidth - node.clientWidth - 2) {
      setIndex(work.length - 1);
      return;
    }
    const offsets = positions();
    setIndex(
      offsets.reduce(
        (best, x, i) =>
          Math.abs(x - node.scrollLeft) <
          Math.abs(offsets[best] - node.scrollLeft)
            ? i
            : best,
        0,
      ),
    );
  }
  function key(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    go(
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? work.length - 1
          : index + (event.key === "ArrowRight" ? 1 : -1),
    );
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state) return;
    const delta = event.clientX - state.x;
    if (!state.active && Math.abs(delta) < 6) return;
    const now = performance.now();
    if (now > state.sample.t) {
      state.velocity =
        (event.clientX - state.sample.x) / (now - state.sample.t);
      state.sample = { x: event.clientX, t: now };
    }
    if (!state.active) glide.current?.kill();
    state.active = true;
    suppressClick.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "true";
    event.currentTarget.scrollLeft = state.left - delta;
  }
  function release() {
    const state = drag.current;
    drag.current = null;
    if (rail.current) delete rail.current.dataset.dragging;
    if (state?.active) {
      // A quick flick moves one card in its direction; a slow drag settles
      // on the nearest card.
      const fresh = performance.now() - state.sample.t < 80;
      if (fresh && Math.abs(state.velocity) > 0.45) {
        go(state.from + (state.velocity < 0 ? 1 : -1));
        return;
      }
      const offsets = positions();
      const left = rail.current!.scrollLeft;
      go(
        offsets.reduce(
          (best, x, i) =>
            Math.abs(x - left) < Math.abs(offsets[best] - left) ? i : best,
          0,
        ),
      );
    }
  }
  return (
    <div className={styles.gallery}>
      <div
        className={styles.rail}
        id={id}
        ref={rail}
        role="region"
        aria-label="Project gallery"
        aria-roledescription="carousel"
        tabIndex={0}
        onScroll={sync}
        onKeyDown={key}
        onPointerDown={(event) => {
          suppressClick.current = false;
          if (event.pointerType === "mouse" && event.button === 0)
            drag.current = {
              x: event.clientX,
              left: event.currentTarget.scrollLeft,
              from: index,
              active: false,
              velocity: 0,
              sample: { x: event.clientX, t: performance.now() },
            };
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        {work.map((project, i) => (
          <div
            className={styles.card}
            key={project.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${work.length}: ${project.title}`}
          >
            <Link
              href={project.caseStudyPath ?? project.href}
              target={project.caseStudyPath ? undefined : "_blank"}
              rel={project.caseStudyPath ? undefined : "noopener noreferrer"}
              draggable={false}
            >
              <div className={styles.image}>
                <Image
                  src={project.image}
                  alt={`${project.title} website`}
                  width={1348}
                  height={926}
                  sizes="(max-width: 600px) 90vw, (max-width: 1000px) 75vw, 46vw"
                  draggable={false}
                />
              </div>
              <div className={styles.caption}>
                <h3 data-project-title>{project.title}</h3>
                {project.caseStudyPath ? <ArrowRight aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
                <p>{project.summary}</p>
              </div>
              <span className="visually-hidden">
                {project.caseStudyPath ? "Read the case study" : "Visit website (opens in a new tab)"}
              </span>
            </Link>
          </div>
        ))}
      </div>
      <div className={styles.controls}>
        <div className={styles.position}>
          <span
            ref={count}
            className={styles.count}
            aria-live="polite"
            aria-atomic="true"
          >
            {index + 1} / {work.length}
          </span>
          <span className={styles.progress} aria-hidden="true">
            <span ref={progress} />
          </span>
        </div>
        <div className={styles.buttons}>
          <button
            type="button"
            aria-label="Previous project"
            aria-controls={id}
            disabled={index === 0}
            onClick={() => go(index - 1)}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next project"
            aria-controls={id}
            disabled={index === work.length - 1}
            onClick={() => go(index + 1)}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
