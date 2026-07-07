import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ label, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(18rem,0.3fr)] lg:items-end", className)}>
      <div className="flex flex-col gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
        <h2 className="max-w-[13ch] text-4xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-5xl lg:text-7xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-[52ch] text-base leading-7 text-muted-foreground lg:justify-self-end">
          {description}
        </p>
      ) : null}
    </div>
  );
}
