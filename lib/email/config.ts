import { env } from "cloudflare:workers";
const DEFAULT_OWNER_EMAIL = "watermelon.web.build@gmail.com";
const DEFAULT_FROM = "Watermelon Web <hello@send.watermelon-web.com>";

export type EmailConfig = {
  ownerEmail: string;
  from: string;
  isConfigured: boolean;
};

export function getEmailConfig(): EmailConfig {
  const ownerEmail =
    process.env.CONTACT_EMAIL?.trim() || DEFAULT_OWNER_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM;

  return {
    ownerEmail,
    from,
    isConfigured: Boolean(env.EMAIL),
  };
}
