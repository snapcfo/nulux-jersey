import type { Metadata } from "next";
import GalleryIntro from "@/components/gallery/GalleryIntro";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { galleryImages } from "@/lib/data/gallery";

export const metadata: Metadata = {
  title: "Gallery | Nulux Salon & Spa",
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-editorial px-6 pb-24 pt-36 sm:px-10 sm:pt-40 lg:px-16 lg:pt-44">
      <GalleryIntro />

      <div className="mt-16 sm:mt-20">
        <GalleryGrid images={galleryImages} />
      </div>
    </section>
  );
}
