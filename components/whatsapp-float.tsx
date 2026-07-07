import { siteContent } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={siteContent.contact.whatsappHref}
      className="wa-float"
      target="_blank"
      rel="noreferrer"
      aria-label={`${siteContent.contact.whatsappLabel} Watermelon Web`}
    >
      {siteContent.contact.whatsappLabel}
    </a>
  );
}