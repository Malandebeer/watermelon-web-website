import type { ReactNode } from "react";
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
