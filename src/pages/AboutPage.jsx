import { COMPANY_PROFILE_PDF, founder } from "../data/company";
import { JAN_BRANDS } from "../data/janBrands";
import { breadcrumbSchema } from "../data/schemas";
import { WARRANTY_COVERED, WARRANTY_NOT_COVERED } from "../data/warranty";
import { usePageMeta } from "../hooks/usePageMeta";
import { DashList, Mosaic, Section, SectionHead, StatBand } from "../sections/Blocks";
import ContactBlock from "../sections/ContactBlock";
import { SplitHero } from "../sections/Heroes";
import { color, container, font, type } from "../styles/tokens";

const FLEET = "/assets/images/fleet";

const FIGURES = [
  { value: "35+", label: "Years in the UAE" },
  { value: "500+", label: "Projects completed" },
  { value: "50+", label: "In-house crew" },
  { value: "2009", label: "Established in Dubai" },
];

const CREDENTIALS = [
  ["ISO 9001:2015", "Quality management"],
  ["ISO 14001:2015", "Environmental management"],
  ["OHSAS 18001:2007", "Health and safety"],
  ["No. 1064775", "Dubai Municipality contractor registration"],
];

const PLANT = [
  { image: `${FLEET}/volvo-l110f-wheel-loader.jpg`, caption: "Volvo L110F wheel loader", position: "50% 25%" },
  { image: `${FLEET}/tipper-truck.jpg`, caption: "Tipper truck" },
  { image: `${FLEET}/concrete-pump-truck.jpg`, caption: "Concrete pump truck" },
  { image: `${FLEET}/skid-steer-loader.jpg`, caption: "Skid-steer loader" },
  { image: `${FLEET}/crew-bus.jpg`, caption: "Crew transport" },
];

const caps = { fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: color.textMuted };

function Story() {
  const text = { ...type.body, fontSize: 17 };
  return (
    <section id="story" className="rf" style={{ padding: "120px 5%", scrollMarginTop: 104 }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "64px 88px", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 400px", minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.green }}>Who we are</div>
          <h2 style={{ ...type.h2Large, marginTop: 16 }}>An established name, <em>delivered by people who stay.</em></h2>
          <div style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 40, paddingTop: 28, borderTop: `1px solid ${color.line}` }}>
            {founder.photo && (
              <img src={founder.photo} alt={founder.name} loading="lazy" style={{ width: 96, height: 96, flex: "0 0 96px", objectFit: "cover", display: "block" }} />
            )}
            <div>
              <div style={{ fontFamily: font.heading, fontSize: 26, fontWeight: 700 }}>{founder.name}</div>
              <div style={{ ...caps, marginTop: 6 }}>{founder.title}</div>
            </div>
          </div>
        </div>
        <div style={{ flex: "1.2 1 480px", minWidth: 0 }}>
          <p style={{ margin: 0, fontFamily: font.heading, fontSize: 30, fontWeight: 600, lineHeight: 1.3, color: color.ink }}>
            Al Hadeeqa Contracting was established in 2009 by Engr. Muhammad Ashraf Jan, who has been building in the UAE since the
            1990s.
          </p>
          <p style={{ ...text, margin: "26px 0 0" }}>
            The company started with villas and grew outward from there: G+1 buildings, warehouses, and the groundworks, glass,
            waterproofing and maintenance that sit around them.
          </p>
          <p style={{ ...text, margin: "16px 0 0" }}>
            We do not hand your project to strangers. Our in-house crew handles groundwork, structure, finishes and upkeep, with one
            point of contact and one accountable team.
          </p>
          <p style={{ ...text, margin: "16px 0 0" }}>
            That continuity is why clients come back. Whatever the scope, the same crew, the same standards and the same
            accountability apply.
          </p>
        </div>
      </div>
    </section>
  );
}

function Warranty() {
  const panel = { flex: "1 1 280px", minWidth: 0, boxSizing: "border-box", border: `1px solid ${color.lineDark}`, padding: "32px 30px 34px" };
  return (
    <section className="rf rf-dark" style={{ background: color.dark, color: color.onDark, padding: "120px 5% 124px" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "56px 88px", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 380px", minWidth: 0 }}>
          <div style={{ fontFamily: font.heading, fontSize: "clamp(96px, 12vw, 180px)", fontWeight: 700, lineHeight: 0.82, color: color.mint }}>10</div>
          <div style={{ ...type.heroEyebrow, marginTop: 18 }}>Year warranty</div>
          <h2 style={{ ...type.h2, marginTop: 22, color: "#ffffff" }}>What it covers, <em>in writing.</em></h2>
          <p style={{ ...type.body, margin: "20px 0 0", color: color.onDarkMuted, maxWidth: 440 }}>
            A 10-year structural warranty on carports, pergolas and shading structures we make and install, and a 10-year material
            and workmanship warranty on our waterproofing systems. Terms are confirmed in writing at contract signature.
          </p>
        </div>
        <div style={{ flex: "1.3 1 480px", minWidth: 0, display: "flex", flexWrap: "wrap", gap: 24 }}>
          <div style={{ ...panel, background: "#162219" }}>
            <div style={{ ...type.tag, color: color.mint, marginBottom: 18 }}>Covered</div>
            <DashList items={WARRANTY_COVERED} style={{ color: color.onDark }} dashColor={color.mint} />
          </div>
          <div style={panel}>
            <div style={{ ...type.tag, color: color.onDarkMuted, marginBottom: 18 }}>Not covered</div>
            <DashList items={WARRANTY_NOT_COVERED} style={{ color: color.onDarkMuted }} dashColor="#6b776d" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <Section padding="112px 5%">
      <SectionHead eyebrow="Part of the Jan Group" title={<>Three brands. <em>One standard of work.</em></>} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 48 }}>
        {JAN_BRANDS.map(({ id, name, desc, href, current }) => (
          <div
            key={id}
            className={current ? "rf-dark" : undefined}
            style={{
              flex: "1 1 320px",
              minWidth: 0,
              boxSizing: "border-box",
              padding: "36px 34px 38px",
              background: current ? color.green : "#ffffff",
              border: `1px solid ${current ? color.green : color.line}`,
            }}
          >
            <h3 style={{ fontSize: 32, color: current ? "#ffffff" : color.ink }}>{name}</h3>
            <p style={{ margin: "12px 0 22px", fontSize: 15, lineHeight: 1.6, color: current ? color.bandLabel : color.textMuted }}>{desc}</p>
            {current ? (
              <span style={{ ...type.tag, color: color.mint }}>You are here</span>
            ) : (
              <a href={href} target="_blank" rel="noreferrer" style={type.label}>Visit site →</a>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

function CompanyProfile() {
  return (
    <section className="rf" style={{ padding: "0 5% 112px" }}>
      <div
        style={{
          ...container,
          background: color.soft,
          border: `1px solid ${color.line}`,
          boxSizing: "border-box",
          padding: "44px 48px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px 48px",
        }}
      >
        <div style={{ flex: "1 1 480px", minWidth: 0 }}>
          <h3 style={{ fontSize: 34 }}>Download our company profile</h3>
          <p style={{ ...type.body, margin: "10px 0 0" }}>Services, credentials, certifications and completed projects in one PDF.</p>
        </div>
        <a className="rf-btn" href={COMPANY_PROFILE_PDF} target="_blank" rel="noreferrer">Download PDF ↓</a>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const meta = usePageMeta({
    title: "About Us, Licensed Contractor Since 2009 | Al Hadeeqa Contracting",
    description:
      "A licensed Dubai contractor established in 2009 by Engr. Muhammad Ashraf Jan. In-house crew of 50+, our own plant, ISO 9001 and ISO 14001 certified.",
    canonical: "https://alhadeeqacontracting.com/about",
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/about.jpg",
    schemas: [
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "About", url: "https://alhadeeqacontracting.com/about" },
      ]),
    ],
  });

  return (
    <>
      {meta}
      <SplitHero
        backLink={{ label: "Home", href: "/" }}
        image="/assets/images/services/construction.jpg"
        alt="Al Hadeeqa crew on a concrete frame under construction"
        position="50% 45%"
        eyebrow="About Al Hadeeqa"
        title={<>A licensed contractor <em>with depth, not just range.</em></>}
        lead="Established in 2009, led by a founder and team with more than 35 years on UAE sites, and built around a crew that stays."
        primary={{ label: "Speak to our team", href: "#contact", style: { padding: "18px 26px", fontSize: 12 } }}
        secondary={{ label: "Read our story ↓", href: "#story" }}
      />
      <StatBand stats={FIGURES} />
      <Story />
      <Section background={color.soft} padding="112px 5%">
        <SectionHead eyebrow="Credentials" title={<>Licensed, certified <em>and registered.</em></>} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 48 }}>
          {CREDENTIALS.map(([name, scope]) => (
            <div
              key={name}
              style={{ flex: "1 1 240px", minWidth: 0, boxSizing: "border-box", background: "#ffffff", border: `1px solid ${color.line}`, borderTop: `3px solid ${color.green}`, padding: "30px 28px 32px" }}
            >
              <div style={{ fontFamily: font.heading, fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>{name}</div>
              <div style={{ ...caps, marginTop: 12, lineHeight: 1.5 }}>{scope}</div>
            </div>
          ))}
        </div>
      </Section>
      <Section padding="120px 5%">
        <SectionHead
          size="large"
          eyebrow="Our own plant"
          title={<>We own the machines, <em>the trucks and the transport.</em></>}
          link={{ label: "Hire our equipment →", href: "/rentals" }}
        />
        <p style={{ ...type.body, fontSize: 17, margin: "22px 0 0", maxWidth: 620 }}>
          Nothing on our sites waits for a hire company. Loaders, pump trucks, tippers and crew transport are ours, which is how
          programmes are kept.
        </p>
        <Mosaic photos={PLANT} marginTop={48} />
      </Section>
      <Warranty />
      <Brands />
      <CompanyProfile />
      <ContactBlock title={<>Ready to start? <em>We are one call away.</em></>} formTitle="Tell us what you are planning" />
    </>
  );
}
