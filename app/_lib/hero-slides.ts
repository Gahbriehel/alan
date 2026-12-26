import fs from "node:fs";
import path from "node:path";
import { events, type EventType } from "../_data/events";

export type HeroSlide = EventType & { src: string | null };

const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "avif"];

/**
 * Resolves public/images/hero{n}.<ext> for each event. Events whose image
 * hasn't been added yet get `src: null` and render a placeholder; dropping
 * the file in later is picked up automatically on the next build/dev reload.
 */
export function getHeroSlides(): HeroSlide[] {
  const dir = path.join(process.cwd(), "public", "images");
  const files = new Set(fs.readdirSync(dir).map((f) => f.toLowerCase()));

  return events.map((event) => {
    const ext = EXTENSIONS.find((e) => files.has(`hero${event.imageIndex}.${e}`));
    return { ...event, src: ext ? `/images/hero${event.imageIndex}.${ext}` : null };
  });
}
