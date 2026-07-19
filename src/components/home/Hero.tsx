"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * Drop assets in /public/hero: hero.mp4 (+ optional hero.webm) and
 * hero-poster.jpg for the video variant, or hero.jpg for the image variant.
 */
export type HeroMedia =
  | { type: "video"; src: string; webmSrc?: string; poster: string }
  | {
      type: "image";
      src: string;
      alt: string;
      isPlaceholder?: boolean;
      placeholderTag?: string;
    };

const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

export default function Hero({ media }: { media: HeroMedia }) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 1.15],
  );
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : 80],
  );

  useEffect(() => {
    if (media.type !== "video" || !videoRef.current) return;
    const videoEl = videoRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(videoEl);
    return () => observer.disconnect();
  }, [media.type]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-ink"
    >
      <motion.div style={{ scale, y: parallaxY }} className="absolute inset-0">
        {media.type === "video" ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            poster={media.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          >
            {media.webmSrc && (
              <source src={media.webmSrc} type="video/webm" />
            )}
            <source src={media.src} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
      </motion.div>

      {/* Legibility overlay for the bottom text block. */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/0" />
      {/* Second, dedicated vignette so the transparent header's light text
          stays readable even over a bright top-of-frame (e.g. windows). */}
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink/70 via-ink/25 to-transparent sm:h-56" />

      {media.type === "image" &&
        media.isPlaceholder &&
        media.placeholderTag && (
          <span className="absolute bottom-3 right-3 z-10 bg-ink/70 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.1em] text-cream">
            {media.placeholderTag}
          </span>
        )}

      <motion.div
        variants={prefersReducedMotion ? undefined : container}
        initial={prefersReducedMotion ? undefined : "hidden"}
        animate={prefersReducedMotion ? undefined : "visible"}
        className="relative z-10 w-full px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24"
      >
        <div className="max-w-2xl">
          <motion.span
            variants={prefersReducedMotion ? undefined : item}
            className="text-label uppercase tracking-[0.14em] text-blush"
          >
            Jersey City&rsquo;s One-Stop Beauty Studio
          </motion.span>

          <motion.h1
            variants={prefersReducedMotion ? undefined : item}
            className="mt-5 font-display text-display-xl text-cream text-balance"
          >
            Look effortless. Feel <span className="italic">entirely</span>{" "}
            yourself.
          </motion.h1>

          <motion.p
            variants={prefersReducedMotion ? undefined : item}
            className="mt-6 max-w-md text-body-lg text-cream/85"
          >
            Full-service hair, nails, facials &amp; massage — all under one
            roof on the Jersey City waterfront.
          </motion.p>

          <motion.div
            variants={prefersReducedMotion ? undefined : item}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="bg-clay px-7 py-3 text-label uppercase tracking-[0.14em] text-cream transition-all duration-300 hover:scale-[1.02] hover:bg-clay/90"
            >
              Book an Appointment
            </Link>
            <Link
              href="/services"
              className="border border-cream/50 px-7 py-3 text-label uppercase tracking-[0.14em] text-cream transition-all duration-300 hover:scale-[1.02] hover:border-cream hover:bg-cream/10"
            >
              View Services
            </Link>
          </motion.div>

          <motion.div
            variants={prefersReducedMotion ? undefined : item}
            className="mt-12 flex items-center gap-2 border-t border-cream/20 pt-5 text-body-sm text-cream/70"
          >
            <span>4.7 ★</span>
            <span aria-hidden="true">·</span>
            <span>1,700+ Reviews</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
