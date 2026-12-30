import { Fragment } from "react";
import Contact from "../components/Contact";
import { breadcrumbSchema, websiteSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import CompanyProfileStrip from "../sections/CompanyProfileStrip";
import Hero from "../sections/Hero";
import HomeAboutPreview from "../sections/HomeAboutPreview";
import HomeEquipmentCarousel from "../sections/HomeEquipmentCarousel";
import HomeNewServices from "../sections/HomeNewServices";
import HomeProjectsPreview from "../sections/HomeProjectsPreview";
import HomeServiceSpotlight from "../sections/HomeServiceSpotlight";
import HomeServicesPreview from "../sections/HomeServicesPreview";

const IMAGES = "/assets/images";
const PROJECTS = `${IMAGES}/projects`;

const VILLA = {
  eyebrow: "Villa Construction",
  title: "Villa construction in Dubai.",
  titleEm: "Foundation to handover.",
  text: "New villas built by one accountable contractor, with our own crew on site from the first excavation to the final snag list.",
  bullets: ["Drawings and approvals", "Groundworks and structure", "MEP", "Finishes", "External works"],
  note: (
    <>
      Add while the ground is open:{" "}
      {["Safe rooms", "Car lifts", "Pergolas", "Swimming pools"].map((label, i) => (
        <Fragment key={label}>
          {i > 0 && " · "}
          <a href="/services/construction#addons">{label}</a>
        </Fragment>
      ))}
    </>
  ),
  link: { label: "View Villa Construction", href: "/services/construction" },
  more: { text: "Already have a villa?", label: "Remodeling & Extensions", href: "/services/remodeling" },
  service: "Villa Construction",
  image: { src: `${PROJECTS}/proj-01.jpg`, alt: "Completed villa in Jumeirah" },
  thumbs: [
    { src: `${PROJECTS}/proj-02.jpg`, alt: "Residential villa in Dubai" },
    { src: `${PROJECTS}/proj-04.jpg`, alt: "Grand villa in Dubai" },
    { src: `${PROJECTS}/proj-08.jpg`, alt: "Villa facade nearing completion" },
  ],
};

const G1 = {
  tone: "light",
  flip: true,
  eyebrow: "G+1 Buildings",
  title: "G+1 buildings in Dubai.",
  titleEm: "Two floors, one contractor.",
  text: "Ground-plus-one residential, retail and industrial buildings, built by the same crew and to the same standard as our villas.",
  bullets: ["Townhouses and compounds", "Showrooms and retail", "Warehouses with mezzanine"],
  link: { label: "View G+1 Buildings", href: "/services/g1-buildings" },
  service: "G+1 Buildings",
  image: { src: `${PROJECTS}/proj-07.jpg`, alt: "Two-storey commercial building built by Al Hadeeqa" },
  thumbs: [
    { src: `${PROJECTS}/proj-09.jpg`, alt: "Residential development" },
    { src: `${PROJECTS}/proj-20.jpg`, alt: "Commercial showroom in Ajman" },
    { src: `${PROJECTS}/proj-24.jpg`, alt: "Warehouse under construction in Dubai" },
  ],
};

const DEWATERING = {
  eyebrow: "Dewatering & Shoring",
  title: "Dry, stable excavations",
  titleEm: "in Sharjah and Ajman.",
  text: "Groundwater control and excavation support for basements, pools and deep foundations, designed together and run by one crew.",
  bullets: [
    "Sharjah and Ajman",
    "Wellpoint, deep well and sump pumping",
    "Sheet piling and retaining systems",
    "Generator-backed, so a power cut does not flood the dig",
  ],
  note: <>Working in Dubai? Our dewatering pumps are <a href="/rentals">available to hire</a>.</>,
  link: { label: "View Dewatering & Shoring", href: "/services/dewatering-shoring" },
  service: "Dewatering & Shoring",
  image: { src: `${IMAGES}/services/shoring.jpeg`, alt: "Dry basement excavation held open by steel and concrete panel shoring" },
  thumbs: [
    { src: `${PROJECTS}/proj-26.jpg`, alt: "Shoring works" },
    { src: `${PROJECTS}/proj-27.jpg`, alt: "Shored excavation" },
    { src: `${IMAGES}/rentals/shoring-1.webp`, alt: "Shoring beside an existing building" },
  ],
};

export default function HomePage({ onContact }) {
  const meta = usePageMeta({
    title: "Villa Construction in Dubai, Built by One Team | Al Hadeeqa Contracting",
    description:
      "From the first excavation to the keys in your hand. Al Hadeeqa builds villas and G+1 buildings in Dubai with its own crew. Equipment rental, and dewatering and shoring in Sharjah and Ajman.",
    canonical: "https://alhadeeqacontracting.com/",
    ogImage: `https://alhadeeqacontracting.com${PROJECTS}/proj-28.jpg`,
    schemas: [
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
            Al Hadeeqa Contracting is a Dubai-based construction company specialising in villa construction, remodeling and extensions, G+1 buildings, equipment rental, pergolas, carports, glass and aluminium, waterproofing, excavation, demolition, epoxy flooring and interior doors. Established in 2009 by Engr. Muhammad Ashraf Jan, we are ISO 9001:2015, ISO 14001:2015 and OHSAS 18001:2007 certified, with 50+ crew members and 500+ completed projects. Dewatering and shoring are carried out in Sharjah and Ajman.
          </p>
        </div>
      </section>
      <HomeServiceSpotlight {...VILLA} onContact={onContact} />
      <HomeServiceSpotlight {...G1} onContact={onContact} />
      <HomeEquipmentCarousel onContact={onContact} />
      <HomeServiceSpotlight {...DEWATERING} onContact={onContact} />
      <HomeNewServices />
      <HomeServicesPreview />
      <HomeAboutPreview />
      <HomeProjectsPreview />
      <CompanyProfileStrip />
      <Contact />
    </>
  );
}
