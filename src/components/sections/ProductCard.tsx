import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Dot } from "@/components/ui/Dot";
import type { ProductCategory } from "@/content/products";

export function ProductGrid({ products }: { products: ProductCategory[] }) {
  return (
    <div className="flex snap-x gap-5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3 xl:grid-cols-5">
      {products.map((product) => (
        <Link
          key={product.slug}
          href={`/menu/${product.slug}`}
          className="flex w-[70%] shrink-0 snap-start flex-col items-center gap-[18px] text-center no-underline sm:w-auto"
        >
          <ImagePlaceholder
            ratio="4/5"
            label={product.imageAlt}
            className="w-full rounded-[10px]"
          />
          <Dot color={product.tint} />
          <h3 className="font-[family-name:var(--font-display)] text-[19px] leading-none italic">
            {product.name}
          </h3>
          <p className="text-cocoa max-w-[210px] text-[14px] leading-[1.5]">{product.tagline}</p>
        </Link>
      ))}
    </div>
  );
}
