import Contact from "../components/Contact";
import { breadcrumbSchema, organizationSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import CompanyProfileStrip from "../sections/CompanyProfileStrip";
import GlassAluminiumSpotlight from "../sections/GlassAluminiumSpotlight";
import LuxurySpotlight from "../sections/LuxurySpotlight";
import ServicesPageHero from "../sections/ServicesPageHero";
import ServicesPageSection from "../sections/ServicesPageSection";
import ServicesQuickNav from "../sections/ServicesQuickNav";

export default function ServicesPage({ onContact }) {
  const meta = usePageMeta({
    title: "Construction Services in Dubai | Al Hadeeqa Contracting — Pergolas, Carports, Dewatering & More",
    description:
      "Al Hadeeqa Contracting offers pergola construction, carports, dewatering, excavation, shoring, demolition, glass rooms, waterproofing, and maintenance in Dubai. ISO certified. 15+ years experience. Free site assessment.",
    canonical: "https://alhadeeqacontracting.com/services",
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/services.jpg",
    schemas: [
      organizationSchema,
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Services", url: "https://alhadeeqacontracting.com/services" },
      ]),
    ],
  });
  return (
    <>
      {meta}
      <ServicesPageHero onContact={onContact} />
      <ServicesQuickNav />
      <ServicesPageSection />
      <GlassAluminiumSpotlight onContact={onContact} />
      <LuxurySpotlight onContact={onContact} />
      <CompanyProfileStrip />
      <Contact />
    </>
  );
}
