import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SectionProps = ComponentProps<"section"> & {
  shellClassName?: string;
};

export function Section({ className, shellClassName, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-20 sm:py-24 lg:py-32", className)} {...props}>
      <div className={cn("shell", shellClassName)}>{children}</div>
    </section>
  );
}
