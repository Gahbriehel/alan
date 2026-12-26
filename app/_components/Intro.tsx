import Image from "next/image";
import type { IntroPhoto } from "../_lib/intro-photos";
import { Reveal } from "./Reveal";

function Photo({ photo, className }: { photo: IntroPhoto; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#e4e9e4] md:rounded-3xl ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 768px) 22vw, 45vw"
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
    </div>
  );
}

export function Intro({ photos }: { photos: IntroPhoto[] }) {
  const [a, b, c, d] = photos;

  return (
    <section className="px-5 py-20 md:px-8 md:py-32 min-[1440px]:px-16">
      <div className="mx-auto grid max-w-[1200px] items-center gap-x-10 gap-y-12 md:grid-cols-[1fr_minmax(0,520px)_1fr]">
        {/* Left column (desktop) */}
        <div className="hidden flex-col items-end gap-6 md:flex">
          <Reveal>
            <Photo photo={a} className="h-72 w-48 lg:w-56" />
          </Reveal>
          <Reveal delay={150} className="mt-6 mr-10">
            <Photo photo={b} className="h-44 w-60 lg:w-64" />
          </Reveal>
        </div>

        {/* Copy */}
        <Reveal className="order-first text-center md:order-none">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#2f4a43]">
            Who we are
          </p>
          <h2 className="font-display text-[clamp(2.75rem,7vw,5rem)] leading-[1.02] text-ink">
            Celebrations with
            <br />
            <em className="text-[#2f4a43]">intention.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-[34ch] text-[15px] leading-relaxed text-ink/65">
            We create beautifully considered experiences where culture, design and emotion come
            together.
          </p>
        </Reveal>

        {/* Right column (desktop) */}
        <div className="hidden flex-col items-start gap-6 md:flex">
          <Reveal delay={100} className="ml-10">
            <Photo photo={d} className="h-44 w-60 lg:w-64" />
          </Reveal>
          <Reveal delay={250} className="mt-6">
            <Photo photo={c} className="h-72 w-48 lg:w-56" />
          </Reveal>
        </div>

        {/* Mobile: 2x2 grid */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {[a, b, c, d].map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <Photo photo={p} className="aspect-[4/5] w-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
