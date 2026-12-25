import { doorCataloguePdf, doorCollections, doorOptions } from "../data/doors";
import { doorFAQs } from "../data/faqs";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import { answeredFaqs, CrossLinkBand, FaqSection, PhotoBandSide, Section, SectionHead, StepsRow } from "../sections/Blocks";
import ContactBlock from "../sections/ContactBlock";
import { color, container, font, type } from "../styles/tokens";

const DOORS = "/assets/images/doors";
const URL = "https://alhadeeqacontracting.com/services/doors";
const DESCRIPTION =
  "Wood-plastic composite interior doors, supplied and fitted. They look like timber and ignore water, humidity and termites. Made to your opening sizes.";

// From the manufacturer's catalogue. Do not strengthen these claims.
const BENEFITS = [
  ["Waterproof", "Will not swell or warp in bathrooms and kitchens."],
  ["Termite-proof", "Nothing in the core for insects to eat."],
  ["Moisture-proof", "Stable through humid summers and constant AC."],
  ["Formaldehyde-free", "No formaldehyde adhesives in the door."],
  ["Sound-insulating", "A dense core that keeps rooms quieter."],
  ["Flame-retardant", "Resists catching and spreading flame."],
];

const STEPS = [
  { title: "Measure", text: "We visit and measure every opening, including wall thickness for the frames." },
  { title: "Choose", text: "Pick a style, finish and handle for each room from the catalogue or samples." },
  { title: "Made to size", text: "Doors and frames are produced to your opening sizes." },
  { title: "Fitted", text: "Our partner's fitters hang the doors and fit the hardware, architraves and stops." },
];

const FORM_FIELDS = [
  [
    { name: "count", label: "How many doors?", summary: "Number of doors", placeholder: "e.g. 12" },
    { name: "property", label: "Property", type: "select", options: ["Villa", "Apartment", "Office", "Trade / contractor"] },
  ],
  { name: "catalogue", label: "Send me the full catalogue (PDF)", summary: "Send full catalogue", type: "check" },
];

function DoorsHero() {
  return (
    <section className="rf" style={{ position: "relative", overflow: "hidden", background: "#1b1b1b", padding: "0 5%" }}>
      <img
        className="rf-kb"
        src={`${DOORS}/room-scene-3.jpg`}
        alt="Light oak door with a glazed panel set in a dark feature wall"
        fetchpriority="high"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "62% 46%" }}
      />
      <div style={{ ...container, position: "relative", minHeight: 720, boxSizing: "border-box", padding: "72px 0 96px", display: "flex", alignItems: "center" }}>
        <div
          style={{
            flex: "0 1 570px",
            minWidth: 0,
            boxSizing: "border-box",
            background: "rgba(255,255,255,0.97)",
            borderLeft: `3px solid ${color.green}`,
            padding: "48px 48px 52px",
            boxShadow: "0 28px 70px rgba(0,0,0,0.28)",
          }}
        >
          <a href="/services" style={{ fontSize: 13, color: color.textMuted }}>← All services</a>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 26 }}>
            <span style={{ width: 36, height: 2, background: color.green, flexShrink: 0 }} />
            <span style={{ ...type.heroEyebrow, color: color.green }}>WPC doors · Supplied & fitted</span>
          </div>
          <h1 style={{ fontSize: "clamp(42px, 4.8vw, 66px)", lineHeight: 1, fontWeight: 700, marginTop: 20 }}>
            Interior doors, <em>made for Gulf homes.</em>
          </h1>
          <p style={{ margin: "22px 0 0", fontSize: 18, lineHeight: 1.6, color: color.textMuted }}>
            Wood-plastic composite doors that look like timber and ignore the things that ruin it here: water, humidity and
            termites.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 26px", marginTop: 32 }}>
            <a className="rf-btn" href="#contact" style={{ padding: "19px 30px", fontSize: 13 }}>Get a door quote</a>
            <a className="rf-link" href="#collections">See the collections ↓</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="rf rf-dark" style={{ background: color.dark, color: color.onDark, padding: "0 5%" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap" }}>
        {BENEFITS.map(([title, text]) => (
          <div key={title} style={{ flex: "1 1 180px", minWidth: 0, padding: "40px 22px 42px 0", boxSizing: "border-box" }}>
            <div style={{ width: 28, height: 2, background: color.mint }} />
            <div style={{ fontFamily: font.heading, fontSize: 25, fontWeight: 700, color: "#ffffff", marginTop: 16 }}>{title}</div>
            <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.55, color: color.onDarkMuted }}>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const cardText = { margin: "8px 0 0", fontSize: 15, lineHeight: 1.55, color: color.textMuted };

export default function InteriorDoorsPage() {
  const meta = usePageMeta({
    title: "WPC Interior Doors, Supplied and Fitted | Al Hadeeqa Contracting",
    description: DESCRIPTION,
    canonical: URL,
    ogImage: `https://alhadeeqacontracting.com${DOORS}/room-scene-3.jpg`,
    schemas: [
      serviceSchema({
        serviceType: "Interior Door Supply and Installation",
        name: "WPC Interior Doors",
        description: DESCRIPTION,
        serviceUrl: URL,
        catalog: doorCollections.map(({ title }) => `${title} doors`),
      }),
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Services", url: "https://alhadeeqacontracting.com/services" },
        { name: "Interior Doors", url: URL },
      ]),
      faqSchema(answeredFaqs(doorFAQs)),
    ],
  });

  return (
    <>
      {meta}
      <DoorsHero />
      <Benefits />
      <Section id="collections" padding="112px 5%">
        <SectionHead
          inline
          size="large"
          eyebrow="The collections"
          title={<>Eight styles. <em>Made to your opening sizes.</em></>}
          link={doorCataloguePdf ? { label: "Download the full catalogue →", href: doorCataloguePdf } : undefined}
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 52 }}>
          {doorCollections.map(({ title, code, image, text }) => (
            <article key={title} className="rf-card" style={{ flex: "1 1 270px", minWidth: 0, border: `1px solid ${color.line}`, background: "#ffffff", display: "flex", flexDirection: "column" }}>
              <div className="rf-zoom" style={{ borderBottom: `1px solid ${color.line}` }}>
                <img src={image} alt={`${title} doors`} loading="lazy" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} />
              </div>
              <div style={{ padding: "22px 24px 26px" }}>
                <div style={type.tag}>{code}</div>
                <h3 style={{ fontSize: 28, marginTop: 8 }}>{title}</h3>
                <p style={cardText}>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <PhotoBandSide
        side="right"
        image={`${DOORS}/room-scene-1.jpg`}
        alt="Flush oak door set into a timber-panelled wall beside a dining table"
        position="30% 55%"
        eyebrow="In the room"
        title={<>One finish through the whole house. <em>Or a different door for every room.</em></>}
        text="Either way the frames, architraves and handles are matched, and every door is made to its own opening."
        link={{ label: "Get a door quote →", href: "#contact" }}
      />
      <Section background={color.soft} padding="104px 5% 112px">
        <SectionHead eyebrow="Make it yours" title={<>Finish, shape <em>and hardware.</em></>} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 48 }}>
          {doorOptions.map(({ title, image, alt, text }) => (
            <article key={title} className="rf-card" style={{ flex: "1 1 340px", minWidth: 0, background: "#ffffff", border: `1px solid ${color.line}` }}>
              <div style={{ background: "#ffffff", padding: 22, borderBottom: `1px solid ${color.line}` }}>
                <img src={image} alt={alt} loading="lazy" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "contain", display: "block" }} />
              </div>
              <div style={{ padding: "24px 26px 28px" }}>
                <h3 style={{ fontSize: 28 }}>{title}</h3>
                <p style={cardText}>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section padding="104px 5% 96px">
        <SectionHead eyebrow="How it works" title={<>Four steps from <em>measure to fitted.</em></>} />
        <StepsRow steps={STEPS} />
      </Section>
      <CrossLinkBand
        title={<>Building a villa with us? <em>The doors come with the build.</em></>}
        text="Doors and frames are quoted, made and fitted as part of the finishes, on the same programme as everything else."
        link={{ label: "Villa construction →", href: "/services/construction" }}
      />
      <FaqSection title="About the doors." faqs={doorFAQs} />
      <ContactBlock
        service="Interior doors"
        title={<>Tell us how many doors. <em>We will bring samples.</em></>}
        formTitle="Get a door quote"
        fields={FORM_FIELDS}
      />
    </>
  );
}
