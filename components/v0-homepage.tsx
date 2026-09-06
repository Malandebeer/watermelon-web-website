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
  { title: "Websites", copy: "A considered first impression. Custom design, clear content, and a fast, effortless experience on every screen." },
  { title: "Web apps", copy: "Useful tools, beautifully built. Portals, booking flows, and dashboards shaped around your business." },
  { title: "Ongoing care", copy: "A website that keeps getting better. Updates, refinements, and a familiar person to call after launch." },
];
const previews = [
  { title: "Nieu-Script", category: "Retail · Website design & development", image: "/work/nieu-script.webp", href: "https://nieu-script.com", tone: styles.workWarm },
  { title: "Eloff Prokureurs", category: "Legal · Website design & development", image: "/work/eloff.webp", href: "https://eloffprokureurs.com", tone: styles.workGreen },
];

export function V0Homepage() {
  return (
    <div className={styles.page}>
      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <h1 id="hero-title">Small studio.<br /><em>Extraordinary websites.</em></h1>
            <p>Thoughtful websites and web apps for businesses ready for their next chapter.</p>
            <div className={styles.actions}>
              <a href={siteContent.contact.buyNowHref} className={styles.button}>Contact Me <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a href="#work" className={styles.textLink}>Explore our work <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <div className={styles.heroArt}><AsciiMelon /></div>
        </section>

        <section id="work" className={`${styles.section} ${styles.workSection}`} aria-labelledby="work-title">
          <div className={styles.sectionLine}><h2 id="work-title">Selected work</h2><span /></div>
          <div className={styles.workGrid}>
            {previews.map(project => (
              <a key={project.title} href={project.href} target="_blank" rel="noopener noreferrer" className={styles.project}>
                <div className={`${styles.projectImage} ${project.tone}`}>
                  <Image src={project.image} alt={`${project.title} website homepage`} width={1348} height={926} sizes="(max-width: 700px) 90vw, 45vw" />
                </div>
                <div className={styles.projectMeta}><div><h3>{project.title}</h3><p>{project.category}</p></div><ArrowUpRight aria-hidden="true" size={23} /></div>
              </a>
            ))}
          </div>
          <a href="https://guestlink-connect.space" target="_blank" rel="noopener noreferrer" className={styles.additionalProject}>
            <div className={styles.additionalImage}><Image src="/work/guestlink.webp" alt="Guestlink Connect website homepage" width={1348} height={926} sizes="(max-width: 700px) 90vw, 30vw" /></div>
            <div className={styles.additionalCopy}><p className={styles.label}>More from the studio · 03</p><h3>Guestlink Connect</h3><p>Hospitality · Website &amp; web app</p><span>Explore project <ArrowUpRight size={18} aria-hidden="true" /></span></div>
          </a>
        </section>

        <section id="services" className={styles.services} aria-labelledby="services-title">
          <div className={`${styles.section} ${styles.servicesInner}`}>
            <div className={styles.servicesLead}><p className={styles.label}>Our services</p><h2 id="services-title">Considered design.<br /><em>Capable development.</em></h2><p>From the first conversation to the finishing touches. Everything your next website needs, in one place.</p><Link href="/#services" className={styles.textLink}>Discover our services <ArrowRight size={18} aria-hidden="true" /></Link></div>
            <div className={styles.serviceList}>{services.map((service,index)=><Link href="/#services" key={service.title} className={styles.serviceRow}><span className={styles.serviceNumber}>0{index+1}</span><div><h3>{service.title}</h3><p>{service.copy}</p></div><ArrowUpRight size={22} aria-hidden="true" /></Link>)}</div>
          </div>
        </section>

        <section id="about" className={`${styles.section} ${styles.about}`} aria-labelledby="about-title">
          <div><p className={styles.label}>The studio</p><h2 id="about-title">One point of contact.<br /><em>Every detail considered.</em></h2></div>
          <div className={styles.aboutCopy}><p>Watermelon Web is an independent, one-person studio in South Africa. You work directly with the person designing, building, and looking after your website.</p><p>A small studio by choice. Personal attention from the first idea to the day you go live — and beyond.</p><Link href="/about" className={styles.textLink}>Meet the studio <ArrowRight size={18} aria-hidden="true" /></Link></div>
        </section>

        <section id="pricing" className={`${styles.section} ${styles.pricing}`} aria-labelledby="pricing-title">
          <div className={styles.sectionHead}><div><p className={styles.label}>Pricing</p><h2 id="pricing-title">Great work.<br /><em>Grounded pricing.</em></h2></div><p>A clear starting point.<br />A proper conversation about what you need.</p></div>
          <div className={styles.priceGrid}>{siteContent.cta.pricing.map((plan,index)=><article className={styles.priceCard} key={plan.slug}><span className={styles.label}>0{index+1}</span><h3>{plan.label}</h3><div className={styles.priceValue}><strong>{plan.priceAmount === null ? "Let’s talk" : plan.value}</strong>{plan.priceAmount !== null && <span> / {index===0 ? "month" : "once-off"}</span>}</div><p className={styles.priceDetail}>{plan.detail}</p><ul>{plan.features.map(feature=><li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>)}</ul><PricingCtaLink plan={plan} className={styles.priceCta}>{plan.cta}<ArrowUpRight size={17} aria-hidden="true" /></PricingCtaLink></article>)}</div>
          <p className={styles.priceNote}>Hosting and domain costs are separate. Web apps are quoted to scope. <Link href="/pricing">Explore the details <ArrowUpRight size={14} aria-hidden="true" /></Link></p>
        </section>

        <section className={`${styles.section} ${styles.faq}`} aria-labelledby="faq-title"><div><p className={styles.label}>A little clarity</p><h2 id="faq-title">Good questions.<br /><em>Straight answers.</em></h2></div><StudioFaq items={siteContent.home.pricingPreview.faq} /></section>

        <section className={styles.final} aria-labelledby="final-title"><p className={styles.label}>Ready when you are</p><h2 id="final-title">Your next chapter<br /><em>starts here.</em></h2><p>Tell me what you have in mind. Let’s make something that feels like you.</p><div className={styles.actions}><Link className={styles.button} href={siteContent.contact.projectStartHref}>Start a project <ArrowUpRight size={17} aria-hidden="true" /></Link><a href={siteContent.contact.emailHref} className={styles.textLink}>Email the studio <ArrowRight size={18} aria-hidden="true" /></a></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
