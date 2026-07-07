import Link from "next/link";
import {
  ArrowRightIcon,
  Code2Icon,
  HeartHandshakeIcon,
  LayoutDashboardIcon,
  MonitorSmartphoneIcon,
  ShoppingBagIcon,
  ZapIcon,
  SearchIcon,
  MapPinIcon,
  UserRoundIcon,
  SearchCheckIcon,
  ExternalLinkIcon,
} from "lucide-react";
import { Reveal } from "@/components/marketing/reveal";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { ServiceCard } from "@/components/marketing/service-card";
import { SiteFooter } from "@/components/site-footer";
import { siteContent } from "@/data/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const serviceIcons = [
  MonitorSmartphoneIcon,
  Code2Icon,
  LayoutDashboardIcon,
  ShoppingBagIcon,
  SearchIcon,
  HeartHandshakeIcon,
] as const;

export default function Home() {
  const { services, cta, contact } = siteContent;

  return (
    <>
      <main id="main" className="min-h-screen bg-background text-foreground hero-gradient">
        {/* Hero Section */}
        <section className="shell py-24 lg:py-32">
          <Reveal className="max-w-4xl">
            <h1 className="text-6xl font-medium tracking-tight sm:text-8xl mb-8">
              Premium websites, <span className="text-primary italic">hand-crafted</span> by one person.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mb-12">
              I design and build websites and small web apps for businesses that need a stronger first impression—sharper design, faster pages, and a direct human partnership.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href={contact.projectStartHref} className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8")}>
                Start a project <ArrowRightIcon className="ml-2 w-4 h-4" />
              </Link>
              <Link href="/pricing" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8")}>
                View Pricing
              </Link>
            </div>
          </Reveal>
        </section>

        {/* Bento Grid Services */}
        <Section id="services" className="shell pb-24">
          <Reveal>
            <SectionHeading 
              label="Capability" 
              title="A focused studio for digital excellence." 
              description="High-quality execution for businesses that value design and performance."
            />
          </Reveal>
          
          <div className="bento-grid mt-16">
            {/* Primary Bento Box */}
            <Reveal className="bento-item col-span-full lg:col-span-2 row-span-2 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <MonitorSmartphoneIcon className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-3xl font-medium mb-4">{services.items[0].title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {services.items[0].copy}
                </p>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {services.items[0].points.map(p => (
                  <li key={p} className="text-xs font-mono uppercase tracking-wider bg-secondary px-3 py-1 rounded-full border border-border">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Side Bento Boxes */}
            {services.items.slice(1, 5).map((service, index) => {
              const ServiceIcon = serviceIcons[index + 1];

              return (
                <Reveal key={service.title} delay={index * 0.1} className="bento-item lg:col-span-1">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <h4 className="text-xl font-medium mb-2">{service.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.copy}
                      </p>
                    </div>
                    <div className="mt-6">
                      <ServiceIcon className="w-5 h-5 text-primary opacity-50" />
                    </div>
                  </div>
                </Reveal>
              );
            })}

            {/* Bottom Bento Box */}
            <Reveal className="bento-item col-span-full lg:col-span-2 flex items-center justify-between">
              <div className="max-w-md">
                <h4 className="text-2xl font-medium mb-2">Custom Web Apps</h4>
                <p className="text-muted-foreground">Portals, dashboards, and internal tools built for your specific operations.</p>
              </div>
              <LayoutDashboardIcon className="w-12 h-12 text-primary/20 hidden sm:block" />
            </Reveal>
          </div>
        </Section>

        {/* Pricing/Value Section */}
        <Section className="border-t border-border/40 bg-secondary/30 py-24">
          <div className="shell grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <h2 className="text-4xl font-medium tracking-tight mb-6">Simple, direct, and transparent pricing.</h2>
              <p className="text-muted-foreground text-lg mb-8">
                No hidden agency fees or complex retainer structures. Just high-quality work delivered at a fair price.
              </p>
              <div className="space-y-6">
                {cta.pricing.slice(0, 2).map((tier) => (
                  <div key={tier.slug} className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border">
                    <div className="mt-1"><ZapIcon className="w-5 h-5 text-primary" /></div>
                    <div>
                      <h5 className="font-medium text-lg">{tier.label}</h5>
                      <p className="text-sm text-muted-foreground">{tier.detail}</p>
                      <p className="mt-2 font-medium text-primary">{tier.value} {tier.valueSuffix}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            
            <Reveal delay={0.2} className="relative aspect-square rounded-3xl overflow-hidden border border-border bg-card">
              <div className="absolute inset-0 p-12 flex flex-col justify-between">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Studio Quality</div>
                <div className="text-8xl font-medium tracking-tighter text-primary/10">W.</div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <MapPinIcon className="w-4 h-4 text-primary" /> Based in South Africa
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <UserRoundIcon className="w-4 h-4 text-primary" /> Direct 1:1 Partnership
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <SearchCheckIcon className="w-4 h-4 text-primary" /> SEO & Speed Foundations
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* Final CTA */}
        <section className="shell py-32 text-center">
          <Reveal>
            <h2 className="text-5xl font-medium mb-12">Ready to elevate your digital presence?</h2>
            <Link href={contact.projectStartHref} className={cn(buttonVariants({ size: "lg" }), "rounded-full px-12 h-14 text-lg")}>
              Let's talk <ExternalLinkIcon className="ml-2 w-5 h-5" />
            </Link>
          </Reveal>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
