import { clsx } from "clsx";
import { PhotoSlot } from "@/components/home/PhotoSlot";
import { Button } from "@/components/ui/Button";
import { packages } from "@/content/packages";

export function PackageList() {
  return (
    <ul className="mx-auto grid max-w-[1040px] gap-6 md:grid-cols-2 lg:grid-cols-3">
      {packages.map((pkg) => (
        <li
          key={pkg.slug}
          id={pkg.slug}
          className="flex scroll-mt-20 flex-col border border-[var(--color-line)] text-center"
        >
          <PhotoSlot
            src={pkg.picture.src}
            alt={pkg.picture.alt}
            className={clsx("aspect-[4/3] w-full", pkg.picture.frame)}
            imageClassName={pkg.picture.fit}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
          <div className="flex flex-1 flex-col items-center gap-3 p-6">
            <h2 className="text-[length:var(--text-h3)] leading-tight">{pkg.name}</h2>
            <p className="label text-cocoa">{pkg.guests}</p>
            <ul className="text-cocoa flex flex-col gap-1">
              {pkg.inclusions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-auto pt-3">
              <Button href={`/contact?package=${pkg.slug}`} className="text-cream!">
                Enquire now
              </Button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
