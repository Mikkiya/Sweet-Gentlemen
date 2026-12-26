import type { FAQ } from "@/content/faqs";
import { IconPlus } from "@/components/icons";

export function FAQList({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-0 lg:grid-cols-2">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group border-b border-[var(--color-line)] py-5 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[length:var(--text-small)] font-medium">
            {faq.question}
            <IconPlus className="shrink-0 transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="text-cocoa mt-3">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
