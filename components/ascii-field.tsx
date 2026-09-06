"use client";

import { useEffect, useRef } from "react";

const CHARS = " .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
const FONT_SIZE = 11;
const COLUMN_WIDTH = FONT_SIZE * 0.62;
const ROW_HEIGHT = FONT_SIZE * 1.18;
const CURSOR_RADIUS = 140;

export function AsciiField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    const context = canvas?.getContext("2d");

    if (!canvas || !container || !context) return;

    let frame: number | null = null;
    let elapsed = 0;
    let visible = true;
    let pointer = { x: -9999, y: -9999 };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function draw() {
      if (!canvas || !context) return;
      if (!visible) {
        frame = null;
        return;
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const columns = Math.ceil(width / COLUMN_WIDTH);
      const rows = Math.ceil(height / ROW_HEIGHT);
      const time = (elapsed += reducedMotion ? 0 : 0.018);

      context.clearRect(0, 0, width, height);
      context.font = `700 ${FONT_SIZE}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      context.textBaseline = "top";

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const x = column * COLUMN_WIDTH;
          const y = row * ROW_HEIGHT;
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          const base =
            Math.sin(column * 0.18 + time * 1.1) * 0.5 +
            Math.cos(row * 0.22 + time * 0.7) * 0.5 +
            Math.sin((column + row) * 0.12 + time * 0.5) * 0.4 +
            Math.cos((column - row) * 0.09 + time * 0.9) * 0.3;
          const baseNormalized = (base + 1.4) / 2.8;
          const nearby = distance < CURSOR_RADIUS;
          const proximity = nearby ? 1 - distance / CURSOR_RADIUS : 0;
          const ripple = Math.sin(distance * 0.18 - time * 6) * 0.5 + 0.5;
          const intensity = nearby
            ? baseNormalized * 0.15 + proximity * 0.65 + ripple * 0.2
            : baseNormalized * 0.45;
          const characterIndex = Math.max(
            0,
            Math.min(CHARS.length - 1, Math.floor(intensity * CHARS.length)),
          );
          const alpha = nearby ? 0.25 + proximity * 0.75 : 0.08 + baseNormalized * 0.22;

          if (nearby) {
            const red = Math.round(105 + proximity * 79);
            const green = Math.round(102 + proximity * 124);
            const blue = Math.round(95 - proximity * 21);
            context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
          } else {
            context.fillStyle = `rgba(21, 21, 21, ${alpha})`;
          }

          context.fillText(CHARS[characterIndex], x, y);
        }
      }

      frame = reducedMotion ? null : window.requestAnimationFrame(draw);
    }

    function resize() {
      if (!canvas || !container || !context) return;
      const { width, height } = container.getBoundingClientRect();
      const density = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(density, 0, 0, density, 0, 0);
      if (reducedMotion) draw();
    }

    function setPointer(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (reducedMotion) draw();
    }

    function clearPointer() {
      pointer = { x: -9999, y: -9999 };
      if (reducedMotion) draw();
    }

    function start() {
      if (frame === null && visible) frame = window.requestAnimationFrame(draw);
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (entry.isIntersecting && !reducedMotion) start();
      else if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
    });
    intersectionObserver.observe(canvas);
    container.addEventListener("pointermove", setPointer);
    container.addEventListener("pointerleave", clearPointer);
    start();

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointermove", setPointer);
      container.removeEventListener("pointerleave", clearPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block ${className}`} />;
}

