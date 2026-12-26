"use client";

import { startTransition, useActionState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/app/contact/actions";
import { eventTypeOptions } from "@/lib/validation";
import { packages } from "@/content/packages";
import { site, whatsappLink } from "@/content/site";
import { Button } from "@/components/ui/Button";

const initialState: EnquiryState = { status: "idle" };

const fieldClasses =
  "w-full rounded-md border border-[var(--color-line)] bg-white px-4 py-2.5 text-[16px] text-plum outline-none focus-visible:border-plum";
const labelClasses = "label mb-2 block text-cocoa";

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const packageInterest = searchParams.get("package") ?? "";
  const cupNames = searchParams.get("names")?.slice(0, 60) ?? "";
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);

  // Submitting this way stops React clearing what was typed when a field needs fixing.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  };

  if (state.status === "success") {
    return (
      <div className="flex flex-col gap-5 text-center" role="status">
        <h3 className="text-[length:var(--text-h3)]">Thank you, your enquiry is in.</h3>
        <p>We&apos;ll reply within a day to confirm availability and talk through your flavours.</p>
        <p className="text-cocoa">
          Prefer WhatsApp? Continue the chat →{" "}
          <a
            href={whatsappLink(
              "Hi Sweet Gentlemen! I just sent an enquiry through your website and wanted to follow up.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Message us
          </a>
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      {state.status === "error" && state.message && (
        <p role="alert" className="text-plum rounded-md bg-rose-200 px-4 py-3">
          {state.message}
        </p>
      )}

      {/* Honeypot — hidden from real visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Your name" name="name" error={state.fieldErrors?.name} required>
          <input id="name" name="name" type="text" required className={fieldClasses} />
        </Field>
        <Field label="Phone / WhatsApp" name="phone" error={state.fieldErrors?.phone} required>
          <input id="phone" name="phone" type="tel" required className={fieldClasses} />
        </Field>
      </div>

      <Field label="Email (optional)" name="email" error={state.fieldErrors?.email}>
        <input id="email" name="email" type="email" className={fieldClasses} />
      </Field>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Event type" name="eventType" error={state.fieldErrors?.eventType} required>
          <select id="eventType" name="eventType" required defaultValue="" className={fieldClasses}>
            <option value="" disabled>
              Choose one
            </option>
            {eventTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Event date" name="eventDate" error={state.fieldErrors?.eventDate} required>
          <input id="eventDate" name="eventDate" type="date" required className={fieldClasses} />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Guest count" name="guestCount" error={state.fieldErrors?.guestCount} required>
          <input
            id="guestCount"
            name="guestCount"
            type="text"
            placeholder="e.g. 120"
            required
            className={fieldClasses}
          />
        </Field>
        <Field label="Venue / city" name="venue" error={state.fieldErrors?.venue}>
          <input id="venue" name="venue" type="text" className={fieldClasses} />
        </Field>
      </div>

      {packages.length > 0 && (
        <Field
          label="Package interest (optional)"
          name="packageInterest"
          error={state.fieldErrors?.packageInterest}
        >
          <select
            id="packageInterest"
            name="packageInterest"
            defaultValue={packageInterest}
            className={fieldClasses}
          >
            <option value="">Not sure yet</option>
            {packages.map((pkg) => (
              <option key={pkg.slug} value={pkg.slug}>
                {pkg.name}
              </option>
            ))}
          </select>
        </Field>
      )}

      <Field
        label="Tell us about your event (optional)"
        name="message"
        error={state.fieldErrors?.message}
      >
        <textarea
          id="message"
          name="message"
          rows={4}
          defaultValue={cupNames ? `Names for the cups: ${cupNames}\n\n` : undefined}
          className={fieldClasses}
        />
      </Field>

      <label className="text-cocoa flex items-start gap-3 text-[16px]">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>
          I&apos;m happy for {site.name} to contact me about this enquiry.
          {state.fieldErrors?.consent && (
            <span className="text-plum mt-1 block">{state.fieldErrors.consent}</span>
          )}
        </span>
      </label>

      <Button type="submit" size="lg" disabled={pending} className="disabled:opacity-60">
        {pending ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  required,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClasses}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-[15px] text-[#8A2E2E]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
