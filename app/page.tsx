import type { Viewport } from "next";
import { JsonLd } from "@/components/json-ld";
import { V0Homepage } from "@/components/v0-homepage";
import { homeStructuredData } from "@/data/structured-data";

export const viewport: Viewport = {
  themeColor: "#f5f3ed",
  colorScheme: "light",
};

export default function Home() {
  return (
    <>
      <V0Homepage />
      <JsonLd id="watermelon-home-structured-data" data={homeStructuredData} />
    </>
  );
}

