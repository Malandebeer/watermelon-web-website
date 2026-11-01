import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import {
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { ClosingInvitation } from "@/components/closing-invitation";
import { JsonLd } from "@/components/json-ld";
import { servicePages, servicePath } from "@/data/services";
import { createSeoMetadata } from "@/data/seo";
import { getCollectionPageStructuredData } from "@/data/structured-data";
import styles from "@/components/editorial.module.css";

const title = "Web Design & Development Services in South Africa";
const description =
  "Website design, website redesigns and custom web app development from Riversdale, South Africa. Explore the services, process and pricing at Watermelon Web.";

export const metadata = createSeoMetadata({
  title,
  description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <MarketingPage>
      <PageHero
        title="Web design and development services."
        description="A new website, an existing site that needs attention, or a tool built around your business. I work from Riversdale with clients across South Africa and beyond."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Services" }]}
      />
      <PageSection>
        <ul className={styles.serviceList}>
          {servicePages.map((service) => (
            <li key={service.slug}>
              <h2>
                <Link href={servicePath(service.slug)}>{service.name}</Link>
              </h2>
              <div>
                <p>{service.fit}</p>
                <Link
                  href={servicePath(service.slug)}
                  className={styles.textLink}
                >
                  Explore {service.name.toLowerCase()}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </PageSection>
      <PageSection alt>
        <SectionHeading
          title="Not sure where to start?"
          description="Send the address of your current website, or tell me what you need the new one to do. We can work out the right scope together."
        />
        <nav className={styles.links} aria-label="Next steps">
          <Link href="/start-project">
            Start a project
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link href="/pricing">
            Compare pricing
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link href="/work">
            See the work
            <ArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </PageSection>
      <ClosingInvitation />
      <JsonLd
        id="watermelon-services-structured-data"
        data={getCollectionPageStructuredData({
          path: "/services",
          name: title,
          description,
          items: servicePages.map((s) => ({
            name: s.name,
            path: servicePath(s.slug),
          })),
        })}
      />
    </MarketingPage>
  );
}
