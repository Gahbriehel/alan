"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    q: "How far in advance should we book?",
    a: "For full planning, nine to eighteen months is ideal, particularly for December and Easter dates in Lagos. Design and management engagements can begin closer to the day, subject to availability.",
  },
  {
    q: "Do you work outside Lagos?",
    a: "Yes. We travel for celebrations across Nigeria and internationally, with a local team supporting on the ground.",
  },
  {
    q: "How do you work with our families and traditional protocol?",
    a: "We meet with both families early, learn the customs that matter to them, and build the programme around those traditions so every elder feels respected.",
  },
  {
    q: "Can we bring our own vendors?",
    a: "Of course. We are happy to coordinate with vendors you already love, and we will recommend trusted partners wherever you need them.",
  },
  {
    q: "How many celebrations do you take on each year?",
    a: "We keep our calendar intentionally small so every couple receives our full attention. Enquire early to secure your date.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="px-5 py-20 md:px-8 md:py-32 min-[1440px]:px-16">
      <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[1fr_minmax(0,1.4fr)] md:gap-20">
        <Reveal>
          <p className="mb-4 text-xs font-medium text-ink/60">Good to know</p>
          <h2 className="font-display text-[60px] leading-[60px] text-ink">
            Questions,
            <br />
            <em className="text-[#2f4a43]">answered.</em>
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <ul className="border-t border-ink/10">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-b border-ink/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display max-w-[420px] text-[30px] leading-[36px] text-ink">
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full border text-sm transition-colors duration-300 ${
                        isOpen
                          ? "border-[#2f4a43] bg-[#2f4a43] text-white"
                          : "border-ink/15 bg-white text-ink"
                      }`}
                    >
                      <span
                        className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                      >
                        +
                      </span>
                    </span>
                  </button>
                  <div
                    id={`faq-${i}`}
                    role="region"
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[777px] pb-6 text-base leading-[26px] text-[#5B6861]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
