import type { Metadata } from "next";
import ContactIntro from "@/components/contact/ContactIntro";

export const metadata: Metadata = {
  title: "Contact & Booking | Nulux Salon & Spa",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-editorial px-6 pb-24 pt-36 sm:px-10 sm:pt-40 lg:px-16 lg:pt-44">
      <ContactIntro />
    </section>
  );
}
