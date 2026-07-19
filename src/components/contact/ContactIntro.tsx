"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function ContactIntro() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <motion.span variants={item} className="eyebrow">
        Contact &amp; Booking
      </motion.span>
      <motion.h1
        variants={item}
        className="mt-6 max-w-2xl font-display text-display-lg text-ink"
      >
        Come find us on the water.
      </motion.h1>
      <motion.p variants={item} className="mt-8 max-w-md text-body-lg text-taupe">
        106 River Dr S, Jersey City, NJ — booking &amp; contact details
        coming soon.
      </motion.p>
    </motion.div>
  );
}
