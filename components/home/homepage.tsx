import type { CSSProperties } from "react";
import { HeroFan } from "@/components/home/hero-fan";
import { projects } from "@/components/home/projects";
import { WorkStack } from "@/components/home/work-stack";
import { PricingPlans } from "@/components/pricing-plans";
import { SiteFooter } from "@/components/site-footer";
import { StudioFaq } from "@/components/studio-faq";
import { Button, SliceBand, TextLink } from "@/components/ui/primitives";
import { siteContent } from "@/data/site";
import { localizeRandText } from "@/lib/currency";
import { getRequestCurrency } from "@/lib/request-currency";
import styles from "@/app/home.module.css";

const heroBrand = "Watermelon Web";
const heroClaim =
  "Websites for small businesses, designed and built by one person in South Africa.";

const aboutLead =
  "There’s no sales team and no account manager. I’m the one who answers your email, sketches the layout, writes the code and puts it live. If something breaks, I’m also the one who fixes it.";

const services = [
  {
    title: "New websites",
    copy: "A site for your shop, practice or service business, designed from scratch. I write the pages around the questions customers ask before they phone you.",
  },
  {
    title: "Upgrades",
    copy: "Your current site, reworked so it reads properly on a phone, loads faster and stops looking ten years old.",
  },
  {
    title: "Web apps",
    copy: "Booking systems, client portals and internal tools for the jobs you currently run on spreadsheets and WhatsApp.",
  },
  {
    title: "Looking after it",
    copy: "Content updates, small fixes and speed checks after launch. Included in the monthly plan.",
  },
] as const;

/** Homepage FAQ stays short; the rest lives on /pricing. */
const HOME_FAQ_COUNT = 2;

/** Headline lines that rise out of their own masks on load (CSS only). */
function RisingLines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <span key={line} className={styles.riseMask}>
      <span className={styles.riseLine} style={{ "--i": index } as CSSProperties}>
        {line}
      </span>
    </span>
  ));
}

/**
 * Words that brighten one after another as the paragraph scrolls through the
 * viewport. Each word gets its own slice of the paragraph's view timeline.
 */
function ScrollLitWords({ text }: { text: string }) {
  const words = text.split(" ");
  /* Longer per-word window so blur→sharp has room to feel cinematic. */
  const from = 10;
  const span = 52;
  const step = span / words.length;
  return words.map((word, index) => (
    <span key={index}>
      {index > 0 ? " " : null}
      <span
        className={styles.litWord}
        style={
          {
            "--lit-start": `${(from + index * step).toFixed(2)}%`,
            "--lit-end": `${(from + (index + 3.8) * step).toFixed(2)}%`,
          } as CSSProperties
        }
      >
        {word}
      </span>
    </span>
  ));
}

export async function Homepage() {
  const { contact, home } = siteContent;
  const currency = await getRequestCurrency();
  const homeFaq = home.pricingPreview.faq.slice(0, HOME_FAQ_COUNT).map((item) => ({
    question: localizeRandText(item.question, currency),
    answer: localizeRandText(item.answer, currency),
  }));

  return (
    <div className={styles.page}>
      <main id="main">
        {/* ---------------- Hero ---------------- */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <SliceBand height="var(--hero-band)" />
          <div className={styles.heroCopy}>
            <h1 id="hero-title" className={styles.heroTitle}>
              <RisingLines lines={[heroBrand]} />
            </h1>
            <p className={`${styles.heroClaim} ${styles.heroFade}`} style={{ "--d": "320ms" } as CSSProperties}>
              {heroClaim}
            </p>
            <div className={`${styles.heroActions} ${styles.heroFade}`} style={{ "--d": "460ms" } as CSSProperties}>
              <Button href={contact.buyNowHref} size="large" magnetic>
                {contact.buyNowLabel}
              </Button>
              <Button href="#work" variant="secondary" size="large" icon={false} onSlice>
                See the work
              </Button>
            </div>
            <p className={styles.heroPlan}>
              <a href="#pricing">{localizeRandText("R499 per month", currency)}</a>
              {" "}includes your domain, hosting and future website changes.
            </p>
          </div>
          <HeroFan projects={projects} />
        </section>

        {/* ---------------- Work ---------------- */}
        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className={styles.sectionHead}>
            <h2 id="work-title">Recent work</h2>
          </div>
          <WorkStack projects={projects.filter((project) => !project.sister)} />
        </section>

        {/* ---------------- Pricing ---------------- */}
        <section id="pricing" className={styles.pricing} aria-labelledby="pricing-title">
          <div className={styles.sectionHead}>
            <h2 id="pricing-title">Pricing</h2>
            <p>Your domain, hosting and all future website changes are included in the monthly plan. Web apps are quoted to scope.</p>
          </div>
          <PricingPlans />
        </section>

        {/* ---------------- About ---------------- */}
        <section id="about" className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title" className={styles.aboutTitle}>
            You’d be working with me.
          </h2>
          <p className={styles.litText}>
            <ScrollLitWords text={aboutLead} />
          </p>
          <div className={styles.aboutFoot}>
            <p>
              I keep the client list small on purpose, so every site gets proper attention instead
              of a template with your logo swapped in.
            </p>
            <p className={styles.processLine}>
              Most websites go live four to six weeks after kickoff: brief, scope, design, build,
              launch.
            </p>
            <TextLink href="/about">More about how I work</TextLink>
          </div>
        </section>

        {/* ---------------- Services ---------------- */}
        <section id="services" className={styles.services} aria-labelledby="services-title">
          <div className={styles.sectionHead}>
            <h2 id="services-title">What I do</h2>
          </div>
          <dl className={styles.serviceList}>
            {services.map((service) => (
              <div key={service.title} className={styles.serviceRow}>
                <dt>{service.title}</dt>
                <dd>{service.copy}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------------- FAQ (short) ---------------- */}
        <section className={styles.faq} aria-labelledby="faq-title">
          <div className={styles.faqHead}>
            <h2 id="faq-title">Questions people ask</h2>
            <p className={styles.faqMore}>
              More answers on the <TextLink href="/pricing">pricing page</TextLink>.
            </p>
          </div>
          <StudioFaq items={homeFaq} />
        </section>

        {/* ---------------- Closing ---------------- */}
        <section className={styles.final} aria-labelledby="final-title">
          <SliceBand slab seed={3} />
          <div className={styles.finalInner}>
            <h2 id="final-title">Tell me about your business.</h2>
            <p>
              Fill in the two-minute brief and I’ll reply in the coming days.
            </p>
            <Button href={contact.projectStartHref} size="large" magnetic>
              {contact.buyNowLabel}
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
