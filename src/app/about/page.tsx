import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { AboutFounder } from "@/components/about/AboutFounder";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutKitchen } from "@/components/about/AboutKitchen";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutTeam } from "@/components/about/AboutTeam";
import { AboutValues } from "@/components/about/AboutValues";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { HomePromise } from "@/components/home/HomePromise";

export const metadata: Metadata = buildMetadata({
  title: `About ${site.name} | Our Story`,
  description:
    "Sweet Gentlemen brings refined presentation, handcrafted desserts and warm service to celebrations across Colombo and Sri Lanka.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <HomeHeader />
      <main id="main">
        <AboutHero />
        <AboutStory />
        <AboutValues />
        <AboutKitchen />
        <AboutFounder />
        <AboutTeam />
        <HomePromise />
        <HomeContact />
      </main>
      <HomeFooter />
    </>
  );
}
