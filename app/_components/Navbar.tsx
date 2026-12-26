"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/experiences", label: "Experiences" },
  { href: "/stories", label: "Stories" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <nav
        aria-label="Primary"
        className="flex h-20 items-center justify-between px-6 md:h-[88px] md:px-16"
      >
        <Link href="/" aria-label="Alan Event, home" onClick={() => setOpen(false)}>
          <Image src="/images/alan-logo.png" alt="Alan Event" width={63} height={49} preload />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="font-sans text-[14px] font-medium leading-[16.5px] tracking-[0.1727em] text-ink transition-opacity hover:opacity-60"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-4 w-6 relative">
            <span
              className={`absolute left-0 h-px w-6 bg-ink transition-all duration-300 ${open ? "top-2 rotate-45" : "top-0.5"}`}
            />
            <span
              className={`absolute left-0 h-px w-6 bg-ink transition-all duration-300 ${open ? "top-2 -rotate-45" : "top-3.5"}`}
            />
          </span>
        </button>
      </nav>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full z-30 flex flex-col gap-6 border-b border-ink/10 bg-white px-6 py-8 md:hidden"
      >
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-sans text-[14px] font-medium tracking-[0.1727em] text-ink"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}
