import Link from "next/link";
import { dessertPictures } from "@/content/dessert-pictures";
import { getProductBySlug } from "@/content/products";
import {
  deliveryNote,
  glassTower,
  popsicleCollections,
  recommendedPopsicles,
} from "@/content/menu";
import { Flavours, MenuSection } from "./MenuSection";

const product = (slug: string) => getProductBySlug(slug)!;

export function TiramisuMenu() {
  return (
    <MenuSection
      id="tiramisu"
      eyebrow="Our signature dessert"
      title="Tiramisu"
      lead="Made with the finest ingredients for an unforgettable taste."
      // The frame is wide here, so on bigger screens it moves down to the tiramisu itself
      picture={{
        ...dessertPictures.tiramisu,
        fit: "object-cover object-[25%_42%] md:object-[25%_67%]",
      }}
    >
      <Flavours items={product("tiramisu").flavours} />
    </MenuSection>
  );
}

export function CheesecakeMenu() {
  return (
    <MenuSection
      id="cheesecake"
      tone="dark"
      eyebrow="Creamy and balanced"
      title="Cheesecake"
      lead="Deliciously creamy, perfectly balanced and made with the finest ingredients."
      picture={dessertPictures.cheesecake}
    >
      <Flavours items={product("cheesecake").flavours} />
    </MenuSection>
  );
}

export function BrownieMenu() {
  return (
    <MenuSection
      id="brownies-and-strawberry"
      eyebrow="Rich, fudgy and fresh"
      title={
        <>
          Brownies <em>&amp;</em> Strawberry
        </>
      }
      lead="Fudgy brownie pieces and fresh strawberry chunks, with your choice of chocolate or caramel dip."
      picture={dessertPictures.brownies}
    >
      <Flavours items={product("brownies-and-strawberry").flavours} />
    </MenuSection>
  );
}

export function KulfiAndPopsicleMenu() {
  const kulfi = product("kulfi-and-popsicles").flavours.filter((f) => f.name.includes("Kulfi"));
  const notes = new Map(product("kulfi-and-popsicles").flavours.map((f) => [f.name, f.note]));

  return (
    <>
      <MenuSection
        id="kulfi-and-popsicles"
        tone="dark"
        eyebrow="100% natural ingredients"
        title="Kulfi"
        lead="Rich, creamy kulfi in seven flavours."
        picture={dessertPictures.kulfi}
      >
        <ul className="mx-auto mb-10 grid max-w-[520px] grid-cols-2 gap-x-4 gap-y-3 text-center">
          {kulfi.map((item) => (
            <li key={item.name} className="last:col-span-2">
              {item.name}
            </li>
          ))}
        </ul>
      </MenuSection>

      <MenuSection
        id="popsicles"
        eyebrow="100% natural ingredients"
        title="Popsicles"
        lead="Four collections of vibrant, refreshing flavours."
        picture={dessertPictures.popsicles}
      >
        <div className="mx-auto mb-10 grid max-w-[720px] gap-8 text-center sm:grid-cols-2">
          {popsicleCollections.map((collection) => (
            <div key={collection.name}>
              <h3 className="text-[length:var(--text-h3)] leading-tight">{collection.name}</h3>
              <p className="text-cocoa mt-1 italic">{collection.tagline}</p>
              <ul className="mt-3 flex flex-col gap-1.5">
                {collection.flavours.map((name) => (
                  <li key={name}>
                    {name}
                    {notes.get(name) && <span className="text-cocoa"> · {notes.get(name)}</span>}
                    {recommendedPopsicles.includes(name) && (
                      <span className="micro ml-2 whitespace-nowrap">★ Recommended</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </MenuSection>
    </>
  );
}

export function GlassTowerMenu() {
  return (
    <MenuSection
      id="tiramisu-glass-tower"
      tone="dark"
      eyebrow={`${glassTower.glasses} martini glasses`}
      title={
        <>
          Tiramisu <em>Glass Tower</em>
        </>
      }
      lead="A centrepiece for weddings and engagements, layered in martini glasses and built into a tiered tower."
      picture={{ alt: product("tiramisu-glass-tower").imageAlt }}
    >
      <ul className="mx-auto flex max-w-[520px] flex-col gap-2 text-center">
        {glassTower.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </MenuSection>
  );
}

/** Used on the menu page and on each dessert's own page. */
export const menuSections: Record<string, () => React.JSX.Element> = {
  tiramisu: TiramisuMenu,
  cheesecake: CheesecakeMenu,
  "brownies-and-strawberry": BrownieMenu,
  "kulfi-and-popsicles": KulfiAndPopsicleMenu,
  "tiramisu-glass-tower": GlassTowerMenu,
};

export function DeliveryNote() {
  return (
    <p className="mx-auto max-w-[44ch] text-[15px] italic opacity-85">
      {deliveryNote}{" "}
      <Link href="/terms" className="text-current! underline">
        Terms apply
      </Link>
      .
    </p>
  );
}
