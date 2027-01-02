import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = buildMetadata({
  title: "Allergen Information",
  description: `Allergen information for ${site.name} desserts.`,
  path: "/allergens",
});

export default function AllergensPage() {
  return (
    <LegalPage
      title={
        <>
          Allergen <em>information</em>
        </>
      }
    >
      <p>
        Our desserts are handcrafted in a kitchen that handles dairy, eggs, gluten and nuts. Please
        let us know about any allergies or dietary requirements when you enquire, and we&apos;ll
        confirm which flavours are suitable.
      </p>
      <h2>Common allergens across our range</h2>
      <ul>
        <li>
          <strong>Dairy &amp; eggs:</strong> present in all tiramisu and cheesecake flavours
          (mascarpone, cream, egg).
        </li>
        <li>
          <strong>Gluten:</strong> present in tiramisu (savoiardi/ladyfingers) and brownies.
        </li>
        <li>
          <strong>Nuts:</strong> present in Pistachio Kulfi and Kunafa Kulfi. Toppings on other
          items may contain nuts, so please ask.
        </li>
        <li>
          <strong>Vegetarian:</strong> our full range is vegetarian; please ask about specific
          flavours if you require egg-free options.
        </li>
      </ul>
      <p className="text-left">
        For full ingredient lists or to discuss a guest&apos;s specific allergy, contact us at{" "}
        {site.showEmail ? (
          <a href={`mailto:${site.email}`}>{site.email}</a>
        ) : (
          <a href={`tel:${site.phones[0].replace(/\s/g, "")}`}>{site.phones[0]}</a>
        )}{" "}
        before your event.
      </p>
    </LegalPage>
  );
}
