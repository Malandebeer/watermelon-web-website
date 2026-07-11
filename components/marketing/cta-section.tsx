import Link from "next/link";
import ArrowRightIcon from "lucide-react/dist/esm/icons/arrow-right.mjs";
import MailIcon from "lucide-react/dist/esm/icons/mail.mjs";
import MessageCircleIcon from "lucide-react/dist/esm/icons/message-circle.mjs";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { siteContent } from "@/data/site";
import { cn } from "@/lib/utils";

export function CTASection() {
  const { contact } = siteContent;

  return (
    <section className="bg-primary py-20 text-primary-foreground sm:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary-foreground/60">Your next step</p>
          <h2 className="max-w-[14ch] text-5xl font-medium leading-[0.92] tracking-[-0.05em] sm:text-6xl lg:text-8xl">Tell me what you need. I’ll reply with the clearest next step.</h2>
        </div>
        <div className="flex flex-col gap-3 lg:min-w-72">
          <Link href={contact.projectStartHref} className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full")}>
            Start a project <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
          </Link>
          <Separator className="my-1 opacity-20" />
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}>
            <MessageCircleIcon data-icon="inline-start" aria-hidden="true" /> WhatsApp
          </a>
          <a href={contact.emailHref} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}>
            <MailIcon data-icon="inline-start" aria-hidden="true" /> Email me
          </a>
        </div>
      </div>
    </section>
  );
}
