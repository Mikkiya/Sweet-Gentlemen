import type { FAQ } from "@/content/faqs";

/** Questions that open in place, between hairlines. */
export function FaqList({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="mx-auto max-w-[720px] border-t border-[var(--color-line)]">
      {faqs.map((faq) => (
        <details key={faq.question} className="border-b border-[var(--color-line)]">
          <summary className="cursor-pointer py-4">{faq.question}</summary>
          <p className="text-cocoa pb-4">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
