"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { HeroSlide } from "../_lib/hero-slides";

const INTERVAL_MS = 4000;

export function Hero({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    const onVisibility = () => setHidden(document.hidden);
    sync();
    onVisibility();
    mq.addEventListener("change", sync);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const paused = hovered || hidden || reduceMotion;

  // Keyed on `active` so a manual click restarts the 4s countdown.
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [active, paused, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Event types"
      className="px-3 pb-3 pt-3 md:px-8 md:pb-8 md:pt-8 min-[1440px]:px-16"
    >
      <div
        className="relative isolate h-[min(78svh,640px)] min-h-[500px] overflow-hidden rounded-[20px] bg-ink md:h-auto md:min-h-0 md:aspect-[1063/462] md:rounded-[32px]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Slides */}
        <div aria-live={paused ? "polite" : "off"}>
          {slides.map((s, i) => {
            const isActive = i === active;
            return (
              <div
                key={s.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-[opacity,transform] ${
                  isActive
                    ? "scale-100 opacity-100 duration-[1000ms,5000ms]"
                    : "scale-105 opacity-0 duration-[1000ms,1000ms]"
                }`}
              >
                {s.src ? (
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 1440px) calc(100vw - 128px), (min-width: 768px) calc(100vw - 64px), 100vw"
                    preload={i === 0}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="object-cover"
                    style={{ objectPosition: s.objectPosition }}
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${s.label} placeholder`}
                    className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,#2d3a35_0%,#141716_70%)]"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Legibility overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/55 via-black/20 to-black/35" />

        {/* Event list */}
        <ul className="absolute right-5 top-6 z-20 w-[190px] md:right-[6%] md:top-[5.5%] md:w-[200px]">
          {slides.map((s, i) => {
            const isActive = i === active;
            return (
              <li key={s.id} className="border-t border-white/30 last:border-b">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={isActive}
                  className={`flex h-8 w-full items-center gap-2 text-left font-sans text-[10px] font-normal leading-[16.5px] tracking-[0.08em] text-white transition-opacity duration-500 hover:opacity-100 md:gap-3 md:text-[11px] ${
                    isActive ? "opacity-100" : "opacity-50"
                  }`}
                >
                  <span className="w-5 shrink-0">{s.number}</span>
                  <span
                    aria-hidden
                    className={`h-px shrink-0 bg-white transition-all duration-500 ${
                      isActive ? "w-6 md:w-8" : "w-3 md:w-4"
                    }`}
                  />
                  <span className="whitespace-nowrap">{s.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Wordmark + tagline (always above the slides) */}
        <div className="absolute inset-x-5 bottom-6 z-20 flex flex-col gap-5 md:inset-x-[9%] md:bottom-[9%] md:flex-row md:items-end md:justify-between md:gap-8">
          <p className="max-w-[12ch] font-display text-[26px] italic leading-[1.2] text-white md:order-2 md:max-w-[141px] md:text-right md:text-[30px] md:leading-[36px]">
            Celebrations, thoughtfully orchestrated.
          </p>
          <div className="md:order-1">
            <h1 className="font-display text-[clamp(96px,28vw,187.8px)] font-normal leading-[0.78] tracking-[-0.01em] text-white md:text-[clamp(96px,16.3vw,187.8px)]">
              ALAN
            </h1>
            <p className="mt-5 font-sans text-[11px] font-medium leading-[16.5px] tracking-[0.36em] text-white md:mt-5">
              Events &amp; Weddings
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
