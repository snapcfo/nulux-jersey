"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import type { WorkPhoto } from "@/lib/data/ourWork";

const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function OurWork({ photos }: { photos: WorkPhoto[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-card]") as HTMLElement | null;
    const distance = card ? card.offsetWidth + 20 : 320;
    track.scrollBy({ left: distance * direction, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-editorial px-6 py-24 sm:px-10 lg:px-16">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end"
      >
        <div>
          <motion.span variants={item} className="eyebrow">
            Our Work
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-6 max-w-xl font-display text-display-lg text-ink"
          >
            Real clients, real results.
          </motion.h2>
          <motion.p variants={item} className="mt-6 max-w-md text-body-lg text-taupe">
            A look inside the salon — straight from our chair to your feed.
          </motion.p>
        </div>

        <motion.div variants={item}>
          <Link
            href="https://www.instagram.com/nuluxspa/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-clay px-5 py-2.5 text-label uppercase tracking-[0.14em] text-clay transition-all duration-300 hover:scale-[1.02] hover:bg-clay hover:text-cream"
          >
            <InstagramGlyph />
            Follow @nuluxspa
          </Link>
        </motion.div>
      </motion.div>

      <div className="relative mt-14">
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-proximity gap-5 overflow-x-auto scroll-smooth pb-2"
        >
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              data-card
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 4) * 0.08 }}
              className="group relative aspect-[4/5] w-[240px] shrink-0 snap-start overflow-hidden bg-stone sm:w-[300px]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 640px) 300px, 240px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll previous"
            className="flex h-11 w-11 items-center justify-center border border-blush text-ink transition-all duration-300 hover:scale-[1.02] hover:border-clay hover:text-clay"
          >
            <span className="font-display text-2xl leading-none">&lsaquo;</span>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll next"
            className="flex h-11 w-11 items-center justify-center border border-blush text-ink transition-all duration-300 hover:scale-[1.02] hover:border-clay hover:text-clay"
          >
            <span className="font-display text-2xl leading-none">&rsaquo;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
