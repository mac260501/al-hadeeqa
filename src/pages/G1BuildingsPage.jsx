import { g1FAQs } from "../data/faqs";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../data/schemas";
import { ReactComponent as G1Section } from "../diagrams/g1-section.svg";
import { usePageMeta } from "../hooks/usePageMeta";
import { answeredFaqs, FaqSection, Mosaic, PhotoBand, Section, SectionHead, ServiceCard, StepsRow } from "../sections/Blocks";
import ContactBlock from "../sections/ContactBlock";
import { SplitHero } from "../sections/Heroes";
import { color, container, font, type } from "../styles/tokens";

const PROJECTS = "/assets/images/projects";
const URL = "https://alhadeeqacontracting.com/services/g1-buildings";
const DESCRIPTION =
  "Ground-plus-one residential, retail and industrial buildings in Dubai, built by the same crew and to the same standard as our villas.";

// In the order they are numbered on the drawing
const PARTS = [
  ["Foundations", "Sized from the soil report, not a rule of thumb."],
  ["Ground slab", "Cast on compacted fill, over a damp-proof membrane."],
  ["Ground floor", "Living space, shops, a showroom or parking."],
  ["First-floor slab", "Reinforced concrete, poured in place."],
  ["First floor", "Bedrooms, apartments or offices."],
  ["Roof slab & parapet", "Waterproofed and insulated against the heat."],
];

const TYPES = [
  {
    image: `${PROJECTS}/proj-09.jpg`,
    alt: "Row of two-storey townhouses under construction",
    tag: "Residential",
    title: "Townhouses & compounds",
    text: "Townhouse rows, villa compounds and small apartment blocks, repeated unit by unit with the same finish.",
    link: { label: "Discuss a residential block →", href: "#contact" },
  },
  {
    image: `${PROJECTS}/proj-20.jpg`,
    alt: "Commercial showroom with a glazed entrance",
    tag: "Commercial",
    title: "Showrooms & retail",
    text: "Glazed ground-floor frontage with offices, storage or staff rooms on the floor above.",
    link: { label: "Discuss a commercial building →", href: "#contact" },
  },
  {
    image: `${PROJECTS}/proj-24.jpg`,
    alt: "Warehouse interior with a mezzanine floor",
    tag: "Industrial",
    title: "Warehouses with mezzanine",
    text: "Steel-framed warehouses and workshops with a mezzanine office level, slab and services included.",
    link: { label: "Discuss a warehouse →", href: "#contact" },
  },
];

const STEPS = [
  { title: "Site assessment", text: "We visit the plot, check zoning, ground conditions and access." },
  { title: "Design & approvals", text: "Drawings are coordinated with the consultants and submitted." },
  { title: "Groundworks & structure", text: "Excavation, foundations, columns and both slabs." },
  { title: "MEP & finishes", text: "Services, blockwork, plaster, flooring, glazing and paint." },
  { title: "Handover", text: "Snagging, authority inspections and documents." },
];

const PHOTOS = [
  { image: `${PROJECTS}/proj-21.jpg`, caption: "Commercial Building · Dubai" },
  { image: `${PROJECTS}/proj-03.jpg`, caption: "Villa Complex · Sharjah" },
  { image: `${PROJECTS}/proj-05.jpg`, caption: "Townhouse Development · UAE" },
  { image: `${PROJECTS}/proj-10.jpg`, caption: "Industrial Building · Dubai" },
  { image: `${PROJECTS}/proj-25.jpg`, caption: "Commercial Development · Dubai" },
];

const FORM_FIELDS = [
  [
    {
      name: "building",
      label: "Type of building",
      type: "select",
      options: ["Residential", "Showroom or retail", "Warehouse or workshop", "Mixed use", "Not sure yet"],
    },
    { name: "location", label: "Plot location", placeholder: "e.g. Al Quoz" },
  ],
  [
    { name: "area", label: "Built-up area (approx.)", summary: "Built-up area", placeholder: "e.g. 6,000 sq ft" },
    { name: "stage", label: "Stage", type: "select", options: ["I have a plot", "I have drawings", "Just exploring"] },
  ],
];

function WhatItMeans() {
  const text = { ...type.body, fontSize: 17, margin: 0 };
  return (
    <section className="rf" style={{ padding: "120px 5% 112px" }}>
      <div style={container}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "28px 88px" }}>
          <div style={{ flex: "1.1 1 460px", minWidth: 0 }}>
            <div style={{ ...type.eyebrow, color: color.green }}>What G+1 means</div>
            <h2 style={{ ...type.h2Large, marginTop: 16 }}>Ground floor, plus one. <em>The workhorse of UAE building.</em></h2>
          </div>
          <div style={{ flex: "1 1 380px", maxWidth: 520, minWidth: 0 }}>
            <p style={text}>
              A G+1 has a ground floor and one floor above it. It is the format behind most townhouse rows, small apartment and
              retail blocks, and showrooms with offices upstairs.
            </p>
            <p style={{ ...text, marginTop: 14 }}>
              Structurally it is a villa with a bigger footprint, which is why the crew that builds our villas builds these.
            </p>
          </div>
        </div>
        <div className="dg" style={{ marginTop: 64 }}>
          <div className="dgs" style={{ border: `1px solid ${color.line}`, background: color.soft }}>
            <G1Section />
          </div>
          <div className="dgh" style={{ fontSize: 12, color: "#6b776d", marginTop: 10 }}>Swipe sideways to see the whole section.</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 30 }}>
            <div style={{ ...type.eyebrow, letterSpacing: "0.18em", color: color.green }}>Numbered in the order it is built</div>
            <div style={{ flex: 1, height: 1, background: color.line }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "0 32px", marginTop: 6 }}>
            {PARTS.map(([title, detail], i) => (
              <div key={title} className={`li k${i + 1}`} style={{ display: "flex", alignItems: "baseline", gap: 18, padding: "22px 14px 23px", borderBottom: `1px solid ${color.line}` }}>
                <div style={{ fontFamily: font.heading, fontSize: 30, fontWeight: 700, color: color.green, flex: "none" }}>0{i + 1}</div>
                <div>
                  <div style={{ fontFamily: font.heading, fontSize: 25, fontWeight: 700, color: color.ink, lineHeight: 1.1 }}>{title}</div>
                  <div style={{ fontSize: 14.5, lineHeight: 1.5, color: color.textMuted, marginTop: 5 }}>{detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function G1BuildingsPage() {
  const meta = usePageMeta({
    title: "G+1 Buildings in Dubai | Al Hadeeqa Contracting",
    description: DESCRIPTION,
    canonical: URL,
    ogImage: `https://alhadeeqacontracting.com${PROJECTS}/proj-07.jpg`,
    schemas: [
      serviceSchema({ serviceType: "G+1 Building Construction", name: "G+1 Buildings in Dubai", description: DESCRIPTION, serviceUrl: URL }),
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Services", url: "https://alhadeeqacontracting.com/services" },
        { name: "G+1 Buildings", url: URL },
      ]),
      faqSchema(answeredFaqs(g1FAQs)),
    ],
  });

  return (
    <>
      {meta}
      <SplitHero
        backLink={{ label: "All services", href: "/services" }}
        image={`${PROJECTS}/proj-07.jpg`}
        alt="Two-storey commercial building built by Al Hadeeqa"
        position="62% 50%"
        eyebrow="G+1 buildings · Dubai"
        title={<>G+1 Buildings in Dubai. <em>Two floors, one contractor.</em></>}
        lead="Ground-plus-one residential, retail and industrial buildings, built by the same crew and to the same standard as our villas."
        tags={["Residential", "Retail & showrooms", "Warehouses"]}
        primary={{ label: "Discuss your building", href: "#contact", style: { padding: "18px 26px", fontSize: 12 } }}
        secondary={{ label: "See what we build ↓", href: "#types" }}
      />
      <WhatItMeans />
      <Section id="types" background={color.soft}>
        <SectionHead size="large" eyebrow="What we build" title={<>Three kinds of G+1. <em>One way of building them.</em></>} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 52 }}>
          {TYPES.map((card) => (
            <ServiceCard key={card.title} basis={340} {...card} />
          ))}
        </div>
      </Section>
      <PhotoBand
        image="/assets/images/services/construction.jpg"
        alt="Concrete frame building under construction with crew on site"
        eyebrow="One contract"
        title={<>Approvals, structure, MEP and finishes. <em>One crew, one programme.</em></>}
        text="We prepare and submit the drawings for Dubai Municipality, DEWA and the other authorities, then build every stage ourselves."
      />
      <Section padding="112px 5% 96px">
        <SectionHead eyebrow="How it works" title={<>From empty plot <em>to occupied building.</em></>} />
        <StepsRow steps={STEPS} />
      </Section>
      <Section background={color.soft}>
        <SectionHead size="large" eyebrow="Completed buildings" title="Built by Al Hadeeqa." link={{ label: "Browse all projects →", href: "/projects" }} />
        <Mosaic photos={PHOTOS} />
      </Section>
      <FaqSection title="Asked before most G+1 builds." faqs={g1FAQs} />
      <ContactBlock
        service="G+1 building"
        title={<>Planning a G+1? <em>Start with a site visit.</em></>}
        formTitle="Tell us about the building"
        fields={FORM_FIELDS}
      />
    </>
  );
}
