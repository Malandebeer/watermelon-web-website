export type Project = {
  title: string;
  summary: string;
  domain: string;
  image: string;
  href: string;
  kind: string;
  caseStudyPath?: string;
  /** Watermelon's own brands, shown with the client work but labelled as ours. */
  sister?: boolean;
};

/** Live work. Screenshots live in /public/work (1348x926 frame, captured at 2x). */
export const projects: readonly Project[] = [
  {
    title: "Nieu-Script",
    caseStudyPath: "/work/nieu-script",
    summary: "Website for a stationery, book and gift store in Riversdale.",
    domain: "nieu-script.com",
    image: "/work/nieu-script-2026-11-29.webp",
    href: "https://nieu-script.com",
    kind: "Retail website",
  },
  {
    title: "Eloff Prokureurs",
    caseStudyPath: "/work/eloff-prokureurs",
    summary: "Website for a law firm in Riversdale.",
    domain: "eloffprokureurs.com",
    image: "/work/eloff-2026-11.webp",
    href: "https://eloffprokureurs.com",
    kind: "Law firm website",
  },
  {
    title: "GuestLink Connect",
    summary: "Website and booking web app for independent guesthouses.",
    domain: "guestlink-connect.space",
    image: "/work/guestlink-2026-11-29.webp",
    href: "https://www.guestlink-connect.space",
    kind: "Website and web app",
  },
  {
    title: "WayCoTa Phakamisa",
    summary: "Website for a transport and relocations business in the Vaal Triangle.",
    domain: "1phakamisa.co.za",
    image: "/work/phakamisa.webp",
    href: "https://www.1phakamisa.co.za",
    kind: "Transport website",
  },
  {
    title: "Watermelon Live Audio",
    summary: "Website and booking form for event sound and PA hire in Riversdale.",
    domain: "watermelonaudio.store",
    image: "/work/audio-2026-11-29.webp",
    href: "https://www.watermelonaudio.store",
    kind: "Sister brand",
    sister: true,
  },
];
