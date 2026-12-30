import { clsx } from "clsx";
import type { FAQ } from "@/content/faqs";

/** Questions that open in place, between hairlines. `tone` is the ground it sits on. */
export function FaqList({ faqs, tone = "light" }: { faqs: FAQ[]; tone?: "light" | "dark" }) {
  const line = tone === "dark" ? "border-[var(--color-line-dark)]" : "border-[var(--color-line)]";
  return (
    <div className={clsx("mx-auto max-w-[720px] border-t", line)}>
      {faqs.map((faq) => (
        <details key={faq.question} className={clsx("border-b", line)}>
          <summary className="ml-5 cursor-pointer list-outside py-4">{faq.question}</summary>
          <p className={clsx("pb-4", tone === "dark" ? "opacity-85" : "text-cocoa")}>
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
