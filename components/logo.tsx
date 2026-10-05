type LogoProps = {
  className?: string;
  /** Rendered width in px. */
  size?: number;
  title?: string;
};

/** Watermelon Web slice mark (W in rind). Swaps to the light artwork in dark mode. */
const LOGO_ASPECT = 419 / 752;

export function Logo({ className = "", size = 40, title = "Watermelon Web" }: LogoProps) {
  const height = Math.round(size * LOGO_ASPECT);

  return (
    <picture className={className} style={{ display: "block", width: size, height }}>
      <source srcSet="/watermelon-logo-light.png" media="(prefers-color-scheme: dark)" />
      <img
        src="/watermelon-logo-dark.png"
        width={size}
        height={height}
        alt={title}
        decoding="async"
        style={{ width: size, height }}
      />
    </picture>
  );
}
