import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Dot } from "@/components/ui/Dot";
import { Button } from "@/components/ui/Button";
import type { ProductCategory } from "@/content/products";

export function MenuCategory({
  product,
  reverse = false,
  tone = "cream",
}: {
  product: ProductCategory;
  reverse?: boolean;
  tone?: "blush" | "cream";
}) {
  return (
    <div
      className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6 ${
        tone === "cream" ? "bg-cream" : "bg-blush"
      } rounded-xl p-6 sm:p-10 lg:p-16`}
    >
      <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
        <ImagePlaceholder ratio="4/5" label={product.imageAlt} className="w-full" />
      </div>
      <div className={`flex flex-col gap-5 lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
        <div className="flex items-center gap-2.5">
          <Dot color={product.tint} />
          <span className="label text-cocoa">{product.tagline}</span>
        </div>
        <h3 className="text-[length:var(--text-h2)] leading-[1.12]">{product.name}</h3>
        <p>{product.description}</p>
        <ul className="flex flex-col gap-2">
          {product.flavours.slice(0, 6).map((flavour) => (
            <li key={flavour.name} className="flex flex-wrap items-baseline gap-2">
              <span className="font-medium">{flavour.name}</span>
              {flavour.note && <span className="text-cocoa text-[16px]">({flavour.note})</span>}
            </li>
          ))}
          {product.flavours.length > 6 && (
            <li className="text-cocoa">+ {product.flavours.length - 6} more flavours</li>
          )}
        </ul>
        <div className="flex flex-wrap gap-2 pt-2">
          {product.perfectFor.map((occasion) => (
            <span
              key={occasion}
              className="micro text-cocoa rounded-full border border-[var(--color-line)] px-3 py-2"
            >
              {occasion}
            </span>
          ))}
        </div>
        <Button href={`/menu/${product.slug}`} variant="outline" className="mt-2 self-start">
          View {product.name} →
        </Button>
      </div>
    </div>
  );
}

export function MenuCategoryHero({ product }: { product: ProductCategory }) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-6">
        <ImagePlaceholder ratio="4/5" label={product.imageAlt} className="w-full" />
      </div>
      <div className="flex flex-col gap-5 lg:col-span-6">
        <p className="text-[length:var(--text-lead)]">{product.description}</p>
        <div>
          <span className="label text-cocoa mb-3 block">Flavours</span>
          <ul className="flex flex-col gap-1.5">
            {product.flavours.map((flavour) => (
              <li key={flavour.name} className="flex flex-wrap items-baseline gap-2">
                <span className="font-medium">{flavour.name}</span>
                {flavour.note && <span className="text-cocoa text-[16px]">({flavour.note})</span>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className="label text-cocoa mb-3 block">Perfect for</span>
          <div className="flex flex-wrap gap-2">
            {product.perfectFor.map((occasion) => (
              <Link
                key={occasion}
                href={`/events/${occasion.toLowerCase().replace(/\s+/g, "-")}`}
                className="micro text-cocoa hover:border-plum hover:text-plum rounded-full border border-[var(--color-line)] px-3 py-2 no-underline"
              >
                {occasion}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
