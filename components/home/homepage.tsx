import Image from "next/image";
import Link from "next/link";
import ArrowDown from "lucide-react/dist/esm/icons/arrow-down.mjs";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import { ClosingInvitation } from "@/components/closing-invitation";
import { ProjectGallery } from "@/components/home/project-gallery";
import { PricingPlans } from "@/components/pricing-plans";
import { SiteFooter } from "@/components/site-footer";
import { StudioFaq } from "@/components/studio-faq";
import { siteContent } from "@/data/site";
import { localizeRandText } from "@/lib/currency";
import { getRequestCurrency } from "@/lib/request-currency";
import styles from "@/app/home.module.css";

/** The coastal opening, the work, one price board, the person, then the close. */
export async function Homepage() {
  const currency = await getRequestCurrency();
  const faq = siteContent.home.pricingPreview.faq.slice(0, 3).map((item) => ({
    question: localizeRandText(item.question, currency),
    answer: localizeRandText(item.answer, currency),
  }));
  return (
    <div className={styles.page}>
      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <Image
            src="/photography/cape-coast.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.heroPhoto}
          />
          <div className={styles.heroShade} />
          <div className={styles.heroContent}>
            {/* avoid-ai-design-ignore: SD5 (the spans are line breaks for the arrival, not emphasis) */}
            <h1 id="hero-title">
              <span>A fresh perspective.</span>{" "}
              <span>A better website.</span>
            </h1>
            <p>
              Thoughtful websites and useful web apps.
              <br />
              Made by one person, with your business in mind.
            </p>
            <form
              action="/start-project"
              className={styles.briefEntry}
              data-motion-field
            >
              <label htmlFor="project-idea">
                What would you like to build?
              </label>
              <div className={styles.briefInput}>
                <input
                  id="project-idea"
                  name="idea"
                  type="text"
                  maxLength={1000}
                  placeholder="A website for my business…"
                  autoComplete="off"
                />
                <button type="submit" aria-label="Start your project brief">
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </form>
            <span className={styles.briefHint}>
              A starting point. We’ll work out the details together.
            </span>
          </div>
          <div className={styles.heroFoot}>
            <span>Independent studio, South Africa</span>
            <a href="#work">
              Explore the work <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-title">
          <h2 id="work-title">Selected work</h2>
          <ProjectGallery />
        </section>

        <section
          id="pricing"
          className={styles.pricing}
          aria-labelledby="pricing-title"
        >
          <h2 id="pricing-title">Website pricing</h2>
          <PricingPlans compact />
          <Link href="/pricing" className={styles.inlineLink}>
            Compare plans and everything included
          </Link>
        </section>

        <section
          id="about"
          className={styles.studio}
          aria-labelledby="studio-title"
        >
          <div className={styles.studioInner}>
            <div className={styles.studioStory}>
              <h2 id="studio-title">Work directly with me</h2>
              <p>
                I handle the design, development and ongoing updates myself.
                You’ll work with the same person from your first email through
                to launch and beyond.
              </p>
              <Link href="/about" className={styles.inlineLink}>
                About the studio
              </Link>
            </div>
            <div className={styles.process}>
              <h3>How a project works</h3>
              <ol>
                <li>
                  <strong>Plan</strong>
                  <span>
                    We discuss your business and agree on the scope.
                  </span>
                </li>
                <li>
                  <strong>Design</strong>
                  <span>
                    I design the pages, with your feedback along the way.
                  </span>
                </li>
                <li>
                  <strong>Build & launch</strong>
                  <span>
                    I build and test the site. Most websites launch four to six
                    weeks after kickoff.
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className={styles.questions} aria-labelledby="questions-title">
          <h2 id="questions-title">Common questions</h2>
          <div>
            <StudioFaq items={faq} />
            <Link className={styles.inlineLink} href="/pricing">
              All pricing questions
            </Link>
          </div>
        </section>
        <ClosingInvitation />
      </main>
      <SiteFooter />
    </div>
  );
}
