import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import type { Package } from "@/content/packages";

export function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-[var(--color-line)] p-6 lg:p-8">
      <h3 className="text-[length:var(--text-h3)]">{pkg.name}</h3>
      <div className="label flex flex-wrap gap-x-4 gap-y-1">
        <span>{pkg.guests}</span>
      </div>
      <Divider />
      <ul className="flex flex-col gap-1.5 text-[length:var(--text-small)]">
        {pkg.inclusions.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Button className="mt-auto" href={`/contact?package=${pkg.slug}`} variant="outline" fullWidth>
        Enquire
      </Button>
    </div>
  );
}
