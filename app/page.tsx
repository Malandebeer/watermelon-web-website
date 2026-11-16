import { JsonLd } from "@/components/json-ld";
import { Homepage } from "@/components/home/homepage";
import { homeStructuredData } from "@/data/structured-data";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ shader?: string | string[] }>;
}) {
  const showShaders =
    process.env.NODE_ENV !== "development" ||
    (await searchParams).shader !== "off";

  return (
    <>
      <Homepage showShaders={showShaders} />
      <JsonLd id="watermelon-home-structured-data" data={homeStructuredData} />
    </>
  );
}

