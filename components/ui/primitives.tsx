import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import styles from "./ui.module.css";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "default" | "large";
  /** Opens in a new tab with rel=noopener. */
  external?: boolean;
  icon?: boolean;
  className?: string;
};

/** Link-button. Internal routes use next/link; mailto and external use <a>. */
export function Button({
  href,
  children,
  variant = "primary",
  size = "default",
  external = false,
  icon = true,
  className,
}: ButtonProps) {
  const classes = [
    styles.button,
    variant === "primary" ? styles.primary : styles.secondary,
    size === "large" ? styles.large : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const isPlainAnchor =
    external || href.startsWith("mailto:") || href.startsWith("http");
  // Up-right means leaving the site; internal routes point straight ahead.
  const Arrow = isPlainAnchor ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      <span>{children}</span>
      {icon ? <Arrow aria-hidden="true" /> : null}
    </>
  );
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

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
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
    <figure
      className={`${styles.frame}${className ? ` ${className}` : ""}`}
      style={{ margin: 0 }}
    >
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
