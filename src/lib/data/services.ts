export type PriceRow = {
  name: string;
  price: string;
};

export type PriceGroup = {
  title?: string;
  rows: PriceRow[];
};

export type ServiceImage = {
  src: string;
  alt: string;
  isPlaceholder?: boolean;
  placeholderTag?: string;
};

export type ServiceCategory = {
  id: string;
  label: string;
  description: string;
  image: ServiceImage;
  groups: PriceGroup[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    label: "Hair",
    description:
      "Cut, color & styling — tailored to the level of expertise you're after.",
    image: {
      src: "/source-images/manual/hair-blowout-curl-finish.jpg",
      alt: "Stylist finishing a client's blowout and curl at Nulux",
    },
    groups: [
      {
        title: "Cut & Design",
        rows: [
          { name: "Junior Stylist", price: "$80–120+" },
          { name: "Senior Stylist", price: "$90–130+" },
          { name: "Master Stylist", price: "$95–150+" },
          { name: "Men's", price: "$40–50" },
          { name: "Beard Trim", price: "$20" },
        ],
      },
      {
        title: "Color",
        rows: [
          { name: "Root Touch-Up", price: "$90+" },
          { name: "Single Process", price: "$110+" },
          { name: "Double Process", price: "$165+" },
          { name: "Half Head Highlights", price: "$165+" },
          { name: "Full Head Highlights", price: "$250+" },
          { name: "Balayage (Partial)", price: "$165+" },
          { name: "Balayage (Full)", price: "$250+" },
          { name: "Ombré (Partial)", price: "$165+" },
          { name: "Ombré (Full)", price: "$250+" },
          { name: "Toner / Gloss", price: "$70" },
        ],
      },
      {
        title: "Styling",
        rows: [
          { name: "Blowout", price: "$50–75+" },
          { name: "Event Blowout", price: "$120+" },
        ],
      },
      {
        title: "Treatments",
        rows: [
          { name: "Express Keratin", price: "$295+" },
          { name: "Organic Keratin", price: "$450+" },
          { name: "Botox Hair", price: "$250+" },
          { name: "Deep Conditioning", price: "$70" },
        ],
      },
    ],
  },
  {
    id: "nails",
    label: "Nails",
    description:
      "Manicures built to last, from a classic polish to dip powder extensions.",
    image: {
      src: "https://images.unsplash.com/photo-1667207229735-266c430cca15?w=1600&q=80&auto=format&fit=crop",
      alt: "Close-up of a manicure treatment at a nail salon",
      isPlaceholder: true,
      placeholderTag: "UNSPLASH — swap for Nulux nails photo",
    },
    groups: [
      {
        rows: [
          { name: "Manicure", price: "$20" },
          { name: "Gel Manicure", price: "$40" },
          { name: "Dip Powder", price: "$60" },
          { name: "Dip Powder w/ Extension", price: "$95" },
        ],
      },
    ],
  },
  {
    id: "pedicure",
    label: "Pedicure",
    description:
      "Spa rituals for tired feet, from a quick polish to a full detox soak.",
    image: {
      src: "https://images.unsplash.com/photo-1519419451778-14599a49ec41?w=1600&q=80&auto=format&fit=crop",
      alt: "Pedicure treatment being applied in a spa setting",
      isPlaceholder: true,
      placeholderTag: "UNSPLASH — swap for Nulux pedicure photo",
    },
    groups: [
      {
        rows: [
          { name: "Regular", price: "$40" },
          { name: "Color Gel", price: "$60" },
          { name: "French Gel", price: "$75" },
          { name: "Relaxing Spa", price: "$55" },
          { name: "Detox Spa", price: "$75" },
          { name: "Paraffin Renewal", price: "$95" },
          { name: "Stress Relief", price: "$115" },
        ],
      },
    ],
  },
];
