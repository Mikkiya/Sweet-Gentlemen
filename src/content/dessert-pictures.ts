export type DessertPicture = {
  src?: string;
  alt: string;
  /** A silent loop that plays over the picture */
  video?: string;
  /** Frame colour, matched to the picture's own background so the two run together */
  frame?: string;
  /** How the picture sits in its frame */
  fit?: string;
  /** An upright version for the home page's tall phone frame, when the picture is very wide */
  tallSrc?: string;
};

/** Shown on the home page and the menu */
export const dessertPictures = {
  tiramisu: {
    src: "/images/home/tiramisu.webp",
    alt: "Tiramisu being scooped from the tray, beside a cup labelled for an engagement",
    fit: "object-cover object-[25%_42%]",
  },
  cheesecake: {
    src: "/images/home/cheesecakes.webp",
    tallSrc: "/images/home/cheesecakes-tall.webp",
    alt: "Three slices of cheesecake: classic, strawberry and blueberry",
    frame: "bg-[#f7e3ce]",
    fit: "object-contain",
  },
  brownies: {
    src: "/images/home/brownies-strawberry.webp",
    alt: "Brownie and strawberry cup with chocolate sauce and a wooden spoon",
    frame: "bg-[#feeedc]",
    // Cut out right to its edges, so it needs some room
    fit: "object-contain p-6 lg:p-8",
  },
  kulfi: {
    src: "/images/home/kulfi.webp",
    alt: "Pistachio and saffron kulfi sticks with nuts and saffron",
    frame: "bg-[#fdebd6]",
    fit: "object-contain",
  },
  popsicles: {
    src: "/images/home/popsicle.webp",
    alt: "Pink popsicle with strawberries and mint",
    frame: "bg-[#feeedc]",
    fit: "object-contain",
  },
  glassTower: {
    src: "/images/home/tiramisu-tower-poster.jpg",
    video: "/videos/tiramisu-tower.mp4",
    alt: "A tiered tower of tiramisu served in martini glasses",
    fit: "object-contain",
  },
} satisfies Record<string, DessertPicture>;
