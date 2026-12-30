import { addons } from "../data/addons";
import { breadcrumbSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import { CrossLinkBand, FocusTile, Section, SectionHead, ServiceCard } from "../sections/Blocks";
import ContactBlock from "../sections/ContactBlock";
import { TypeHero } from "../sections/Heroes";
import { color, font } from "../styles/tokens";

const IMAGES = "/assets/images";

const CHIPS = [
  { label: "Core services", href: "#core" },
  { label: "Villa add-ons", href: "#addons" },
  { label: "Finishes", href: "#finishes" },
  { label: "Site works", href: "#site" },
];

const HERO_PHOTOS = [
  [`${IMAGES}/projects/proj-01.jpg`, "Completed villa"],
  [`${IMAGES}/fleet/tipper-truck.jpg`, "Al Hadeeqa tipper truck"],
  [`${IMAGES}/projects/proj-27.jpg`, "Shored excavation"],
  [`${IMAGES}/doors/room-scene-3.jpg`, "Interior door"],
];

const CORE = [
  { title: "Villa Construction", sub: "Dubai", href: "/services/construction", image: `${IMAGES}/projects/proj-01.jpg`, alt: "Completed villa in Jumeirah" },
  { title: "G+1 Buildings", sub: "Dubai", href: "/services/g1-buildings", image: `${IMAGES}/projects/proj-07.jpg`, alt: "Two-storey commercial building" },
  { title: "Equipment Rental", sub: "Day · Week · Month", href: "/rentals", image: `${IMAGES}/fleet/volvo-l110f-wheel-loader.jpg`, alt: "Al Hadeeqa's Volvo L110F wheel loader with its operator", position: "50% 25%" },
  { title: "Dewatering & Shoring", sub: "Sharjah & Ajman", href: "/services/dewatering-shoring", image: `${IMAGES}/projects/proj-27.jpg`, alt: "Shored excavation" },
];

const ADDON_LINES = {
  "Safe Rooms": "A reinforced concrete basement room the family uses every day.",
  "Car Lifts": "Basement parking without a ramp, plus turntables.",
  Pergolas: "Shade designed and cast in with the villa.",
  "Swimming Pools": "Dug, shored and waterproofed by the same crew.",
};

const FINISHES = [
  {
    tag: "New",
    title: "Epoxy Flooring",
    text: "Seamless floors for garages, warehouses, showrooms and car parks.",
    image: `${IMAGES}/epoxy/STOCK-hero-warehouse-floor.jpg`,
    alt: "High-gloss coated floor",
    link: { label: "Explore epoxy flooring →", href: "/services/epoxy-flooring" },
  },
  {
    tag: "New",
    title: "Interior Doors",
    text: "WPC doors that ignore water, humidity and termites. Supplied and fitted.",
    image: `${IMAGES}/doors/room-scene-2.jpg`,
    alt: "Dark panelled interior door",
    link: { label: "View the collections →", href: "/services/doors" },
  },
  {
    title: "Glass & Aluminium",
    text: "Shower enclosures, balustrades, doors, windows and partitions.",
    image: `${IMAGES}/glass-aluminium/staircase-balustrade-led.png`,
    alt: "Glass staircase balustrade",
    link: { label: "Learn more →", href: "/services/glass-aluminium" },
  },
  {
    title: "Glass Rooms & Partitions",
    text: "Frameless glass rooms, office partitions and enclosures.",
    image: `${IMAGES}/services/glass-rooms.jpg`,
    alt: "Glazed office partitions",
    link: { label: "Learn more →", href: "/services/glassrooms" },
  },
];

const SITE_WORKS = [
  ["Excavation", "Foundations, basements, pools and trenches, with our own plant.", "services/excavation.jpg", "Excavator at work", "/services/excavation", "50% 16%"],
  ["Demolition", "Structural teardown and site clearance, ready for the next build.", "services/demolition.jpg", "Excavator demolishing a brick structure", "/services/demolition", "50% 18%"],
  ["Waterproofing", "Roofs, basements, wet areas and metal roofs, with a 10-year warranty.", "services/waterproofing.jpg", "Crew applying a waterproofing membrane on a roof", "/services/waterproofing"],
  ["Premium Carports", "Steel and aluminium carports engineered for the car underneath.", "services/carport-main.jpg", "Architectural carport with cars beneath", "/services/carports"],
  ["Luxury Pergolas", "Aluminium and louvred pergolas, with a 10-year structural warranty.", "services/pergola.jpg", "Pergola over an outdoor seating area at dusk", "/services/pergolas"],
  ["Maintenance & Painting", "Planned and reactive maintenance, repairs and repainting.", "fleet/service-van.jpg", "Al Hadeeqa maintenance van", "/services/maintenance"],
];

const row = (gap) => ({ display: "flex", flexWrap: "wrap", gap, marginTop: 52 });

export default function ServicesPage() {
  const meta = usePageMeta({
    title: "All Services | Al Hadeeqa Contracting",
    description:
      "Villa construction, G+1 buildings, equipment rental, dewatering and shoring, epoxy flooring, interior doors and site works, all from one contractor.",
    canonical: "https://alhadeeqacontracting.com/services",
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/services.jpg",
    schemas: [
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Services", url: "https://alhadeeqacontracting.com/services" },
      ]),
    ],
  });

  return (
    <>
      {meta}
      <TypeHero
        eyebrow="All services"
        title={<>One contractor. <em>Every stage of the job.</em></>}
        lead="Al Hadeeqa's own crew takes the job from the first excavation to the last coat of paint, with specialist partners for interior doors and car lifts."
        chips={CHIPS}
      >
        <div style={{ flex: "1 1 440px", minWidth: 0, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
          {HERO_PHOTOS.map(([src, alt]) => (
            <div key={src} className="rf-zoom">
              <img src={src} alt={alt} style={{ width: "100%", aspectRatio: "5 / 4", objectFit: "cover", display: "block" }} />
            </div>
          ))}
        </div>
      </TypeHero>

      <Section id="core" padding="112px 5%">
        <SectionHead size="large" eyebrow="Core services" title={<>What we are <em>known for.</em></>} />
        <div style={row(20)}>
          {CORE.map((tile, i) => (
            <FocusTile key={tile.href} variant="landscape" number={`0${i + 1}`} {...tile} />
          ))}
        </div>
      </Section>

      <div style={{ paddingBottom: 112 }}>
        <CrossLinkBand
          title="Already have a villa?"
          text="We extend and remodel homes too: extra rooms and floors, basement conversions and complete interior fit-outs."
          link={{ label: "Remodeling & Extensions →", href: "/services/remodeling" }}
        />
      </div>

      <Section id="addons" dark padding="104px 5% 108px">
        <SectionHead
          dark
          eyebrow="Villa add-ons"
          title={<>Built in <em>while the villa goes up.</em></>}
          link={{ label: "See them on the villa page →", href: "/services/construction#addons" }}
        />
        <div style={{ ...row("0 32px"), marginTop: 44 }}>
          {addons.map(({ title }, i) => (
            <a
              key={title}
              href="/services/construction#addons"
              style={{ flex: "1 1 240px", minWidth: 0, borderTop: `2px solid ${color.mint}`, padding: "22px 0 26px", color: "#ffffff", display: "block" }}
            >
              <span style={{ display: "block", fontFamily: font.heading, fontSize: 22, fontWeight: 700, color: color.mint }}>0{i + 1}</span>
              <span style={{ display: "block", fontFamily: font.heading, fontSize: 30, fontWeight: 700, marginTop: 8 }}>{title}</span>
              <span style={{ display: "block", fontSize: 15, lineHeight: 1.6, color: color.onDarkMuted, marginTop: 8 }}>{ADDON_LINES[title]}</span>
            </a>
          ))}
        </div>
      </Section>

      <Section id="finishes" padding="112px 5%">
        <SectionHead size="large" eyebrow="Finishes" title={<>What makes the building <em>feel finished.</em></>} />
        <div style={row(24)}>
          {FINISHES.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
      </Section>

      <Section id="site" background={color.soft}>
        <SectionHead size="large" eyebrow="Site works & upkeep" title={<>Before the build, <em>around it and after it.</em></>} />
        <div style={row(24)}>
          {SITE_WORKS.map(([title, text, image, alt, href, position]) => (
            <ServiceCard key={title} basis={340} title={title} text={text} image={`${IMAGES}/${image}`} alt={alt} position={position} link={{ label: "Learn more →", href }} />
          ))}
        </div>
      </Section>

      <ContactBlock title={<>Not sure which service you need? <em>Tell us the job.</em></>} formTitle="Describe the project" />
    </>
  );
}
