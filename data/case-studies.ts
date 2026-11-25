import { projects } from "@/components/home/projects";
import type { ServiceSlug } from "@/data/services";

type CaseStudy = {
  slug: string;
  project: (typeof projects)[number];
  imageWidth: number;
  imageHeight: number;
  title: string;
  description: string;
  heading: string;
  introduction: string;
  features: readonly { title: string; text: string }[];
  serviceSlugs: readonly ServiceSlug[];
};

/** Editorial accounts of existing portfolio work. No inferred performance metrics.
 * Public source observations are recorded in docs/seo-content-sources.md. */
export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "nieu-script",
    project: projects[0],
    imageWidth: 2696,
    imageHeight: 1852,
    title: "Nieu-Script: Retail Website Design in Riversdale",
    description:
      "See how Watermelon Web built a site for Nieu-Script in Riversdale, with shop departments, printing information, WhatsApp enquiries and visit details.",
    heading: "Nieu-Script",
    introduction:
      "A website for a stationery, book and gift shop in Riversdale, bringing its departments, printing services and practical visit information together.",
    features: [
      {
        title: "Departments people can browse",
        text: "School and office supplies, books and Bibles, arts and craft, toys and gifts, printing and documents, and boards and paper each have a clear place in the site. Visitors can explore the range before asking about current stock.",
      },
      {
        title: "A direct route to the shop",
        text: "The website offers a WhatsApp action for school lists and an enquiry route for printing. These are specific tasks a customer can recognise, rather than a single generic contact button.",
      },
      {
        title: "Visit details close at hand",
        text: "Opening hours, the Mitchell Street address, directions and contact options are easy to find. A visitor can check when to go and how to reach the shop without reading its full story first.",
      },
    ],
    serviceSlugs: ["new-website-build"],
  },
  {
    slug: "eloff-prokureurs",
    project: projects[1],
    imageWidth: 1348,
    imageHeight: 926,
    title: "Eloff Prokureurs: Law Firm Website in Riversdale",
    description:
      "Explore Watermelon Web’s website for Melt Kloppers & Eloff: clear legal service pages, team information and contact details for the Riversdale practice.",
    heading: "Eloff Prokureurs",
    introduction:
      "A website for Melt Kloppers & Eloff Ingelyf, a legal practice in Riversdale serving the Hessequa area. The focus is on its services, people and how to contact the office.",
    features: [
      {
        title: "Clearly named legal services",
        text: "Visitors can find legal advice, criminal law, debt collection, property transfers, estates and wills, and notarial work. The service names help people recognise the type of assistance they are looking for.",
      },
      {
        title: "The people behind the practice",
        text: "The site introduces the team and their roles, alongside information about the practice. This gives a visitor context about the people they may deal with before making contact.",
      },
      {
        title: "Practical contact information",
        text: "Telephone and email options, the Riversdale office address and office hours give visitors a straightforward next step. Frequently asked questions cover location, enquiries and the areas the practice serves.",
      },
    ],
    serviceSlugs: ["new-website-build"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
