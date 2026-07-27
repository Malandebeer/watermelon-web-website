import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import ArrowDownRight from "lucide-react/dist/esm/icons/arrow-down-right.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import MoveRight from "lucide-react/dist/esm/icons/move-right.mjs";
import { AsciiField } from "@/components/ascii-field";
import { Logo } from "@/components/logo";
import { PricingCtaLink } from "@/components/pricing-cta-link";
import { siteContent } from "@/data/site";
import styles from "@/app/v0-home.module.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-v0-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-v0-mono" });

const projectArt = [
  `┌────────────────────┐\n│  LAW / REIMAGINED  │\n│                    │\n│      [ E  P ]       │\n│                    │\n└────────────────────┘`,
  `┌────────────────────┐\n│  NEW WORDS, DAILY  │\n│                    │\n│    N I E U / /     │\n│                    │\n└────────────────────┘`,
  `┌────────────────────┐\n│  STAY CONNECTED    │\n│                    │\n│   [ CHECK / IN ]   │\n│                    │\n└────────────────────┘`,
];

const projectStyles = [
  "bg-primary text-primary-foreground lg:col-span-7",
  "bg-foreground text-background lg:col-span-5",
  "bg-accent text-accent-foreground lg:col-span-12",
];

const services = [
  ["Position", "We sharpen the offer, audience, and message before a single pixel moves."],
  ["Design", "A distinct visual system built to make your business look as good as it is."],
  ["Build", "Responsive, accessible Next.js websites with performance baked in."],
  ["Launch", "Domains, analytics, SEO foundations, checks, and a clean handover."],
] as const;

export function V0Homepage() {
  const projects = siteContent.work.items;
  const pricing = siteContent.cta.pricing;

  return (
    <div className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}>
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" className="flex items-center gap-2.5 text-sm font-bold tracking-tight" aria-label="Watermelon Web home">
            <Logo size={40} title="" priority />
            <span>WATERMELON WEB</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Primary navigation">
            <a className="hover:text-primary" href="#work">Work</a>
            <a className="hover:text-primary" href="#services">Services</a>
            <a className="hover:text-primary" href="#pricing">Pricing</a>
          </nav>
          <Link href={siteContent.contact.projectStartHref} className="flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5">
            Start a project <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main id="main">
        <section id="top" className="border-b">
          <div className="relative min-h-[92svh] overflow-hidden">
            <AsciiField className="absolute inset-0 h-full w-full" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, color-mix(in srgb, var(--background) 55%, transparent) 100%)" }} />
            <div className="relative z-10 flex min-h-[92svh] flex-col justify-between px-5 pb-12 pt-16 md:px-10 md:pt-24">
              <div>
                <h1 className="max-w-6xl text-balance text-6xl font-black leading-[0.88] tracking-[-0.065em] sm:text-7xl md:text-8xl lg:text-[9.5rem]">
                  Websites that make<br />people <span className="text-primary">stop.</span>
                </h1>
              </div>
              <div className="flex flex-col justify-between gap-8 border-t border-border/60 pt-8 md:flex-row md:items-end">
                <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
                  Strategy, design, and development in one hands-on studio. We build distinctive digital experiences for businesses ready to look the part.
                </p>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <a href="#pricing" className="flex items-center gap-3 rounded-full bg-primary px-6 py-4 font-bold text-primary-foreground">See pricing <MoveRight size={18} aria-hidden="true" /></a>
                  <a href="#work" className="flex items-center gap-3 rounded-full border bg-background/60 px-6 py-4 font-bold backdrop-blur-sm">View work <ArrowDownRight size={18} aria-hidden="true" /></a>
                </div>
              </div>
            </div>
          </div>
          <div className="overflow-hidden border-t bg-foreground py-4 text-background">
            <div className={styles.marquee} aria-hidden="true">
              <div className={styles.marqueeGroup}>
                <span>Distinctive design</span><b className="text-primary">✦</b><span>Next.js development</span><b className="text-primary">✦</b><span>SEO foundations</span><b className="text-primary">✦</b><span>Launch support</span><b className="text-primary">✦</b><span>Booking &amp; web apps</span><b className="text-primary">✦</b>
              </div>
              <div className={styles.marqueeGroup}>
                <span>Distinctive design</span><b className="text-primary">✦</b><span>Next.js development</span><b className="text-primary">✦</b><span>SEO foundations</span><b className="text-primary">✦</b><span>Launch support</span><b className="text-primary">✦</b><span>Booking &amp; web apps</span><b className="text-primary">✦</b>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-screen-2xl px-5 py-24 md:px-10 md:py-32">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className={styles.sectionTitle}>Selected work</h2>
            <p className="max-w-md text-muted-foreground">Real websites for real businesses, designed to earn attention and make the next step obvious.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-12">
            {projects.map((project, index) => (
              <a key={project.title} href={project.href} target="_blank" rel="noreferrer" className={`group overflow-hidden rounded-3xl border ${projectStyles[index]}`}>
                <div className={`${styles.projectArt} flex min-h-80 flex-col items-center justify-center overflow-hidden p-8 md:min-h-96`}>
                  <pre aria-hidden="true" className="font-mono text-[clamp(0.7rem,1.6vw,1.15rem)] font-bold leading-relaxed">{projectArt[index]}</pre>
                </div>
                <div className="flex items-end justify-between bg-card p-6 text-card-foreground">
                  <div>
                    <p className="mb-2 text-sm text-muted-foreground">{project.domain}</p>
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                  </div>
                  <span className="flex size-12 items-center justify-center rounded-full border transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight aria-hidden="true" /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="services" className="bg-foreground text-background">
          <div className="mx-auto max-w-screen-2xl px-5 py-24 md:px-10 md:py-32">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className={`${styles.sectionTitle} max-w-lg`}>From idea to shipped site.</h2>
              </div>
              <div className="lg:col-span-7">
                {services.map(([title, copy]) => (
                  <article key={title} className="grid gap-4 border-t border-background/20 py-7 sm:grid-cols-[1fr_1.5fr] sm:items-start">
                    <h3 className="text-2xl font-bold">{title}</h3>
                    <p className="leading-relaxed text-background/65">{copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-screen-2xl px-5 py-24 md:px-10 md:py-32">
          <div className="mb-12">
            <h2 className={`${styles.sectionTitle} max-w-3xl`}>Pricing</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {pricing.map((plan, index) => (
              <article key={plan.slug} className={`flex min-h-[32rem] flex-col rounded-3xl border p-7 ${index === 0 ? "bg-primary text-primary-foreground" : "bg-card text-card-foreground"}`}>
                <h3 className="text-3xl font-bold">{plan.label}</h3>
                <div className="mt-10">
                  <strong className="block text-5xl tracking-tight">{plan.value}</strong>
                  <span className={`text-sm ${index === 0 ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{plan.valueSuffix}</span>
                </div>
                <ul className="mt-10 flex flex-col gap-3 text-sm">{plan.features.map((point) => <li key={point} className="flex items-center gap-3"><Check size={16} aria-hidden="true" /> {point}</li>)}</ul>
                <PricingCtaLink plan={plan} className="mt-auto flex items-center justify-between rounded-full bg-foreground px-5 py-4 font-bold text-background">{plan.cta} <ArrowUpRight size={18} aria-hidden="true" /></PricingCtaLink>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-accent text-accent-foreground">
        <div className="mx-auto max-w-screen-2xl px-5 py-20 md:px-10 md:py-28">
          <a href={siteContent.contact.emailHref} className="group flex items-end justify-between gap-4 border-b border-accent-foreground pb-6">
            <span className="max-w-5xl text-balance text-5xl font-black leading-none tracking-[-0.055em] sm:text-7xl md:text-8xl">Let’s make it impossible to ignore.</span>
            <ArrowUpRight className="mb-2 hidden shrink-0 transition-transform group-hover:-translate-y-2 group-hover:translate-x-2 sm:block" size={56} aria-hidden="true" />
          </a>
          <div className="mt-16 flex flex-col justify-between gap-8 text-sm md:flex-row md:items-end">
            <div className="flex items-center gap-2.5">
              <Logo size={36} title="" />
              <p className="font-bold">WATERMELON WEB</p>
            </div>
            <div className="flex flex-wrap gap-6 font-semibold">
              <a href={siteContent.contact.emailHref}>Email</a>
              <a href={siteContent.contact.instagramHref} target="_blank" rel="noreferrer">Instagram</a>
              <a href="#top">Back to top ↑</a>
            </div>
            <p className="text-accent-foreground/70">© 2026 Watermelon Web</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
