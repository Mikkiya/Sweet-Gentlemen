"use client";

import {
  startTransition,
  useActionState,
  useState,
  type FormEvent,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/app/contact/actions";
import {
  customPackageField,
  digitsOnly,
  eventTypeOptions,
  mobileDigits,
  parseEnquiry,
  sriLankanDate,
  type FieldErrors,
} from "@/lib/validation";
import { customDesserts, packages } from "@/content/packages";
import { site, whatsappLink } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { CityInput } from "@/components/sections/CityInput";

const initialState: EnquiryState = { status: "idle" };

const fieldClasses =
  "w-full min-w-0 rounded-md border border-[var(--color-line)] bg-white px-4 py-2.5 text-[16px] text-plum outline-none focus-visible:ring-2 focus-visible:ring-kraft aria-invalid:border-[#F4B4AB] aria-invalid:ring-2 aria-invalid:ring-[#F4B4AB]";
/** The browser's own arrow sits hard against the edge */
const selectClasses = `${fieldClasses} select-arrow`;
const labelClasses = "label mb-2 block text-white";

/** Drops characters that don't belong as they're typed, pasted or autofilled. */
const keepOnly = (clean: (value: string) => string) => (event: FormEvent<HTMLInputElement>) => {
  const input = event.currentTarget;
  const cleaned = clean(input.value);
  if (cleaned !== input.value) input.value = cleaned;
};

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const packageInterest = searchParams.get("package") ?? "";
  const cupNames = searchParams.get("names")?.slice(0, 60) ?? "";
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);

  // The message sits above a long form, so bring it to whoever pressed the button below
  const alertRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (state.status === "error") alertRef.current?.focus();
  }, [state]);

  // Null until the browser has checked something; the server's answer shows until then.
  const [checkedErrors, setCheckedErrors] = useState<FieldErrors | null>(null);
  const errors = checkedErrors ?? state.fieldErrors ?? {};

  // Submitting this way stops React clearing what was typed when a field needs fixing.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const { fieldErrors } = parseEnquiry(data);
    setCheckedErrors(fieldErrors);
    if (fieldErrors) {
      const firstInvalid = Array.from(form.elements).find(
        (element) => (element.getAttribute("name") ?? "") in fieldErrors,
      );
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }
    startTransition(() => formAction(data));
  };

  // Checks one field: when leaving it filled in, or while correcting a mistake.
  const recheck = (event: FormEvent<HTMLFormElement>) => {
    const { name, value } = event.target as HTMLInputElement;
    if (!name || (!errors[name] && (event.type !== "blur" || !value))) return;
    const error = parseEnquiry(new FormData(event.currentTarget)).fieldErrors?.[name];
    if (error === errors[name]) return;
    const next = { ...errors };
    if (error) next[name] = error;
    else delete next[name];
    setCheckedErrors(next);
  };

  /** Shared attributes that tie an input to its label and error message. */
  const control = (name: string) => ({
    id: name,
    name,
    className: fieldClasses,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  if (state.status === "success") {
    return (
      <div className="flex flex-col gap-5 text-center" role="status">
        <h3 className="text-[length:var(--text-h3)]">Thank you, your enquiry is in.</h3>
        <p>We&apos;ll reply within a day to confirm availability and talk through your flavours.</p>
        <p className="opacity-85">
          Prefer WhatsApp? Continue the chat →{" "}
          <a
            href={whatsappLink(
              "Hi Sweet Gentlemen! I just sent an enquiry through your website and wanted to follow up.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white! underline"
          >
            Message us
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={onSubmit}
      onBlur={recheck}
      onChange={recheck}
      noValidate
      className="flex flex-col gap-6"
    >
      {state.status === "error" && state.message && !Object.keys(checkedErrors ?? {}).length && (
        <p
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="text-plum scroll-mt-28 rounded-md bg-rose-200 px-4 py-3"
        >
          {state.message}
          {!state.fieldErrors && (
            <>
              {" "}
              <a
                href={whatsappLink("Hi Sweet Gentlemen, I'd like to check availability.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-plum! underline"
              >
                Open WhatsApp
              </a>
            </>
          )}
        </p>
      )}

      {/* Honeypot — hidden from real visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Your name" name="name" error={errors.name} required>
          <input {...control("name")} type="text" autoComplete="name" required />
        </Field>
        <Field label="Mobile / WhatsApp" name="phone" error={errors.phone} required>
          <input
            {...control("phone")}
            type="tel"
            autoComplete="tel"
            inputMode="numeric"
            placeholder="e.g. 0771234567"
            onInput={keepOnly(mobileDigits)}
            required
          />
        </Field>
      </div>

      <Field label="Email (optional)" name="email" error={errors.email}>
        <input {...control("email")} type="email" autoComplete="email" />
      </Field>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Event type" name="eventType" error={errors.eventType} required>
          <select {...control("eventType")} className={selectClasses} required defaultValue="">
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
        <Field label="Event date" name="eventDate" error={errors.eventDate} required>
          <input {...control("eventDate")} type="date" min={sriLankanDate()} required />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Guest count" name="guestCount" error={errors.guestCount} required>
          <input
            {...control("guestCount")}
            type="text"
            inputMode="numeric"
            placeholder="e.g. 120"
            onInput={keepOnly(digitsOnly)}
            required
          />
        </Field>
        <Field label="Venue / city" name="venue" error={errors.venue}>
          <CityInput {...control("venue")} placeholder="e.g. Negombo" />
        </Field>
      </div>

      {packages.length > 0 && (
        <Field
          label="Package interest (optional)"
          name="packageInterest"
          error={errors.packageInterest}
        >
          <select
            {...control("packageInterest")}
            className={selectClasses}
            defaultValue={packageInterest}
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

      <fieldset>
        <legend className={labelClasses}>Customise your package (optional)</legend>
        <p className="mb-4 text-left text-[16px] opacity-85">
          Mix desserts to suit your event. Tell us how many people each one is for, and leave the
          rest blank.
        </p>
        <ul className="divide-y divide-[var(--color-line-dark)] border-y border-[var(--color-line-dark)]">
          {customDesserts.map(({ slug, name }) => {
            const field = customPackageField(slug);
            return (
              <li key={slug} className="py-3">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor={field} className="text-left text-[17px]">
                    {name}
                    <span className="sr-only">, number of people</span>
                  </label>
                  <div className="flex shrink-0 items-center gap-3">
                    <input
                      {...control(field)}
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="0"
                      onInput={keepOnly(digitsOnly)}
                      className={`${fieldClasses} max-w-24 text-right`}
                    />
                    <span aria-hidden="true" className="text-[16px] opacity-85">
                      people
                    </span>
                  </div>
                </div>
                <FieldError name={field} error={errors[field]} />
              </li>
            );
          })}
        </ul>
      </fieldset>

      <Field label="Tell us about your event (optional)" name="message" error={errors.message}>
        <textarea
          {...control("message")}
          rows={4}
          defaultValue={cupNames ? `Names for the cups: ${cupNames}\n\n` : undefined}
        />
      </Field>

      <label className="flex items-start gap-3 text-[16px]">
        <input
          type="checkbox"
          name="consent"
          required
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? "consent-error" : undefined}
          className="mt-1"
        />
        <span>
          I&apos;m happy for {site.name} to contact me about this enquiry.
          {errors.consent && (
            <span id="consent-error" role="alert" className="mt-1 block text-[15px] text-[#F4B4AB]">
              {errors.consent}
            </span>
          )}
        </span>
      </label>

      <Button
        type="submit"
        variant="light"
        size="lg"
        disabled={pending}
        className="disabled:opacity-60"
      >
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
      <FieldError name={name} error={error} />
    </div>
  );
}

function FieldError({ name, error }: { name: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${name}-error`} className="mt-2 text-left text-[15px] text-[#F4B4AB]" role="alert">
      {error}
    </p>
  );
}
