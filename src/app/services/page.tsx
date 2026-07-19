import type { Metadata } from "next";
import ServicesIntro from "@/components/services/ServicesIntro";
import ServiceAccordion from "@/components/services/ServiceAccordion";
import { serviceCategories } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services | Nulux Salon & Spa",
};

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-editorial px-6 pb-24 pt-36 sm:px-10 sm:pt-40 lg:px-16 lg:pt-44">
      <ServicesIntro />

      <div className="mt-16">
        <ServiceAccordion categories={serviceCategories} />
      </div>

      <p className="mx-auto mt-10 max-w-2xl text-body-sm text-taupe/70">
        Prices reflect starting rates and may vary with hair length, density,
        condition &amp; stylist level. Final pricing is always confirmed at
        consultation.
      </p>
    </section>
  );
}
