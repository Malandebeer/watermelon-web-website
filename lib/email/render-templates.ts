import { render } from "react-email";
import type { ProjectEnquiry } from "@/lib/project-enquiry";
import {
  ClientConfirmationEmail,
  clientPlainText,
  OwnerNotificationEmail,
  ownerPlainText,
} from "@/lib/email/project-brief-emails";

export async function buildOwnerNotificationEmail(enquiry: ProjectEnquiry) {
  const plan = enquiry.projectType ? ` (${enquiry.projectTypeLabel})` : "";
  const subject = `Message from ${enquiry.name.slice(0, 80)}${plan}`;
  const html = await render(OwnerNotificationEmail({ enquiry }));
  const text = ownerPlainText(enquiry);
  return { subject, html, text };
}

export async function buildClientConfirmationEmail(enquiry: ProjectEnquiry) {
  const subject = "I got your message";
  const html = await render(ClientConfirmationEmail({ enquiry }));
  const text = clientPlainText(enquiry);
  return { subject, html, text };
}
