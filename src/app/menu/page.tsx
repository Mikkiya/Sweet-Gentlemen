import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { productCategories } from "@/content/products";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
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
        >
          <nav aria-label="Desserts" className="max-w-[560px]">
            <ul className="flex flex-wrap justify-center gap-x-5">
              {jumpLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="label inline-block py-3 text-white! no-underline opacity-80 hover:opacity-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </MenuHero>
        {productCategories.map((product) => {
          const Section = menuSections[product.slug]!;
          return <Section key={product.slug} />;
        })}
        <div className="text-plum bg-white px-5 pb-10 text-center">
          <DeliveryNote />
        </div>
        <HomeContact />
      </main>
      <HomeFooter />
    </>
  );
}
