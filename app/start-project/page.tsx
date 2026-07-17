import type { Metadata } from "next";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Clock from "lucide-react/dist/esm/icons/clock.mjs";
import MessageCircle from "lucide-react/dist/esm/icons/message-circle.mjs";
import User from "lucide-react/dist/esm/icons/user.mjs";
import { JsonLd } from "@/components/json-ld";
import { MarketingPage, PageHero, PageSection, SectionHeading } from "@/components/page-shell";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { createSeoMetadata } from "@/data/seo";
import styles from "@/app/studio.module.css";

const pageTitle = "Start a 2-Minute Website Project Brief";
const pageDescription =
  "Take two minutes to share your website or web app brief and get a clear next step from Watermelon Web within one business day.";
const pagePath = "/start-project";

export const metadata: Metadata = createSeoMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const nextSteps = [
  {
    title: "Share the brief",
    copy: "Goals, pages, timeline, and where you are now — about two minutes.",
  },
  {
    title: "Get a direct reply",
    copy: "Within one business day: an honest read and the clearest next step.",
  },
  {
    title: "Kick off cleanly",
    copy: "Scope, timeline, and delivery plan — no agency fog.",
  },
];

const fitChecks = [
  {
    title: "Premium first impression",
    copy: "Small businesses that need to look sharper than the category expects.",
  },
  {
    title: "Builds, upgrades, apps",
    copy: "New sites, existing-site upgrades, and focused custom web tools.",
  },
  {
    title: "One builder, end to end",
    copy: "Strategy, design, and production from the same person.",
  },
];

export default function StartProjectPage() {
  const { contact } = siteContent;

  return (
    <MarketingPage>
      <PageHero
        overline="Start your 2-minute brief"
        title={
          <>
            A clear next step <em>starts here.</em>
          </>
        }
        description="Tell me what you need, where you are now, and what a better website needs to do. I’ll reply within one business day with the clearest way forward."
        pills={["Takes ~2 minutes", "Reply in 1 business day", "Direct with the builder"]}
        actions={
          <>
            <Link
              className={`${styles.btn} ${styles.btnPrimary}`}
              href={contact.projectFormHref}
              target="_blank"
              rel="noreferrer"
            >
              Start the 2-minute brief <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className={`${styles.btn} ${styles.btnGhost}`} href={contact.emailHref}>
              Email directly
            </Link>
            <Link
              className={`${styles.btn} ${styles.btnGhost}`}
              href={contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle aria-hidden="true" width={16} height={16} /> WhatsApp
            </Link>
          </>
        }
      />

      <PageSection>
        <div className={styles.cardGrid2}>
          <div>
            <SectionHeading overline="01" title="What happens next" />
            <div className={styles.rowList}>
              {nextSteps.map((step, index) => (
                <div key={step.title} className={styles.row}>
                  <span className={styles.rowNum}>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <span>{step.copy}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading overline="02" title="Best fit projects" />
            <div className={styles.rowList}>
              {fitChecks.map((item, index) => (
                <div key={item.title} className={styles.row}>
                  <span className={styles.rowNum}>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.copy}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageSection>

      <PageSection alt>
        <div className={styles.pills} style={{ marginBottom: 28 }}>
          <span className={styles.pill}>
            <Clock aria-hidden="true" /> Two-minute form
          </span>
          <span className={styles.pill}>
            <User aria-hidden="true" /> Same person replies
          </span>
          <span className={styles.pill}>
            <MessageCircle aria-hidden="true" /> Or WhatsApp anytime
          </span>
        </div>
        <SectionHeading
          overline="Ready"
          title={
            <>
              Your next website should feel like <em>an advantage.</em>
            </>
          }
          description="No pitch deck. No account manager. Just a short brief and a clear path forward."
        />
        <div className={styles.heroActions}>
          <Link
            className={`${styles.btn} ${styles.btnCoral}`}
            href={contact.projectFormHref}
            target="_blank"
            rel="noreferrer"
          >
            Open the brief <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className={`${styles.btn} ${styles.btnGhost}`} href="/pricing">
            See pricing first
          </Link>
        </div>
      </PageSection>

      <JsonLd
        id="watermelon-start-project-page-structured-data"
        data={getWebPageStructuredData({
          path: pagePath,
          name: pageTitle,
          description: pageDescription,
          breadcrumbs: [
            { name: "Home", url: absoluteUrl("/") },
            { name: "Start a project", url: absoluteUrl(pagePath) },
          ],
        })}
      />
    </MarketingPage>
  );
}
