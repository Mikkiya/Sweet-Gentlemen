import { glassTower, popsicleCollections } from "./menu";

export type Package = {
  slug: string;
  name: string;
  guests: string;
  /** Flavours, or what comes with the package. */
  inclusions: string[];
};

const anySize = "50 to 300 guests";

/**
 * The client's packages (client-content/price-list-*.jpg).
 * Prices are deliberately left off the site.
 */
export const packages: Package[] = [
  {
    slug: "tiramisu",
    name: "Tiramisu",
    guests: anySize,
    inclusions: ["The Gentleman", "The Black Tie", "The Sweetheart"],
  },
  {
    slug: "cheesecake",
    name: "Cheesecake",
    guests: anySize,
    inclusions: ["The Gentleman", "The Blush Gentleman", "The Blue Gentleman"],
  },
  {
    slug: "brownies-and-strawberry",
    name: "Brownies & Strawberry",
    guests: anySize,
    inclusions: ["Fudgy brownie pieces", "Fresh strawberry chunks", "Chocolate or caramel dip"],
  },
  {
    slug: "kulfi",
    name: "Kulfi",
    guests: anySize,
    inclusions: ["Chocolate, Faluda, Kesar", "Kulfi Bar, Mango", "Pistachio, Kunafa"],
  },
  {
    slug: "popsicles",
    name: "Popsicles",
    guests: anySize,
    inclusions: popsicleCollections.map((collection) => `${collection.name} collection`),
  },
  {
    slug: "tiramisu-glass-tower",
    name: "Tiramisu Glass Tower",
    guests: `${glassTower.glasses} martini glasses`,
    inclusions: glassTower.includes,
  },
];

export const dessertButlerService = {
  title: "Dessert Butler Service",
  tagline: "A beautiful setup. A memorable experience.",
  description:
    "Our dessert service is created to fit the character of your event. From elegant engagement celebrations to relaxed outdoor gatherings, Sweet Gentlemen combines a clean presentation with freshly served desserts and attentive service.",
  features: [
    "Elegant dessert cart presentation",
    "Freshly served portions for guests",
    "Choice of tiramisu and cheesecake flavours",
    "Suitable for private & corporate events",
    "Custom event presentation available",
  ],
};

export function getPackageBySlug(slug: string) {
  return packages.find((p) => p.slug === slug);
}
