import { z } from "zod";

export const eventTypeOptions = [
  "Wedding",
  "Engagement",
  "Birthday or Party",
  "Corporate Event",
  "Private Gathering",
  "Other",
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20),
  email: z.string().trim().email("Please enter a valid email address.").optional().or(z.literal("")),
  eventType: z.enum(eventTypeOptions, {
    errorMap: () => ({ message: "Please choose an event type." }),
  }),
  eventDate: z.string().trim().min(1, "Please let us know your event date."),
  guestCount: z.string().trim().min(1, "Please let us know roughly how many guests."),
  venue: z.string().trim().max(200).optional().or(z.literal("")),
  packageInterest: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  consent: z.literal("on", {
    errorMap: () => ({ message: "Please confirm you're happy for us to contact you." }),
  }),
  // Honeypot — real users never fill this in.
  company: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
