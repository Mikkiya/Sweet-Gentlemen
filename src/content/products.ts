export type Flavour = {
  name: string;
  note?: string;
};

export type ProductCategory = {
  slug: string;
  name: string;
  /** Browser tab and search result title; the brand name is added after it */
  seoTitle: string;
  tagline: string;
  description: string;
  perfectFor: string[];
  flavours: Flavour[];
  imageAlt: string;
  image?: string;
  tint: string;
};

/**
 * Source: Sweet Gentlemen Portfolio (PDF). This is the real product range —
 * distinct from the placeholder flavours in the original mockup.
 */
export const productCategories: ProductCategory[] = [
  {
    slug: "tiramisu",
    seoTitle: "Tiramisu Catering in Colombo",
    name: "Tiramisu",
    tagline: "Our signature dessert",
    description:
      "Creamy, indulgent and made for an unforgettable taste. Espresso-soaked layers, silky mascarpone and a delicate dusting of cocoa, assembled fresh, cup by cup.",
    perfectFor: ["Engagements", "Birthdays", "Corporate Events", "Private Gatherings"],
    flavours: [
      {
        name: "The Gentleman",
        note: "Our signature classic: rich coffee-soaked layers, silky mascarpone & a delicate touch of cocoa.",
      },
      {
        name: "The Black Tie",
        note: "Creamy mascarpone meets rich Oreo crunch, dressed to impress.",
      },
      {
        name: "The Sweetheart",
        note: "Velvety mascarpone with luscious strawberry layers. Sweet, fresh & charming.",
      },
    ],
    imageAlt: "Tiramisu cups being prepared on the Sweet Gentlemen cart",
    tint: "var(--tint-tiramisu-classic)",
  },
  {
    slug: "cheesecake",
    seoTitle: "Cheesecake Catering in Colombo",
    name: "Cheesecake",
    tagline: "Creamy · Balanced · Elegant",
    description:
      "Smooth, creamy and timelessly indulgent. Our cheesecakes are finished with real fruit and a light hand.",
    perfectFor: ["Engagements", "Birthdays", "Corporate Events", "Private Gatherings"],
    flavours: [
      { name: "The Gentleman", note: "Our signature classic: smooth, creamy & timelessly indulgent." },
      {
        name: "The Blush Gentleman",
        note: "Creamy cheesecake kissed with luscious strawberry. Sweet, fresh & charming.",
      },
      {
        name: "The Blue Gentleman",
        note: "Velvety cheesecake with juicy blueberry. Rich, fruity & effortlessly elegant.",
      },
    ],
    imageAlt: "Three cheesecake slices: classic, strawberry and blueberry",
    tint: "var(--tint-cheesecake-classic)",
  },
  {
    slug: "brownies-and-strawberry",
    seoTitle: "Brownie & Strawberry Dessert Catering in Colombo",
    name: "Brownies & Strawberry",
    tagline: "A perfect harmony of rich, fudgy and fresh",
    description:
      "A delicious combination of rich, fudgy brownie pieces and fresh, juicy strawberry chunks, served together for the perfect sweet indulgence. Made even more irresistible with your choice of chocolate or caramel dip, drizzled generously over the top.",
    perfectFor: ["Engagements", "Birthdays", "Corporate Events", "Private Gatherings"],
    flavours: [
      { name: "Chocolate dip" },
      { name: "Caramel dip" },
    ],
    imageAlt: "Brownie and strawberry cup with chocolate drizzle",
    tint: "var(--tint-brownie)",
  },
  {
    slug: "kulfi-and-popsicles",
    seoTitle: "Kulfi & Popsicle Catering in Colombo",
    name: "Kulfi & Popsicles",
    tagline: "Naturally crafted. Simply irresistible.",
    description:
      "The perfect harmony of rich, creamy kulfi and vibrant, refreshing popsicles. Thoughtfully handcrafted using 100% natural ingredients, each creation is made to celebrate pure flavours, natural goodness and irresistible indulgence.",
    perfectFor: ["Engagements", "Birthdays", "Corporate Events", "Private Gatherings"],
    flavours: [
      { name: "Chocolate Kulfi" },
      { name: "Faluda Kulfi" },
      { name: "Kesar Kulfi" },
      { name: "Kulfi Bar" },
      { name: "Mango Kulfi" },
      { name: "Pistachio Kulfi" },
      { name: "Kunafa Kulfi" },
      { name: "Agua De Sandia", note: "Watermelon & Passion" },
      { name: "Ambrosia", note: "Vanilla Salted Caramel" },
      { name: "Bubblegum" },
      { name: "Chocobliss" },
      { name: "Emerald Isle", note: "Avocado & Passion" },
      { name: "Grape Granita" },
      { name: "Mango Tango", note: "Raw Mango" },
      { name: "Pina Colada", note: "Pineapple & Coconut" },
      { name: "Summertime", note: "Coconut & Raspberry" },
      { name: "The Berry Dance", note: "Strawberry & Orange" },
      { name: "Tropical King", note: "Tambili, Lime & Mint" },
      { name: "Zesty Naarang", note: "Naarang & Mint" },
    ],
    imageAlt: "Kulfi sticks with pistachio and saffron, and a pink popsicle with strawberries",
    tint: "var(--tint-kulfi)",
  },
  {
    slug: "tiramisu-glass-tower",
    seoTitle: "Tiramisu Glass Tower for Weddings in Colombo",
    name: "Tiramisu Glass Tower",
    tagline: "Martini glasses · Ideal for weddings",
    description:
      "A stunning centrepiece that adds a touch of sophistication and creates a memorable dessert experience for you and your guests. Tiramisu, layered in martini glasses and arranged into a dramatic tiered tower.",
    perfectFor: ["Weddings", "Engagements"],
    flavours: [{ name: "The Gentleman (classic)" }],
    imageAlt: "A tiered tower of tiramisu served in martini glasses",
    tint: "var(--tint-tiramisu-classic)",
  },
];

export const productValues = [
  {
    title: "Premium Quality",
    description: "Made with the finest ingredients.",
  },
  {
    title: "Elegant Presentation",
    description: "Beautifully arranged to impress.",
  },
  {
    title: "Perfect For Your Big Day",
    description: "Designed to elevate your celebration.",
  },
  {
    title: "Crafted With Care",
    description: "Every dessert is made with passion.",
  },
];

export function getProductBySlug(slug: string) {
  return productCategories.find((p) => p.slug === slug);
}
