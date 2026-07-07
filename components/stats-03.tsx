import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const studioFacts = [
  { name: "Working relationship", value: "1:1", detail: "Direct with the builder" },
  { name: "New website plan", value: "R499/mo", detail: "Clear ongoing scope" },
  { name: "Typical website launch", value: "4–6 weeks", detail: "Shaped to the project" },
  { name: "Studio base", value: "South Africa", detail: "Working worldwide" },
] as const;

export function StudioStats() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Studio facts">
      {studioFacts.map((item) => (
        <Card key={item.name} className="h-full" size="sm">
          <CardHeader>
            <CardDescription>{item.name}</CardDescription>
            <CardTitle><span className="text-2xl tracking-[-0.035em]">{item.value}</span></CardTitle>
          </CardHeader>
          <CardFooter><span>{item.detail}</span></CardFooter>
        </Card>
      ))}
    </div>
  );
}
