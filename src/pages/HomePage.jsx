import { addons } from "../data/addons";
import { fleet } from "../data/fleet";
import { breadcrumbSchema, organizationSchema, websiteSchema } from "../data/schemas";
import { HEADLINE_STATS } from "../data/stats";
import { usePageMeta } from "../hooks/usePageMeta";
import { FocusTile, Mosaic, SectionHead, StatBand } from "../sections/Blocks";
import ContactBlock from "../sections/ContactBlock";
import { PhotoHero } from "../sections/Heroes";
import { color, container, type } from "../styles/tokens";

const PROJECTS = "/assets/images/projects";

const FOCUS = [
  { title: "Villa Construction", sub: "Dubai", href: "/services/construction", image: `${PROJECTS}/proj-01.jpg`, alt: "Completed villa in Jumeirah" },
  { title: "G+1 Buildings", sub: "Dubai", href: "/services/g1-buildings", image: `${PROJECTS}/proj-07.jpg`, alt: "Commercial building built by Al Hadeeqa" },
  { title: "Equipment Rental", sub: "Day · Week · Month", href: "/rentals", image: "/assets/images/fleet/wheel-loader.jpg", alt: "Al Hadeeqa wheel loader" },
  { title: "Dewatering & Shoring", sub: "Sharjah & Ajman", href: "/services/dewatering-shoring", image: `${PROJECTS}/proj-27.jpg`, alt: "Shored excavation" },
];

const HOME_FLEET = ["Wheel loader", "Skid-steer loader", "Concrete pump truck", "Tipper truck"].map((name) =>
  fleet.find((machine) => machine.name === name)
);

const MORE_SERVICES = [
  ["Luxury Pergolas", "/services/pergolas"],
  ["Premium Carports", "/services/carports"],
  ["Glass & Aluminium", "/services/glass-aluminium"],
  ["Waterproofing", "/services/waterproofing"],
  ["Excavation", "/services/excavation"],
  ["Demolition", "/services/demolition"],
  ["Glass Rooms & Partitions", "/services/glassrooms"],
  ["Painting", "/services/maintenance"], // painting has no page of its own; maintenance covers it
  ["Maintenance", "/services/maintenance"],
];

const PROJECT_PHOTOS = [
  { image: `${PROJECTS}/proj-03.jpg`, caption: "Villa Complex · Sharjah" },
  { image: `${PROJECTS}/proj-01.jpg`, caption: "Luxury Villa · Jumeirah" },
  { image: `${PROJECTS}/proj-02.jpg`, caption: "Residential Villa · Dubai" },
  { image: `${PROJECTS}/proj-06.jpg`, caption: "Residential Villa · Sharjah" },
  { image: `${PROJECTS}/proj-04.jpg`, caption: "Grand Villa · Dubai" },
];

const titleCase = (name) => name.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

function VillaSpotlight() {
  return (
    <section className="rf" style={{ padding: "128px 5%" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "72px 88px", alignItems: "center" }}>
        <div style={{ flex: "1 1 460px", minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.green }}>What we are known for</div>
          <h2 style={{ fontSize: "clamp(40px, 5vw, 70px)", lineHeight: 1.02, marginTop: 18 }}>
            We build villas. <em>Everything else grew from that.</em>
          </h2>
          <p style={{ ...type.body, fontSize: 18, margin: "24px 0 0", maxWidth: 520 }}>
            Villa construction is the work Al Hadeeqa was built on. Municipality approvals, structure, MEP and finishes are
            handled by one contractor, from foundation to handover.
          </p>
          <div style={{ borderTop: `1px solid ${color.line}`, marginTop: 32, paddingTop: 22 }}>
            <div style={{ ...type.eyebrow, letterSpacing: "0.18em", color: color.textMuted }}>Add while we build</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
              {["Safe rooms", "Car lifts", "Pergolas", "Swimming pools"].map((label) => (
                <a key={label} className="rf-chip" href="/services/construction#addons">{label}</a>
              ))}
            </div>
          </div>
          <a className="rf-btn" href="/services/construction" style={{ marginTop: 36 }}>Explore villa construction →</a>
        </div>
        <div style={{ flex: "1.1 1 480px", minWidth: 0, position: "relative", paddingBottom: 64 }}>
          <div className="rf-zoom" style={{ marginLeft: "12%" }}>
            <img
              src={`${PROJECTS}/proj-03.jpg`}
              alt="Villa complex built by Al Hadeeqa"
              loading="lazy"
              style={{ width: "100%", aspectRatio: "5 / 4", objectFit: "cover", display: "block" }}
            />
          </div>
          <img
            src={`${PROJECTS}/proj-23.jpg`}
            alt="Villa under construction"
            loading="lazy"
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              width: "46%",
              aspectRatio: "1 / 1",
              objectFit: "cover",
              border: "8px solid #ffffff",
              boxSizing: "border-box",
              boxShadow: "0 18px 44px rgba(20,31,22,0.22)",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 28,
              background: color.green,
              color: "#ffffff",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              padding: "10px 14px",
            }}
          >
            Our specialty
          </div>
        </div>
      </div>
    </section>
  );
}

function AddOns() {
  return (
    <section className="rf rf-dark" style={{ background: color.dark, color: color.onDark, padding: "120px 5% 124px" }}>
      <div style={container}>
        <SectionHead
          dark
          size="large"
          eyebrow="Villa add-ons"
          title={<>Building from scratch? <em>Add these while the ground is open.</em></>}
          aside="Each of these costs less and goes in cleaner as part of the original build than as a retrofit to a finished villa."
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 56 }}>
          {addons.map((addon) => (
            <article
              key={addon.title}
              style={{
                flex: "1 1 240px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                boxSizing: "border-box",
                ...(addon.image ? {} : { border: `1px solid ${color.lineDark}`, padding: "20px 24px 28px" }),
              }}
            >
              {addon.image && (
                <div className="rf-zoom">
                  <img src={addon.image} alt={addon.alt} loading="lazy" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} />
                </div>
              )}
              <h3 style={{ fontSize: 30, color: "#ffffff", marginTop: 8 }}>{addon.title}</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: color.onDarkMuted }}>{addon.text}</p>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 52 }}>
          <a className="rf-btn-light rf-btn-light-small" href="/services/construction#addons">See the add-ons in detail →</a>
        </div>
      </div>
    </section>
  );
}

function FleetPreview() {
  return (
    <section className="rf" style={{ background: color.soft, padding: "120px 5% 124px" }}>
      <div style={container}>
        <SectionHead
          eyebrow="Equipment rental"
          title={<>The machines we own. <em>Available to hire.</em></>}
          link={{ label: "View the full fleet →", href: "/rentals" }}
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 52 }}>
          {HOME_FLEET.map((machine) => (
            <article
              key={machine.name}
              className="rf-card"
              style={{ flex: "1 1 250px", minWidth: 0, background: "#ffffff", border: `1px solid ${color.line}`, display: "flex", flexDirection: "column" }}
            >
              <div className="rf-zoom">
                <img
                  src={machine.image}
                  alt={`${titleCase(machine.name)} owned by Al Hadeeqa`}
                  loading="lazy"
                  style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
                />
              </div>
              <div style={{ padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                <h3 style={{ fontSize: 26 }}>{titleCase(machine.name)}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: color.textMuted }}>
                  {[machine.spec, "Operator available"].filter(Boolean).join(" · ")}
                </p>
                <a href="/rentals" style={{ ...type.label, marginTop: "auto", paddingTop: 12 }}>Check availability →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewServices() {
  return (
    <section className="rf" style={{ padding: "120px 5% 96px" }}>
      <div style={container}>
        <SectionHead size="large" eyebrow="New at Al Hadeeqa" title={<>Two finishes <em>we now deliver ourselves.</em></>} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 52 }}>
          <FocusTile
            wide
            title="Epoxy Flooring"
            sub="Garages · Warehouses · Showrooms"
            href="/services/epoxy-flooring"
            image="/assets/images/epoxy/STOCK-hero-warehouse-floor.jpg"
            alt="High-gloss coated floor"
          />
          <FocusTile
            wide
            title="Interior Doors"
            sub="WPC · Supplied & fitted"
            href="/services/doors"
            image="/assets/images/doors/room-scene-2.jpg"
            alt="Dark panelled interior door beside a lit shelving wall"
          />
        </div>
      </div>
    </section>
  );
}

function EverythingElse() {
  return (
    <section className="rf" style={{ padding: "0 5% 120px" }}>
      <div
        style={{
          ...container,
          borderTop: `1px solid ${color.line}`,
          paddingTop: 64,
          display: "flex",
          flexWrap: "wrap",
          gap: "28px 56px",
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "1 1 300px", maxWidth: 400 }}>
          <h2 style={{ fontSize: 38, lineHeight: 1.1 }}>Everything else we do</h2>
          <p style={{ ...type.body, margin: "14px 0 0" }}>The same crew covers the rest of the job, from groundwork to maintenance.</p>
        </div>
        <div style={{ flex: "2 1 480px", minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {MORE_SERVICES.map(([label, href]) => (
              <a key={label} className="rf-chip rf-chip-large" href={href}>{label}</a>
            ))}
          </div>
          <a className="rf-btn" href="/services" style={{ marginTop: 28 }}>See all services →</a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const meta = usePageMeta({
    title: "Villa Construction in Dubai, Built by One Team | Al Hadeeqa Contracting",
    description:
      "From the first excavation to the keys in your hand. Al Hadeeqa builds villas and G+1 buildings in Dubai with its own crew. Equipment rental, and dewatering and shoring in Sharjah and Ajman.",
    canonical: "https://alhadeeqacontracting.com/",
    ogImage: `https://alhadeeqacontracting.com${PROJECTS}/proj-28.jpg`,
    schemas: [
      organizationSchema,
      websiteSchema,
      breadcrumbSchema([{ name: "Al Hadeeqa Contracting", url: "https://alhadeeqacontracting.com" }]),
    ],
  });

  return (
    <>
      {meta}
      <PhotoHero
        backLink={false}
        image={`${PROJECTS}/proj-28.jpg`}
        alt="Modern villa with a swimming pool"
        position="50% 58%"
        shade="linear-gradient(90deg, rgba(9,17,11,0.90) 0%, rgba(9,17,11,0.68) 38%, rgba(9,17,11,0.12) 72%, rgba(9,17,11,0) 100%), linear-gradient(0deg, rgba(9,17,11,0.86) 0%, rgba(9,17,11,0.20) 44%, rgba(9,17,11,0) 60%)"
        minHeight={900}
        padding="96px 0 290px"
        eyebrow="Building villas in Dubai since 2009"
        title={<>Villa construction in Dubai. <em>Built by one team.</em></>}
        titleStyle={{ fontSize: "clamp(54px, 7.6vw, 116px)", lineHeight: 0.95, marginTop: 24, maxWidth: 1040 }}
        lead="From the first excavation to the keys in your hand. Al Hadeeqa builds villas and G+1 buildings with its own crew, so nothing is passed down a chain of subcontractors."
        leadStyle={{ fontSize: 20, marginTop: 28, maxWidth: 580 }}
        actionsStyle={{ marginTop: 38 }}
        primary={{ label: "Plan Your Villa", href: "#contact", style: { padding: "20px 32px" } }}
        secondary={{ label: "See all services →", href: "/services" }}
      />
      <section className="rf" style={{ padding: "0 5%", position: "relative" }}>
        <div style={{ maxWidth: 1240, margin: "-206px auto 0", position: "relative", display: "flex", flexWrap: "wrap", gap: 16 }}>
          {FOCUS.map((tile, i) => (
            <FocusTile key={tile.href} number={`0${i + 1}`} {...tile} />
          ))}
        </div>
      </section>
      <VillaSpotlight />
      <StatBand stats={HEADLINE_STATS} />
      <AddOns />
      <FleetPreview />
      <NewServices />
      <EverythingElse />
      <section className="rf" style={{ background: color.soft, padding: "120px 5% 124px" }}>
        <div style={container}>
          <SectionHead
            size="large"
            eyebrow="Projects"
            title={<>Proof of work <em>across the UAE.</em></>}
            link={{ label: "Browse all projects →", href: "/projects" }}
          />
          <Mosaic photos={PROJECT_PHOTOS} />
        </div>
      </section>
      <ContactBlock title={<>Ready to start? <em>We are one call away.</em></>} formTitle="Tell us what you are planning" />
    </>
  );
}
