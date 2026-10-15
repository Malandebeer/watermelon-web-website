import type { CSSProperties } from "react";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { HeroFan } from "@/components/home/hero-fan";
import { projects } from "@/components/home/projects";
import { WorkStack } from "@/components/home/work-stack";
import { PricingPlans } from "@/components/pricing-plans";
import { SiteFooter } from "@/components/site-footer";
import { StudioFaq } from "@/components/studio-faq";
import { BrowserFrame, Button, SliceBand, TextLink } from "@/components/ui/primitives";
import { siteContent } from "@/data/site";
import styles from "@/app/home.module.css";

const heroBrand = "Watermelon Web";
const heroClaim = "Big-company websites for small businesses.";

const aboutLead =
  "There’s no sales team and no account manager. I’m the one who answers your email, sketches the layout, writes the code and puts it live. If something breaks, I’m also the one who fixes it.";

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
  /* Tight windows; only opacity is scroll-driven (static blur = no raster jitter). */
  const from = 14;
  const span = 46;
  const step = span / words.length;
  return words.map((word, index) => {
    const range = {
      "--lit-start": `${(from + index * step).toFixed(2)}%`,
      "--lit-end": `${(from + (index + 1.65) * step).toFixed(2)}%`,
    } as CSSProperties;
    return (
      <span key={index}>
        {index > 0 ? " " : null}
        <span className={styles.litWord} style={range}>
          <span className={styles.litSoft} aria-hidden="true">
            {word}
          </span>
          <span className={styles.litHard}>{word}</span>
        </span>
      </span>
    );
  });
}

export function Homepage() {
  const { contact, home } = siteContent;
  const homeFaq = home.pricingPreview.faq.slice(0, HOME_FAQ_COUNT);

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
            <p className={`${styles.heroLede} ${styles.heroFade}`} style={{ "--d": "420ms" } as CSSProperties}>
              I’m a one-person studio in South Africa. You work directly with the person who
              designs and builds your site.
            </p>
            <div className={`${styles.heroActions} ${styles.heroFade}`} style={{ "--d": "540ms" } as CSSProperties}>
              <Button href={contact.buyNowHref} size="large" magnetic>
                {contact.buyNowLabel}
              </Button>
              <Button href="#work" variant="secondary" size="large" icon={false} onSlice>
                See the work
              </Button>
            </div>
          </div>
          <HeroFan projects={projects} />
        </section>

        {/* ---------------- Work ---------------- */}
        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className={styles.sectionHead}>
            <h2 id="work-title">Recent work</h2>
            <p>Three live client sites. Click through, they’re real.</p>
          </div>
          <WorkStack projects={projects.slice(0, 3)} />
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
            <h2 id="services-title">What I can build for you</h2>
          </div>
          <div className={styles.bento}>
            <article className={`${styles.tile} ${styles.tileSites}`}>
              <div className={styles.tileCopy}>
                <h3>Websites</h3>
                <p>
                  Custom-designed marketing sites for service businesses, shops and practices.
                  Written and laid out around what your customers actually ask before they call you.
                </p>
                <span className={styles.tilePrice}>From R499 a month</span>
              </div>
              <div className={styles.tileShot}>
                <BrowserFrame
                  src={projects[1].image}
                  domain={projects[1].domain}
                  alt={`${projects[1].title} website`}
                  sizes="(max-width: 900px) 80vw, 40vw"
                />
              </div>
            </article>

            <article className={`${styles.tile} ${styles.tileApps}`}>
              <div className={styles.tileCopy}>
                <h3>Web apps</h3>
                <p>
                  Booking systems, client portals, internal dashboards. The tools you currently run
                  on spreadsheets and WhatsApp, built properly.
                </p>
                <span className={styles.tilePrice}>Quoted per project</span>
              </div>
              <div className={styles.tileShot}>
                <BrowserFrame
                  src={projects[2].image}
                  domain={projects[2].domain}
                  alt={`${projects[2].title} booking web app`}
                  sizes="(max-width: 900px) 80vw, 34vw"
                />
              </div>
            </article>

            <article className={`${styles.tile} ${styles.tileCare}`}>
              <div className={styles.tileCopy}>
                <h3>Looking after it</h3>
                <p>After launch, the site doesn’t go stale.</p>
              </div>
              <ul className={styles.careList}>
                {["Content updates", "Small fixes", "Speed checks"].map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <span className={styles.tilePrice}>Included in the monthly plan</span>
            </article>
          </div>
        </section>

        {/* ---------------- Pricing ---------------- */}
        <section id="pricing" className={styles.pricing} aria-labelledby="pricing-title">
          <div className={styles.sectionHead}>
            <h2 id="pricing-title">Pricing</h2>
            <p>Hosting and domain costs are separate. Web apps are quoted to scope.</p>
          </div>
          <PricingPlans />
          <p className={styles.priceNote}>
            Want the details first? <TextLink href="/pricing">Read the full pricing page</TextLink>
          </p>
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
            <h2 id="final-title">Have a project in mind?</h2>
            <p>
              Fill in the two-minute brief and I’ll reply within one business day.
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
