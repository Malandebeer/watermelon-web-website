"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, motion, useGSAP } from "@/lib/motion";
import styles from "./site-footer.module.css";

const HOVER_SCALE = 1.055;
const PAN_LIMIT = 18;
const DURATION = 0.65;

/** A quiet, pointer-led view into the artwork; the image is never a control. */
export function FooterArtwork() {
  const frame = useRef<HTMLDivElement>(null);
  const artwork = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const node = frame.current;
      const image = artwork.current;
      if (!node || !image) return;

      const media = gsap.matchMedia();
      media.add(
        `${motion.query} and (hover: hover) and (pointer: fine)`,
        () => {
          const xTo = gsap.quickTo(image, "x", {
            duration: DURATION,
            ease: motion.enter,
          });
          const yTo = gsap.quickTo(image, "y", {
            duration: DURATION,
            ease: motion.enter,
          });
          let zoom: gsap.core.Tween | null = null;
          let reset: gsap.core.Tween | null = null;
          let active = false;

          const position = (event: PointerEvent) => {
            if (!active || event.pointerType === "touch") return;
            const rect = node.getBoundingClientRect();
            const horizontal = gsap.utils.clamp(
              -1,
              1,
              ((event.clientX - rect.left) / rect.width - 0.5) * 2,
            );
            const vertical = gsap.utils.clamp(
              -1,
              1,
              ((event.clientY - rect.top) / rect.height - 0.5) * 2,
            );
            // Keep every image edge outside the crop, even on a short viewport.
            const maxX = Math.min(PAN_LIMIT, (rect.width * (HOVER_SCALE - 1)) / 2 - 1);
            const maxY = Math.min(PAN_LIMIT, (rect.height * (HOVER_SCALE - 1)) / 2 - 1);
            xTo(-horizontal * Math.max(0, maxX));
            yTo(-vertical * Math.max(0, maxY));
          };

          const enter = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            active = true;
            reset?.kill();
            // The leave tween owns x/y too; rebase quickTo's cached starts.
            const currentX = Number(gsap.getProperty(image, "x"));
            const currentY = Number(gsap.getProperty(image, "y"));
            xTo(currentX, currentX);
            yTo(currentY, currentY);
            image.style.willChange = "transform";
            zoom?.kill();
            zoom = gsap.to(image, {
              scale: HOVER_SCALE,
              duration: DURATION,
              ease: motion.enter,
              overwrite: "auto",
            });
            position(event);
          };

          const leave = () => {
            active = false;
            zoom?.kill();
            xTo.tween.pause();
            yTo.tween.pause();
            reset?.kill();
            reset = gsap.to(image, {
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.45,
              ease: motion.enter,
              overwrite: "auto",
              clearProps: "transform,willChange",
            });
          };

          node.addEventListener("pointerenter", enter);
          node.addEventListener("pointermove", position);
          node.addEventListener("pointerleave", leave);
          node.addEventListener("pointercancel", leave);
          window.addEventListener("blur", leave);

          return () => {
            node.removeEventListener("pointerenter", enter);
            node.removeEventListener("pointermove", position);
            node.removeEventListener("pointerleave", leave);
            node.removeEventListener("pointercancel", leave);
            window.removeEventListener("blur", leave);
            xTo.tween.kill();
            yTo.tween.kill();
            zoom?.kill();
            reset?.kill();
            gsap.set(image, { clearProps: "transform,willChange" });
          };
        },
      );

      return () => media.revert();
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={styles.landscape} aria-hidden="true">
      <Image
        ref={artwork}
        src="/art/folded-horizon.webp"
        alt=""
        width={1536}
        height={1024}
        sizes="100vw"
        draggable={false}
      />
    </div>
  );
}
