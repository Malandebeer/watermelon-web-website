"use client";

import { useEffect, useRef, useState } from "react";
import Pause from "lucide-react/dist/esm/icons/pause.mjs";
import Play from "lucide-react/dist/esm/icons/play.mjs";
import { gsap, motion, useGSAP } from "@/lib/motion";
import { FOOTER_VIDEO_NARROW_QUERY, footerVideo } from "@/lib/footer-video";
import styles from "./site-footer.module.css";

const HOVER_SCALE = 1.055;
const PAN_LIMIT = 18;
const DURATION = 0.65;

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** Data saver or a slow connection keeps the still poster instead of video. */
function prefersLightMedia() {
  const connection = (navigator as Navigator & { connection?: NetworkInformation })
    .connection;
  return Boolean(
    connection?.saveData || /(^|-)(2g|3g)$/.test(connection?.effectiveType ?? ""),
  );
}

/** Once the video has buffered in this visit, later pages start it at once. */
let videoWarm = false;

/** A quiet, pointer-led view into the artwork; the image is never a control. */
export function FooterArtwork() {
  const frame = useRef<HTMLDivElement>(null);
  const artwork = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playable, setPlayable] = useState(false);
  const [paused, setPaused] = useState(false);
  const syncRef = useRef<() => void>(() => {});

  useEffect(() => {
    const video = artwork.current;
    if (!video || prefersLightMedia()) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let nearby = false;
    let bufferingStarted = false;
    const syncPlayback = () => {
      setPlayable(!preference.matches);
      if ((nearby || videoWarm) && !bufferingStarted && !preference.matches && !document.hidden) {
        bufferingStarted = true;
        video.src = window.matchMedia(FOOTER_VIDEO_NARROW_QUERY).matches
          ? footerVideo.narrow
          : footerVideo.wide;
        video.preload = "auto";
        video.load();
        videoWarm = true;
      }
      if (visible && bufferingStarted && !userPaused.current && !preference.matches && !document.hidden) {
        void video.play().catch(() => {});
      } else {
        video.pause();
        if (preference.matches && bufferingStarted) video.currentTime = 0;
      }
    };
    syncRef.current = syncPlayback;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    // Give the browser a head start without competing with above-fold content.
    const bufferObserver = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      syncPlayback();
    }, { rootMargin: "1600px 0px" });
    observer.observe(video);
    bufferObserver.observe(video);
    preference.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      bufferObserver.disconnect();
      preference.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      syncRef.current = () => {};
      video.pause();
    };
  }, []);

  const togglePlayback = () => {
    userPaused.current = !userPaused.current;
    setPaused(userPaused.current);
    syncRef.current();
  };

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
    <div className={styles.artwork}>
      <div ref={frame} className={styles.landscape} aria-hidden="true">
        <video
          ref={artwork}
          poster={footerVideo.poster}
          width={1168}
          height={768}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          tabIndex={-1}
        />
      </div>
      {playable ? (
        <button
          type="button"
          className={styles.motionToggle}
          onClick={togglePlayback}
          aria-label={paused ? "Play background video" : "Pause background video"}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      ) : null}
    </div>
  );
}
