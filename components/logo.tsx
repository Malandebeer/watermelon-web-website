import Image from "next/image";

type LogoProps = {
  className?: string;
  size?: number;
  title?: string;
  /** Light mark for dark backgrounds */
  light?: boolean;
};

const LOGO_ASPECT = 264 / 512;

export function Logo({
  className = "",
  size = 40,
  title = "Watermelon Web",
  light = false,
}: LogoProps) {
  const height = Math.round(size * LOGO_ASPECT);

  return (
    <Image
      className={className}
      src={light ? "/watermelon-logo-light.png" : "/watermelon-logo-dark.png"}
      width={size}
      height={height}
      alt={title}
      priority={size >= 32}
      style={{ width: size, height: "auto" }}
    />
  );
}
