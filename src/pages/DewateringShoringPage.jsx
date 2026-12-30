import SiteVideo from "../components/SiteVideo";
import { dewateringShoringFAQs } from "../data/faqs";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import { answeredFaqs, CrossLinkBand, FaqSection, Mosaic, FactStrip, Section, SectionHead, StepsRow } from "../sections/Blocks";
import ContactBlock from "../sections/ContactBlock";
import RelatedServices from "../sections/RelatedServices";
import ServiceHero from "../sections/ServiceHero";
import { color, container, font, type } from "../styles/tokens";

const IMAGES = "/assets/images";
const URL = "https://alhadeeqacontracting.com/services/dewatering-shoring";
const DESCRIPTION =
  "Groundwater control and excavation support in Sharjah and Ajman for basements, pools and deep foundations, designed together and run by one crew.";

const FACTS = [
  { tag: "Where", text: "Sharjah and Ajman." },
  { tag: "Dewatering", text: "Wellpoint, deep well and sump pumping." },
  { tag: "Shoring", text: "Sheet piling and retaining systems." },
  { tag: "Power", text: "Generator-backed, so a power cut does not flood the dig." },
];

const METHODS = [
  {
    group: "Dewatering",
    items: [
      ["Wellpoint dewatering", "Closely spaced small wells on a header pipe and vacuum pump. Draws the water table down evenly by 4 to 6 m. The usual choice for basements and pools in sandy coastal soil."],
      ["Deep well dewatering", "Larger wells with submersible pumps for excavations that go below 6 m."],
      ["Sump pumping", "Collection sumps and pumps for open excavations where inflow is light."],
    ],
  },
  {
    group: "Shoring",
    items: [
      ["Sheet piling", "Interlocking steel sheets driven around the excavation to hold the sides and limit water inflow."],
      ["Retaining systems", "Soldier piles, lagging and bracing for cuts beside roads, boundaries and neighbouring buildings."],
      ["Basement support", "Temporary support that stays in place until the permanent basement walls can take the load."],
    ],
  },
];

const SITUATIONS = [
  ["Basements & deep foundations", "Any excavation that goes below the water table."],
  ["Swimming pools", "Dry, stable sides while the shell is poured."],
  ["Tanks & utility trenches", "Underground tanks, lift pits and service corridors."],
  ["Tight plots", "Cuts beside roads, boundary walls and neighbours."],
];

const STEPS = [
  { title: "Site visit", text: "We review the soil report, the depth and what is next door." },
  { title: "Design", text: "Dewatering and shoring are designed together for the dig." },
  { title: "Install", text: "Walls go in, wells are sunk and pumps are commissioned." },
  { title: "Monitor", text: "Water levels and wall movement are checked while the excavation is open." },
  { title: "Remove", text: "Systems come out once the permanent structure can take over." },
];

const PHOTOS = [
  { image: `${IMAGES}/projects/proj-27.jpg`, caption: "Excavation & shoring" },
  { image: `${IMAGES}/projects/proj-26.jpg`, caption: "Shoring works" },
  { image: `${IMAGES}/rentals/shoring-1.webp`, caption: "Shoring beside an existing building" },
];

const FORM_FIELDS = [
  [
    { name: "emirate", label: "Emirate", type: "select", options: ["Sharjah", "Ajman"] },
    { name: "depth", label: "Excavation depth (approx.)", summary: "Excavation depth", placeholder: "e.g. 4 m" },
  ],
  { name: "needs", label: "What do you need?", summary: "Needed", type: "checks", options: ["Dewatering", "Shoring", "Excavation"] },
];

function OneSystem() {
  const text = { ...type.body, fontSize: 17, maxWidth: 520 };
  return (
    <section className="rf" style={{ padding: "120px 5%" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "64px 88px", alignItems: "center" }}>
        <div style={{ flex: "1 1 440px", minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.green }}>Why one contractor for both</div>
          <h2 style={{ ...type.h2Large, marginTop: 16 }}>The pumps and the walls <em>are designed as one system.</em></h2>
          <p style={{ ...text, margin: "22px 0 0" }}>
            Lowering the groundwater takes pressure off the retaining walls. Designing the dewatering to suit the shoring makes the
            whole excavation more stable and often lets the shoring be lighter.
          </p>
          <p style={{ ...text, margin: "14px 0 0" }}>
            When two contractors split the work, each designs for the worst case. When one does both, the dig is quicker to open
            and cheaper to hold.
          </p>
        </div>
        <div style={{ flex: "1 1 440px", minWidth: 0, position: "relative", paddingBottom: 56 }}>
          <div className="rf-zoom" style={{ marginLeft: "10%" }}>
            <img
              src={`${IMAGES}/projects/proj-27.jpg`}
              alt="Shored excavation on an Al Hadeeqa site"
              loading="lazy"
              style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
            />
          </div>
          <img
            src={`${IMAGES}/services/shoring.jpeg`}
            alt="Completed shoring wall around an excavation"
            loading="lazy"
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              width: "54%",
              aspectRatio: "16 / 9",
              objectFit: "cover",
              border: "8px solid #ffffff",
              boxSizing: "border-box",
              boxShadow: "0 18px 44px rgba(20,31,22,0.22)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function Methods() {
  return (
    <Section id="methods" dark padding="120px 5% 124px">
      <SectionHead dark size="large" eyebrow="The methods" title={<>Six tools. <em>We pick from them after the soil report.</em></>} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", marginTop: 56 }}>
        {METHODS.map(({ group, items }) => (
          <div key={group} style={{ flex: "1 1 440px", minWidth: 0 }}>
            <div style={{ ...type.heroEyebrow, letterSpacing: "0.22em", paddingBottom: 16, borderBottom: `2px solid ${color.mint}` }}>{group}</div>
            {items.map(([title, text], i) => (
              <div key={title} style={{ display: "flex", gap: 24, padding: "26px 0", borderBottom: `1px solid ${color.lineDark}` }}>
                <div style={{ fontFamily: font.heading, fontSize: 30, fontWeight: 700, color: color.mint, lineHeight: 1, flex: "0 0 44px" }}>0{i + 1}</div>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ fontSize: 28, color: "#ffffff" }}>{title}</h3>
                  <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.65, color: color.onDarkMuted }}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}

export default function DewateringShoringPage() {
  const meta = usePageMeta({
    title: "Dewatering & Shoring in Sharjah and Ajman | Al Hadeeqa Contracting",
    description: DESCRIPTION,
    canonical: URL,
    ogImage: `https://alhadeeqacontracting.com${IMAGES}/projects/proj-27.jpg`,
    schemas: [
      serviceSchema({
        serviceType: "Dewatering and Shoring",
        name: "Dewatering & Shoring in Sharjah and Ajman",
        description: DESCRIPTION,
        serviceUrl: URL,
        catalog: METHODS.flatMap(({ items }) => items.map(([title]) => title)),
        areas: ["Sharjah", "Ajman"],
      }),
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Services", url: "https://alhadeeqacontracting.com/services" },
        { name: "Dewatering & Shoring", url: URL },
      ]),
      faqSchema(answeredFaqs(dewateringShoringFAQs)),
    ],
  });

  return (
    <>
      {meta}
      <ServiceHero
        title="Dewatering & Shoring"
        subtitle="Sharjah and Ajman"
        description="Groundwater control and excavation support for basements, pools and deep foundations, designed together and run by one crew."
        tags={["Sharjah", "Ajman", "Groundwater Control", "Excavation Support"]}
        image={`${IMAGES}/services/shoring.jpeg`}
        alt="Dry basement excavation held open by steel and concrete panel shoring"
        position="70% 50%"
        primary={{ label: "Request a site visit", href: "#contact" }}
        secondary={{ label: "See the methods ↓", href: "#methods" }}
      />
      <FactStrip cells={FACTS} />
      <OneSystem />
      <Methods />
      <Section padding="112px 5% 96px">
        <SectionHead eyebrow="Where it is needed" title={<>Four situations <em>we are called for.</em></>} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0 32px", marginTop: 40 }}>
          {SITUATIONS.map(([title, text], i) => (
            <div key={title} style={{ flex: "1 1 240px", minWidth: 0, borderTop: `2px solid ${color.green}`, padding: "22px 0 24px" }}>
              <div style={{ fontFamily: font.heading, fontSize: 22, fontWeight: 700, color: color.green }}>0{i + 1}</div>
              <h3 style={{ fontSize: 26, marginTop: 8 }}>{title}</h3>
              <p style={{ ...type.body, fontSize: 15, margin: "8px 0 0" }}>{text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section background={color.soft} padding="104px 5% 96px">
        <SectionHead eyebrow="How it runs" title={<>From soil report <em>to backfill.</em></>} />
        <StepsRow steps={STEPS} />
      </Section>
      <Section padding="112px 5%">
        <SectionHead eyebrow="On site" title="Excavations we have held open." />
        <div className="rf-video-side">
          <SiteVideo
            src="/assets/videos/shoring-wall-walkthrough.mp4"
            poster={`${IMAGES}/services/shoring-wall-poster.jpg`}
            label="Walk along a steel shoring wall holding back an excavation"
            ratio="9 / 16"
          />
          <Mosaic photos={PHOTOS} marginTop={0} />
        </div>
      </Section>
      <CrossLinkBand
        title={<>Working in Dubai? <em>Hire the pumps.</em></>}
        text="Dewatering and shoring are carried out in Sharjah and Ajman. In Dubai, our dewatering pumps and plant are available to hire."
        link={{ label: "Equipment rental →", href: "/rentals" }}
      />
      <FaqSection title="Asked before most digs." faqs={dewateringShoringFAQs} />
      <RelatedServices serviceId="dewatering-shoring" phrase="dewatering and shoring" />
      <ContactBlock
        service="Dewatering & shoring"
        title={<>Send us the depth and the location. <em>We will come and look.</em></>}
        formTitle="Request a site visit"
        fields={FORM_FIELDS}
      />
    </>
  );
}
