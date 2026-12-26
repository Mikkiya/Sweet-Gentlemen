import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { terms } from "@/content/terms";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Booking terms for ${site.name} dessert catering.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title={
        <>
          Terms <em>&amp;</em> Conditions
        </>
      }
    >
      {terms.map((term, index) => (
        <section key={term.title}>
          <h2>
            {index + 1}. {term.title}
          </h2>
          <ul className="text-cocoa">
            {term.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}
    </LegalPage>
  );
}
