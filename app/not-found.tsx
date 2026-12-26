import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "./_components/Footer";
import { Navbar } from "./_components/Navbar";

export const metadata: Metadata = {
  title: "Page not found | Alan Events & Weddings",
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f4a43]";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-16 text-center md:px-8 md:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#2f4a43]">
          Page not found
        </p>

        {/* Arched photo as the zero, echoing the "O" in the footer wordmark */}
        <div
          role="img"
          aria-label="404"
          className="font-display mt-8 flex select-none items-baseline justify-center text-[clamp(11rem,34vw,25rem)] leading-[0.8] text-ink"
        >
          <span aria-hidden>4</span>
          <span
            aria-hidden
            className="relative mx-[0.04em] block h-[0.72em] w-[0.54em] overflow-hidden rounded-t-full bg-[#e4e9e4]"
          >
            <Image
              src="/assets/IMG_4787.JPG"
              alt=""
              fill
              sizes="(min-width: 1180px) 216px, 19vw"
              loading="eager"
              className="object-cover"
            />
          </span>
          <span aria-hidden>4</span>
        </div>

        <h1 className="font-display mt-10 text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] text-ink md:mt-12">
          This page has <em className="whitespace-nowrap text-[#2f4a43]">slipped away.</em>
        </h1>
        <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-ink/65">
          It may have moved, or it isn&apos;t ready for guests just yet. Let us show you back to the
          celebration.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          <Link
            href="/"
            className={`rounded-full bg-[#1b2522] px-6 py-3 text-xs font-medium text-white transition-opacity hover:opacity-85 ${focusRing}`}
          >
            Back to home →
          </Link>
          <a
            href="mailto:hello@alanevents.ng"
            className={`py-3 text-xs font-medium text-ink transition-opacity hover:opacity-60 ${focusRing}`}
          >
            hello@alanevents.ng
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
