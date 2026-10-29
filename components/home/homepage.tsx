import Image from "next/image";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import Plus from "lucide-react/dist/esm/icons/plus.mjs";
import { projects } from "@/components/home/projects";
import { PricingPlans } from "@/components/pricing-plans";
import { SiteFooter } from "@/components/site-footer";
import { StudioFaq } from "@/components/studio-faq";
import { siteContent } from "@/data/site";
import { localizeRandText } from "@/lib/currency";
import { getRequestCurrency } from "@/lib/request-currency";
import styles from "@/app/home.module.css";

const services = [
  {
    title: "New websites",
    text: "A website designed around your business, with clear content and an easy way for customers to get in touch.",
    detail: "Includes design, development, domain, hosting and ongoing changes.",
    href: "/start-project?type=new-website",
  },
  {
    title: "Website redesigns",
    text: "An update to your existing site, from its layout and content to the mobile experience and enquiry flow.",
    detail: "A review, a redesigned layout and a faster, clearer website.",
    href: "/start-project?type=upgrade",
  },
  {
    title: "Custom web apps",
    text: "Booking systems, client portals and tools that simplify everyday work. Built around what your business needs.",
    detail: "A scoping call, a written quote, design and development.",
    href: "/start-project?type=web-app",
  },
  {
    title: "Ongoing website care",
    text: "New photos, updated opening hours or a new service. I keep your website current after launch.",
    detail: "All future website changes are included in the monthly plan.",
    href: "/pricing",
  },
];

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
            <h1 id="hero-title">
              A fresh perspective.
              <br />A better website.
            </h1>
            <p>
              Thoughtful websites and useful web apps.
              <br />
              Made by one person, with your business in mind.
            </p>
            <form action="/start-project" className={styles.briefEntry}>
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
              Explore the work <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>

        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className={styles.workIntro}>
            <h2 id="work-title" data-motion="heading">
              Selected work
            </h2>
          </div>
          <div className={styles.projectGrid}>
            {projects.slice(0, 3).map((project, i) => (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.project} ${i === 0 ? styles.projectLead : ""}`}
              >
                <div className={styles.projectImage} data-motion="image">
                  <Image
                    src={project.image}
                    alt={`${project.title} website`}
                    width={1348}
                    height={926}
                    sizes={
                      i === 0
                        ? "(max-width: 767px) 100vw, 900px"
                        : "(max-width: 767px) 100vw, 660px"
                    }
                  />
                </div>
                <div className={styles.projectCaption}>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <span className={styles.projectVisit}>
                    View website <ArrowUpRight aria-hidden="true" />
                    <span className="visually-hidden">
                      {" "}
                      (opens in a new tab)
                    </span>
                  </span>
                </div>
              </a>
            ))}
          </div>
          <a
            className={styles.moreWork}
            href={projects[3].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>WayCoTa Phakamisa</strong>
            <span>
              Transport & relocations <ArrowUpRight aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </span>
          </a>
        </section>

        <section
          id="services"
          className={styles.services}
          aria-labelledby="services-title"
        >
          <div className={styles.servicesIntro}>
            <h2 id="services-title">
              What I build
            </h2>
          </div>
          <div className={styles.serviceList}>
            {services.map((service, i) => (
              <details
                key={service.title}
                name="studio-services"
                open={i === 0}
              >
                <summary>
                  {service.title}
                  <Plus aria-hidden="true" />
                </summary>
                <div className={styles.serviceBody}>
                  <p>{service.text}</p>
                  <p className={styles.serviceDetail}>{service.detail}</p>
                  <Link href={service.href}>
                    Discuss your project <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section
          id="about"
          className={styles.studio}
          aria-labelledby="studio-title"
        >
          <div className={styles.studioInner}>
            <div className={styles.studioStory}>
              <h2 id="studio-title" data-motion="heading">
                Work directly with me
              </h2>
              <p>
                I handle the design, development and ongoing updates myself.
                You’ll work with the same person from your first email through
                to launch and beyond.
              </p>
              <Link href="/about" className={styles.inlineLink}>
                About the studio <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.process}>
              <h3>How a project works</h3>
              <ol data-motion="sequence">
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

        <section
          id="pricing"
          className={styles.pricing}
          aria-labelledby="pricing-title"
        >
          <div className={styles.pricingIntro}>
            <h2 id="pricing-title" data-motion="heading">
              Website pricing
            </h2>
          </div>
          <PricingPlans />
        </section>
        <section className={styles.questions} aria-labelledby="questions-title">
          <h2 id="questions-title">Common questions</h2>
          <StudioFaq items={faq} />
          <Link className={styles.inlineLink} href="/pricing">
            All pricing questions <ArrowUpRight aria-hidden="true" />
          </Link>
        </section>
        <section className={styles.contact} aria-labelledby="contact-title">
          <Link href="/start-project" className={styles.contactLink}>
            <h2 id="contact-title" data-motion="heading">
              Start your project
            </h2>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
