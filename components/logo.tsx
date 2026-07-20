import Image from "next/image";

type LogoProps = {
  className?: string;
  size?: number;
  title?: string;
  /** Light mark for dark backgrounds */
  light?: boolean;
  priority?: boolean;
};

/** Watermelon Web slice mark (W in rind) — 752×419 source assets */
const LOGO_ASPECT = 419 / 752;

export function Logo({
  className = "",
  size = 40,
  title = "Watermelon Web",
  light = false,
  priority = false,
}: LogoProps) {
  const height = Math.round(size * LOGO_ASPECT);

  return (
    <Image
      className={className}
      src={light ? "/watermelon-logo-light.png" : "/watermelon-logo-dark.png"}
      width={size}
      height={height}
      alt={title}
      priority={priority}
      style={{ width: size, height: "auto" }}
    />
  );
}
