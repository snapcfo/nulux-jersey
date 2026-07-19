export type WorkPhoto = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Curated subset of /public/source-images/manual for the homepage
 * "Our Work" carousel — the full set lives on /gallery.
 */
export const ourWorkPhotos: WorkPhoto[] = [
  {
    id: "salon-interior",
    src: "/source-images/manual/salon-interior-wide.jpg",
    alt: "Nulux salon interior lined with styling stations and mirrors",
    width: 1250,
    height: 1462,
  },
  {
    id: "blowout-curl-finish",
    src: "/source-images/manual/hair-blowout-curl-finish.jpg",
    alt: "Finished blowout and curl on a client at Nulux",
    width: 1246,
    height: 1554,
  },
  {
    id: "color-green-fashion",
    src: "/source-images/manual/hair-color-green-fashion.jpg",
    alt: "Fashion-forward green highlights styled into curls at Nulux",
    width: 1158,
    height: 1510,
  },
  {
    id: "before-after-transformation",
    src: "/source-images/manual/hair-before-after-transformation.jpg",
    alt: "Before-and-after hair color and blowout transformation at Nulux",
    width: 1570,
    height: 1196,
  },
  {
    id: "facial-treatment",
    src: "/source-images/manual/facial-treatment-session.jpg",
    alt: "Esthetician performing a facial treatment on a client at Nulux",
    width: 1244,
    height: 1548,
  },
  {
    id: "massage-hot-stone",
    src: "/source-images/manual/massage-hot-stone.jpg",
    alt: "Hot stone massage treatment in progress at Nulux",
    width: 1550,
    height: 1542,
  },
  {
    id: "mens-haircut",
    src: "/source-images/manual/mens-haircut-side-profile.jpg",
    alt: "Finished men's haircut, side profile, at Nulux",
    width: 1556,
    height: 1548,
  },
  {
    id: "blonde-curls-detail",
    src: "/source-images/manual/hair-blonde-curls-detail.jpg",
    alt: "Soft blonde curls styled at Nulux, viewed from behind",
    width: 1484,
    height: 1460,
  },
  {
    id: "before-after-copper-wave",
    src: "/source-images/manual/hair-before-after-copper-wave.jpg",
    alt: "Before-and-after copper wave color transformation at Nulux",
    width: 1552,
    height: 1554,
  },
  {
    id: "massage-back",
    src: "/source-images/manual/massage-back-treatment.jpg",
    alt: "Massage therapist working on a client's back at Nulux",
    width: 1562,
    height: 1466,
  },
];
