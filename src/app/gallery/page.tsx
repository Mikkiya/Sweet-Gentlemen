import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PhotoGrid } from "@/components/gallery/PhotoGrid";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { MenuHero } from "@/components/menu/MenuHero";

export const metadata: Metadata = buildMetadata({
  title: "Gallery | Weddings and Events",
  description: "Photos of Sweet Gentlemen serving desserts at weddings and events in Sri Lanka.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <HomeHeader />
      <main id="main">
        <MenuHero
          title={
            <>
              Our <em>gallery</em>
            </>
          }
        />
        <section className="bg-white px-3 py-10 sm:px-8 lg:py-20">
          <PhotoGrid />
        </section>
        <HomeContact />
      </main>
      <HomeFooter />
    </>
  );
}
