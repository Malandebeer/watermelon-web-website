import Link from "next/link";
import {
  ArrowRightIcon,
  Building2Icon,
  Code2Icon,
  HeartHandshakeIcon,
  HouseIcon,
  LayoutDashboardIcon,
  MapPinIcon,
  MonitorSmartphoneIcon,
  PanelsTopLeftIcon,
  PrinterIcon,
  ScaleIcon,
  SearchCheckIcon,
  SearchIcon,
  ShoppingBagIcon,
  UserRoundIcon,
  ZapIcon,
} from "lucide-react";
import { BrowserMockup } from "@/components/marketing/browser-mockup";
import { CTASection } from "@/components/marketing/cta-section";
import { PricingCard } from "@/components/marketing/pricing-card";
import { ProcessTimeline } from "@/components/marketing/process-timeline";
import { Reveal } from "@/components/marketing/reveal";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { ServiceCard } from "@/components/marketing/service-card";
import { TrustBadge } from "@/components/marketing/trust-badge";
import { StudioStats } from "@/components/stats-03";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Spotlight } from "@/components/ui/spotlight-new";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { homeStructuredData } from "@/data/structured-data";
import { siteContent } from "@/data/site";
import { cn } from "@/lib/utils";

const serviceIcons = [
  MonitorSmartphoneIcon,
  Code2Icon,
  LayoutDashboardIcon,
  ShoppingBagIcon,
  SearchIcon,
  HeartHandshakeIcon,
] as const;

const trustItems = [
  { icon: MapPinIcon, label: "Based in South Africa" },
  { icon: UserRoundIcon, label: "Direct one-person studio" },
  { icon: Code2Icon, label: "Next.js + Tailwind builds" },
  { icon: SearchCheckIcon, label: "SEO foundations included" },
  { icon: ZapIcon, label: "Fast launch support" },
] as const;

const workItems = [
  { icon: Building2Icon, type: "Business website", title: "A clearer, more credible digital front door", copy: "Service structure, local trust, direct enquiries, and a polished first impression." },
  { icon: ScaleIcon, type: "Attorney website", title: "Professional without feeling cold", copy: "A considered practice site with clear expertise, accessible content, and easy contact paths." },
  { icon: PrinterIcon, type: "Printing business site", title: "Complex services made easy to browse", copy: "A visual product-and-service catalogue shaped around quote requests and mobile visitors." },
  { icon: HouseIcon, type: "Guesthouse web app concept", title: "Availability without admin chaos", copy: "A focused booking and availability interface for guests and the people running the property." },
] as const;

export default function Home() {
  const { services, process, cta, home, contact } = siteContent;

  return (
    <>
      <main id="main" className="overflow-clip bg-background text-foreground">
        <section className="dark relative isolate overflow-hidden bg-background pb-16 pt-16 text-foreground sm:pb-20 sm:pt-24 lg:min-h-[calc(100svh-77px)] lg:pb-24">
          <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
          <Spotlight
            gradientFirst="radial-gradient(68% 68% at 55% 31%, rgba(244,122,112,.13) 0, rgba(244,122,112,.035) 52%, transparent 80%)"
            gradientSecond="radial-gradient(50% 50% at 50% 50%, rgba(106,196,143,.09) 0, rgba(106,196,143,.025) 80%, transparent 100%)"
            gradientThird="radial-gradient(50% 50% at 50% 50%, rgba(244,122,112,.06) 0, transparent 82%)"
            duration={12}
            xOffset={48}
          />
          <div className="shell grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal className="flex flex-col items-start gap-7">
              <h1 className="max-w-[10ch] text-5xl font-medium leading-[0.88] tracking-[-0.06em] sm:text-7xl lg:text-[6.5rem]">
                Premium websites, <span className="text-primary">built by one person.</span>
              </h1>
              <p className="max-w-[56ch] text-base leading-7 text-muted-foreground sm:text-lg">
                I design and build websites and small web apps for businesses that need a stronger first impression—sharper design, faster pages, and a real person to talk to. No agency overhead.
              </p>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link href={contact.projectStartHref} className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
                  Start a project <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
                </Link>
                <Link href="/pricing" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:w-auto")}>
                  See pricing
                </Link>
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Design → build → launch → improve</p>
            </Reveal>
            <Reveal delay={0.12}><BrowserMockup /></Reveal>
          </div>
        </section>

        <div className="dark border-y bg-background py-6 text-foreground">
          <div className="shell flex flex-col gap-6">
            <div className="flex flex-wrap gap-2">
              {trustItems.map((item) => <TrustBadge key={item.label} icon={item.icon}>{item.label}</TrustBadge>)}
            </div>
            <StudioStats />
          </div>
        </div>

        <Section id="services" aria-labelledby="services-heading">
          <Reveal>
            <div id="services-heading"><SectionHeading label="Services" title="What I can build for you." description="A focused set of services for businesses that need a sharper site, a useful web tool, or someone reliable to keep it all moving." /></div>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.items.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04}>
                <ServiceCard icon={serviceIcons[index]} number={service.kicker} title={service.title} description={service.copy} tags={service.points} />
              </Reveal>
            ))}
          </div>
        </Section>

        <Section className="border-y bg-secondary/50" aria-labelledby="process-heading">
          <Reveal>
            <div id="process-heading"><SectionHeading label="Process" title="Structure without the agency drag." description="You get a clear five-step path and direct communication with the person doing the thinking, designing, and building." /></div>
          </Reveal>
          <Reveal className="mt-12"><ProcessTimeline steps={process.steps} /></Reveal>
        </Section>

        <Section aria-labelledby="work-heading">
          <Reveal>
            <div id="work-heading"><SectionHeading label="Recent builds / types of work" title="Useful work, shown honestly." description="These are capability snapshots, not invented case studies. They show the kinds of business problems I design and build around." /></div>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {workItems.map(({ icon: Icon, type, title, copy }, index) => (
              <Reveal key={type} delay={index * 0.05}>
                <Card className="h-full min-h-64 [--card-spacing:--spacing(6)]">
                  <CardHeader>
                    <div className="mb-8 flex items-center justify-between"><Icon aria-hidden="true" className="text-primary" /><Badge variant="outline">{type}</Badge></div>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{copy}</CardDescription>
                  </CardHeader>
                  <CardFooter className="justify-between"><span>Capability example</span><PanelsTopLeftIcon aria-hidden="true" /></CardFooter>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="pricing" className="border-y bg-secondary/50" aria-labelledby="pricing-heading">
          <Reveal>
            <div id="pricing-heading"><SectionHeading label="Pricing" title="Clear ways to get the work done." description="Simple website pricing, a focused upgrade option, and custom scopes for web apps. Hosting and domain costs stay separate and visible." /></div>
          </Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {cta.pricing.map((tier, index) => (
              <Reveal key={tier.slug} delay={index * 0.06}>
                <PricingCard label={tier.label} value={tier.value} suffix={tier.valueSuffix} description={tier.detail} tag={tier.tag} features={tier.features} href={contact.projectStartHref} cta={tier.cta} featured={tier.featured} />
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-[0.38fr_0.62fr]">
            <div><p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Common questions</p><h3 className="mt-4 max-w-[12ch] text-3xl font-medium leading-none tracking-[-0.04em] sm:text-4xl">The practical bits, explained plainly.</h3></div>
            <Accordion defaultValue={["faq-0"]}>
              {home.pricingPreview.faq.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${index}`}>
                  <AccordionTrigger className="py-5 text-base">{item.question}</AccordionTrigger>
                  <AccordionContent className="max-w-[62ch] pb-5 leading-7 text-muted-foreground"><p>{item.answer}</p></AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>

        <Section className="dark bg-background text-foreground" aria-labelledby="about-heading">
          <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:items-center">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-card p-8">
                <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-60" />
                <div className="relative flex h-full flex-col justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Watermelon Web / ZA</span>
                  <span className="text-8xl font-medium tracking-[-0.08em] text-primary sm:text-9xl">W.</span>
                  <span className="max-w-[22ch] text-sm leading-6 text-muted-foreground">One person, accountable from the first conversation to the final deploy.</span>
                </div>
              </div>
            </Reveal>
            <Reveal className="flex flex-col gap-7" delay={0.08}>
              <div id="about-heading"><SectionHeading label="A proper solo studio" title="You speak to the person designing and building the site." /></div>
              <p className="max-w-[58ch] text-base leading-7 text-muted-foreground">No account managers. No template handoff. No bloated agency process. Just direct thinking, careful design, clean development, and a working relationship that stays human.</p>
              <Separator />
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["Direct", "One conversation, no relay race."],
                  ["Considered", "Every choice earns its place."],
                  ["Accountable", "The builder stays involved."],
                ].map(([title, copy]) => <div key={title}><p className="font-medium">{title}</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{copy}</p></div>)}
              </div>
            </Reveal>
          </div>
        </Section>

        <CTASection />
      </main>
      <JsonLd id="watermelon-home-structured-data" data={homeStructuredData} />
      <SiteFooter />
    </>
  );
}
