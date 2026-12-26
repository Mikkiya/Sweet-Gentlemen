"use server";

import { headers } from "next/headers";
import { enquirySchema } from "@/lib/validation";
import { sendEnquiryEmail } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export async function submitEnquiry(
  _prevState: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const headerList = await headers();
  const ip = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message:
        "You've sent a few enquiries recently. Please try again in a few minutes, or message us on WhatsApp.",
    };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = enquirySchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  // Honeypot caught something — silently pretend success so bots move on.
  if (parsed.data.company) {
    return { status: "success" };
  }

  try {
    await sendEnquiryEmail(parsed.data);
  } catch (error) {
    console.error("[contact] failed to send enquiry email", error);
    return {
      status: "error",
      message: "Something went wrong sending your enquiry. Please message us on WhatsApp instead.",
    };
  }

  return { status: "success" };
}
