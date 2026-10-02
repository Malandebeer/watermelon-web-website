import Link from "next/link";
import Image from "next/image";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { StudioFaq } from "@/components/studio-faq";
import { AsciiMelon } from "@/components/ascii-melon";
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

const projects = [
  {
    title: "Nieu-Script",
    summary: "Website for a retail store.",
    domain: "nieu-script.com",
    image: "/work/nieu-script.webp",
    href: "https://nieu-script.com",
    tone: styles.toneWarm,
  },
  {
    title: "Eloff Prokureurs",
    summary: "Website for a law firm in Riversdal.",
    domain: "eloffprokureurs.com",
    image: "/work/eloff.webp",
    href: "https://eloffprokureurs.com",
    tone: styles.toneGreen,
  },
  {
    title: "Guestlink Connect",
    summary: "Website and web app for hospitality.",
    domain: "guestlink-connect.space",
    image: "/work/guestlink.webp",
    href: "https://guestlink-connect.space",
    tone: styles.toneStone,
  },
];

export function V0Homepage() {
  const { contact, cta, home } = siteContent;

  return (
    <div className={styles.page}>
      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <h1 id="hero-title">I design and build websites for small businesses.</h1>
            <p className={styles.lede}>
              Watermelon Web is a one-person studio in South Africa. You talk to the person writing
              the code, and most sites go live within four to six weeks.
            </p>
            <div className={styles.actions}>
              <Link href={contact.buyNowHref} className={styles.button}>
                {contact.buyNowLabel} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <a href="#work" className={styles.textLink}>
                See recent work <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className={styles.heroArt}>
            <AsciiMelon />
          </div>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className={styles.sectionTop}>
            <h2 id="work-title">Recent work</h2>
            <p>Three live sites. Click through, they&apos;re real.</p>
          </div>
          <div className={styles.workGrid}>
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.project}
              >
                <div className={`${styles.projectImage} ${project.tone}`}>
                  <Image
                    src={project.image}
                    alt={`${project.title} website homepage`}
                    width={1348}
                    height={926}
                    sizes="(max-width: 760px) 92vw, 50vw"
                  />
                </div>
                <div className={styles.projectMeta}>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <span className={styles.domain}>
                    {project.domain} <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="services" className={styles.services} aria-labelledby="services-title">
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
        </section>

        <section id="about" className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title">You&apos;d be working with me.</h2>
          <div className={styles.aboutCopy}>
            <p>
              There&apos;s no sales team and no account manager. I&apos;m the one who answers your
              email, sketches the layout, writes the code and puts it live. If something breaks,
              I&apos;m also the one who fixes it.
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
          <div className={styles.priceGrid}>
            {cta.pricing.map((plan) => (
              <article
                className={`${styles.priceCard}${plan.featured ? ` ${styles.priceFeatured}` : ""}`}
                key={plan.slug}
              >
                <h3>{plan.label}</h3>
                <p className={styles.priceValue}>
                  <strong>{plan.priceAmount === null ? "Quoted" : plan.value}</strong>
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
          </div>
          <p className={styles.priceNote}>
            Want the details first? <Link href="/pricing">Read the full pricing page</Link>.
          </p>
        </section>

        <section className={styles.faq} aria-labelledby="faq-title">
          <h2 id="faq-title">Questions people ask</h2>
          <StudioFaq items={home.pricingPreview.faq} />
        </section>

        <section className={styles.final} aria-labelledby="final-title">
          <h2 id="final-title">Have a project in mind?</h2>
          <p>
            Fill in the two-minute brief and I&apos;ll reply within one business day. Or just email{" "}
            <a href={contact.emailHref}>{contact.email}</a>.
          </p>
          <Link className={styles.button} href={contact.projectStartHref}>
            Start the brief <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
