import Image from "next/image";

type LogoProps = {
  className?: string;
  size?: number;
  title?: string;
};

const LOGO_ASPECT = 264 / 512;

export function Logo({ className = "", size = 40, title = "Watermelon Web" }: LogoProps) {
  const height = Math.round(size * LOGO_ASPECT);

  return (
    <Image
      className={className}
      src="/watermelon-logo-light.png"
      width={size}
      height={height}
      alt={title}
      unoptimized
      priority={size >= 40}
    />
  );
}
