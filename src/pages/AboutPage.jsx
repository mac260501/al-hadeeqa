import Contact from "../components/Contact";
import { breadcrumbSchema, organizationSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import About from "../sections/About";
import AboutPageHero from "../sections/AboutPageHero";
import CompanyProfileStrip from "../sections/CompanyProfileStrip";
import WarrantySection from "../sections/WarrantySection";

export default function AboutPage({ onContact }) {
  const meta = usePageMeta({
    title: "About Al Hadeeqa Contracting | Dubai Construction Company Since 2009 | ISO Certified",
    description:
      "Al Hadeeqa Contracting Co. L.L.C — founded 2009 by Engr. Muhammad Ashraf Jan. Dubai Municipality licensed, ISO 9001:2015 & 14001:2015 certified. 50+ crew, 500+ projects completed across UAE. Pergolas, carports, dewatering, underground shelters.",
    canonical: "https://alhadeeqacontracting.com/about",
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/about.jpg",
    schemas: [
      organizationSchema,
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "About", url: "https://alhadeeqacontracting.com/about" },
      ]),
    ],
  });
  return (
    <>
      {meta}
      <AboutPageHero onContact={onContact} />
      <About />
      <WarrantySection />
      <CompanyProfileStrip />
      <Contact />
    </>
  );
}
