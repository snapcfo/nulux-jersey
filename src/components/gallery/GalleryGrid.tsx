"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { GalleryImage } from "@/lib/data/gallery";
import Lightbox from "./Lightbox";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3 lg:gap-6">
        {images.map((image, i) => (
          <motion.button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(i)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-stone sm:mb-5 lg:mb-6"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            {image.isPlaceholder && image.placeholderTag && (
              <span className="absolute bottom-3 right-3 bg-ink/70 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.1em] text-cream">
                {image.placeholderTag}
              </span>
            )}
          </motion.button>
        ))}
      </div>

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
