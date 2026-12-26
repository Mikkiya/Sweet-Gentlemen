import Link from "next/link";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { MenuHero } from "@/components/menu/MenuHero";
import { Button } from "@/components/ui/Button";
import { navLinks } from "@/content/nav";

export default function NotFound() {
  return (
    <>
      <HomeHeader />
      <main id="main">
        <MenuHero
          title={
            <>
              That page has <em>wandered off</em>
            </>
          }
        >
          <p className="opacity-75">Perhaps it&apos;s gone looking for cocoa.</p>
        </MenuHero>

        <section className="text-plum bg-white px-5 py-16 text-center sm:px-8 lg:py-28">
          <p className="eyebrow">Error 404</p>
          <p className="mx-auto mt-4 max-w-[34ch] text-[length:var(--text-lead)]">
            Let&apos;s get you back to something sweet.
          </p>
          <Button href="/" size="lg" className="text-cream! mt-8">
            Back to home
          </Button>

          <nav aria-label="Pages" className="mx-auto mt-12 max-w-[560px]">
            <ul className="flex flex-wrap justify-center gap-x-6">
              {navLinks
                .filter((link) => link.key !== "HOME")
                .map((link) => (
                  <li key={link.key}>
                    <Link href={link.href} className="label inline-block py-3 no-underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </section>
      </main>
      <HomeFooter />
    </>
  );
}
