import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { getProductBySlug, productCategories } from "@/content/products";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { MenuHero } from "@/components/menu/MenuHero";
import { menuSections } from "@/components/menu/MenuSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/components/seo/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return productCategories.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return buildMetadata({
    title: `${product.name} | ${product.tagline}`,
    description: product.description,
    path: `/menu/${product.slug}`,
  });
}

export default async function MenuDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const Section = menuSections[slug];
  if (!product || !Section) notFound();

  return (
    <>
      <HomeHeader />
      <main id="main">
        {/* For search results only; nothing shows on the page */}
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Menu", path: "/menu" },
            { name: product.name, path: `/menu/${product.slug}` },
          ])}
        />
        <MenuHero title={product.name} />
        <Section ownPage />
        <HomeContact />
      </main>
      <HomeFooter />
    </>
  );
}
