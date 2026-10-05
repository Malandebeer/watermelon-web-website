type LogoProps = {
  className?: string;
  /** Rendered width in px. */
  size?: number;
  title?: string;
};

/** Watermelon Web slice mark (W in rind). */
const LOGO_ASPECT = 419 / 752;

export function Logo({ className = "", size = 40, title = "Watermelon Web" }: LogoProps) {
  const height = Math.round(size * LOGO_ASPECT);

  return (
    <img
      className={className}
      src="/watermelon-logo-dark.png"
      width={size}
      height={height}
      alt={title}
      decoding="async"
      style={{ display: "block", width: size, height }}
    />
  );
}
