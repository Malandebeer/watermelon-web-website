"use client";

import Link from "next/link";
import Button, { type ButtonProps } from "@mui/material/Button";

type LinkButtonProps = Omit<ButtonProps, "href"> & {
  href: string;
  external?: boolean;
};

/**
 * MUI Button wired to the correct link primitive without forcing an animation
 * library into every marketing-page action.
 */
export function LinkButton({ href, external, sx, ...props }: LinkButtonProps) {
  const isExternal =
    external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

  const interactiveSx = {
    ...((sx as object) || {}),
    transition: "box-shadow 220ms ease, background-color 220ms ease, border-color 220ms ease, transform 220ms ease",
    "& .MuiButton-endIcon": {
      transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
    },
    "&:hover .MuiButton-endIcon": {
      transform: "translateX(4px)",
    },
    "&:active .MuiButton-endIcon": {
      transform: "translateX(2px)",
    },
  };

  if (isExternal) {
    return (
      <Button
        href={href}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        {...props}
        sx={interactiveSx}
      />
    );
  }

  return <Button component={Link} href={href} {...props} sx={interactiveSx} />;
}
