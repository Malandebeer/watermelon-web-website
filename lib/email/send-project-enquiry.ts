import { env } from "cloudflare:workers";
import { getEmailConfig } from "@/lib/email/config";
import {
  buildClientConfirmationEmail,
  buildOwnerNotificationEmail,
} from "@/lib/email/templates";
import type { ProjectEnquiry } from "@/lib/project-enquiry";

export type SendProjectEnquiryResult =
  | { ok: true; ownerEmailId?: string; clientEmailId?: string }
  | { ok: false; reason: "not_configured" | "send_failed"; message: string };

export async function sendProjectEnquiryEmails(
  enquiry: ProjectEnquiry,
): Promise<SendProjectEnquiryResult> {
  const config = getEmailConfig();

  if (!env.EMAIL) {
    console.info("Watermelon project enquiry received (email not configured)", {
      id: enquiry.id,
      name: enquiry.name,
      email: enquiry.email,
      business: enquiry.business,
      projectType: enquiry.projectType,
      website: enquiry.website,
      timeline: enquiry.timeline,
      message: enquiry.message,
    });

    return {
      ok: false,
      reason: "not_configured",
      message: "Email delivery is not configured on this environment.",
    };
  }

  const [owner, client] = await Promise.all([
    buildOwnerNotificationEmail(enquiry),
    buildClientConfirmationEmail(enquiry),
  ]);

  // Transactional headers: mark as automatic, keep Gmail from threading
  // messages together, and avoid vacation-bot loops.
  const transactionalHeaders = {
    "X-Auto-Response-Suppress": "OOF, AutoReply",
    "X-Entity-Ref-ID": enquiry.id,
  };

  if (env.EMAIL) {
    try {
      const ownerResult = await env.EMAIL.send({
        from: config.from, to: config.ownerEmail, replyTo: enquiry.email,
        subject: owner.subject, html: owner.html, text: owner.text,
        headers: { ...transactionalHeaders, "Auto-Submitted": "auto-generated" },
      });
      const clientResult = await env.EMAIL.send({
        from: config.from, to: enquiry.email, replyTo: config.ownerEmail,
        subject: client.subject, html: client.html, text: client.text,
        headers: { ...transactionalHeaders, "Auto-Submitted": "auto-replied" },
      });
      console.info("Project enquiry emails accepted by Cloudflare", {
        enquiryId: enquiry.id,
        ownerMessageId: ownerResult.messageId,
        clientMessageId: clientResult.messageId,
      });
      return { ok: true, ownerEmailId: ownerResult.messageId, clientEmailId: clientResult.messageId };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Cloudflare email sending failed";
      console.error("Cloudflare project enquiry delivery failed", { enquiryId: enquiry.id, message });
      return { ok: false, reason: "send_failed", message };
    }
  }

  return { ok: false, reason: "not_configured", message: "Cloudflare EMAIL binding is not configured." };
}
