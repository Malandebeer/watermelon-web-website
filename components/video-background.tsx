"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import { useReducedMotion } from "motion/react";

type VideoBackgroundProps = {
  src: string;
  poster: string;
  /** Overlay darkness 0–1 (default 0.55) */
  overlay?: number;
  /** Gradient direction for readability */
  gradient?: "bottom" | "left" | "radial" | "none";
  className?: string;
  children?: React.ReactNode;
  /** Prioritize loading for above-the-fold hero */
  priority?: boolean;
  minHeight?: string | object;
};

/**
 * Correct ambient video background:
 * - muted + playsInline + loop + autoplay (browser policy)
 * - poster for first paint / LCP
 * - pause when offscreen
 * - respects prefers-reduced-motion (poster only)
 */
export function VideoBackground({
  src,
  poster,
  overlay = 0.55,
  gradient = "bottom",
  children,
  priority = false,
  minHeight,
}: VideoBackgroundProps) {
  const reduceMotion = useReducedMotion();
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [canPlayMotion, setCanPlayMotion] = React.useState(false);

  React.useEffect(() => {
    if (reduceMotion) return;
    setCanPlayMotion(true);
  }, [reduceMotion]);

  React.useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root || !canPlayMotion) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            /* autoplay can still fail; poster remains */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.12 }
    );

    io.observe(root);
    return () => io.disconnect();
  }, [canPlayMotion]);

  const gradientBg =
    gradient === "bottom"
      ? `linear-gradient(180deg, rgba(6,14,11,${overlay * 0.55}) 0%, rgba(6,14,11,${overlay * 0.75}) 45%, rgba(6,14,11,${Math.min(overlay + 0.2, 0.92)}) 100%)`
      : gradient === "left"
        ? `linear-gradient(90deg, rgba(6,14,11,${Math.min(overlay + 0.25, 0.95)}) 0%, rgba(6,14,11,${overlay * 0.45}) 55%, rgba(6,14,11,${overlay * 0.3}) 100%)`
        : gradient === "radial"
          ? `radial-gradient(ellipse 80% 70% at 50% 40%, rgba(6,14,11,${overlay * 0.35}) 0%, rgba(6,14,11,${overlay + 0.15}) 100%)`
          : `rgba(6,14,11,${overlay})`;

  return (
    <Box
      ref={rootRef}
      sx={{
        position: "relative",
        isolation: "isolate",
        overflow: "hidden",
        minHeight: minHeight ?? { xs: "78vh", md: "88vh" },
        bgcolor: "#06140f",
        color: "#fff",
      }}
    >
      {/* Poster always present for paint / reduced motion */}
      <Box
        component="img"
        src={poster}
        alt=""
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
          userSelect: "none",
          pointerEvents: "none",
        }}
      />

      {canPlayMotion ? (
        <Box
          component="video"
          ref={videoRef}
          muted
          playsInline
          loop
          autoPlay
          preload={priority ? "auto" : "metadata"}
          poster={poster}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          <source src={src} type="video/mp4" />
        </Box>
      ) : null}

      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background: gradientBg,
          pointerEvents: "none",
        }}
      />

      <Box sx={{ position: "relative", zIndex: 3, height: "100%" }}>{children}</Box>
    </Box>
  );
}
