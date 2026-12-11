import Image from "next/image";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import ChevronRight from "lucide-react/dist/esm/icons/chevron-right.mjs";
import { AdProfiles } from "@/components/ad-profiles";
import { ProjectGallery } from "@/components/home/project-gallery";
import { PricingPlans } from "@/components/pricing-plans";
import { SiteFooter } from "@/components/site-footer";
import { StoreLogos } from "@/components/store-logos";
import { StudioFaq } from "@/components/studio-faq";
import { ShaderBackground } from "@/components/ui/poba-shade";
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
                Start a project
              </Link>
              <a href="#work" className={styles.inlineLink}>
                See the work <ChevronRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className={styles.heroArt}>
            <Image
              src="/art/fresh-perspective.webp"
              alt="High-contrast green and white collage of monumental folded-paper planes opening onto a deep architectural passage"
              width={1254}
              height={1254}
              sizes="(max-width: 1440px) 100vw, 1360px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className={styles.sectionIntro}>
            <h2 id="work-title">Selected work</h2>
            <Link href="/work" className={styles.inlineLink}>
              View the projects and case studies <ChevronRight aria-hidden="true" />
            </Link>
          </div>
          <ProjectGallery />
        </section>

        <section
          id="services"
          className={styles.services}
          aria-labelledby="services-title"
        >
          <div className={styles.sectionIntro}>
            <h2 id="services-title">What I can help with</h2>
            <Link href="/services" className={styles.inlineLink}>
              Explore all web design and development services <ChevronRight aria-hidden="true" />
            </Link>
          </div>
          <ul className={styles.serviceGrid}>
            {services.map((service) => (
              <li key={service.title} className={styles.serviceTile}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <p className={styles.serviceDetail}>{service.detail}</p>
                <Link href={service.href} className={styles.inlineLink}>
                  {service.linkLabel} <ChevronRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="about"
          className={styles.studioSection}
          aria-labelledby="studio-title"
        >
          <div
            className={showShaders ? `${styles.studio} ${shaderStyles.surface}` : styles.studio}
          >
            {showShaders ? <ShaderBackground palette="sage" /> : null}
            <div className={styles.studioInner}>
              <div className={styles.studioStory}>
                <h2 id="studio-title">
                  Work directly
                  <br />
                  with me.
                </h2>
                <p>
                  From my studio in Riversdale, I handle the design, development and ongoing updates myself.
                  Most websites launch four to six weeks after kickoff.
                </p>
                <Link href="/about" className={styles.inlineLink}>
                  About the studio <ChevronRight aria-hidden="true" />
                </Link>
              </div>
              <div className={styles.studioArt}>
                <Image
                  src="/art/studio-collaboration.webp"
                  alt="Green engraved illustration of two hands shaping a piece of paper together"
                  width={1254}
                  height={1254}
                  sizes="(max-width: 767px) 90vw, 42vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="pricing"
          className={styles.pricing}
          aria-labelledby="pricing-title"
        >
          <div className={styles.centeredIntro}>
            <h2 id="pricing-title">Website pricing</h2>
            <Link href="/pricing" className={styles.inlineLink}>
              Compare plans <ChevronRight aria-hidden="true" />
            </Link>
          </div>
          <PricingPlans compact />
          <div className={styles.appsNote}>
            <p>
              I also build iOS and Android apps, published under my developer
              name and available to the public. Quoted per order, with monthly
              fees possible.
            </p>
            <StoreLogos />
          </div>
        </section>

        <section
          id="ads"
          className={styles.ads}
          aria-labelledby="ads-title"
        >
          <div className={styles.sectionIntro}>
            <h2 id="ads-title">Ad profile management</h2>
          </div>
          <AdProfiles />
        </section>

        <section className={styles.questions} aria-labelledby="questions-title">
          <div className={styles.sectionIntro}>
            <h2 id="questions-title">Common questions</h2>
            <Link className={styles.inlineLink} href="/pricing">
              More about pricing <ChevronRight aria-hidden="true" />
            </Link>
          </div>
          <StudioFaq items={faq} />
        </section>

        <section
          id="contact"
          className={styles.contactSection}
          aria-labelledby="contact-title"
        >
          <div
            className={showShaders ? `${styles.contact} ${shaderStyles.surface}` : styles.contact}
          >
            {showShaders ? <ShaderBackground /> : null}
            <div className={styles.contactInner}>
              <h2 id="contact-title">What’s your idea?</h2>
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
          </div>
        </section>
      </main>
      <SiteFooter afterContact showShader={showShaders} />
    </div>
  );
}
