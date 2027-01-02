import { Resend } from "resend";
import type { EnquiryInput } from "@/lib/validation";
import { customDesserts, getPackageBySlug } from "@/content/packages";

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export async function sendEnquiryEmail(data: EnquiryInput) {
  const resend = getResend();
  const customPackage = customDesserts
    .filter(({ slug }) => data.customPackage[slug])
    .map(({ slug, name }) => `- ${name} for ${Number(data.customPackage[slug])} people`)
    .join("\n");
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  if (!resend || !to || !from) {
    // Logged so the details can be recovered, then reported as a failure so the
    // visitor is pointed to WhatsApp instead of being told it was sent.
    console.error("[email] RESEND_API_KEY / ENQUIRY_TO_EMAIL / ENQUIRY_FROM_EMAIL not set; enquiry not emailed.", {
      name: data.name,
      phone: data.phone,
      eventType: data.eventType,
      eventDate: data.eventDate,
      customPackage,
    });
    throw new Error("Enquiry email is not configured");
  }

  const subject = `New enquiry: ${data.eventType} on ${data.eventDate}, ${data.name}`;
  const lines = [
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    `Event type: ${data.eventType}`,
    `Event date: ${data.eventDate}`,
    `Guest count: ${data.guestCount}`,
    data.venue ? `Venue / city: ${data.venue}` : null,
    data.packageInterest
      ? `Package interest: ${getPackageBySlug(data.packageInterest)?.name ?? data.packageInterest}`
      : null,
    customPackage ? `Custom package:\n${customPackage}` : null,
    data.message ? `Message:\n${data.message}` : null,
  ].filter(Boolean);

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email || undefined,
    subject,
    text: lines.join("\n\n"),
  });
  if (error) throw new Error(error.message);
}
