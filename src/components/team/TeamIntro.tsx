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

export default function TeamIntro() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <motion.span variants={item} className="eyebrow">
        Team
      </motion.span>
      <motion.h1
        variants={item}
        className="mt-6 max-w-2xl font-display text-display-lg text-ink"
      >
        The hands behind the work.
      </motion.h1>
      <motion.p variants={item} className="mt-8 max-w-md text-body-lg text-taupe">
        Four stylists and therapists, each with their own hand — meet the
        people you&rsquo;ll sit with.
      </motion.p>
    </motion.div>
  );
}
