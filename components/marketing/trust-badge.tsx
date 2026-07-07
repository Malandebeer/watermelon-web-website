import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type TrustBadgeProps = {
  icon: LucideIcon;
  children: string;
};

export function TrustBadge({ icon: Icon, children }: TrustBadgeProps) {
  return (
    <Badge variant="outline" className="h-auto gap-2 px-3 py-2">
      <Icon aria-hidden="true" />
      {children}
    </Badge>
  );
}
