import Hero, { type HeroMedia } from "@/components/home/Hero";
import OurWork from "@/components/home/OurWork";
import { ourWorkPhotos } from "@/lib/data/ourWork";

const heroMedia: HeroMedia = {
  type: "video",
  src: "/hero/hero-nulux.mp4",
  poster: "/hero/hero-poster.jpg",
};

export default function Home() {
  return (
    <>
      <Hero media={heroMedia} />
      <OurWork photos={ourWorkPhotos} />
    </>
  );
}
