import type { ReactNode } from "react";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { MenuHero } from "@/components/menu/MenuHero";

/** Shared layout for the privacy, allergen and terms pages. */
export function LegalPage({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <>
      <HomeHeader />
      <main id="main">
        <MenuHero title={title} />
        <section className="text-plum bg-white px-5 py-12 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-[720px] [&_a]:underline [&_h2]:mt-8 [&_h2]:border-t [&_h2]:border-[var(--color-line)] [&_h2]:pt-8 [&_h2]:text-[length:var(--text-h3)] [&_h2]:leading-tight [&_li]:mb-2 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&>p:first-child]:mt-0">
            {children}
          </div>
        </section>
        <HomeContact />
      </main>
      <HomeFooter />
    </>
  );
}
