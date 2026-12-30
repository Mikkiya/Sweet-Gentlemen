export type TeamMember = {
  name: string;
  role: string;
  imageAlt: string;
  /** Leave out until there is a portrait */
  image?: string;
};

export const founderStory = {
  eyebrow: "Our founders",
  heading: "A recipe made for celebrations, served with care",
  paragraphs: [
    "Sweet Gentlemen brings together refined presentation, handcrafted desserts and warm service to create a memorable experience for every occasion.",
    "Our signature dessert service is designed for celebrations, private gatherings, engagements, corporate events and elegant outdoor functions, with every detail presented with care.",
  ],
  signature: "Sweet Gentlemen",
};

export const teamMembers: TeamMember[] = [
  {
    name: "Rifath Mohamed",
    role: "Founder",
    imageAlt: "Portrait of Rifath Mohamed",
    image: "/images/team/rifath-mohamed.jpg",
  },
];

export const values = [
  {
    title: "Handcrafted",
    description: "Carefully prepared desserts with a focus on flavour, texture and consistency.",
  },
  {
    title: "Elegant Service",
    description: "A polished dessert setup that complements the atmosphere of your event.",
  },
  {
    title: "Made For Moments",
    description: "From intimate celebrations to larger gatherings, we make every serving special.",
  },
];

/** Add real figures when the client has them; the section is hidden while empty. */
export const milestones: { value: string; label: string }[] = [];
