export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: "interior" | "hair" | "nails" | "pedicure" | "facial" | "massage" | "makeup" | "detail";
  width: number;
  height: number;
  isPlaceholder?: boolean;
  placeholderTag?: string;
};

/**
 * Real Nulux photography lives in /public/source-images/manual. Nails and
 * pedicure work aren't represented in that set yet, so those two entries
 * stay tagged Unsplash stand-ins until real shots are available.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: "salon-interior",
    src: "/source-images/manual/salon-interior-wide.jpg",
    alt: "Nulux salon interior lined with styling stations and mirrors",
    category: "interior",
    width: 1250,
    height: 1462,
  },
  {
    id: "blowout-curl-finish",
    src: "/source-images/manual/hair-blowout-curl-finish.jpg",
    alt: "Finished blowout and curl on a client at Nulux",
    category: "hair",
    width: 1246,
    height: 1554,
  },
  {
    id: "blowout-styling-action",
    src: "/source-images/manual/hair-blowout-styling-action.jpg",
    alt: "Stylist blow-drying a client's hair at Nulux",
    category: "hair",
    width: 1262,
    height: 1442,
  },
  {
    id: "blonde-curls-detail",
    src: "/source-images/manual/hair-blonde-curls-detail.jpg",
    alt: "Soft blonde curls styled at Nulux, viewed from behind",
    category: "hair",
    width: 1484,
    height: 1460,
  },
  {
    id: "nail-art",
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80&auto=format&fit=crop",
    alt: "Close-up of a manicured hand with black and tortoiseshell nail art",
    category: "nails",
    width: 800,
    height: 1200,
    isPlaceholder: true,
    placeholderTag: "UNSPLASH — swap for Nulux nails photo",
  },
  {
    id: "pedicure-petals",
    src: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=1200&q=80&auto=format&fit=crop",
    alt: "Feet soaking in a pedicure bowl scattered with flower petals",
    category: "pedicure",
    width: 1200,
    height: 800,
    isPlaceholder: true,
    placeholderTag: "UNSPLASH — swap for Nulux pedicure photo",
  },
  {
    id: "facial-treatment",
    src: "/source-images/manual/facial-treatment-session.jpg",
    alt: "Esthetician performing a facial treatment on a client at Nulux",
    category: "facial",
    width: 1244,
    height: 1548,
  },
  {
    id: "massage-hot-stone",
    src: "/source-images/manual/massage-hot-stone.jpg",
    alt: "Hot stone massage treatment in progress at Nulux",
    category: "massage",
    width: 1550,
    height: 1542,
  },
  {
    id: "massage-back",
    src: "/source-images/manual/massage-back-treatment.jpg",
    alt: "Massage therapist working on a client's back at Nulux",
    category: "massage",
    width: 1562,
    height: 1466,
  },
  {
    id: "mens-haircut",
    src: "/source-images/manual/mens-haircut-side-profile.jpg",
    alt: "Finished men's haircut, side profile, at Nulux",
    category: "hair",
    width: 1556,
    height: 1548,
  },
  {
    id: "color-green-fashion",
    src: "/source-images/manual/hair-color-green-fashion.jpg",
    alt: "Fashion-forward green highlights styled into curls at Nulux",
    category: "hair",
    width: 1158,
    height: 1510,
  },
  {
    id: "before-after-balayage",
    src: "/source-images/manual/hair-before-after-balayage.jpg",
    alt: "Before-and-after balayage color transformation at Nulux",
    category: "hair",
    width: 1562,
    height: 1570,
  },
  {
    id: "before-after-transformation",
    src: "/source-images/manual/hair-before-after-transformation.jpg",
    alt: "Before-and-after hair color and blowout transformation at Nulux",
    category: "hair",
    width: 1570,
    height: 1196,
  },
  {
    id: "before-after-copper-wave",
    src: "/source-images/manual/hair-before-after-copper-wave.jpg",
    alt: "Before-and-after copper wave color transformation at Nulux",
    category: "hair",
    width: 1552,
    height: 1554,
  },
  {
    id: "skincare-before-after",
    src: "/source-images/manual/skincare-before-after-closeup.jpg",
    alt: "Before-and-after close-up of a facial skincare treatment at Nulux",
    category: "facial",
    width: 1526,
    height: 1514,
  },
];
