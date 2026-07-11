import Link from "next/link";
import ArrowRightIcon from "lucide-react/dist/esm/icons/arrow-right.mjs";
import CheckIcon from "lucide-react/dist/esm/icons/check.mjs";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PricingCardProps = {
  label: string;
  value: string;
  suffix: string;
  description: string;
  tag: string;
  features: readonly string[];
  href: string;
  cta: string;
  featured?: boolean;
};

export function PricingCard({ label, value, suffix, description, tag, features, href, cta, featured = false }: PricingCardProps) {
  return (
    <Card data-featured={featured || undefined} className="h-full [--card-spacing:--spacing(6)]">
      <CardHeader>
        <div className="mb-5 flex items-center justify-between gap-3">
          <Badge variant={featured ? "default" : "outline"}>{tag}</Badge>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Clear scope</span>
        </div>
        <CardTitle>{label}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <p className="flex items-end gap-2"><strong className="text-5xl font-medium leading-none tracking-[-0.05em]">{value}</strong><span className="pb-1 text-sm text-muted-foreground">{suffix}</span></p>
        <ul className="flex flex-col gap-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
              <CheckIcon aria-hidden="true" className="mt-0.5 text-primary" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Link href={href} className={cn(buttonVariants({ variant: featured ? "default" : "outline", size: "lg" }), "w-full")}>
          {cta}
          <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}
