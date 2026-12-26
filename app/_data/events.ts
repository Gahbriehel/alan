export type EventType = {
  id: string;
  number: string;
  label: string;
  /** Matches public/images/hero{n}.* (any common extension). */
  imageIndex: number;
  /** CSS object-position used when the image is cropped to the wide hero card. */
  objectPosition: string;
  alt: string;
};

export const events: EventType[] = [
  { id: "weddings", number: "_01", label: "Weddings", imageIndex: 1, objectPosition: "50% 38%", alt: "A couple walking hand in hand down a warmly lit corridor" },
  { id: "traditional", number: "_02", label: "Traditional Celebrations", imageIndex: 2, objectPosition: "50% 27%", alt: "A couple in matching green traditional attire" },
  { id: "private", number: "_03", label: "Private Events", imageIndex: 3, objectPosition: "50% 40%", alt: "A private event" },
  { id: "editorials", number: "_04", label: "Editorials", imageIndex: 4, objectPosition: "50% 40%", alt: "An editorial shoot" },
  { id: "funerals", number: "_05", label: "Funerals", imageIndex: 5, objectPosition: "50% 40%", alt: "A funeral service" },
  { id: "corporate", number: "_06", label: "Corporate Events", imageIndex: 6, objectPosition: "50% 40%", alt: "A corporate event" },
];
