export type EventType = {
  slug: string;
  name: string;
  shortName: string;
  heroHeadline: string;
  intro: string;
  galleryCategory: string;
  imageAlt: string;
};

export const eventTypes: EventType[] = [
  {
    slug: "weddings",
    name: "Weddings",
    shortName: "Weddings",
    heroHeadline: "A dessert moment your guests will remember",
    intro:
      "From the cocktail hour to the last dance, Sweet Gentlemen brings a beautifully dressed dessert cart to your wedding in Colombo and beyond. Handcrafted tiramisu and cheesecake served fresh, with a Tiramisu Glass Tower as a centrepiece for larger celebrations.",
    galleryCategory: "WEDDINGS",
    imageAlt: "Sweet Gentlemen dessert cart dressed in florals at a wedding reception",
  },
  {
    slug: "engagements",
    name: "Engagements",
    shortName: "Engagements",
    heroHeadline: "Mark the start of your story, sweetly",
    intro:
      "An intimate engagement deserves a dessert service that feels personal. We serve handcrafted tiramisu and cheesecake with the same care, whether it's a garden gathering or a home celebration.",
    galleryCategory: "ENGAGEMENTS",
    imageAlt: "Dessert cart set up at an engagement celebration",
  },
  {
    slug: "birthdays-and-parties",
    name: "Birthdays & Parties",
    shortName: "Birthdays & Parties",
    heroHeadline: "Milestone birthdays, served with flair",
    intro:
      "Birthdays, garden parties and family milestones: our cart adapts to the mood, with kulfi and popsicles a particular favourite for daytime and outdoor celebrations.",
    galleryCategory: "PARTIES",
    imageAlt: "Guests enjoying desserts from the cart at a birthday party",
  },
  {
    slug: "corporate-events",
    name: "Corporate Events",
    shortName: "Corporate Events",
    heroHeadline: "Launches and client evenings, branded to suit",
    intro:
      "Product launches, office parties and client evenings in Colombo: a dessert service that's easy to arrange and memorable for guests, with custom presentation available on request.",
    galleryCategory: "CORPORATE",
    imageAlt: "Dessert cart at a corporate event venue",
  },
  {
    slug: "private-gatherings",
    name: "Private Gatherings",
    shortName: "Private Gatherings",
    heroHeadline: "Intimate occasions, with the same care",
    intro:
      "Family dinners, christenings and small private celebrations. Sweet Gentlemen brings handcrafted desserts to gatherings of any size.",
    galleryCategory: "PARTIES",
    imageAlt: "Tiramisu served at an intimate private gathering",
  },
];

export function getEventBySlug(slug: string) {
  return eventTypes.find((e) => e.slug === slug);
}
