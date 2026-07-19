"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/team", label: "Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function Footer() {
  return (
    <footer className="hairline border-t bg-stone">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto grid max-w-editorial gap-12 px-6 py-16 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr] lg:px-16"
      >
        <motion.div variants={item}>
          <span className="font-display text-3xl italic tracking-tight text-ink">
            Nulux
          </span>
          <p className="mt-4 max-w-xs text-body-sm text-taupe">
            Hair, nails, facials &amp; massage — a quiet corner of the
            waterfront made for slowing down.
          </p>
        </motion.div>

        <motion.div variants={item}>
          <span className="eyebrow">Visit</span>
          <p className="mt-4 text-body-sm text-ink">
            106 River Dr S
            <br />
            Jersey City, NJ
          </p>
        </motion.div>

        <motion.div variants={item}>
          <span className="eyebrow">Explore</span>
          <nav className="mt-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative w-fit text-body-sm text-ink"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-clay transition-all duration-300 ease-out group-hover:w-full"
                />
              </Link>
            ))}
          </nav>
        </motion.div>
      </motion.div>

      <div className="hairline border-t">
        <div className="mx-auto max-w-editorial px-6 py-6 text-body-sm text-taupe sm:px-10 lg:px-16">
          &copy; {new Date().getFullYear()} Nulux Salon &amp; Spa.
        </div>
      </div>
    </footer>
  );
}
