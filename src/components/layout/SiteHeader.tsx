import Link from "next/link";
import { navLinks, type NavKey } from "@/content/nav";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { MobileMenuToggle } from "./MobileMenu";

export function SiteHeader({ active, dark = false }: { active?: NavKey; dark?: boolean }) {
  const tone = dark
    ? { bg: "bg-black/92", border: "border-[var(--color-line-dark)]", text: "text-cream" }
    : { bg: "bg-blush/96", border: "border-[var(--color-line)]", text: "text-plum" };

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-md ${tone.bg} ${tone.border} ${tone.text}`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:h-20 lg:px-10 xl:px-[120px]">
        <Logo variant="compact" tone={dark ? "light" : "ink"} className="lg:hidden" />
        <Logo variant="full" tone={dark ? "light" : "ink"} className="hidden lg:flex" />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              aria-current={active === link.key ? "page" : undefined}
              className={`label border-b pt-2 pb-1.5 no-underline ${
                active === link.key ? "border-current" : "border-transparent"
              } hover:text-cocoa`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button href="/contact" size="md" className="max-lg:hidden">
          Book the cart
        </Button>

        <MobileMenuToggle dark={dark} />
      </div>
    </header>
  );
}
