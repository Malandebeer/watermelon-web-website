"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A typographic sculpture you can play with. No image download and no WebGL.
 *
 * - On load the glyphs fly in from a scatter and settle into the sphere.
 * - Glyphs near the pointer are pushed aside and blush red.
 * - Drag sideways to spin it; it keeps the momentum. Scrolling nudges it too.
 * - Click (or tap) to slice it: the rind splits along the cut and the two
 *   halves slide apart to show the flesh and seeds, then close up again.
 */

const SHELL = " .:+*oxO08@";
const FLESH = ".:*o08@";
const ASSEMBLE_MS = 1700;
const SLICE = { cut: 160, open: 640, hold: 1900, close: 700 };

type Seed = { x: number; y: number; vx: number; vy: number; life: number; char: string };

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export function AsciiMelon() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let angle = 0.4;
    let spin = 0;
    let frame = 0;
    let inView = true;
    const born = performance.now();

    // Pointer field, smoothed so glyphs ease in and out of the push.
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, strength: 0, target: 0 };
    let drag: { x: number; t: number; startX: number; startY: number; moved: boolean } | null = null;

    let slice: { start: number; nx: number; ny: number } | null = null;
    let seeds: Seed[] = [];
    let lastScroll = window.scrollY;

    function geometry() {
      const radius = Math.min(height * 0.43, width * 0.34, 230);
      const cell = width < 600 ? 6 : 7;
      return { radius, cx: width / 2, cy: height / 2, cell, row: cell * 1.4 };
    }

    /** Shell glyph intensity at a point in sphere space, or -1 outside it. */
    function shellAt(nx: number, ny: number) {
      const d = nx * nx + ny * ny;
      if (d > 1) return -1;
      const z = Math.sqrt(1 - d);
      const longitude = Math.atan2(nx, z) + angle;
      const latitude = Math.asin(ny);
      const stripe = Math.sin(longitude * 11 + Math.sin(latitude * 4) * 0.35);
      const light = 0.25 + 0.75 * Math.max(0, z * 0.8 - nx * 0.25 - ny * 0.18);
      return Math.max(0.1, Math.min(1, (stripe > 0.12 ? 0.92 : 0.27) * light));
    }

    function draw(now: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const { radius, cx, cy, cell, row } = geometry();
      ctx.font = `700 ${cell + 2}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      const still = media.matches;
      const assemble = still ? 1 : clamp01((now - born) / ASSEMBLE_MS);

      // Slice state: separation of the halves, in sphere radii.
      let sep = 0;
      let cutLine = 0;
      let nx = 0;
      let ny = 1;
      if (slice) {
        const t = now - slice.start;
        nx = slice.nx;
        ny = slice.ny;
        const { cut, open, hold, close } = SLICE;
        cutLine = clamp01(t / cut);
        if (t < cut) sep = 0;
        else if (t < cut + open) sep = easeOutBack(clamp01((t - cut) / open)) * 0.42;
        else if (t < cut + open + hold) sep = 0.42;
        else if (t < cut + open + hold + close) sep = 0.42 * (1 - easeInOutCubic((t - cut - open - hold) / close));
        else slice = null;
      }

      const field = pointer.strength;
      const reach = 120;

      for (let y = row / 2; y < height; y += row) {
        for (let x = cell / 2; x < width; x += cell) {
          // Where this cell sits in sphere space.
          const px = (x - cx) / radius;
          const py = (y - cy) / radius;

          let char = "";
          let color = "";

          if (sep > 0) {
            // Half A moved by -n*sep, half B by +n*sep. Sample each back to its origin.
            const ax = px + nx * sep;
            const ay = py + ny * sep;
            const bx = px - nx * sep;
            const by = py - ny * sep;
            const a = ax * nx + ay * ny < 0 ? shellAt(ax, ay) : -1;
            const b = bx * nx + by * ny >= 0 ? shellAt(bx, by) : -1;
            const shell = a >= 0 ? a : b;
            if (shell >= 0) {
              char = SHELL[Math.min(SHELL.length - 1, Math.floor(shell * SHELL.length))];
              color = `rgba(29,53,41,${0.45 + shell * 0.55})`;
            } else {
              // The cut face: red flesh, a pale band of rind and a ring of seeds.
              const r = Math.hypot(px, py);
              if (r <= 1) {
                if (r > 0.93) {
                  char = "#";
                  color = "rgba(29,53,41,0.95)";
                } else if (r > 0.84) {
                  char = ":";
                  color = "rgba(120,140,110,0.75)";
                } else {
                  // Seeds sit in two loose rings, like a real cross-section.
                  const theta = Math.atan2(py, px);
                  const outer = Math.abs(r - 0.6 - Math.sin(theta * 3) * 0.04) < 0.07 && Math.sin(theta * 16) > 0.45;
                  const inner = Math.abs(r - 0.34) < 0.06 && Math.sin(theta * 9 + 1) > 0.5;
                  const seedHere = (outer || inner) && hash(x, y) > 0.2;
                  if (seedHere) {
                    char = "o";
                    color = "rgba(21,21,21,0.95)";
                  } else {
                    const glow = 0.55 + 0.45 * (1 - r) + (hash(x, y) - 0.5) * 0.2;
                    char = FLESH[Math.min(FLESH.length - 1, Math.floor(glow * FLESH.length))];
                    color = `rgba(${200 + Math.round(30 * glow)},${60 + Math.round(20 * (1 - glow))},62,${0.55 + glow * 0.45})`;
                  }
                }
              }
            }
          } else {
            const shell = shellAt(px, py);
            if (shell >= 0) {
              char = SHELL[Math.min(SHELL.length - 1, Math.floor(shell * SHELL.length))];
              color = `rgba(29,53,41,${0.45 + shell * 0.55})`;
            }
          }

          if (!char) {
            // The faint orbit trail around the sphere.
            const trail = Math.exp(-Math.abs(py) * 3.8) * Math.exp(-Math.max(0, Math.abs(px) - 1) * 1.5);
            const wave = Math.sin(px * 5 + py * 7 + angle * 2);
            if (trail > 0.025 && wave > 0.05) {
              char = trail > 0.4 ? ":" : ".";
              color = `rgba(29,53,41,${trail * 0.35})`;
            } else continue;
          }

          let dx = 0;
          let dy = 0;

          // Pointer push.
          if (field > 0.01) {
            const ox = x - pointer.x;
            const oy = y - pointer.y;
            const dist = Math.hypot(ox, oy);
            if (dist < reach && dist > 0.001) {
              const f = Math.pow(1 - dist / reach, 2) * field;
              dx += (ox / dist) * f * 34;
              dy += (oy / dist) * f * 34;
              if (f > 0.12 && char !== "o") color = `rgba(163,72,56,${0.5 + f * 0.5})`;
            }
          }

          // Assembly: every glyph starts somewhere in a wide scatter.
          let alpha = 1;
          if (assemble < 1) {
            const h = hash(x, y);
            const delay = h * 0.45;
            const local = easeOutCubic(clamp01((assemble - delay) / 0.55));
            const theta = hash(y, x) * Math.PI * 2;
            const throwDist = (0.6 + h) * radius * 1.6;
            dx += Math.cos(theta) * throwDist * (1 - local);
            dy += Math.sin(theta) * throwDist * (1 - local);
            alpha = local;
            if (local < 0.85) char = SHELL[1 + Math.floor(hash(x + now * 0.01, y) * (SHELL.length - 1))];
          }

          if (alpha <= 0.02) continue;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.fillText(char, x + dx, y + dy);
        }
      }
      ctx.globalAlpha = 1;

      // The blade: a bright line drawn across the sphere along the cut.
      if (slice && cutLine > 0 && sep < 0.3) {
        const tx = -ny;
        const ty = nx;
        const len = radius * 1.35;
        const fade = 1 - clamp01(sep / 0.3);
        ctx.strokeStyle = `rgba(163,72,56,${0.9 * fade})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - tx * len, cy - ty * len);
        ctx.lineTo(cx - tx * len + tx * len * 2 * cutLine, cy - ty * len + ty * len * 2 * cutLine);
        ctx.stroke();
      }

      // Seeds thrown out of the cut.
      if (seeds.length) {
        ctx.fillStyle = "rgba(21,21,21,0.9)";
        seeds = seeds.filter((seed) => seed.life > 0);
        for (const seed of seeds) {
          seed.x += seed.vx;
          seed.y += seed.vy;
          seed.vy += 0.32;
          seed.vx *= 0.99;
          seed.life -= 1;
          ctx.globalAlpha = Math.min(1, seed.life / 30);
          ctx.fillText(seed.char, seed.x, seed.y);
        }
        ctx.globalAlpha = 1;
      }
    }

    function busy(now: number) {
      return (
        now - born < ASSEMBLE_MS ||
        slice !== null ||
        seeds.length > 0 ||
        drag !== null ||
        Math.abs(spin) > 0.0004 ||
        pointer.strength > 0.01 ||
        pointer.target > 0
      );
    }

    let last = 0;
    function tick(now: number) {
      frame = 0;
      if (!inView || document.hidden) return;
      const motionOff = media.matches || pausedRef.current;
      if (motionOff && !busy(now)) return;

      // Run at full rate while something is happening, ~24fps when idle.
      const active = busy(now);
      if (active || now - last >= 42) {
        const dt = Math.min(48, now - (last || now));
        last = now;
        if (!motionOff) angle += 0.00012 * dt;
        angle += spin;
        spin *= drag ? 0.6 : 0.95;
        pointer.x += (pointer.tx - pointer.x) * 0.35;
        pointer.y += (pointer.ty - pointer.y) * 0.35;
        pointer.strength += (pointer.target - pointer.strength) * 0.12;
        draw(now);
      }
      frame = requestAnimationFrame(tick);
    }

    function resume() {
      if (!frame && inView && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function resize() {
      if (!canvas || !ctx) return;
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    }

    function local(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function onWindowMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || media.matches) return;
      const p = local(event);
      const inside = p.x > -60 && p.y > -60 && p.x < width + 60 && p.y < height + 60;
      pointer.tx = p.x;
      pointer.ty = p.y;
      if (pointer.strength < 0.02) {
        pointer.x = p.x;
        pointer.y = p.y;
      }
      pointer.target = inside ? 1 : 0;
      if (drag) {
        const delta = event.clientX - drag.x;
        spin = delta * 0.004;
        drag.x = event.clientX;
        if (Math.abs(event.clientX - drag.startX) + Math.abs(event.clientY - drag.startY) > 6) drag.moved = true;
      }
      resume();
    }

    function onDown(event: PointerEvent) {
      if (media.matches) return;
      drag = { x: event.clientX, t: performance.now(), startX: event.clientX, startY: event.clientY, moved: false };
      if (event.pointerType !== "mouse") canvas!.setPointerCapture(event.pointerId);
      resume();
    }

    function onTouchMove(event: PointerEvent) {
      if (!drag || event.pointerType === "mouse") return;
      spin = (event.clientX - drag.x) * 0.004;
      drag.x = event.clientX;
      if (Math.abs(event.clientX - drag.startX) > 6) drag.moved = true;
      resume();
    }

    function onUp(event: PointerEvent) {
      if (!drag) return;
      const wasClick = !drag.moved && performance.now() - drag.t < 400;
      drag = null;
      if (wasClick) cut(event);
    }

    function cut(event: PointerEvent) {
      if (slice || media.matches) return;
      const { cx, cy, radius } = geometry();
      const p = local(event);
      // A diagonal cut through the centre, tilted toward where you clicked.
      const lean = Math.max(-0.5, Math.min(0.5, (p.x - cx) / radius)) * 0.6;
      const theta = -Math.PI / 2 + 0.55 + lean;
      const nx = Math.cos(theta);
      const ny = Math.sin(theta);
      slice = { start: performance.now(), nx, ny };
      const tx = -ny;
      const ty = nx;
      for (let i = 0; i < 26; i++) {
        const along = (Math.random() - 0.5) * radius * 1.4;
        const side = Math.random() > 0.5 ? 1 : -1;
        seeds.push({
          x: cx + tx * along,
          y: cy + ty * along,
          vx: nx * side * (2 + Math.random() * 4) + (Math.random() - 0.5) * 2,
          vy: ny * side * (2 + Math.random() * 4) - 4 - Math.random() * 3,
          life: 70 + Math.random() * 40,
          char: Math.random() > 0.3 ? "o" : "•",
        });
      }
      resume();
    }

    function onCancel() {
      // A touch that turned into a scroll is not a click.
      drag = null;
    }

    function onLeave() {
      pointer.target = 0;
    }

    function onScroll() {
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (!media.matches && inView) {
        spin += Math.max(-0.02, Math.min(0.02, delta * 0.0006));
        resume();
      }
    }

    function onPreference() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      draw(performance.now());
      resume();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else resume();
    });
    observer.observe(canvas);

    window.addEventListener("pointermove", onWindowMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onTouchMove);
    window.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onCancel);
    document.documentElement.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("animation-toggle", onPreference);
    document.addEventListener("visibilitychange", onPreference);
    media.addEventListener("change", onPreference);
    resize();
    resume();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", onWindowMove);
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onTouchMove);
      window.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("animation-toggle", onPreference);
      document.removeEventListener("visibilitychange", onPreference);
      media.removeEventListener("change", onPreference);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="ascii-melon-canvas" />
      <p className="ascii-hint" aria-hidden="true">
        Drag to spin · click to slice
      </p>
      <button
        type="button"
        className="ascii-motion-control"
        aria-label={paused ? "Play artwork animation" : "Pause artwork animation"}
        aria-pressed={paused}
        onClick={() => {
          pausedRef.current = !paused;
          setPaused(!paused);
          canvasRef.current?.dispatchEvent(new Event("animation-toggle"));
        }}
      >
        {paused ? "Play motion" : "Pause motion"}
      </button>
    </>
  );
}
