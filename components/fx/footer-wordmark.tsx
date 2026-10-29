"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Matter = typeof import("matter-js");

/**
 * Oversized wordmark at the foot of every page. The first time it scrolls into
 * activated, the letters drop in one by one under real physics.
 * They can then be grabbed and thrown, or knocked about with a quick swipe.
 * Without JS, or with reduced motion, it is simply the word, set large.
 * Decorative only: the footer already names the studio.
 */
export function FooterWordmark({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const box = ref.current;
    if (!box || !enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let stop: (() => void) | null = null;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const [Matter] = await Promise.all([
          import("matter-js").then((module) => (module.default ?? module) as Matter),
          document.fonts?.ready,
        ]);
        if (cancelled || !ref.current) return;
        stop = run(Matter, ref.current);
        setLive(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(box);

    return () => {
      cancelled = true;
      observer.disconnect();
      stop?.();
    };
  }, [resetKey, enabled]);

  return (
    <div className={`fx-wordmark-wrap ${className ?? ""}`}>
      <div
        key={resetKey}
        ref={ref}
        className="fx-wordmark"
        data-live={live || undefined}
        aria-hidden="true"
      >
        {Array.from(text).map((char, index) => (
          <span key={index} className="fx-wordmark-letter" style={{ "--i": index } as CSSProperties}>
            {char}
          </span>
        ))}
      </div>
      <div className="fx-wordmark-play">
        <button
          type="button"
          className="fx-wordmark-reset"
          onClick={() => {
            setEnabled(true);
            setLive(false);
            setResetKey((key) => key + 1);
          }}
        >
          {live ? "Play again" : "Play with the letters"}
        </button>
      </div>
    </div>
  );
}

function run(Matter: Matter, box: HTMLDivElement) {
  const { Engine, Bodies, Body, Composite, Constraint, Query } = Matter;
  const letters = Array.from(box.querySelectorAll<HTMLElement>(".fx-wordmark-letter"));
  const boxRect = box.getBoundingClientRect();
  const width = boxRect.width;
  const height = boxRect.height;

  // Measure each glyph's ink (not its line box) where the normal layout put
  // it, so collisions happen at the visible edges of the letters.
  const style = getComputedStyle(letters[0]);
  const fontSize = parseFloat(style.fontSize);
  const context = document.createElement("canvas").getContext("2d")!;
  context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const shapes = letters.map((letter) => {
    const r = letter.getBoundingClientRect();
    const m = context.measureText(letter.textContent ?? "");
    const halfLeading = (fontSize - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2;
    const baseline = halfLeading + m.fontBoundingBoxAscent;
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    // Ink centre, relative to the letter's own box.
    const ox = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
    const oy = baseline + (m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2;
    letter.style.transformOrigin = `${ox}px ${oy}px`;
    return { x: r.left - boxRect.left + ox, w, h, ox, oy };
  });
  box.dataset.physics = "";

  const engine = Engine.create({ gravity: { x: 0, y: 1.1 }, enableSleeping: true });
  const wall = 400;
  Composite.add(engine.world, [
    // Floor sits a hair above the clip edge so resting letters never look cut off.
    Bodies.rectangle(width / 2, height - 3 + wall / 2, width * 3, wall, { isStatic: true }),
    Bodies.rectangle(-wall / 2, -height * 8, wall, height * 20, { isStatic: true }),
    Bodies.rectangle(width + wall / 2, -height * 8, wall, height * 20, { isStatic: true }),
  ]);

  const bodies = shapes.map((shape, index) => {
    const body = Bodies.rectangle(
      shape.x + (Math.random() - 0.5) * shape.w * 0.2,
      -shape.h * (0.7 + index * 0.35),
      shape.w * 0.96,
      shape.h * 0.96,
      { restitution: 0.18, friction: 0.6, frictionAir: 0.015, density: 0.002, chamfer: { radius: Math.min(12, shape.w * 0.12) } },
    );
    // Heavier rotational inertia so most letters land upright and the word
    // still reads, until someone starts throwing them around.
    Body.setInertia(body, body.inertia * 4);
    Body.setAngle(body, (Math.random() - 0.5) * 0.25);
    Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.02);
    return body;
  });
  Composite.add(engine.world, bodies);

  let frame = 0;
  let last = performance.now();
  let visible = true;
  let grab: { body: Matter.Body; constraint: Matter.Constraint; id: number } | null = null;
  let prev: { x: number; y: number; t: number } | null = null;

  function sync() {
    bodies.forEach((body, index) => {
      const { ox, oy } = shapes[index];
      letters[index].style.transform = `translate(${body.position.x - ox}px, ${body.position.y - oy}px) rotate(${body.angle}rad)`;
    });
  }

  // Fixed 60Hz steps keep the simulation stable on any refresh rate.
  const tick = 1000 / 60;
  let pending = 0;

  function step(now: number) {
    frame = 0;
    pending += Math.max(0, Math.min(64, now - last));
    last = now;
    while (pending >= tick) {
      Engine.update(engine, tick);
      pending -= tick;
    }
    sync();
    const settled = !grab && bodies.every((body) => body.isSleeping);
    if (visible && !settled) frame = requestAnimationFrame(step);
  }

  function wake() {
    if (!frame && visible) {
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
  }

  function local(event: PointerEvent) {
    const r = box.getBoundingClientRect();
    return { x: event.clientX - r.left, y: event.clientY - r.top };
  }

  function onDown(event: PointerEvent) {
    const p = local(event);
    const [body] = Query.point(bodies, p);
    if (!body) return;
    event.preventDefault();
    box.setPointerCapture(event.pointerId);
    const constraint = Constraint.create({
      pointA: p,
      bodyB: body,
      pointB: { x: p.x - body.position.x, y: p.y - body.position.y },
      stiffness: 0.18,
      damping: 0.08,
      length: 0,
    });
    Composite.add(engine.world, constraint);
    Matter.Sleeping.set(body, false);
    grab = { body, constraint, id: event.pointerId };
    box.dataset.grabbing = "";
    wake();
  }

  function onMove(event: PointerEvent) {
    const p = local(event);
    const now = performance.now();
    if (grab && event.pointerId === grab.id) {
      grab.constraint.pointA = p;
      wake();
    } else if (event.pointerType === "mouse" && prev) {
      // A quick swipe through the letters knocks them.
      const dt = Math.max(1, now - prev.t);
      const vx = (p.x - prev.x) / dt;
      const vy = (p.y - prev.y) / dt;
      const hit = Query.point(bodies, p);
      if (hit.length && Math.hypot(vx, vy) > 0.6) {
        for (const body of hit) {
          Matter.Sleeping.set(body, false);
          Body.setVelocity(body, { x: body.velocity.x + vx * 6, y: body.velocity.y + vy * 6 - 4 });
          Body.setAngularVelocity(body, body.angularVelocity + vx * 0.02);
        }
        wake();
      }
    }
    prev = { x: p.x, y: p.y, t: now };
  }

  function onUp(event: PointerEvent) {
    if (!grab || event.pointerId !== grab.id) return;
    Composite.remove(engine.world, grab.constraint);
    grab = null;
    delete box.dataset.grabbing;
    wake();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  observer.observe(box);

  box.addEventListener("pointerdown", onDown);
  box.addEventListener("pointermove", onMove);
  box.addEventListener("pointerup", onUp);
  box.addEventListener("pointercancel", onUp);
  sync();
  wake();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    box.removeEventListener("pointerdown", onDown);
    box.removeEventListener("pointermove", onMove);
    box.removeEventListener("pointerup", onUp);
    box.removeEventListener("pointercancel", onUp);
    Engine.clear(engine);
  };
}
