import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { dessertButlerService } from "@/content/packages";
import { packagesFaqs } from "@/content/faqs";
import { FaqList } from "@/components/home/FaqList";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { ScrollScene } from "@/components/home/ScrollScene";
import { SectionIntro } from "@/components/home/SectionIntro";
import { DeliveryNote } from "@/components/menu/MenuSections";
import { MenuHero } from "@/components/menu/MenuHero";
import { PackageList } from "@/components/packages/PackageList";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema, serviceSchema } from "@/components/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: "Dessert Packages",
  description:
    "Sweet Gentlemen dessert packages for weddings and events: tiramisu, cheesecake, brownies and strawberry, kulfi, popsicles and the Tiramisu Glass Tower.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <HomeHeader />
      <main id="main">
        <JsonLd
          data={serviceSchema({
            name: "Dessert Packages",
            description: site.description,
            path: "/packages",
          })}
        />
        <JsonLd data={faqSchema(packagesFaqs)} />

        <MenuHero
          title={
            <>
              Our <em>packages</em>
            </>
          }
        />

        <section className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-24">
          <PackageList />
          <div className="mt-8 text-center">
            <DeliveryNote />
          </div>
        </section>

        <section className="bg-plum px-5 py-16 text-white sm:px-8 lg:py-28">
          <SectionIntro eyebrow={dessertButlerService.tagline} title={dessertButlerService.title}>
            {dessertButlerService.description}
          </SectionIntro>
          <ScrollScene
            as="ul"
            from={0.85}
            to={0.35}
            className="candles mx-auto flex max-w-[520px] flex-col text-center"
          >
            {dessertButlerService.features.map((feature, index) => (
              <li
                key={feature}
                style={{ "--i": index } as React.CSSProperties}
                className="border-t border-[var(--color-line-dark)] py-3"
              >
                {feature}
              </li>
            ))}
          </ScrollScene>
        </section>

        <section className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-28">
          <SectionIntro
            eyebrow="Questions"
            title={
              <>
                Good to <em>know</em>
              </>
            }
          />
          <FaqList faqs={packagesFaqs} />
        </section>

        <HomeContact />
      </main>
      <HomeFooter />
    </>
  );
}
