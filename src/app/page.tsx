import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { HomeHeader } from "@/components/home/HomeHeader";
import { HomeHero } from "@/components/home/HomeHero";
import { LogoIntro } from "@/components/home/LogoIntro";
import { HomeStory } from "@/components/home/HomeStory";
import { HomeMenu } from "@/components/home/HomeMenu";
import { HomePackages } from "@/components/home/HomePackages";
import { HomeOccasions } from "@/components/home/HomeOccasions";
import { HomeGallery } from "@/components/home/HomeGallery";
import { HomeFeedback } from "@/components/home/HomeFeedback";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFooter } from "@/components/home/HomeFooter";
import { SectionEdge, Unfold } from "@/components/home/SectionEdge";

export const metadata: Metadata = buildMetadata({
  title: `${site.name} | Dessert Cart Catering in Colombo, Sri Lanka`,
  description:
    "Handcrafted tiramisu, cheesecake and dessert cart catering for weddings, engagements, birthdays and corporate events across Colombo and Sri Lanka.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <LogoIntro />
      <HomeHeader />
      <main id="main">
        <HomeHero />
        <SectionEdge kind="cream" className="text-white" />
        <HomeStory />
        <SectionEdge kind="drizzle" className="text-cocoa" />
        <HomeMenu />
        <SectionEdge kind="doily" className="text-white" />
        <HomePackages animated />
        <SectionEdge kind="dust" className="text-plum" />
        <HomeOccasions />
        <SectionEdge kind="plate" className="text-white" />
        <HomeGallery />
        <HomeFeedback />
        <Unfold className="bg-white">
          <HomeContact bowTie />
        </Unfold>
      </main>
      <HomeFooter />
    </>
  );
}
