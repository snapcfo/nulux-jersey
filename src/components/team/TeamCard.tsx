"use client";

import { motion } from "framer-motion";
import type { TeamMember } from "@/lib/data/team";

const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function TeamCard({
  member,
  reverse,
}: {
  member: TeamMember;
  reverse: boolean;
}) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-24"
    >
      <motion.div
        variants={item}
        className={`relative aspect-[4/5] w-full overflow-hidden bg-stone ${
          reverse ? "md:order-2" : ""
        }`}
      >
        <div className="flex h-full w-full items-center justify-center">
          <span className="font-display text-[7rem] italic text-blush/70">
            {member.name.charAt(0)}
          </span>
        </div>
        {member.photoNeededTag && (
          <span className="absolute bottom-3 right-3 bg-ink/70 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.1em] text-cream">
            {member.photoNeededTag}
          </span>
        )}
      </motion.div>

      <motion.div variants={item} className={reverse ? "md:order-1" : ""}>
        <span className="eyebrow">{member.role}</span>
        <h2 className="mt-3 font-display text-display-md text-ink">
          {member.name}
        </h2>
        {member.bioMissing ? (
          <p className="mt-5 max-w-md text-body-lg italic text-taupe/70">
            [NEED BIO: {member.name}]
          </p>
        ) : (
          <p className="mt-5 max-w-md text-body-lg text-taupe">
            {member.bio}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
