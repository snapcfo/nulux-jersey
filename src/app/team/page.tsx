import type { Metadata } from "next";
import TeamIntro from "@/components/team/TeamIntro";
import TeamCard from "@/components/team/TeamCard";
import { teamMembers } from "@/lib/data/team";

export const metadata: Metadata = {
  title: "Team | Nulux Salon & Spa",
};

export default function TeamPage() {
  return (
    <section className="mx-auto max-w-editorial px-6 pb-24 pt-36 sm:px-10 sm:pt-40 lg:px-16 lg:pt-44">
      <TeamIntro />

      <div className="mt-20 flex flex-col gap-24 sm:mt-24 sm:gap-32">
        {teamMembers.map((member, i) => (
          <TeamCard key={member.id} member={member} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
