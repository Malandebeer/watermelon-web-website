import type { Metadata } from "next";
import { MarketingPage, PageHero } from "@/components/page-shell";
import { Button } from "@/components/ui/primitives";
import { createSeoMetadata } from "@/data/seo";
import { siteContent } from "@/data/site";
import styles from "../support.module.css";

const pageTitle = "Thank you";
const pageDescription = "Thanks for supporting Watermelon Web.";
const pagePath = "/support/thanks";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  noIndex: true,
});

export default async function SupportThanksPage({
  searchParams,
}: {
  searchParams?: Promise<{ ref?: string; status?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const ref = typeof params.ref === "string" ? params.ref : "";
  const isSuccess = params.status === "success" || Boolean(ref);

  return (
    <MarketingPage>
      <PageHero
        title="Thank you."
        description={
          isSuccess
            ? "Your support came through PayFast. It helps keep a one-person studio independent and the work careful."
            : "If you’ve just completed a PayFast payment, thank you. Your support means a lot."
        }
        actions={
          <>
            <Button href="/" size="large" icon={false}>
              Back to homepage
            </Button>
            <Button
              href={siteContent.contact.projectStartHref}
              variant="secondary"
              size="large"
            >
              Start a project
            </Button>
          </>
        }
      >
        {ref ? <p className={styles.thanksRef}>Reference {ref}</p> : null}
      </PageHero>
    </MarketingPage>
  );
}
