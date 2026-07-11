import MessageCircle from "lucide-react/dist/esm/icons/message-circle.mjs";
import { siteContent } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-pill"
      href={siteContent.contact.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Watermelon Web on WhatsApp"
    >
      <MessageCircle aria-hidden="true" />
      Chat on WhatsApp
    </a>
  );
}
