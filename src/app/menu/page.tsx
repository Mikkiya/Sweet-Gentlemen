import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { productCategories } from "@/content/products";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { DessertBar } from "@/components/menu/DessertBar";
import { Drips } from "@/components/menu/Drips";
import { MenuHero } from "@/components/menu/MenuHero";
import { DeliveryNote, menuSections } from "@/components/menu/MenuSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { menuSchema } from "@/components/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: "Dessert Menu",
  description:
    "The Sweet Gentlemen menu: tiramisu, cheesecake, brownies and strawberry, kulfi, popsicles and the Tiramisu Glass Tower.",
  path: "/menu",
});

const jumpLinks = [
  { label: "Tiramisu", id: "tiramisu" },
  { label: "Cheesecake", id: "cheesecake" },
  { label: "Brownies", id: "brownies-and-strawberry" },
  { label: "Kulfi", id: "kulfi-and-popsicles" },
  { label: "Popsicles", id: "popsicles" },
  { label: "Glass Tower", id: "tiramisu-glass-tower" },
];

export default function MenuPage() {
  return (
    <>
      <HomeHeader />
      <main id="main">
        <JsonLd
          data={menuSchema(
            productCategories.map((p) => ({
              name: p.name,
              items: p.flavours.map((f) => ({ name: f.name, description: f.note })),
            })),
          )}
        />
        <MenuHero
          title={
            <>
              Our <em>menu</em>
            </>
          }
        />
        {/* Holds the bar, so it leaves with the last dessert */}
        <div>
          <DessertBar links={jumpLinks} />
          {productCategories.map((product) => {
            const Section = menuSections[product.slug]!;
            return <Section key={product.slug} />;
          })}
        </div>
        <div className="text-plum relative bg-white px-5 pt-28 pb-16 text-center">
          <Drips className="text-plum" />
          <DeliveryNote />
        </div>
        <HomeContact />
      </main>
      <HomeFooter />
    </>
  );
}
