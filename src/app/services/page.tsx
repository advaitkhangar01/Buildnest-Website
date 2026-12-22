import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesJumpBar from "@/components/services/ServicesJumpBar";
import ServiceShowcaseBand from "@/components/services/ServiceShowcaseBand";
import QualityStandardSection from "@/components/services/QualityStandardSection";
import { SERVICES_DATA } from "@/data/servicesData";

export const metadata: Metadata = {
  title: "House Architecture, Construction & Interior Services in Nagpur | Buildnest",
  description:
    "Explore Buildnest's end-to-end residential architecture, Vastu planning, A-grade house construction, custom interiors, NMC/NIT/MRDA sanctions, and site supervision in Nagpur.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px]">
        <ServicesHero />
        <ServicesJumpBar />
        <div>
          {SERVICES_DATA.map((service, idx) => (
            <ServiceShowcaseBand key={service.id} service={service} index={idx} />
          ))}
        </div>
        <QualityStandardSection />
      </main>
      <Footer />
    </>
  );
}
