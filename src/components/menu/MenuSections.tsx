import Link from "next/link";
import { dessertPictures } from "@/content/dessert-pictures";
import { getProductBySlug } from "@/content/products";
import {
  deliveryNote,
  glassTower,
  popsicleCollections,
  recommendedPopsicles,
} from "@/content/menu";
import { MenuList } from "./MenuList";
import { MenuSection } from "./MenuSection";

/** `ownPage`: on the dessert's own page, whose title already gives the name */
type MenuProps = { ownPage?: boolean };

const product = (slug: string) => getProductBySlug(slug)!;

export function TiramisuMenu({ ownPage }: MenuProps) {
  return (
    <MenuSection
      id="tiramisu"
      eyebrow="Our signature dessert"
      title={ownPage ? undefined : "Tiramisu"}
      lead="Made with the finest ingredients for an unforgettable taste."
      // The frame is wide here, so on bigger screens it moves down to the tiramisu itself
      picture={{
        ...dessertPictures.tiramisu,
        fit: "object-cover object-[25%_42%] md:object-[25%_67%]",
      }}
    >
      <MenuList className="mx-auto max-w-[720px]" items={product("tiramisu").flavours} />
    </MenuSection>
  );
}

export function CheesecakeMenu({ ownPage }: MenuProps) {
  return (
    <MenuSection
      id="cheesecake"
      tone="dark"
      eyebrow="Creamy and balanced"
      title={ownPage ? undefined : "Cheesecake"}
      lead="Deliciously creamy, perfectly balanced and made with the finest ingredients."
      picture={dessertPictures.cheesecake}
    >
      <MenuList className="mx-auto max-w-[720px]" items={product("cheesecake").flavours} />
    </MenuSection>
  );
}

export function BrownieMenu({ ownPage }: MenuProps) {
  return (
    <MenuSection
      id="brownies-and-strawberry"
      eyebrow="Rich, fudgy and fresh"
      title={
        ownPage ? undefined : (
          <>
            Brownies <em>&amp;</em> Strawberry
          </>
        )
      }
      lead="Fudgy brownie pieces and fresh strawberry chunks, with your choice of chocolate or caramel dip."
      picture={dessertPictures.brownies}
    >
      <MenuList
        className="mx-auto max-w-[720px]"
        items={product("brownies-and-strawberry").flavours}
      />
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
        <MenuList
          compact
          items={kulfi}
          className="mx-auto max-w-[720px] sm:grid sm:grid-cols-2 sm:gap-x-12"
        />
      </MenuSection>

      <MenuSection
        id="popsicles"
        eyebrow="100% natural ingredients"
        title="Popsicles"
        lead="Four collections of vibrant, refreshing flavours."
        picture={dessertPictures.popsicles}
      >
        <div className="mx-auto grid max-w-[860px] gap-x-14 gap-y-12 md:grid-cols-2">
          {popsicleCollections.map((collection) => (
            <div key={collection.name}>
              <h3 className="text-2xl leading-tight">{collection.name}</h3>
              <p className="text-cocoa mt-1 mb-4 text-lg italic">{collection.tagline}</p>
              <MenuList
                compact
                items={collection.flavours.map((name) => ({
                  name,
                  note: notes.get(name),
                  recommended: recommendedPopsicles.includes(name),
                }))}
              />
            </div>
          ))}
        </div>
      </MenuSection>
    </>
  );
}

export function GlassTowerMenu({ ownPage }: MenuProps) {
  return (
    <MenuSection
      id="tiramisu-glass-tower"
      tone="dark"
      eyebrow={`${glassTower.glasses} martini glasses`}
      title={
        ownPage ? undefined : (
          <>
            Tiramisu <em>Glass Tower</em>
          </>
        )
      }
      lead="A centrepiece for weddings and engagements, layered in martini glasses and built into a tiered tower."
      picture={dessertPictures.glassTower}
      upright
    >
      <MenuList
        compact
        items={glassTower.includes.map((name) => ({ name }))}
        className="mx-auto max-w-[520px]"
      />
    </MenuSection>
  );
}

/** Used on the menu page and on each dessert's own page. */
export const menuSections: Record<string, (props: MenuProps) => React.JSX.Element> = {
  tiramisu: TiramisuMenu,
  cheesecake: CheesecakeMenu,
  "brownies-and-strawberry": BrownieMenu,
  "kulfi-and-popsicles": KulfiAndPopsicleMenu,
  "tiramisu-glass-tower": GlassTowerMenu,
};

export function DeliveryNote() {
  return (
    <p className="mx-auto max-w-[44ch] text-lg">
      {deliveryNote}{" "}
      <Link href="/terms" className="text-current! underline">
        Terms apply
      </Link>
      .
    </p>
  );
}
