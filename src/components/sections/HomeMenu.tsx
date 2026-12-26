import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import Link from "next/link";
import { Dot } from "@/components/ui/Dot";
import { productCategories } from "@/content/products";
import photo from "../../../public/images/home/scooping-close.jpg";

/** Home page: the dessert range as a menu list beside one real photograph. */
export function HomeMenu() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
      <Reveal
        as="ul"
        variant="stagger"
        className="order-2 flex flex-col border-t border-[var(--color-line)] lg:order-1 lg:col-span-7"
      >
        {productCategories.map((product) => (
          <li key={product.slug} className="border-b border-[var(--color-line)]">
            <Link
              href={`/menu/${product.slug}`}
              className="group hover:bg-plum/5 active:bg-plum/10 -mx-2 flex min-h-[64px] items-center gap-4 rounded-md px-2 py-3 no-underline transition-colors duration-200"
            >
              <Dot color={product.tint} />
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] leading-tight italic">
                  {product.name}
                </span>
                <span className="text-cocoa text-[length:var(--text-small)] leading-[1.4]">
                  {product.tagline}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </Reveal>
      <Reveal
        variant="photo"
        className="group/photo relative order-1 aspect-[4/3] overflow-hidden rounded-[10px] lg:order-2 lg:col-span-5 lg:aspect-auto"
      >
        <Image
          src={photo}
          alt="Tiramisu being spooned into a cup over the tray"
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover/photo:scale-[1.04]"
        />
      </Reveal>
    </div>
  );
}
