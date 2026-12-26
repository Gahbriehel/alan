import fs from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

const EXPLORE = [
  { href: "/about", label: "About" },
  { href: "/experiences", label: "Experiences" },
  { href: "/stories", label: "Stories" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

const CONTACT = [
  { href: "https://instagram.com/alan.events", label: "Instagram — @alan.events" },
  { href: "mailto:hello@alanevents.ng", label: "hello@alanevents.ng" },
  { href: "tel:+2348090001427", label: "+234 809 000 1427" },
];

const ICON = "h-4 w-4 fill-none stroke-current stroke-[1.5]";
const SOCIALS = [
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON} aria-hidden>
        <path d="M7 10v7M7 7v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON} aria-hidden>
        <path d="M21 6c-.7.4-1.4.6-2.2.7.8-.5 1.4-1.2 1.7-2.1-.8.5-1.6.8-2.5 1A3.9 3.9 0 0 0 11.3 9 11 11 0 0 1 3.300 5a3.9 3.9 0 0 0 1.200 5.200c-.6 0-1.200-.2-1.700-.5 0 1.900 1.300 3.500 3.100 3.900-.6.200-1.200.2-1.700.1.500 1.500 1.900 2.700 3.600 2.700A7.800 7.800 0 0 1 3 18.100 11 11 0 0 0 8.900 20c7.200 0 11.200-6 11.200-11.200v-.5c.8-.6 1.400-1.300 1.900-2.300Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON} aria-hidden>
        <rect x="3" y="6" width="18" height="12" rx="3" />
        <path d="m10 9.500 5 2.500-5 2.500Z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:hello@alanevents.ng",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON} aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

// Looks for arch-image.{jpg,jpeg,png,webp,avif} in public/images or public/assets;
// falls back to a reception photo until that file is added.
function getArchSrc() {
  for (const dir of ["images", "assets"]) {
    const base = path.join(process.cwd(), "public", dir);
    const hit = fs.readdirSync(base).find((f) => /^arch(-image)?\.(jpe?g|png|webp|avif)$/i.test(f));
    if (hit) return `/${dir}/${hit}`;
  }
  return "/assets/IMG_4786.JPG";
}

const heading = "mb-6 text-[10px] font-medium uppercase tracking-[0.25em] text-white/40";

// Cached so the page can be prerendered; refreshes daily to pick up the new year.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="bg-[#1b2522] px-5 pt-16 text-white md:px-8 min-[1440px]:px-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/images/alan-logo.png"
              alt="Alan Event"
              width={63}
              height={49}
              className="brightness-0 invert"
            />
            <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.25em] text-white/60">
              Events &amp; Weddings
            </p>
            <p className="mt-5 max-w-[28ch] text-[13px] leading-relaxed text-white/65">
              Event planning, creative direction and production. Based in Lagos, working wherever
              you celebrate.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-white px-5 py-2.5 text-xs font-medium text-ink transition-opacity hover:opacity-85"
            >
              Start a conversation →
            </Link>
          </div>

          <nav aria-label="Explore">
            <p className={heading}>Explore</p>
            <ul className="space-y-4 text-xs">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-opacity hover:opacity-70">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={heading}>Contact</p>
            <ul className="space-y-5 text-[13px]">
              {CONTACT.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="transition-opacity hover:opacity-70">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={heading}>Follow</p>
            <ul className="flex gap-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="flex size-9 items-center justify-center rounded-lg border border-white/15 text-white/60 transition-colors hover:text-white"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Wordmark with arched photo as the "O" */}
        <div
          aria-label="ALAN"
          role="img"
          className="font-display mt-12 flex select-none items-baseline justify-center text-[clamp(7rem,34vw,22rem)] leading-none text-[#5f6f67]"
        >
          <span aria-hidden>A</span>
          <span aria-hidden>L</span>
          <span
            aria-hidden
            className="relative mx-[0.03em] block h-[0.72em] w-[0.54em] overflow-hidden rounded-t-full"
          >
            <Image src={getArchSrc()} alt="" fill sizes="20vw" className="object-cover" />
          </span>
          <span aria-hidden>N</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 py-5 text-[10px] text-white/45">
          <p>© <CurrentYear /> ALAN Events &amp; Weddings. All rights reserved.</p>
          <p>Lagos · Abuja · Destination</p>
        </div>
      </div>
    </footer>
  );
}
