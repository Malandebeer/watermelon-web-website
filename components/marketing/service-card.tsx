import type { LucideIcon } from "lucide-react";
import ArrowUpRightIcon from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type ServiceCardProps = {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
  tags: readonly string[];
};

export function ServiceCard({ icon: Icon, number, title, description, tags }: ServiceCardProps) {
  return (
    <Card className="h-full min-h-72 transition-transform duration-300 hover:-translate-y-1">
      <CardHeader>
        <div className="mb-8 flex items-center justify-between">
          <Icon aria-hidden="true" className="text-primary" />
          <span className="font-mono text-xs text-muted-foreground">{number}</span>
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex flex-wrap gap-2">
        {tags.map((tag) => <Badge key={tag} variant="secondary">{tag}</Badge>)}
      </CardContent>
      <CardFooter className="justify-between">
        <span>Built around your business</span>
        <ArrowUpRightIcon aria-hidden="true" />
      </CardFooter>
    </Card>
  );
}
