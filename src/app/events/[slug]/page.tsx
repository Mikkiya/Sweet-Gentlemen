import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { getEventBySlug, eventTypes } from "@/content/events";
import { generalFaqs } from "@/content/faqs";
import { productCategories } from "@/content/products";
import { FaqList } from "@/components/home/FaqList";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { HomePackages } from "@/components/home/HomePackages";
import { PhotoSlot } from "@/components/home/PhotoSlot";
import { ScrollScene } from "@/components/home/ScrollScene";
import { SectionIntro } from "@/components/home/SectionIntro";
import { MenuHero } from "@/components/menu/MenuHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/seo/schema";
import { Button } from "@/components/ui/Button";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return eventTypes.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return {};

  return buildMetadata({
    title: `${event.name} Dessert Catering | Sweet Gentlemen`,
    description: event.intro,
    path: `/events/${event.slug}`,
  });
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  return (
    <>
      <HomeHeader />
      <main id="main">
        <JsonLd
          data={serviceSchema({
            name: `${event.name} Dessert Catering`,
            description: event.intro,
            path: `/events/${event.slug}`,
          })}
        />
        <JsonLd data={faqSchema(generalFaqs)} />
        {/* For search results only; nothing shows on the page */}
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: event.name, path: `/events/${event.slug}` },
          ])}
        />

        <MenuHero title={event.heroHeadline}>
          <p className="eyebrow">{event.name}</p>
        </MenuHero>

        <section className="text-plum bg-white px-5 py-12 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-[1040px]">
            <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
              <PhotoSlot
                src={event.image}
                alt={event.imageAlt}
                className="aspect-[4/5] w-full"
                sizes="(min-width: 768px) 50vw, 100vw"
                priority
              />
              <div className="flex flex-col items-start gap-6">
                <p className="text-[length:var(--text-lead)]">{event.intro}</p>
                <Button
                  href={`/contact?eventType=${encodeURIComponent(event.name)}`}
                  size="lg"
                  className="text-cream!"
                >
                  Check availability
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-plum px-5 py-16 text-white sm:px-8 lg:py-28">
          <SectionIntro
            eyebrow="The Sweet Collection"
            title={
              <>
                Desserts for your <em>celebration</em>
              </>
            }
          />
          <ScrollScene
            as="ul"
            from={0.85}
            to={0.35}
            className="candles mx-auto max-w-[720px] border-t border-[var(--color-line-dark)]"
          >
            {productCategories.map((product, index) => (
              <li
                key={product.slug}
                style={{ "--i": index } as React.CSSProperties}
                className="border-b border-[var(--color-line-dark)]"
              >
                <Link
                  href={`/menu/${product.slug}`}
                  className="flex items-center justify-between gap-4 py-5 no-underline"
                >
                  <span className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] leading-tight">
                    {product.name}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ScrollScene>
        </section>

        <HomePackages />

        <section className="text-plum border-t border-[var(--color-line)] bg-white px-5 py-16 sm:px-8 lg:py-28">
          <SectionIntro
            eyebrow="Questions"
            title={
              <>
                Good to <em>know</em>
              </>
            }
          />
          <FaqList faqs={generalFaqs} />
        </section>

        <HomeContact />
      </main>
      <HomeFooter />
    </>
  );
}
