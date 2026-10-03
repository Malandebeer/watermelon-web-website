import type { CSSProperties } from "react";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { StudioFaq } from "@/components/studio-faq";
import { AsciiMelon } from "@/components/ascii-melon";
import { CopyEmail } from "@/components/fx/copy-email";
import { CursorLabel } from "@/components/fx/cursor-label";
import { ExpandSection } from "@/components/fx/expand-section";
import { Magnetic } from "@/components/fx/magnetic";
import { Odometer } from "@/components/fx/odometer";
import { ProjectStack, type StackProject } from "@/components/fx/project-stack";
import { ProximityHeading } from "@/components/fx/proximity-heading";
import { RollText } from "@/components/fx/roll-text";
import { SpotlightGroup } from "@/components/fx/spotlight-group";
import { VelocityMarquee } from "@/components/fx/velocity-marquee";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import { SiteFooter } from "@/components/site-footer";
import { siteContent } from "@/data/site";
import styles from "@/app/v0-home.module.css";

const services = [
  {
    title: "Websites",
    copy: "Custom-designed marketing sites for service businesses, shops and practices. Written and laid out around what your customers actually ask before they call you.",
    detail: "From R499 a month",
  },
  {
    title: "Web apps",
    copy: "Booking systems, client portals, internal dashboards. The tools you currently run on spreadsheets and WhatsApp, built properly.",
    detail: "Quoted per project",
  },
  {
    title: "Looking after it",
    copy: "Content updates, small fixes and speed checks after launch, so the site doesn't go stale.",
    detail: "Included in the monthly plan",
  },
];

const projects: StackProject[] = [
  {
    title: "Nieu-Script",
    summary: "Website for a retail store.",
    domain: "nieu-script.com",
    image: "/work/nieu-script.webp",
    href: "https://nieu-script.com",
    tone: "#e8dfd0",
  },
  {
    title: "Eloff Prokureurs",
    summary: "Website for a law firm in Riversdal.",
    domain: "eloffprokureurs.com",
    image: "/work/eloff.webp",
    href: "https://eloffprokureurs.com",
    tone: "#d6e0d4",
  },
  {
    title: "Guestlink Connect",
    summary: "Website and web app for hospitality.",
    domain: "guestlink-connect.space",
    image: "/work/guestlink.webp",
    href: "https://guestlink-connect.space",
    tone: "#e4e3db",
  },
];

const marqueeRows = [
  { items: ["Websites", "Web apps", "Booking systems", "Client portals"], direction: -1 as const },
  { items: ["Online shops", "Dashboards", "Landing pages", "Looking after it"], direction: 1 as const, outline: true },
];

const stackClasses = {
  stack: styles.stack,
  slot: styles.stackSlot,
  card: styles.stackCard,
  meta: styles.stackMeta,
  title: styles.stackTitle,
  summary: styles.stackSummary,
  domain: styles.domain,
  shot: styles.stackShot,
  shade: styles.stackShade,
};

const heroTitle = "I design and build websites for small businesses.";

const aboutLead =
  "There's no sales team and no account manager. I'm the one who answers your email, sketches the layout, writes the code and puts it live. If something breaks, I'm also the one who fixes it.";

/** Headline words that rise out of their own line masks on load (CSS only). */
function RisingWords({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 ? " " : null}
      <span className={styles.riseMask}>
        <span className={styles.riseWord} style={{ "--i": index } as CSSProperties}>
          {word}
        </span>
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
  const from = 12;
  const span = 36;
  const step = span / words.length;
  return words.map((word, index) => (
    <span key={index}>
      {index > 0 ? " " : null}
      <span
        className={styles.litWord}
        style={
          {
            "--lit-start": `${(from + index * step).toFixed(2)}%`,
            "--lit-end": `${(from + (index + 2.5) * step).toFixed(2)}%`,
          } as CSSProperties
        }
      >
        {word}
      </span>
    </span>
  ));
}

export function V0Homepage() {
  const { contact, cta, home } = siteContent;

  return (
    <div className={styles.page}>
      <div className="fx-progress" aria-hidden="true" />
      <CursorLabel />
      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <h1 id="hero-title">
              <RisingWords text={heroTitle} />
            </h1>
            <p className={`${styles.lede} ${styles.heroFade}`} style={{ "--d": "520ms" } as CSSProperties}>
              Watermelon Web is a one-person studio in South Africa. You talk to the person writing
              the code, and most sites go live within four to six weeks.
            </p>
            <div className={`${styles.actions} ${styles.heroFade}`} style={{ "--d": "640ms" } as CSSProperties}>
              <Magnetic>
                <Link href={contact.buyNowHref} className={`${styles.button} fx-fill`}>
                  <RollText>{contact.buyNowLabel}</RollText>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </Magnetic>
              <a href="#work" className={styles.textLink}>
                See recent work <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className={`${styles.heroArt} ${styles.heroArtIn}`}>
            <AsciiMelon />
          </div>
        </section>

        <VelocityMarquee
          rows={marqueeRows}
          label="Websites, web apps, booking systems, client portals, online shops, dashboards, landing pages and ongoing care."
        />

        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className={styles.sectionTop}>
            <h2 id="work-title">Recent work</h2>
            <p>Three live sites. Click through, they&apos;re real.</p>
          </div>
          <ProjectStack projects={projects} classes={stackClasses} />
        </section>

        <ExpandSection id="services" className={styles.services} labelledBy="services-title">
          <div className={styles.servicesInner}>
            <h2 id="services-title">What I can build for you</h2>
            <dl className={styles.serviceList}>
              {services.map((service) => (
                <div key={service.title} className={styles.service}>
                  <dt>{service.title}</dt>
                  <dd>
                    <p>{service.copy}</p>
                    <span>{service.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </ExpandSection>

        <section id="about" className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title">You&apos;d be working with me.</h2>
          <div className={styles.aboutCopy}>
            <p className={styles.litText}>
              <ScrollLitWords text={aboutLead} />
            </p>
            <p>
              I keep the client list small on purpose, so every site gets proper attention instead
              of a template with your logo swapped in.
            </p>
            <Link href="/about" className={styles.textLink}>
              More about how I work <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="pricing" className={styles.pricing} aria-labelledby="pricing-title">
          <div className={styles.sectionTop}>
            <h2 id="pricing-title">Pricing</h2>
            <p>Hosting and domain costs are separate. Web apps are quoted to scope.</p>
          </div>
          <SpotlightGroup className={styles.priceGrid}>
            {cta.pricing.map((plan) => (
              <article
                className={`${styles.priceCard} fx-spotlight${plan.featured ? ` ${styles.priceFeatured}` : ""}`}
                key={plan.slug}
                data-spotlight=""
              >
                <h3>{plan.label}</h3>
                <p className={styles.priceValue}>
                  <strong>{plan.priceAmount === null ? "Quoted" : <Odometer value={plan.value} />}</strong>
                  {plan.priceAmount !== null ? (
                    <span>{plan.unitText === "month" ? "per month" : "once-off"}</span>
                  ) : null}
                </p>
                <p className={styles.priceDetail}>{plan.detail}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <PricingCtaLink plan={plan} className={styles.priceCta}>
                  {plan.cta}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </PricingCtaLink>
              </article>
            ))}
          </SpotlightGroup>
          <p className={styles.priceNote}>
            Want the details first? <Link href="/pricing">Read the full pricing page</Link>.
          </p>
        </section>

        <section className={styles.faq} aria-labelledby="faq-title">
          <h2 id="faq-title">Questions people ask</h2>
          <StudioFaq items={home.pricingPreview.faq} />
        </section>

        <section className={styles.final} aria-labelledby="final-title">
          <ProximityHeading id="final-title" text="Have a project in mind?" />
          <p>
            Fill in the two-minute brief and I&apos;ll reply within one business day. Or just email{" "}
            <span className={styles.emailLine}>
              <a href={contact.emailHref}>{contact.email}</a>
              <CopyEmail email={contact.email} />
            </span>
          </p>
          <Magnetic>
            <Link className={`${styles.button} ${styles.buttonLarge} fx-fill`} href={contact.projectStartHref}>
              <RollText>Start the brief</RollText>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Magnetic>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
