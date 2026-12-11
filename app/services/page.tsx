import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/chevron-right.mjs";
import {
  MarketingPage,
  PageHero,
  PageSection,
  SectionHeading,
} from "@/components/page-shell";
import { AdProfiles } from "@/components/ad-profiles";
import { ClosingInvitation } from "@/components/closing-invitation";
import { JsonLd } from "@/components/json-ld";
import { servicePages, servicePath } from "@/data/services";
import { createSeoMetadata } from "@/data/seo";
import { getCollectionPageStructuredData } from "@/data/structured-data";
import studio from "@/app/studio.module.css";
import styles from "@/components/editorial.module.css";

const title = "Web Design & Development Services in South Africa";
const description =
  "Explore website design, redesigns and custom web apps from Watermelon Web in Riversdale, South Africa. See what’s included, how it works and what it costs.";

export const metadata = createSeoMetadata({
  title,
  description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <MarketingPage>
      <PageHero
        title="Services"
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
                  View details
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </PageSection>
      <PageSection alt>
        <div className={studio.split}>
          <SectionHeading title="Ad profile management" />
          <AdProfiles />
        </div>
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
