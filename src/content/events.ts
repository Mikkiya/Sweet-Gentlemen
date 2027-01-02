import type { StaticImageData } from "next/image";
import indoorServer from "../../public/images/home/feedback-background.jpg";
import weddingByWater from "../../public/images/home/gallery-wedding.jpg";
import gardenServer from "../../public/images/home/gentleman-with-tray.jpg";
import labelledCup from "../../public/images/home/labelled-cup-tray.jpg";
import gardenScooping from "../../public/images/home/scooping-tiramisu.jpg";

export type EventType = {
  slug: string;
  name: string;
  /** Browser tab and search result title; the brand name is added after it */
  seoTitle: string;
  shortName: string;
  heroHeadline: string;
  intro: string;
  galleryCategory: string;
  image: StaticImageData;
  imageAlt: string;
};

export const eventTypes: EventType[] = [
  {
    slug: "weddings",
    seoTitle: "Wedding Dessert Catering in Colombo",
    name: "Weddings",
    shortName: "Weddings",
    heroHeadline: "A dessert moment your guests will remember",
    intro:
      "From the cocktail hour to the last dance, Sweet Gentlemen brings a beautifully dressed dessert cart to your wedding in Colombo and beyond. Handcrafted tiramisu and cheesecake served fresh, with a Tiramisu Glass Tower as a centrepiece for larger celebrations.",
    galleryCategory: "WEDDINGS",
    image: weddingByWater,
    imageAlt: "A Sweet Gentlemen server handing dessert to a bride and groom by the water",
  },
  {
    slug: "engagements",
    seoTitle: "Engagement Dessert Catering in Colombo",
    name: "Engagements",
    shortName: "Engagements",
    heroHeadline: "Mark the start of your story, sweetly",
    intro:
      "An intimate engagement deserves a dessert service that feels personal. We serve handcrafted tiramisu and cheesecake with the same care, whether it's a garden gathering or a home celebration.",
    galleryCategory: "ENGAGEMENTS",
    image: labelledCup,
    imageAlt: "A cup labelled with the couple's names, held above trays of tiramisu",
  },
  {
    slug: "birthdays-and-parties",
    seoTitle: "Birthday & Party Dessert Catering in Colombo",
    name: "Birthdays & Parties",
    shortName: "Birthdays & Parties",
    heroHeadline: "Milestone birthdays, served with flair",
    intro:
      "Birthdays, garden parties and family milestones: our cart adapts to the mood, with kulfi and popsicles a particular favourite for daytime and outdoor celebrations.",
    galleryCategory: "PARTIES",
    image: gardenServer,
    imageAlt: "A Sweet Gentlemen server carrying the dessert tray among guests in a garden",
  },
  {
    slug: "corporate-events",
    seoTitle: "Corporate Event Dessert Catering in Colombo",
    name: "Corporate Events",
    shortName: "Corporate Events",
    heroHeadline: "Launches and client evenings, branded to suit",
    intro:
      "Product launches, office parties and client evenings in Colombo: a dessert service that's easy to arrange and memorable for guests, with custom presentation available on request.",
    galleryCategory: "CORPORATE",
    image: indoorServer,
    imageAlt: "A Sweet Gentlemen server filling a cup with tiramisu at an indoor event",
  },
  {
    slug: "private-gatherings",
    seoTitle: "Dessert Catering for Private Gatherings in Colombo",
    name: "Private Gatherings",
    shortName: "Private Gatherings",
    heroHeadline: "Intimate occasions, with the same care",
    intro:
      "Family dinners, christenings and small private celebrations. Sweet Gentlemen brings handcrafted desserts to gatherings of any size.",
    galleryCategory: "PARTIES",
    image: gardenScooping,
    imageAlt: "Tiramisu being scooped into a cup on a sunny lawn",
  },
];

export function getEventBySlug(slug: string) {
  return eventTypes.find((e) => e.slug === slug);
}
