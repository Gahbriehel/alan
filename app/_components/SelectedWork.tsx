"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { events } from "../_data/events";
import { stories, type Story, type StoryCategory } from "../_data/stories";
import { Reveal } from "./Reveal";

const CATEGORY_IDS: StoryCategory[] = ["weddings", "traditional", "private", "editorials"];
const CATEGORIES = CATEGORY_IDS.map((id) => ({
  id,
  label: events.find((e) => e.id === id)?.label ?? id,
}));

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f4a43]";
const zoom =
  "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100";

function Names({ names, crossClass }: { names: Story["names"]; crossClass: string }) {
  return (
    <>
      {names[0]} <span className={crossClass}>×</span> {names[1]}
    </>
  );
}

function Arrow() {
  return (
    <span
      aria-hidden
      className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1"
    >
      →
    </span>
  );
}

function FeaturedCard({ story }: { story: Story }) {
  return (
    <Link
      href={`/stories/${story.id}`}
      className={`group relative isolate flex min-h-[520px] flex-col justify-between overflow-hidden rounded-[20px] bg-ink p-6 text-white md:aspect-[1190/558] md:min-h-0 md:rounded-[32px] md:p-10 lg:p-16 ${focusRing}`}
    >
      <Image
        src={story.image.src}
        alt={story.image.alt}
        fill
        sizes="(min-width: 1264px) 1200px, 100vw"
        className={`-z-20 ${zoom}`}
        style={{ objectPosition: story.image.position }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/55" />

      <div className="flex justify-between gap-4 text-[11px] tracking-[0.16em]">
        <p>Featured story</p>
        <p>
          {story.location} · {story.year}
        </p>
      </div>

      <div className="text-center">
        <p className="mb-2 text-[11px] tracking-[0.16em]">{story.type}</p>
        <h3 className="font-display text-[clamp(2.75rem,8.5vw,6.5rem)] leading-none">
          <Names names={story.names} crossClass="text-[#b9cfc7]" />
        </h3>
      </div>

      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <p className="max-w-[300px] text-[13px] leading-[1.65]">{story.description}</p>
        <p className="shrink-0 text-[11px] tracking-[0.16em]">
          View story <Arrow />
        </p>
      </div>
    </Link>
  );
}

function StoryCard({ story }: { story: Story }) {
  return (
    <Link
      href={`/stories/${story.id}`}
      className={`group block rounded-[20px] md:rounded-[32px] ${focusRing}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#e4e9e4] md:rounded-[32px]">
        <Image
          src={story.image.src}
          alt={story.image.alt}
          fill
          sizes="(min-width: 1264px) 588px, (min-width: 768px) 50vw, 100vw"
          className={zoom}
          style={{ objectPosition: story.image.position }}
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[28px] leading-[1.1] text-ink lg:text-[34px]">
            <Names names={story.names} crossClass="text-[#5B6861]" />
          </h3>
          <p className="mt-2 text-[11px] leading-relaxed tracking-[0.16em] text-[#5B6861]">
            {story.type} · {story.location} · {story.year}
          </p>
        </div>
        <p className="mt-2 shrink-0 text-[11px] font-medium text-ink">
          View story <Arrow />
        </p>
      </div>
    </Link>
  );
}

export function SelectedWork() {
  const [category, setCategory] = useState<StoryCategory>("weddings");
  const [featured, ...rest] = stories.filter((s) => s.category === category).slice(0, 3);
  const label = CATEGORIES.find((c) => c.id === category)?.label;

  return (
    <section
      aria-labelledby="selected-work"
      className="px-5 py-20 md:px-8 md:py-32 min-[1440px]:px-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-8 border-b border-ink/10 pb-6 md:flex-row md:items-end md:justify-between">
          <h2
            id="selected-work"
            className="font-display text-[clamp(3.5rem,7.5vw,6rem)] leading-none text-ink"
          >
            Selected <em>work</em>
          </h2>

          <div className="flex items-end justify-between gap-6 md:gap-10 lg:gap-14">
            <ul aria-label="Filter stories by category">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    aria-pressed={c.id === category}
                    onClick={() => setCategory(c.id)}
                    className={`cursor-pointer py-1 text-left text-xs leading-[19px] tracking-[0.16em] transition-colors hover:text-ink ${focusRing} ${
                      c.id === category ? "font-bold text-ink" : "text-[#5B6861]"
                    }`}
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
            <Link
              href="/stories"
              className={`group shrink-0 py-1 text-xs font-semibold leading-[19px] tracking-[0.16em] text-ink ${focusRing}`}
            >
              All stories <Arrow />
            </Link>
          </div>
        </div>

        {/* Keyed so the cards fade in again when the category changes. */}
        <div key={category} className="mt-8 md:mt-11">
          {featured ? (
            <>
              <Reveal>
                <FeaturedCard story={featured} />
              </Reveal>
              {rest.length > 0 && (
                <div className="mt-10 grid gap-10 md:mt-11 md:grid-cols-2 md:gap-6">
                  {rest.map((s, i) => (
                    <Reveal key={s.id} delay={i * 120}>
                      <StoryCard story={s} />
                    </Reveal>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="flex min-h-[320px] items-center justify-center rounded-[20px] bg-[#e4e9e4] p-6 text-center md:aspect-[1190/558] md:min-h-0 md:rounded-[32px]">
              <p role="status" className="font-display text-[30px] leading-[36px] text-ink">
                {label}, <em className="text-[#2f4a43]">coming soon.</em>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
