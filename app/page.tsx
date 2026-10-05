import { JsonLd } from "@/components/json-ld";
import { Homepage } from "@/components/home/homepage";
import { homeStructuredData } from "@/data/structured-data";

export default function Home() {
  return (
    <>
      <Homepage />
      <JsonLd id="watermelon-home-structured-data" data={homeStructuredData} />
    </>
  );
}

