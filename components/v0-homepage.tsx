import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import ArrowDownRight from "lucide-react/dist/esm/icons/arrow-down-right.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import MoveRight from "lucide-react/dist/esm/icons/move-right.mjs";
import { AsciiField } from "@/components/ascii-field";
import { Logo } from "@/components/logo";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import { SiteFooter } from "@/components/site-footer";
import { siteContent } from "@/data/site";
import styles from "@/app/v0-home.module.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-v0-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-v0-mono" });

const projectTone = [
  `${styles.workWide} bg-primary text-primary-foreground`,
  `${styles.workMid} bg-foreground text-background`,
  `${styles.workFull} bg-accent text-accent-foreground`,
] as const;

const projectArt = [
  `┌────────────────────┐\n│  LAW / REIMAGINED  │\n│                    │\n│      [ E  P ]       │\n│                    │\n└────────────────────┘`,
  `┌────────────────────┐\n│  NEW WORDS, DAILY  │\n│                    │\n│    N I E U / /     │\n│                    │\n└────────────────────┘`,
  `┌────────────────────┐\n│  STAY CONNECTED    │\n│                    │\n│   [ CHECK / IN ]   │\n│                    │\n└────────────────────┘`,
] as const;

const services = [
  ["Position", "We sharpen the offer, audience, and message before a single pixel moves."],
  ["Design", "A distinct visual system built to make your business look as good as it is."],
  ["Build", "Responsive, accessible Next.js websites with performance baked in."],
  ["Launch", "Domains, analytics, SEO foundations, checks, and a clean handover."],
] as const;

export function V0Homepage() {
  const projects = siteContent.work.items;
  const pricing = siteContent.cta.pricing;
  const process = siteContent.process.steps;
  const proof = siteContent.socialProof.items;
  const faq = siteContent.home.pricingPreview.faq;
  const about = siteContent.about;

  return (
    <div className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}>
      <main id="main">
        <section id="top" className="border-b">
          <div className={styles.hero}>
            <div className={styles.heroInner}>
              <div className={styles.heroIntro}>
                <p className={styles.eyebrow}><span className={styles.statusDot} /> Independent web studio · South Africa</p>
                <h1 className={styles.heroTitle}>
                  A fresh take<br />on your<br /><span className={styles.heroAccent}>next website.</span>
                </h1>
                <p className={styles.heroSubline}>Thoughtful design. Clever development. A website that feels like you.</p>
              </div>
              <div className={styles.heroArtwork}>
                <div className={styles.artLabel}><span>WW / DIGITAL PLAYGROUND</span><span>001</span></div>
                <div className={styles.asciiStage}>
                  <AsciiField className="absolute inset-0 h-full w-full" />
                  <pre className={styles.asciiMelon} aria-hidden="true">{`       .-------------------------.
      /                           \\
     /    @     @      @     @      \\
    /                               \\
   |   @      @     @     @      @    |
   |                                 |
    \\    @      @      @      @      /
     \\                             /
      \\       @     @     @         /
       '.                         .'
         '-.                   .-'
            '-----------------'
             =================
               =============
                  =======`}</pre>
                </div>
                <div className={styles.artCaption}><span>A little different. By design.</span><ArrowUpRight size={20} aria-hidden="true" /></div>
              </div>
              <div className={styles.heroBottom}>
                <p className={styles.heroCopy}>
                  Your business deserves more than a template. Let’s build something distinctive,
                  easy to use, and ready for what’s next.
                </p>
                <div className={styles.heroActions}>
                  <Link href={siteContent.contact.buyNowHref} className={styles.btnPrimary}>
                    {siteContent.contact.buyNowLabel}
                    <MoveRight size={18} aria-hidden="true" />
                  </Link>
                  <a href="#work" className={styles.btnSecondary}>
                    View work <ArrowDownRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="overflow-hidden border-t bg-foreground py-3.5 text-background sm:py-4">
            <div className={styles.marquee} aria-hidden="true">
              {[0, 1].map((copy) => (
                <div key={copy} className={styles.marqueeGroup}>
                  <span>Distinctive design</span>
                  <b className="text-primary">✦</b>
                  <span>Next.js development</span>
                  <b className="text-primary">✦</b>
                  <span>SEO foundations</span>
                  <b className="text-primary">✦</b>
                  <span>Launch support</span>
                  <b className="text-primary">✦</b>
                  <span>Booking &amp; web apps</span>
                  <b className="text-primary">✦</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className={styles.section}>
          <div className={styles.sectionInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>Selected work</p>
                <h2 className={styles.sectionTitle}>Good businesses.<br />Great first impressions.</h2>
              </div>
              <p>
                Real websites for real businesses — designed to look premium and make the next step
                obvious.
              </p>
            </div>
            <div className={styles.workGrid}>
              {projects.map((project, index) => (
                <a
                  key={project.title}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${styles.projectCard} ${projectTone[index]}`}
                >
                  <div className={styles.projectArt}>
                    <span className={styles.projectIndex}>SELECTED WORK / 0{index + 1}</span>
                    <pre aria-hidden="true" className="font-mono">
                      {projectArt[index]}
                    </pre>
                  </div>
                  <div className={styles.projectMeta}>
                    <div>
                      <p>{project.domain}</p>
                      <h3>{project.title}</h3>
                    </div>
                    <span className={styles.projectArrow}>
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="bg-foreground text-background">
          <div className={`${styles.section} ${styles.sectionInner}`}>
            <div className={styles.servicesLayout}>
              <div>
                <p className={`${styles.eyebrow} !text-background/50`}>Services</p>
                <h2 className={`${styles.sectionTitle} text-background`}>
                  From idea to shipped site.
                </h2>
              </div>
              <div className={styles.servicesList}>
                {services.map(([title, copy]) => (
                  <article key={title}>
                    <h3><span className={styles.serviceIndex}>0{services.findIndex(([name]) => name === title) + 1}</span>{title}</h3>
                    <p>{copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className={styles.section}>
          <div className={styles.sectionInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{siteContent.process.eyebrow}</p>
                <h2 className={styles.sectionTitle}>A clear path to launch.</h2>
              </div>
              <p>{siteContent.process.description}</p>
            </div>
            <div className={styles.processGrid}>
              {process.map((step) => (
                <article key={step.number} className={styles.processCard}>
                  <span className={styles.processNum}>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="border-y bg-muted/50">
          <div className={`${styles.section} ${styles.sectionInner}`}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{about.eyebrow}</p>
                <h2 className={styles.sectionTitle}>One studio. High-touch work.</h2>
              </div>
              <p>{about.description}</p>
            </div>
            <div className={styles.proofGrid}>
              {proof.map((item) => (
                <article key={item.title} className={styles.proofCard}>
                  <span className={styles.proofMetric}>{item.metric}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className={styles.section}>
          <div className={styles.sectionInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{siteContent.cta.eyebrow}</p>
                <h2 className={styles.sectionTitle}>Simple pricing. Serious websites.</h2>
              </div>
              <p>{siteContent.cta.description}</p>
            </div>
            <div className={styles.priceGrid}>
              {pricing.map((plan) => {
                const featured = plan.featured;
                return (
                  <article
                    key={plan.slug}
                    className={`${styles.priceCard}${featured ? ` ${styles.priceFeatured}` : ""}`}
                  >
                    <div className={styles.priceTop}>
                      <h3>{plan.label}</h3>
                      {featured ? (
                        <span className={styles.priceBadge}>
                          <i aria-hidden="true" />
                          {plan.tag}
                        </span>
                      ) : null}
                    </div>
                    <div className={styles.priceValue}>
                      <strong>{plan.value}</strong>
                      <span>{plan.valueSuffix}</span>
                    </div>
                    <p className={styles.priceDetail}>{plan.detail}</p>
                    <ul className={styles.priceFeatures}>
                      {plan.features.map((point) => (
                        <li key={point}>
                          <Check size={15} aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <PricingCtaLink plan={plan} className={styles.priceCta}>
                      {plan.cta} <ArrowUpRight size={18} aria-hidden="true" />
                    </PricingCtaLink>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="faq" className="border-t bg-accent/35">
          <div className={`${styles.section} ${styles.sectionInner}`}>
            <div className={styles.faqLayout}>
              <div>
                <p className={styles.eyebrow}>FAQ</p>
                <h2 className={styles.sectionTitle}>Straight answers.</h2>
              </div>
              <div className={styles.faqList}>
                {faq.map((item) => (
                  <details key={item.question} className={styles.faqItem}>
                    <summary>
                      <span>{item.question}</span>
                      <span className={styles.faqIcon} aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionInner}>
            <div className={styles.finalBand}>
              <p className={`${styles.eyebrow} !text-foreground/60`}>Start a project</p>
              <h2>Let’s make it impossible to ignore.</h2>
              <p>
                Tell me what you need. I’ll reply within one business day with a clear next step —
                no agency fog.
              </p>
              <div className={styles.finalActions}>
                <Link href={siteContent.contact.projectStartHref} className={styles.btnDark}>
                  Start a project <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <a href={siteContent.contact.emailHref} className={styles.btnSoft}>
                  Email the studio
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className={styles.brandStrip}>
        <Logo size={28} title="" />
        <span>WATERMELON WEB</span>
      </div>
      <SiteFooter />
    </div>
  );
}
