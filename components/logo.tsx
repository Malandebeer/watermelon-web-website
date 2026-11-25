type LogoProps = {
  className?: string;
  /** Rendered width in px. */
  size?: number;
  title?: string;
  tone?: "dark" | "light" | "auto";
  /** Pull the mark left by its transparent padding so its ink sits on the grid line. */
  flush?: boolean;
};

/** Watermelon Web slice mark (W in rind). */
const LOGO_ASPECT = 419 / 752;
/** Transparent space left of the mark's ink in the 752px-wide source files. */
const LOGO_INSET = 84 / 752;

export function Logo({ className = "", size = 40, title = "Watermelon Web", tone = "auto", flush = false }: LogoProps) {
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
        style={{ display: "block", width: size, height, marginLeft: flush ? `calc(${-LOGO_INSET} * ${size}px)` : undefined }}
      />
    </picture>
  );
}
