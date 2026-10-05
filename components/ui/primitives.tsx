import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { RollText } from "@/components/fx/roll-text";
import { SliceGradient } from "@/components/fx/slice-gradient";
import styles from "./ui.module.css";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "default" | "large";
  /** Opens in a new tab with rel=noopener. */
  external?: boolean;
  /** Flood with melon and roll the label on hover. Primary CTAs only. */
  magnetic?: boolean;
  onSlice?: boolean;
  icon?: boolean;
  className?: string;
};

/** Pill link-button. Internal routes use next/link; mailto and external use <a>. */
export function Button({
  href,
  children,
  variant = "primary",
  size = "default",
  external = false,
  magnetic = false,
  onSlice = false,
  icon = true,
  className,
}: ButtonProps) {
  const classes = [
    styles.button,
    variant === "primary" ? styles.primary : styles.secondary,
    size === "large" ? styles.large : "",
    onSlice && variant === "secondary" ? styles.onSlice : "",
    magnetic ? "fx-fill" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const label =
    magnetic && typeof children === "string" ? <RollText>{children}</RollText> : <span>{children}</span>;
  const content = (
    <>
      {label}
      {icon ? <ArrowUpRight aria-hidden="true" /> : null}
    </>
  );

  const isPlainAnchor = external || href.startsWith("mailto:") || href.startsWith("http");
  const element = isPlainAnchor ? (
    <a
      className={classes}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  ) : (
    <Link className={classes} href={href}>
      {content}
    </Link>
  );

  return element;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const isPlainAnchor = href.startsWith("mailto:") || href.startsWith("http");
  const content = (
    <>
      {children}
      <ArrowRight aria-hidden="true" />
    </>
  );
  return isPlainAnchor ? (
    <a className={styles.textLink} href={href}>
      {content}
    </a>
  ) : (
    <Link className={styles.textLink} href={href}>
      {content}
    </Link>
  );
}

/**
 * The slanted watermelon band that opens every page: green rind, pale rind,
 * then the living gradient. `height` is any CSS length for the band's box.
 * `slab` slants the top edge too, for closing sections.
 */
export function SliceBand({
  height = "100%",
  slab = false,
  seed = 0,
  className,
}: {
  height?: string;
  slab?: boolean;
  seed?: number;
  className?: string;
}) {
  return (
    <div
      className={`${styles.slice}${slab ? ` ${styles.sliceSlab}` : ""}${className ? ` ${className}` : ""}`}
      style={{ "--slice-h": height } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className={`${styles.sliceLayer} ${styles.sliceRind}`} />
      <div className={`${styles.sliceLayer} ${styles.slicePale}`} />
      <div className={`${styles.sliceLayer} ${styles.sliceFlesh}`}>
        <SliceGradient className={styles.sliceCanvas} seed={seed} />
      </div>
    </div>
  );
}

/** A real screenshot inside a quiet browser frame. */
export function BrowserFrame({
  src,
  domain,
  alt,
  priority = false,
  sizes,
  className,
}: {
  src: string;
  domain: string;
  alt: string;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={`${styles.frame}${className ? ` ${className}` : ""}`} style={{ margin: 0 }}>
      <div className={styles.frameBar} aria-hidden="true">
        <span className={styles.frameDots}>
          <span />
          <span />
          <span />
        </span>
        <span className={styles.frameUrl}>{domain}</span>
        <span className={styles.frameSpacer} />
      </div>
      <Image
        className={styles.frameShot}
        src={src}
        alt={alt}
        width={1348}
        height={926}
        sizes={sizes}
        priority={priority}
      />
    </figure>
  );
}

export { styles as uiStyles };
