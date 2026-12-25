import { addons } from "../data/addons";
import { villaFAQs } from "../data/faqs";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import { answeredFaqs, CrossLinkBand, FaqSection, OverlapCard, PhotoBand, PhotoRow, Section, SectionHead, StepsRow } from "../sections/Blocks";
import ContactBlock from "../sections/ContactBlock";
import { PhotoHero } from "../sections/Heroes";
import { color, container, font, type } from "../styles/tokens";

const PROJECTS = "/assets/images/projects";
const URL = "https://alhadeeqacontracting.com/services/construction";
const DESCRIPTION =
  "New villas in Dubai built by one accountable contractor, with our own crew on site from the first excavation to the final snag list.";

const STAGES = [
  ["Drawings & approvals", "We coordinate the architect and structural engineer, then submit to Dubai Municipality, DEWA and the other authorities."],
  ["Groundworks", "Excavation, shoring and dewatering with our own plant and operators."],
  ["Structure", "Foundations, columns, slabs, blockwork and roof, built by the same crew throughout."],
  ["MEP", "Electrical, plumbing, drainage and air conditioning, sequenced with the structure."],
  ["Finishes", "Flooring, tiling, joinery, doors, paint, glass and aluminium."],
  ["External works", "Boundary walls, driveway, staff quarters, pergolas and landscaping base."],
];

const STEPS = [
  { title: "Free site assessment", text: "We visit the plot, go through your brief and check ground conditions and authority constraints." },
  { title: "Design & approvals", text: "Drawings are finalised with the consultants and submitted. Add-ons are locked in here." },
  { title: "Construction", text: "Groundworks, structure, MEP and finishes on one programme, with progress reported throughout." },
  { title: "Handover", text: "Snagging, quality checks and documents. We hand over when it meets our own standard." },
];

const GALLERY = [
  { image: `${PROJECTS}/proj-01.jpg`, caption: "Luxury Villa · Jumeirah" },
  { image: `${PROJECTS}/proj-03.jpg`, caption: "Villa Complex · Sharjah" },
  { image: `${PROJECTS}/proj-06.jpg`, caption: "Residential Villa · Sharjah" },
  { image: `${PROJECTS}/proj-02.jpg`, caption: "Residential Villa · Dubai" },
  { image: `${PROJECTS}/proj-05.jpg`, caption: "Townhouse Development · UAE" },
  { image: `${PROJECTS}/proj-04.jpg`, caption: "Grand Villa · Dubai" },
];

const FORM_FIELDS = [
  [
    { name: "location", label: "Plot location", placeholder: "e.g. Al Barsha South" },
    { name: "stage", label: "Stage", type: "select", options: ["I have a plot", "I have drawings", "Just exploring"] },
  ],
  {
    name: "addons",
    label: "Add-ons to include in the quote",
    summary: "Add-ons",
    type: "checks",
    options: ["Safe room", "Car lift", "Pergola", "Pool"],
  },
];

function BuildStages() {
  return (
    <section className="rf" style={{ padding: "120px 5% 128px" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "72px 88px", alignItems: "center" }}>
        <div style={{ flex: "1 1 420px", minWidth: 0, position: "relative", paddingBottom: 56 }}>
          <div className="rf-zoom">
            <img
              src={`${PROJECTS}/proj-23.jpg`}
              alt="Villa under construction by Al Hadeeqa"
              loading="lazy"
              style={{ width: "86%", aspectRatio: "4 / 5", objectFit: "cover", display: "block" }}
            />
          </div>
          <img
            src={`${PROJECTS}/proj-08.jpg`}
            alt="Villa facade nearing completion"
            loading="lazy"
            style={{
              position: "absolute",
              right: 0,
              bottom: 0,
              width: "52%",
              aspectRatio: "4 / 3",
              objectFit: "cover",
              border: "8px solid #ffffff",
              boxSizing: "border-box",
              boxShadow: "0 18px 44px rgba(20,31,22,0.2)",
            }}
          />
          <div className="rf-photo-tag" style={{ left: 0 }}>Our own crew on site</div>
        </div>
        <div style={{ flex: "1.15 1 480px", minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.green }}>What a villa build includes</div>
          <h2 style={{ ...type.h2, marginTop: 16 }}>One contract. <em>Every stage of the build.</em></h2>
          <div style={{ marginTop: 32 }}>
            {STAGES.map(([title, text], i) => (
              <div key={title} style={{ display: "flex", gap: 26, alignItems: "baseline", padding: "20px 0", borderTop: `1px solid ${color.line}` }}>
                <div style={{ fontFamily: font.heading, fontSize: 30, fontWeight: 700, color: color.green, lineHeight: 1, flex: "0 0 46px" }}>0{i + 1}</div>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ fontSize: 26 }}>{title}</h3>
                  <p style={{ ...type.body, fontSize: 15, margin: "6px 0 0" }}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AddOnCard({ addon }) {
  return (
    <article style={{ flex: "1 1 520px", minWidth: 0, boxSizing: "border-box", background: "#162219", border: `1px solid ${color.lineDark}`, display: "flex", flexWrap: "wrap" }}>
      {addon.image && (
        <div style={{ flex: "1 1 200px", minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
          {[addon, addon.second].filter(Boolean).map((photo) => (
            <div key={photo.image} className="rf-zoom" style={{ flex: "1 1 0", minHeight: addon.second ? 200 : 260, position: "relative" }}>
              <img src={photo.image} alt={photo.alt} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: photo.position, display: "block" }} />
            </div>
          ))}
        </div>
      )}
      <div style={{ flex: "1.4 1 280px", minWidth: 0, padding: "32px 32px 34px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14 }}>
        <h3 style={{ fontSize: 34, color: "#ffffff" }}>{addon.title}</h3>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: color.onDarkMuted }}>{addon.detail}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {addon.points.map((point) => (
            <div key={point} style={{ display: "flex", gap: 12, fontSize: 15, lineHeight: 1.55, color: color.onDark }}>
              <span aria-hidden="true" style={{ color: color.mint }}>—</span>
              <span>{point}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", paddingTop: 10, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: color.mint }}>
          Decide before: {addon.decideBefore}
        </div>
      </div>
    </article>
  );
}

export default function VillaConstructionPage() {
  const meta = usePageMeta({
    title: "Villa Construction in Dubai, Foundation to Handover | Al Hadeeqa Contracting",
    description: DESCRIPTION,
    canonical: URL,
    ogImage: `https://alhadeeqacontracting.com${PROJECTS}/proj-16.jpg`,
    schemas: [
      serviceSchema({ serviceType: "Villa Construction", name: "Villa Construction in Dubai", description: DESCRIPTION, serviceUrl: URL }),
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Services", url: "https://alhadeeqacontracting.com/services" },
        { name: "Villa Construction", url: URL },
      ]),
      faqSchema(answeredFaqs(villaFAQs)),
    ],
  });

  return (
    <>
      {meta}
      <PhotoHero
        image={`${PROJECTS}/proj-16.jpg`}
        alt="Modern villa with glass balconies"
        position="50% 38%"
        shade="linear-gradient(90deg, rgba(9,17,11,0.94) 0%, rgba(9,17,11,0.84) 44%, rgba(9,17,11,0.34) 76%, rgba(9,17,11,0.06) 100%), linear-gradient(0deg, rgba(9,17,11,0.62) 0%, rgba(9,17,11,0) 36%)"
        eyebrow="Villa construction · Dubai"
        title={<>Villa Construction in Dubai. <em>Foundation to handover.</em></>}
        lead="New villas built by one accountable contractor, with our own crew on site from the first excavation to the final snag list."
        primary={{ label: "Plan Your Villa", href: "#contact" }}
        secondary={{ label: "See the add-ons ↓", href: "#addons" }}
      />
      <OverlapCard
        cells={[
          { value: "2009", label: "Building in Dubai since" },
          { value: "50+", label: "In-house crew" },
          { value: "500+", label: "Projects delivered" },
          { value: "No. 1064775", label: "Dubai Municipality contractor registration" },
        ]}
      />
      <BuildStages />
      <PhotoBand
        image={`${PROJECTS}/proj-18.jpg`}
        alt="Double-height villa living room with a curved staircase"
        eyebrow="How we work"
        title={<>The crew that quotes your villa <em>is the crew that builds it.</em></>}
        text="No subcontracting chains. One point of contact from the first excavation to handover."
      />
      <Section background={color.soft} padding="104px 5% 96px">
        <SectionHead eyebrow="How it works" title={<>From brief <em>to handover.</em></>} />
        <StepsRow steps={STEPS} />
      </Section>
      <Section id="addons" dark>
        <SectionHead
          dark
          size="large"
          eyebrow="Villa add-ons"
          title={<>Four things worth deciding <em>before we pour the foundations.</em></>}
          aside="Each one changes the excavation or the structure. Built with the villa, it is a line in the drawings. Added later, it is a second construction project."
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 56 }}>
          {addons.map((addon) => (
            <AddOnCard key={addon.title} addon={addon} />
          ))}
        </div>
        <div style={{ marginTop: 48 }}>
          <a className="rf-btn-light rf-btn-light-small" href="#contact">Add these to my quote →</a>
        </div>
      </Section>
      <Section padding="112px 5% 104px">
        <SectionHead inline eyebrow="Completed villas" title="Built by Al Hadeeqa." link={{ label: "Browse all projects →", href: "/projects" }} />
        <PhotoRow photos={GALLERY} />
      </Section>
      <CrossLinkBand
        title="Building something larger than a villa?"
        text="We build G+1 residential and commercial buildings in Dubai with the same crew and the same standard."
        link={{ label: "G+1 Buildings →", href: "/services/g1-buildings" }}
      />
      <FaqSection title="Asked before most villa builds." faqs={villaFAQs} />
      <ContactBlock
        service="Villa construction"
        title={<>Planning a villa? <em>Start with a site visit.</em></>}
        formTitle="Tell us about the plot"
        fields={FORM_FIELDS}
      />
    </>
  );
}
