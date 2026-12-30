import { z } from "zod";
import { customDesserts, packages } from "@/content/packages";

export const eventTypeOptions = [
  "Wedding",
  "Engagement",
  "Birthday or Party",
  "Corporate Event",
  "Private Gathering",
  "Other",
] as const;

const MAX_PEOPLE = 5000;
const MAX_YEARS_AHEAD = 3;

/** Form field name for a dessert in the custom package, e.g. "customPackage.cheesecake". */
export const customPackageField = (slug: string) => `customPackage.${slug}`;

export const digitsOnly = (value: string) => value.replace(/\D/g, "");

/**
 * Tidies a mobile number as it's typed: digits only, 10 at most. A pasted or autofilled
 * +94 77 123 4567 becomes 0771234567.
 */
export const mobileDigits = (value: string) =>
  digitsOnly(value)
    .replace(/^(?:00)?940?/, "0")
    .slice(0, 10);

/** Turns a 10-digit Sri Lankan mobile number into "+94 77 123 4567", or null if it isn't one. */
export function formatSriLankanMobile(value: string): string | null {
  const match = /^0(7[0124-8])(\d{3})(\d{4})$/.exec(value);
  return match ? `+94 ${match[1]} ${match[2]} ${match[3]}` : null;
}

/** Today's date in Sri Lanka as YYYY-MM-DD, optionally some years ahead. */
export function sriLankanDate(yearsAhead = 0): string {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Colombo" });
  return `${Number(today.slice(0, 4)) + yearsAhead}${today.slice(4)}`;
}

const isPeopleCount = (value: string) =>
  /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= MAX_PEOPLE;

const peopleMessage = `Please enter a whole number from 1 to ${MAX_PEOPLE}.`;

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Please keep your name under 100 characters.")
    .regex(/\p{L}/u, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your mobile number.")
    .transform((value, ctx) => {
      const formatted = formatSriLankanMobile(value);
      if (formatted) return formatted;
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please enter a 10-digit Sri Lankan mobile number, e.g. 0771234567.",
      });
      return z.NEVER;
    }),
  email: z
    .string()
    .trim()
    .max(254, "Please enter a valid email address.")
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  eventType: z.enum(eventTypeOptions, {
    errorMap: () => ({ message: "Please choose an event type." }),
  }),
  eventDate: z
    .string()
    .trim()
    .min(1, "Please let us know your event date.")
    .date("Please enter a valid date.")
    .refine((date) => date >= sriLankanDate(), "Please choose a date that hasn't passed.")
    .refine(
      (date) => date <= sriLankanDate(MAX_YEARS_AHEAD),
      `Please choose a date within the next ${MAX_YEARS_AHEAD} years.`,
    ),
  guestCount: z
    .string()
    .trim()
    .min(1, "Please let us know roughly how many guests.")
    .refine(isPeopleCount, peopleMessage),
  venue: z.string().trim().max(200, "Please keep this under 200 characters.").optional(),
  packageInterest: z
    .string()
    .refine(
      (slug) => slug === "" || packages.some((pkg) => pkg.slug === slug),
      "Please choose a package from the list.",
    )
    .optional(),
  // How many people each dessert is for, by dessert slug. Blank means not wanted.
  customPackage: z.record(
    z
      .string()
      .trim()
      .refine((value) => value === "" || isPeopleCount(value), peopleMessage),
  ),
  message: z.string().trim().max(2000, "Please keep this under 2000 characters.").optional(),
  consent: z.literal("on", {
    errorMap: () => ({ message: "Please confirm you're happy for us to contact you." }),
  }),
  // Honeypot: real users never fill this in. Checked in the server action, not here,
  // so that bots get a pretend success instead of an error.
  company: z.string().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type FieldErrors = Record<string, string>;

/** Checks the form. Runs in the browser for quick feedback and again on the server. */
export function parseEnquiry(
  formData: FormData,
): { data: EnquiryInput; fieldErrors: null } | { data: null; fieldErrors: FieldErrors } {
  const customPackage = Object.fromEntries(
    customDesserts.map(({ slug }) => [slug, formData.get(customPackageField(slug)) ?? ""]),
  );
  const parsed = enquirySchema.safeParse({ ...Object.fromEntries(formData), customPackage });
  if (parsed.success) return { data: parsed.data, fieldErrors: null };

  const fieldErrors: FieldErrors = {};
  for (const issue of parsed.error.issues) {
    fieldErrors[issue.path.join(".")] ??= issue.message;
  }
  return { data: null, fieldErrors };
}
