import Image from "next/image";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import Plus from "lucide-react/dist/esm/icons/plus.mjs";
import { ProjectGallery } from "@/components/home/project-gallery";
import { MotionDetails } from "@/components/motion-details";
import { PricingPlans } from "@/components/pricing-plans";
import { SiteFooter } from "@/components/site-footer";
import { StudioFaq } from "@/components/studio-faq";
import { ShaderBackground } from "@/components/ui/poba-shade";
import { VerifiedBadge } from "@/components/ui/verified-badge";
import shaderStyles from "@/components/ui/poba-shade.module.css";
import { siteContent } from "@/data/site";
import { localizeRandText } from "@/lib/currency";
import { getRequestCurrency } from "@/lib/request-currency";
import styles from "@/app/home.module.css";

const services = [
  {
    title: "New websites",
    text: "A website designed around your business, with clear content and an easy way for customers to get in touch.",
    detail: "Design, development, domain, hosting and ongoing changes.",
    href: "/products/new-website-build",
    linkLabel: "Explore website design",
  },
  {
    title: "Website redesigns",
    text: "An update to your existing site, from its layout and content to the mobile experience and enquiry flow.",
    detail: "A review, a redesigned layout and a faster, clearer website.",
    href: "/products/upgrade-existing-site",
    linkLabel: "Explore website redesigns",
  },
  {
    title: "Custom web apps",
    text: "Booking systems, client portals and tools that simplify everyday work. Built around what your business needs.",
    detail: "A scoping call, a written quote, design and development.",
    href: "/products/custom-web-apps",
    linkLabel: "Explore custom web apps",
  },
  {
    title: "Ongoing website care",
    text: "New photos, updated opening hours or a new service. I keep your website current after launch.",
    detail: "All future website changes are included in the monthly plan.",
    href: "/pricing",
    linkLabel: "See the monthly plan",
  },
];

export async function Homepage({ showShaders }: { showShaders: boolean }) {
  const currency = await getRequestCurrency();
  const faq = siteContent.home.pricingPreview.faq.slice(0, 3).map((item) => ({
    question: localizeRandText(item.question, currency),
    answer: localizeRandText(item.answer, currency),
  }));
  return (
    <div className={styles.page}>
      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroContent}>
            <h1 id="hero-title">
              Fresh thinking.
              <br />
              Better websites.
            </h1>
            <p className={styles.heroDescription}>
              Web design and development for small businesses. Based in
              Riversdale, working across South Africa and beyond.
            </p>
            <div className={styles.heroActions}>
              <Link href="/start-project" className={styles.primaryLink}>
                Start a project <ArrowUpRight aria-hidden="true" />
              </Link>
              <a href="#work" className={styles.inlineLink}>
                See the work <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className={styles.heroArt}>
            <Image
              src="/art/fresh-perspective.webp"
              alt="High-contrast green and white collage of monumental folded-paper planes opening onto a deep architectural passage"
              width={1254}
              height={1254}
              sizes="(max-width: 767px) 100vw, 65vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className={styles.sectionIntro}>
            <h2 id="work-title">Selected work</h2>
            <p>
              For local shops, growing businesses and ideas finding their feet.
            </p>
          </div>
          <ProjectGallery />
          <Link href="/work" className={`${styles.inlineLink} ${styles.sectionLink}`}>
            View the projects and case studies <ArrowRight aria-hidden="true" />
          </Link>
        </section>

        <section
          id="services"
          className={styles.services}
          aria-labelledby="services-title"
        >
          <div className={styles.sectionIntro}>
            <h2 id="services-title">What I can help with</h2>
            <p>
              A new site, a fresh start or a tool that makes the day easier.
            </p>
          </div>
          <div className={styles.serviceList}>
            {services.map((service) => (
              <MotionDetails key={service.title}>
                <summary>
                  <span>{service.title}</span>
                  <Plus aria-hidden="true" />
                </summary>
                <div className={styles.serviceBody}>
                  <p>{service.text}</p>
                  <div>
                    <p className={styles.serviceDetail}>{service.detail}</p>
                    <Link href={service.href}>
                      {service.linkLabel} <ArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </MotionDetails>
            ))}
          </div>
          <Link href="/services" className={`${styles.inlineLink} ${styles.sectionLink}`}>
            Explore all web design and development services <ArrowRight aria-hidden="true" />
          </Link>
        </section>

        <section
          id="about"
          className={showShaders ? `${styles.studio} ${shaderStyles.surface}` : styles.studio}
          aria-labelledby="studio-title"
        >
          {showShaders ? <ShaderBackground palette="sage" /> : null}
          <div className={styles.studioInner}>
            <div className={styles.studioArt}>
              <Image
                src="/art/studio-collaboration.webp"
                alt="Green engraved illustration of two hands shaping a piece of paper together"
                width={1254}
                height={1254}
                sizes="(max-width: 767px) 90vw, 42vw"
              />
            </div>
            <div className={styles.studioStory}>
              <h2 id="studio-title">
                Work directly
                <br />
                with me.
              </h2>
              <p>
                From my studio in Riversdale, I handle the design, development and ongoing updates myself.
                You’ll work with the same person from your first email through
                to launch and beyond.
              </p>
              <Link href="/about" className={styles.inlineLink}>
                About the studio <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            <ol
              className={styles.process}
              data-motion="sequence"
              aria-label="How a project works"
            >
              <li>
                <span className={styles.stepNumber} aria-hidden="true">
                  01
                </span>
                <h3>We talk.</h3>
                <p>
                  Tell me about your business, your ideas and what you need. We
                  agree on the scope together.
                </p>
              </li>
              <li>
                <span className={styles.stepNumber} aria-hidden="true">
                  02
                </span>
                <h3>I make.</h3>
                <p>
                  I design and build your site, with your feedback along the
                  way.
                </p>
              </li>
              <li>
                <span className={styles.stepNumber} aria-hidden="true">
                  03
                </span>
                <h3>You launch.</h3>
                <p>
                  Tested and ready for your customers. Most websites launch four
                  to six weeks after kickoff.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section
          id="pricing"
          className={styles.pricing}
          aria-labelledby="pricing-title"
        >
          <div className={styles.sectionIntro}>
            <div className={styles.pricingHeading}>
              <h2 id="pricing-title">Website pricing</h2>
              <VerifiedBadge href="https://stitch.money/" provider="Stitch" />
            </div>
            <Link href="/pricing" className={styles.inlineLink}>
              Compare plans <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <PricingPlans compact />
        </section>

        <section className={styles.questions} aria-labelledby="questions-title">
          <div className={styles.sectionIntro}>
            <h2 id="questions-title">Common questions</h2>
            <Link className={styles.inlineLink} href="/pricing">
              More about pricing <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <StudioFaq items={faq} />
        </section>

        <section
          id="contact"
          className={showShaders ? `${styles.contact} ${shaderStyles.surface}` : styles.contact}
          aria-labelledby="contact-title"
        >
          {showShaders ? <ShaderBackground /> : null}
          <div className={styles.contactInner}>
            <div>
              <h2 id="contact-title">
                What’s <br />
                your idea?
              </h2>
              <p>Big plans or a rough sketch. Let’s start there.</p>
            </div>
            <div className={styles.contactForm}>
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
              <a
                href={siteContent.contact.emailHref}
                className={styles.emailLink}
              >
                Prefer email? Get in touch <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter afterContact showShader={showShaders} />
    </div>
  );
}
