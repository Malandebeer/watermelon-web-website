import { render } from "react-email";
import type { ProjectEnquiry } from "@/lib/project-enquiry";
import {
  ClientConfirmationEmail,
  clientPlainText,
  OwnerNotificationEmail,
  ownerPlainText,
} from "@/lib/email/project-brief-emails";

export async function buildOwnerNotificationEmail(enquiry: ProjectEnquiry) {
  const subject = `New project brief from ${enquiry.name.slice(0, 80)}`;
  const html = await render(OwnerNotificationEmail({ enquiry }));
  const text = ownerPlainText(enquiry);
  return { subject, html, text };
}

export async function buildClientConfirmationEmail(enquiry: ProjectEnquiry) {
  const subject = "We received your project brief";
  const html = await render(ClientConfirmationEmail({ enquiry }));
  const text = clientPlainText(enquiry);
  return { subject, html, text };
}
