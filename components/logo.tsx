type LogoProps = {
  className?: string;
  /** Rendered width in px. */
  size?: number;
  title?: string;
  tone?: "dark" | "light" | "auto";
};

/** Watermelon Web slice mark (W in rind). */
const LOGO_ASPECT = 419 / 752;

export function Logo({ className = "", size = 40, title = "Watermelon Web", tone = "auto" }: LogoProps) {
  const height = Math.round(size * LOGO_ASPECT);

  return (
    <picture style={{ display: "contents" }}>
      {tone === "auto" && (
        <source media="(prefers-color-scheme: dark)" srcSet="/watermelon-logo-light.png" />
      )}
      <img
        className={className}
        src={`/watermelon-logo-${tone === "auto" ? "dark" : tone}.png`}
        width={size}
        height={height}
        alt={title}
        decoding="async"
        style={{ display: "block", width: size, height }}
      />
    </picture>
  );
}
