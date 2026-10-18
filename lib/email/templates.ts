import { render } from "react-email";
import type { ProjectEnquiry } from "@/lib/project-enquiry";
import {
  ClientConfirmationEmail,
  clientPlainText,
  OwnerNotificationEmail,
  ownerPlainText,
} from "@/lib/email/project-brief-emails";

export async function buildOwnerNotificationEmail(enquiry: ProjectEnquiry) {
  const subject = `New brief: ${enquiry.projectTypeLabel} from ${enquiry.name.slice(0, 80)}`;
  const html = await render(OwnerNotificationEmail({ enquiry }));
  const text = ownerPlainText(enquiry);
  return { subject, html, text };
}

export async function buildClientConfirmationEmail(enquiry: ProjectEnquiry) {
  const subject = "Thanks, your project brief is in";
  const html = await render(ClientConfirmationEmail({ enquiry }));
  const text = clientPlainText(enquiry);
  return { subject, html, text };
}
