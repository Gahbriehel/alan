/** Category ids match the event ids in ./events.ts. */
export type StoryCategory = "weddings" | "traditional" | "private" | "editorials";

export type Story = {
  /** URL segment: /stories/{id} */
  id: string;
  category: StoryCategory;
  names: [string, string];
  type: string;
  location: string;
  year: number;
  description?: string;
  image: { src: string; alt: string; position: string };
};

/**
 * Within a category, order sets the slot in Selected Work:
 * first is the wide featured card, then bottom left, then bottom right.
 */
export const stories: Story[] = [
  {
    id: "aisha-adeyemi",
    category: "weddings",
    names: ["Aisha", "Adeyemi"],
    type: "Yoruba Traditional Wedding",
    location: "Ibadan",
    year: 2024,
    description:
      "An engagement rooted in family, framed in olive and champagne aso-oke, and hosted beneath a canopy of white blooms.",
    image: {
      src: "/images/hero2.jpg",
      alt: "Couple in matching green traditional attire",
      position: "50% 20%",
    },
  },
  {
    id: "deborah-emmanuel",
    category: "weddings",
    names: ["Deborah", "Emmanuel"],
    type: "Igba Nkwu",
    location: "Enugu",
    year: 2024,
    image: {
      src: "/images/event1.png",
      alt: "Couple dressed in black walking arm in arm across a wooden bridge",
      position: "50% 50%",
    },
  },
  {
    id: "ibukun-olayinka",
    category: "weddings",
    names: ["Ibukun", "Olayinka"],
    type: "Walima Celebration",
    location: "Kano",
    year: 2023,
    image: {
      src: "/images/event2.png",
      alt: "Couple in white holding hands between lines of guests dressed in blush",
      position: "20% 50%",
    },
  },
];
