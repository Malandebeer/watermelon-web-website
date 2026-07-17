import Image from "next/image";
import Link from "next/link";
import ArrowDownRight from "lucide-react/dist/esm/icons/arrow-down-right.mjs";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import MessageCircle from "lucide-react/dist/esm/icons/message-circle.mjs";
import Sparkles from "lucide-react/dist/esm/icons/sparkles.mjs";
import { HeroArt } from "@/components/hero-art";
import { JsonLd } from "@/components/json-ld";
import { homeStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import styles from "./home.module.css";

const faq = [
  [
    "How long does a website usually take?",
    "Most websites go live in four to six weeks, from the first clear brief to a properly checked launch.",
  ],
  [
    "Who will I actually work with?",
    "The same person thinks through the strategy, designs the interface, and builds the finished site. There are no account-manager handoffs.",
  ],
  [
    "What does the R499 monthly plan include?",
    "Strategy and direction, custom design, the production build, SEO foundations, launch support, and ongoing care are included in one predictable plan.",
  ],
  [
    "Can you improve a site I already have?",
    "Yes. An upgrade keeps what is useful, fixes the friction, and gives the whole experience a sharper structure and finish.",
  ],
  [
    "What about hosting, domains, and aftercare?",
    "Hosting and domain costs stay separate and transparent. Setup guidance, launch support, ongoing updates, and tune-ups are available when useful.",
  ],
] as const;

const proof = [
  ["4–6 weeks", "Typical website launch"],
  ["1:1", "Direct with the builder"],
  ["ZA → world", "South Africa, worldwide"],
] as const;

function Eyebrow({ number, children, dark = false }: { number: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`${styles.eyebrow}${dark ? ` ${styles.eyebrowDark}` : ""}`}>
      <span>{number}</span>
      {children}
    </p>
  );
}

export default function Home() {
  const { contact, process, services, work, cta } = siteContent;

  return (
    <>
      <main id="main" className={styles.page}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <HeroArt />
          <div className={`${styles.shell} ${styles.heroInner}`}>
            <div className={styles.heroGrid}>
              <h1 id="hero-title">
                Make your business
                <em>hard to scroll past.</em>
              </h1>
              <div className={styles.heroPitch}>
                <p>
                  Distinctive, fast websites for growing businesses — strategy, design, build, and launch with one hands-on partner.
                </p>
                <div className={styles.actions}>
                  <Link className={`${styles.button} ${styles.buttonPrimary}`} href={contact.projectStartHref}>
                    Start your 2-minute brief <ArrowUpRight aria-hidden="true" />
                  </Link>
                  <a className={`${styles.button} ${styles.buttonGhost}`} href="#work">
                    See real client work <ArrowDownRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <dl className={styles.heroProof}>
              {proof.map(([value, label]) => (
                <div key={value}>
                  <dt>{value}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={styles.heroScroll} aria-hidden="true">
            <span /> Scroll to explore
          </div>
        </section>

        <div className={styles.marquee} aria-label="Watermelon Web capabilities">
          <p className={styles.srOnly}>{siteContent.ticker.join(", ")}</p>
          <div aria-hidden="true">
            {[...siteContent.ticker, ...siteContent.ticker].map((item, index) => (
              <span key={`${item}-${index}`}>{item}<i /></span>
            ))}
          </div>
        </div>

        <section id="about" className={styles.statement}>
          <div className={styles.shell}>
            <Eyebrow number="01">The first impression</Eyebrow>
            <div className={styles.statementGrid}>
              <h2>Make them feel your value <em>before they read your price.</em></h2>
              <div className={styles.statementCopy}>
                <p>
                  People do not buy pages. They buy confidence: that you understand them, that the details are handled, and that choosing you will feel easy.
                </p>
                <p>
                  Watermelon Web turns that confidence into a digital experience — with the visual nerve to be remembered and the structure to move people forward.
                </p>
                <Link className={styles.textLink} href="/about">
                  Why one studio works better <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className={styles.valueRail}>
              <article><strong>Strategy</strong><span>Find the sharpest thing to say.</span></article>
              <article><strong>Art direction</strong><span>Make the value impossible to miss.</span></article>
              <article><strong>Production</strong><span>Build it fast, responsive, and ready.</span></article>
            </div>
          </div>
        </section>

        <section id="work" className={styles.work}>
          <div className={styles.shell}>
            <div className={styles.workHeading}>
              <div>
                <Eyebrow number="02" dark>Selected client work</Eyebrow>
                <h2>Real sites.<br /><em>Out in the world.</em></h2>
              </div>
              <p>
                No concept projects pretending to be client work. These are live businesses with websites built to do a real job.
              </p>
            </div>

            <div className={styles.projectList}>
              {work.items.map((project, index) => (
                <a href={project.href} target="_blank" rel="noreferrer" className={styles.project} key={project.title}>
                  <span className={styles.projectNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.projectName}>{project.title}</span>
                  <span className={styles.projectDomain}>{project.domain}</span>
                  <span className={styles.projectAction}>Visit live site <ArrowUpRight aria-hidden="true" /></span>
                </a>
              ))}
            </div>
          </div>
          <div className={styles.workOrbit} aria-hidden="true"><i /><i /><i /></div>
        </section>

        <section id="services" className={styles.services}>
          <div className={`${styles.shell} ${styles.servicesGrid}`}>
            <div className={styles.servicesIntro}>
              <Eyebrow number="03">What gets built</Eyebrow>
              <h2>Built to be remembered. <em>Engineered to perform.</em></h2>
              <p>
                A continuous line from the first strategic decision to the last production detail. Nothing gets lost between departments because there are no departments.
              </p>

              <div className={styles.cinema}>
                <Image
                  className={styles.cinemaPoster}
                  src="/media/services-poster.jpg"
                  alt="Abstract floating interface panels in Watermelon Web colours"
                  width={1280}
                  height={720}
                  sizes="(max-width: 900px) 100vw, 42vw"
                />
                <video className={styles.cinemaVideo} autoPlay loop muted playsInline preload="none" poster="/media/services-poster.jpg" aria-hidden="true">
                  <source src="/media/services-loop.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            <div className={styles.serviceList}>
              {services.items.map((service) => (
                <article className={styles.service} key={service.title}>
                  <span>{service.kicker}</span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                    <ul>{service.points.map(point => <li key={point}>{point}</li>)}</ul>
                  </div>
                </article>
              ))}
              <Link className={`${styles.button} ${styles.serviceButton}`} href="/services">
                Explore every capability <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="process" className={styles.process}>
          <div className={styles.shell}>
            <div className={styles.processHeading}>
              <div>
                <Eyebrow number="04">The process</Eyebrow>
                <h2>Five clear steps.<br /><em>Zero mystery.</em></h2>
              </div>
              <p>Small enough to stay direct. Structured enough to keep every decision, deadline, and detail moving.</p>
            </div>
            <ol className={styles.timeline}>
              {process.steps.map((step, index) => (
                <li key={step.number}>
                  <div className={styles.seed}><span>{index + 1}</span></div>
                  <p>Step {step.number}</p>
                  <h3>{step.title}</h3>
                  <span>{step.copy}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="pricing" className={styles.pricing}>
          <div className={styles.shell}>
            <div className={styles.pricingHeading}>
              <Eyebrow number="05">Straightforward pricing</Eyebrow>
              <h2>Serious websites.<br /><em>Sensible starting points.</em></h2>
              <p>Clear scope, direct communication, and no agency arithmetic. Pick the closest fit and the brief will sort out the detail.</p>
            </div>

            <div className={styles.pricingGrid}>
              {cta.pricing.map((tier, index) => (
                <article className={`${styles.priceCard} ${index === 0 ? styles.priceFeatured : ""}`} key={tier.slug}>
                  <div className={styles.priceTop}>
                    <span>{String(index + 1).padStart(2, "0")} / {tier.tag}</span>
                    {index === 0 ? <b><Sparkles aria-hidden="true" /> Best place to start</b> : null}
                  </div>
                  <h3>{tier.label}</h3>
                  <div className={styles.priceValue}><strong>{tier.value}</strong><span>{tier.valueSuffix}</span></div>
                  <p>{tier.detail}</p>
                  <ul>{tier.features.map(feature => <li key={feature}><Check aria-hidden="true" />{feature}</li>)}</ul>
                  <Link href={contact.projectStartHref}>Start the 2-minute brief <ArrowUpRight aria-hidden="true" /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.faq}>
          <div className={`${styles.shell} ${styles.faqGrid}`}>
            <div className={styles.faqHeading}>
              <Eyebrow number="06">Good questions</Eyebrow>
              <h2>The useful details, <em>without the small type.</em></h2>
            </div>
            <div className={styles.questions}>
              {faq.map(([question, answer], index) => (
                <details key={question} open={index === 0}>
                  <summary>{question}<span><i /><i /></span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="start-project" className={styles.closing}>
          <Image
            className={styles.closingImage}
            src="/media/cta-poster.jpg"
            alt=""
            fill
            sizes="100vw"
          />
          <div className={styles.closingShade} />
          <div className={`${styles.shell} ${styles.closingInner}`}>
            <Eyebrow number="07" dark>Start something remarkable</Eyebrow>
            <h2>Your next website should feel like <em>a competitive advantage.</em></h2>
            <p>Give me two minutes of context. I&apos;ll come back within one working day with an honest read and the clearest next step.</p>
            <div className={styles.actions}>
              <Link className={`${styles.button} ${styles.buttonCoral}`} href={contact.projectStartHref}>
                Start your 2-minute brief <ArrowUpRight aria-hidden="true" />
              </Link>
              <a className={`${styles.button} ${styles.buttonDarkGhost}`} href={contact.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.shell}>
          <div className={styles.footerLead}>
            <p>Watermelon<br /><em>Web</em></p>
            <span>Websites and web apps for businesses that care how they show up.</span>
          </div>
          <nav aria-label="Studio links">
            <Link href="/services">Services</Link>
            <Link href="/#work">Client work</Link>
            <Link href="/about">About</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/support">Support</Link>
            <Link href={contact.projectStartHref}>Start a project</Link>
          </nav>
          <div className={styles.footerContact}>
            <span>Start a conversation</span>
            <a href={contact.emailHref}>{contact.email}</a>
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight aria-hidden="true" /></a>
            <a href={contact.instagramHref} target="_blank" rel="noreferrer">Instagram <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className={styles.footerBottom}>
            <span>© {new Date().getFullYear()} Watermelon Web</span>
            <span>South Africa · Working worldwide</span>
            <span>Grown with care · Built with intent</span>
          </div>
        </div>
      </footer>
      <JsonLd id="watermelon-home-structured-data" data={homeStructuredData} />
    </>
  );
}
