export type IntroPhoto = { id: number; alt: string; src: string; position?: string };

// Order: left-tall, left-wide, right-tall, right-wide (see Intro.tsx).
export const introPhotos: IntroPhoto[] = [
  { id: 1, alt: "Couple in coordinated pink and purple aso-oke", src: "/assets/IMG_4792.JPG", position: "50% 30%" },
  { id: 2, alt: "Couple at a reception styled in burgundy and green", src: "/assets/IMG_4786.JPG", position: "50% 55%" },
  { id: 3, alt: "Bride and groom in white standing together", src: "/assets/IMG_4784.JPG", position: "50% 30%" },
  { id: 4, alt: "Couple in blue traditional attire seated together", src: "/assets/IMG_4794.JPG", position: "50% 55%" },
];

export function getIntroPhotos(): IntroPhoto[] {
  return introPhotos;
}
