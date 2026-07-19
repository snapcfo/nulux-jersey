"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { PriceGroup, ServiceCategory } from "@/lib/data/services";

const EASE = [0.16, 1, 0.3, 1] as const;

const rowContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.025, delayChildren: 0.1 } },
};

const rowItem = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

function PriceList({ groups }: { groups: PriceGroup[] }) {
  return (
    <motion.div
      variants={rowContainer}
      initial="hidden"
      animate="visible"
      className="space-y-10"
    >
      {groups.map((group, i) => (
        <div key={group.title ?? i}>
          {group.title && (
            <motion.h3
              variants={rowItem}
              className="text-label uppercase tracking-[0.14em] text-clay"
            >
              {group.title}
            </motion.h3>
          )}
          <ul className={group.title ? "mt-4 space-y-3" : "space-y-3"}>
            {group.rows.map((row) => (
              <motion.li
                key={row.name}
                variants={rowItem}
                className="flex items-baseline gap-3"
              >
                <span className="text-body text-ink">{row.name}</span>
                <span
                  className="h-px flex-1 -translate-y-[3px] border-b border-dotted border-taupe/30"
                  aria-hidden="true"
                />
                <span className="text-body tabular-nums text-taupe">
                  {row.price}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      ))}
    </motion.div>
  );
}

export default function ServiceAccordion({
  categories,
}: {
  categories: ServiceCategory[];
}) {
  const [openId, setOpenId] = useState<string | null>(
    categories[0]?.id ?? null,
  );

  return (
    <div className="hairline border-t">
      {categories.map((category) => {
        const isOpen = openId === category.id;
        return (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="hairline border-b"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : category.id)}
              aria-expanded={isOpen}
              aria-controls={`panel-${category.id}`}
              className="flex w-full items-center justify-between gap-6 py-8 text-left transition-colors duration-300 hover:bg-stone/40"
            >
              <div>
                <h2 className="font-display text-display-md text-ink">
                  {category.label}
                </h2>
                <p className="mt-2 max-w-md text-body-sm text-taupe">
                  {category.description}
                </p>
              </div>
              <span
                className={`shrink-0 font-display text-3xl text-clay transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                aria-hidden="true"
              >
                +
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`panel-${category.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="pb-16">
                    <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden bg-stone">
                      <Image
                        src={category.image.src}
                        alt={category.image.alt}
                        fill
                        sizes="(min-width: 1024px) 900px, 100vw"
                        className="object-cover"
                        priority={category.id === categories[0]?.id}
                      />
                      {category.image.isPlaceholder &&
                        category.image.placeholderTag && (
                          <span className="absolute bottom-3 right-3 bg-ink/70 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.1em] text-cream">
                            {category.image.placeholderTag}
                          </span>
                        )}
                    </div>
                    <PriceList groups={category.groups} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
