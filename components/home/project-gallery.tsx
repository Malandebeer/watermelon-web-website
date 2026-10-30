"use client";

import { gsap, motion, useGSAP } from "@/lib/motion";
import Image from "next/image";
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
  const animation = useRef<gsap.core.Timeline | null>(null);
  useGSAP(
    () => {
      const reduced = !matchMedia(motion.query).matches;
      animation.current?.kill();
      const timeline = gsap.timeline();
      animation.current = timeline;
      timeline.to(progress.current, {
        scaleX: (index + 1) / work.length,
        duration: reduced ? 0 : 0.24,
        ease: motion.enter,
      });
      if (!reduced && previous.current !== index)
        timeline.fromTo(
          count.current,
          { y: previous.current < index ? 3 : -3, opacity: 0.7 },
          { y: 0, opacity: 1, duration: 0.18, clearProps: "transform,opacity" },
          0,
        );
      previous.current = index;
    },
    { dependencies: [index] },
  );
  useEffect(() => {
    const preference = matchMedia(motion.query);
    const settle = () => {
      if (!preference.matches) animation.current?.progress(1);
    };
    preference.addEventListener("change", settle);
    return () => preference.removeEventListener("change", settle);
  }, []);
  const drag = useRef<{ x: number; left: number; active: boolean } | null>(
    null,
  );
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
  function go(next: number) {
    rail.current?.scrollTo({
      left: positions()[Math.max(0, Math.min(work.length - 1, next))],
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function sync() {
    const node = rail.current!;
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
              active: false,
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
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
            >
              <div className={styles.image} data-motion="image">
                <Image
                  src={project.image}
                  alt={`${project.title} website`}
                  width={1348}
                  height={926}
                  sizes="(max-width: 600px) 85vw, (max-width: 1000px) 75vw, 900px"
                  draggable={false}
                />
              </div>
              <div className={styles.caption}>
                <h3 data-project-title>{project.title}</h3>
                <ArrowUpRight aria-hidden="true" />
                <p>{project.summary}</p>
              </div>
              <span className="visually-hidden">
                Visit website (opens in a new tab)
              </span>
            </a>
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
