import { env } from "cloudflare:workers";
const DEFAULT_OWNER_EMAIL = "watermelon.web.build@gmail.com";
const DEFAULT_FROM = "Watermelon Web <hello@send.watermelon-web.com>";

export type EmailConfig = {
  apiKey: string | null;
  ownerEmail: string;
  from: string;
  isConfigured: boolean;
};

export function getEmailConfig(): EmailConfig {
  const apiKey = process.env.RESEND_API_KEY?.trim() || null;
  const ownerEmail =
    process.env.CONTACT_EMAIL?.trim() || DEFAULT_OWNER_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM;

  return {
    apiKey,
    ownerEmail,
    from,
    isConfigured: Boolean(env.EMAIL || apiKey),
  };
}
