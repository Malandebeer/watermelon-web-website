import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import Heart from "lucide-react/dist/esm/icons/heart.mjs";
import MousePointer2 from "lucide-react/dist/esm/icons/mouse-pointer-2.mjs";
import Play from "lucide-react/dist/esm/icons/play.mjs";
import Sparkles from "lucide-react/dist/esm/icons/sparkles.mjs";
import Star from "lucide-react/dist/esm/icons/star.mjs";
import Zap from "lucide-react/dist/esm/icons/zap.mjs";
import { JsonLd } from "@/components/json-ld";
import { homeStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";

const workArt = ["rind", "butter", "sky"] as const;

const faq = [
  ["How long does a build usually take?", "Most websites go live in four to six weeks, from a first brief to a properly checked launch."],
  ["Who actually does the work?", "You work directly with the person designing and building it. No account managers or handoffs."],
  ["Can you work with an existing brand?", "Absolutely. An upgrade can keep the good parts, fix the friction, and make the whole thing feel current."],
  ["What about hosting and aftercare?", "Hosting and domains stay separate. Ongoing care, updates, and tune-ups are available when they are useful."],
] as const;

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <span className="ww-label"><b>{number}</b>{children}</span>
  );
}

function BrowserPreview({ title, tone, children }: { title: string; tone: string; children: React.ReactNode }) {
  return (
    <div className={`ww-browser ww-browser--${tone}`}>
      <div className="ww-browser__bar"><i /><i /><i /><span>{title}</span></div>
      <div className="ww-browser__body">{children}</div>
    </div>
  );
}

export default function Home() {
  const { contact, process, services, work, cta } = siteContent;

  return (
    <>
      <main id="main" className="ww-home">
        <section className="ww-hero">
          <div className="ww-sticker ww-sticker--left"><Sparkles aria-hidden="true" /> built by hand, not by template</div>
          <div className="ww-sticker ww-sticker--right"><Star aria-hidden="true" /> one studio. big care.</div>
          <div className="ww-blob" aria-hidden="true" />
          <div className="ww-container ww-hero__inner">
            <span className="ww-label ww-label--hero"><b><Zap aria-hidden="true" /></b>Fast, reliable sites</span>
            <h1>Websites worth<br /><span><em>lingering</em> on.</span></h1>
            <p className="ww-hero__copy">Custom websites for South African businesses — strategy, design, and build with one direct partner.</p>
            <div className="ww-actions">
              <a className="ww-button ww-button--ink" href={contact.projectFormHref} target="_blank" rel="noreferrer">Start your 2-minute brief <b><ArrowUpRight aria-hidden="true" /></b></a>
              <a className="ww-button ww-button--paper" href="#work"><Play aria-hidden="true" /> View live work</a>
            </div>

            <div className="ww-hero-previews" aria-label="Examples of selected work">
              <BrowserPreview title="eloffprokureurs.com" tone="rind">
                <span className="ww-preview__meta">ELOFF<br />PROKUREURS</span>
                <strong>Practical legal<br />solutions. Personal<br />attention.</strong>
                <button type="button">Contact our team <ArrowRight aria-hidden="true" /></button>
              </BrowserPreview>
              <BrowserPreview title="guestlink-connect.space" tone="paper">
                <span className="ww-preview__meta">Guestlink<br />Connect</span>
                <strong>Guest experiences<br />that connect.</strong>
                <button type="button">Explore solutions <ArrowRight aria-hidden="true" /></button>
              </BrowserPreview>
            </div>
          </div>
        </section>

        <div className="ww-ticker" aria-label="Watermelon Web capabilities"><div>{[...siteContent.ticker, ...siteContent.ticker].map((item, index) => <span key={`${item}-${index}`}>{item}<Star aria-hidden="true" /></span>)}</div></div>

        <section className="ww-section ww-what">
          <div className="ww-container">
            <SectionLabel number="01">What you get</SectionLabel>
            <h2>A whole studio in one inbox — <em>no agency theatre.</em></h2>
            <div className="ww-bento">
              <article className="ww-card ww-card--melon ww-card--wide"><span>The house build <Sparkles aria-hidden="true" /></span><h3>One person.<br /><em>No handoffs.</em></h3><p>The same head is on strategy, design, and code. Fewer meetings, tighter craft, quicker replies.</p></article>
              <article className="ww-card ww-card--butter"><span>Pricing</span><h3>From<br /><em>R499</em>/mo</h3><p>Clear, practical pricing for every kind of project.</p></article>
              <article className="ww-card ww-card--lilac"><span>What I make</span><h3>Websites.<br /><em>Web apps.</em></h3><p>Useful digital spaces shaped around the way your business actually works.</p></article>
              <article className="ww-card ww-card--paper"><span>After launch</span><h3>I don&apos;t <em>disappear.</em></h3><p><Heart aria-hidden="true" /> Updates, content tweaks, and small improvements when the site needs them.</p></article>
            </div>
          </div>
        </section>

        <section id="services" className="ww-section ww-services">
          <div className="ww-container">
            <div className="ww-section-head"><div><SectionLabel number="02">Services</SectionLabel><h2>Take a slice. <em>Or the whole melon.</em></h2></div><a className="ww-button ww-button--ink" href={contact.projectFormHref} target="_blank" rel="noreferrer">Ask for a quote <ArrowUpRight aria-hidden="true" /></a></div>
            <div className="ww-services-grid">
              {services.items.map((service, index) => (
                <article className="ww-service-card" key={service.title}>
                  <div><b>{["◒", "✦", "⌘", "◌", "↗", "♥"][index]}</b><span>/ 0{index + 1}</span></div>
                  <h3>{service.title}</h3><p>{service.copy}</p>
                  <a href={contact.projectFormHref} target="_blank" rel="noreferrer">Start a brief <ArrowRight aria-hidden="true" /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="ww-section ww-work">
          <div className="ww-container">
            <SectionLabel number="03">Recent work</SectionLabel><h2>Sites people <em>actually scroll to the end of.</em></h2>
            <div className="ww-work-grid">
              {work.items.map((project, index) => {
                const tone = workArt[index];
                return <a className={`ww-work-card ww-work-card--${tone}`} href={project.href} target="_blank" rel="noreferrer" key={project.title}>
                  <strong>{project.title}</strong><b><ArrowUpRight aria-hidden="true" /></b>
                </a>;
              })}
            </div>
          </div>
        </section>

        <section id="process" className="ww-section ww-process">
          <div className="ww-container"><SectionLabel number="04">Process</SectionLabel><h2>Five steps. <em>No séance.</em></h2>
            <ol>{process.steps.map((step, index) => <li key={step.number}><span>{index + 1}</span><small>Step</small><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol>
          </div>
        </section>

        <section id="pricing" className="ww-section ww-pricing">
          <div className="ww-container"><div className="ww-pricing__heading"><SectionLabel number="05">Pricing</SectionLabel><h2>Prices up front.</h2></div>
            <div className="ww-pricing-grid">{cta.pricing.map((tier, index) => <article className={`ww-price-card ww-price-card--${index}`} key={tier.slug}>
              <h3>{tier.label}</h3><div><strong>{tier.value}</strong><span>{tier.valueSuffix}</span></div><p>{tier.detail}</p><ul>{tier.features.map(feature => <li key={feature}><Check aria-hidden="true" />{feature}</li>)}</ul>
              <a href={contact.projectFormHref} target="_blank" rel="noreferrer">{tier.cta}<ArrowUpRight aria-hidden="true" /></a>
            </article>)}</div>
          </div>
        </section>

        <section className="ww-section ww-faq"><div className="ww-container ww-faq__inner"><SectionLabel number="06">FAQ</SectionLabel><h2>Small print,<br /><em>large type.</em></h2><div>{faq.map(([question, answer]) => <details key={question}><summary>{question}<b><ArrowUpRight aria-hidden="true" /></b></summary><p>{answer}</p></details>)}</div></div></section>

        <section id="start" className="ww-section ww-start"><div className="ww-container"><div className="ww-start-card"><div className="ww-start-card__fruit" aria-hidden="true"><i /><i /><i /><i /></div><SectionLabel number="07">Start a project</SectionLabel><h2>Let&apos;s make the <em>good kind</em> of website.</h2><p>Tell me roughly where you&apos;re headed. I&apos;ll write back within a working day with an honest read on whether we&apos;re the right fit.</p><div className="ww-actions"><a className="ww-button ww-button--ink" href={contact.projectFormHref} target="_blank" rel="noreferrer">Start your project <b><ArrowUpRight aria-hidden="true" /></b></a><a className="ww-button ww-button--paper" href={contact.whatsappHref} target="_blank" rel="noreferrer"><MousePointer2 aria-hidden="true" /> Chat on WhatsApp</a></div></div></div></section>
      </main>
      <footer className="ww-footer"><div className="ww-container"><div className="ww-footer__brand"><strong>Watermelon<br />Web</strong><p>Websites and web apps for businesses that care how they show up.</p><span>South Africa · Working worldwide</span></div><nav><Link href="/services">Services</Link><Link href="/about">About</Link><Link href="/pricing">Pricing</Link><a href={contact.emailHref}>Email</a></nav><a className="ww-footer__contact" href={contact.projectFormHref} target="_blank" rel="noreferrer">Start a project <ArrowUpRight aria-hidden="true" /></a><small>© {new Date().getFullYear()} Watermelon Web. Grown with care.</small></div></footer>
      <JsonLd id="watermelon-home-structured-data" data={homeStructuredData} />
    </>
  );
}
