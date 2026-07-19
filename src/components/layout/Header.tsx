"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/team", label: "Team" },
  { href: "/gallery", label: "Gallery" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  // Only the home page has a full-bleed dark hero to float a transparent,
  // light-text nav over — every other page keeps ink text on a solid bar.
  const transparent = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-out ${
        transparent
          ? "border-transparent bg-transparent"
          : "hairline bg-cream/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-editorial items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
        <Link
          href="/"
          className="flex flex-col leading-none"
          onClick={() => setOpen(false)}
        >
          <span
            className={`font-display text-2xl italic tracking-tight transition-colors duration-500 ${
              transparent ? "text-cream" : "text-ink"
            }`}
          >
            Nulux
          </span>
          <span
            className={`mt-1 text-label uppercase tracking-[0.14em] transition-colors duration-500 ${
              transparent ? "text-cream/70" : "text-taupe"
            }`}
          >
            Salon &amp; Spa
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-label uppercase tracking-[0.14em] transition-colors duration-500 ${
                transparent
                  ? "text-cream/80 hover:text-cream"
                  : "text-taupe hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`border px-5 py-2 text-label uppercase tracking-[0.14em] transition-all duration-300 hover:scale-[1.02] ${
              transparent
                ? "border-cream/60 text-cream hover:bg-cream hover:text-ink"
                : "border-clay text-clay hover:bg-clay hover:text-cream"
            }`}
          >
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-8 w-8 flex-col items-end justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px transition-all duration-500 ${transparent ? "bg-cream" : "bg-ink"} ${
              open ? "w-6 translate-y-[3.5px] rotate-45" : "w-6"
            }`}
          />
          <span
            className={`h-px transition-all duration-500 ${transparent ? "bg-cream" : "bg-ink"} ${
              open ? "w-6 -translate-y-[3.5px] -rotate-45" : "w-4"
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="hairline overflow-hidden border-t bg-cream md:hidden"
          >
            <div className="flex flex-col gap-6 px-6 py-8 sm:px-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-display-sm text-ink"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-block w-fit border border-clay px-5 py-2 text-label uppercase tracking-[0.14em] text-clay transition-transform duration-300 hover:scale-[1.02]"
              >
                Book Now
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
