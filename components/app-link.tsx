"use client";

import Link from "next/link";
import MuiLink, { type LinkProps as MuiLinkProps } from "@mui/material/Link";

type AppLinkProps = Omit<MuiLinkProps, "href"> & {
  href: string;
  external?: boolean;
};

/**
 * MUI Link wired to Next.js Link for App Router (server-safe usage).
 */
export function AppLink({ href, external, ...props }: AppLinkProps) {
  if (
    external ||
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    const isHttp = href.startsWith("http");
    return (
      <MuiLink
        href={href}
        {...(isHttp ? { target: "_blank", rel: "noreferrer" } : {})}
        {...props}
      />
    );
  }

  return (
    <Link href={href} legacyBehavior passHref>
      <MuiLink {...props} />
    </Link>
  );
}
