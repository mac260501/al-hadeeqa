import { breadcrumbSchema, organizationSchema, websiteSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import CompanyProfileStrip from "../sections/CompanyProfileStrip";
import GlassAluminiumSpotlight from "../sections/GlassAluminiumSpotlight";
import ContactBlock from "../sections/ContactBlock";
import Hero from "../sections/Hero";
import HomeAboutPreview from "../sections/HomeAboutPreview";
import HomeBunkerPreview from "../sections/HomeBunkerPreview";
import HomeEquipmentCarousel from "../sections/HomeEquipmentCarousel";
import HomeProjectsPreview from "../sections/HomeProjectsPreview";
import HomeServicesPreview from "../sections/HomeServicesPreview";

export default function HomePage({ onContact }) {
  const meta = usePageMeta({
    title: "Al Hadeeqa Contracting — Construction, Pergolas, Carports & Underground Shelters in Dubai",
    description:
      "Al Hadeeqa Contracting: Dubai's trusted construction company since 2009. Pergolas, carports, dewatering, excavation, underground shelters from AED 100,000, and The Vault luxury underground residence. ISO 9001 certified. 50+ crew. Free site assessment.",
    canonical: "https://alhadeeqacontracting.com/",
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/services.jpg",
    schemas: [
      organizationSchema,
      websiteSchema,
      breadcrumbSchema([{ name: "Al Hadeeqa Contracting", url: "https://alhadeeqacontracting.com" }]),
    ],
  });
  return (
    <>
      {meta}
      <Hero onContact={onContact} />
      <section style={{ background: "#f4f8f5", borderBottom: "1px solid rgba(26,74,38,0.08)", padding: "40px 64px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 700, marginBottom: 10 }}>About Al Hadeeqa Contracting</div>
          <p style={{ fontSize: 16, color: "#3d5c42", lineHeight: 1.85, margin: 0 }}>
            Al Hadeeqa Contracting is a Dubai-based construction company specialising in luxury pergolas, carports, dewatering, excavation, demolition, waterproofing, underground shelters, boundary walls, steel structures, swimming pools, landscaping, and general contracting. Established in 2009 by Engr. Muhammad Ashraf Jan, we are ISO 9001, ISO 14001, and OHSAS 18001 certified with 50+ crew members and 500+ completed projects. We serve Dubai only.
          </p>
        </div>
      </section>
      <HomeEquipmentCarousel />
      <HomeBunkerPreview />
      <GlassAluminiumSpotlight onContact={onContact} />
      <HomeServicesPreview />
      <HomeAboutPreview />
      <HomeProjectsPreview />
      <CompanyProfileStrip />
      <ContactBlock title={<>Ready to start? <em>We are one call away.</em></>} formTitle="Tell us what you are planning" />
    </>
  );
}
