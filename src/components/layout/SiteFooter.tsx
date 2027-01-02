import Link from "next/link";
import { site } from "@/content/site";
import { Text } from "@/components/ui/Text";
import { Divider } from "@/components/ui/Divider";
import { IconInstagram } from "@/components/icons";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-blush text-plum px-5 pt-12 pb-8 sm:px-10 lg:px-16 lg:pt-16 xl:px-[120px]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-8">
        <div className="col-span-2 flex flex-col items-start gap-5 sm:col-span-1">
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-[family-name:var(--font-display)] text-[38px] leading-[0.9] italic">
              Sweet
            </span>
            <span className="label flex items-center gap-2.5 text-[10px] tracking-[0.44em]">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              <span className="-mr-[0.44em]">Gentlemen</span>
              <span className="h-px w-6 bg-current" aria-hidden="true" />
            </span>
          </div>
          <Text size="small" muted className="max-w-[260px]">
            Handcrafted Italian-style tiramisu, cheesecake and desserts, served by cart or tray at
            celebrations of every size.
          </Text>
          <div className="flex gap-3">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="border-plum flex h-11 w-11 items-center justify-center rounded-full border"
            >
              <IconInstagram />
            </a>
          </div>
        </div>

        <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
          <span className="label">Contact</span>
          <div className="flex flex-col gap-2 text-[15px] leading-[1.5]">
            {site.showEmail && (
              <a href={`mailto:${site.email}`} className="no-underline">
                {site.email}
              </a>
            )}
            {site.phones.map((phone) => (
              <span key={phone}>{phone}</span>
            ))}
            <span className="text-cocoa">Mon–Sat, 9am–7pm</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="label">Service Areas</span>
          <div className="flex flex-col gap-2 text-[15px] leading-[1.5]">
            {site.serviceAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
            <span className="text-cocoa italic">Further afield on request</span>
          </div>
        </div>

        <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
          <span className="label">The Sweet Letter</span>
          <Text size="small" muted>
            New flavours and open dates, a few times a year.
          </Text>
          <form className="border-plum flex items-end gap-4 border-b pb-2.5">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="Your email address"
              className="text-cocoa placeholder:text-cocoa min-w-0 flex-1 bg-transparent font-[family-name:var(--font-body)] text-[16px] italic outline-none"
            />
            <button type="submit" className="label no-underline">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <Divider className="my-8 lg:my-10" />

      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="micro text-cocoa">
          © {year} {site.name.toUpperCase()}
        </span>
        <div className="micro text-cocoa flex gap-6 sm:gap-8">
          <Link href="/privacy" className="no-underline">
            Privacy
          </Link>
          <Link href="/terms" className="no-underline">
            Terms
          </Link>
          <Link href="/allergens" className="no-underline">
            Allergens
          </Link>
        </div>
      </div>
    </footer>
  );
}
