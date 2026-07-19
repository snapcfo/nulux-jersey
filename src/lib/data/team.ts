export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio?: string;
  bioMissing?: boolean;
  photoNeededTag?: string;
};

export const teamMembers: TeamMember[] = [
  {
    id: "kelsey",
    name: "Kelsey",
    role: "Hairstylist",
    bio: "Redken-trained with seven years behind the chair, Kelsey specializes in barber cuts, women's cuts, and color & highlights. She spent five years at a downtown Jersey City salon before joining Nulux.",
    photoNeededTag: "PHOTO NEEDED: Kelsey",
  },
  {
    id: "helena",
    name: "Helena",
    role: "Stylist",
    bio: "A passionate, hands-on trained stylist with a focus on color and styling, Helena thrives in fast-paced, artistic environments — bringing energy and precision to every appointment.",
    photoNeededTag: "PHOTO NEEDED: Helena",
  },
  {
    id: "ann",
    name: "Ann",
    role: "Esthetician",
    bio: "With 10+ years of experience, Ann is an esthetician specializing in acne facials and advanced skincare, tailoring every treatment to her clients' skin.",
    photoNeededTag: "PHOTO NEEDED: Ann",
  },
  {
    id: "anita",
    name: "Anita",
    role: "Stylist",
    bioMissing: true,
    photoNeededTag: "PHOTO NEEDED: Anita",
  },
];
