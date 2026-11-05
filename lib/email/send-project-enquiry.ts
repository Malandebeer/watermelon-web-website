import { env } from "cloudflare:workers";
import { Resend } from "resend";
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

  if (!env.EMAIL && !config.apiKey) {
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

  const resend = new Resend(config.apiKey || "unused");
  const [owner, client] = await Promise.all([
    buildOwnerNotificationEmail(enquiry),
    buildClientConfirmationEmail(enquiry),
  ]);

  // Transactional headers: mark as auto-generated, keep Gmail from threading
  // confirmations together, and avoid vacation-bot loops.
  const transactionalHeaders = {
    "Auto-Submitted": "auto-replied",
    "X-Auto-Response-Suppress": "OOF, AutoReply",
    "X-Entity-Ref-ID": enquiry.id,
  };

  if (env.EMAIL) {
    try {
      const ownerResult = await env.EMAIL.send({
        from: config.from, to: config.ownerEmail, replyTo: enquiry.email,
        subject: owner.subject, html: owner.html, text: owner.text,
        headers: transactionalHeaders,
      });
      const clientResult = await env.EMAIL.send({
        from: config.from, to: enquiry.email, replyTo: config.ownerEmail,
        subject: client.subject, html: client.html, text: client.text,
        headers: transactionalHeaders,
      });
      return { ok: true, ownerEmailId: ownerResult.messageId, clientEmailId: clientResult.messageId };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Cloudflare email sending failed";
      console.error("Cloudflare project enquiry delivery failed", { enquiryId: enquiry.id, message });
      return { ok: false, reason: "send_failed", message };
    }
  }

  const { data, error } = await resend.batch.send(
    [
      {
        from: config.from,
        to: [config.ownerEmail],
        replyTo: enquiry.email,
        subject: owner.subject,
        html: owner.html,
        text: owner.text,
        headers: transactionalHeaders,
        tags: [
          { name: "category", value: "project-enquiry" },
          { name: "role", value: "owner" },
        ],
      },
      {
        from: config.from,
        to: [enquiry.email],
        replyTo: config.ownerEmail,
        subject: client.subject,
        html: client.html,
        text: client.text,
        headers: transactionalHeaders,
        tags: [
          { name: "category", value: "project-enquiry" },
          { name: "role", value: "client" },
        ],
      },
    ],
    {
      idempotencyKey: `batch-project-enquiry/${enquiry.id}`,
    },
  );

  if (error) {
    console.error("Watermelon project enquiry email rejected", {
      enquiryId: enquiry.id,
      message: error.message,
      name: error.name,
    });

    return {
      ok: false,
      reason: "send_failed",
      message: error.message || "Resend rejected the email batch.",
    };
  }

  const ownerEmailId = data?.data?.[0]?.id;
  const clientEmailId = data?.data?.[1]?.id;

  console.info("Watermelon project enquiry emails sent", {
    enquiryId: enquiry.id,
    ownerEmailId,
    clientEmailId,
  });

  return { ok: true, ownerEmailId, clientEmailId };
}
