import { CONTACT_PHONE_DISPLAY, CONTACT_TEL_URL, CONTACT_WHATSAPP_URL } from "../constants/contact";
import { office } from "../data/company";
import { breadcrumbSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import { DashList, Section, SectionHead } from "../sections/Blocks";
import { DETAILS_FIELD, EnquiryForm, NAME_ROW } from "../sections/ContactBlock";
import { HeroEyebrow } from "../sections/Heroes";
import { color, container, font, type } from "../styles/tokens";

const ROWS = [
  ["WhatsApp", CONTACT_PHONE_DISPLAY, CONTACT_WHATSAPP_URL],
  ["Call", CONTACT_PHONE_DISPLAY, CONTACT_TEL_URL],
  ["Email", "alhadeeqallc@gmail.com", "mailto:alhadeeqallc@gmail.com"],
];

const DEWATERING = "Dewatering & shoring";

const FORM_ROWS = [
  {
    name: "service",
    label: "What do you need?",
    type: "chips",
    isService: true,
    options: ["Villa construction", "Remodeling or extension", "G+1 building", "Equipment rental", DEWATERING, "Epoxy flooring", "Doors", "Something else"],
  },
  NAME_ROW,
  {
    name: "location",
    label: "Where is the project?",
    summary: "Project location",
    type: "select",
    options: ["Dubai", "Sharjah", "Ajman", "Elsewhere in the UAE"],
    // Dewatering and shoring are only carried out in these two
    optionsFor: ({ service }) => (service === DEWATERING ? ["Sharjah", "Ajman"] : ["Dubai", "Sharjah", "Ajman", "Elsewhere in the UAE"]),
  },
  { ...DETAILS_FIELD, rows: 4 },
];

const EMIRATES = [
  ["Dubai", ["Villa construction", "G+1 buildings", "Equipment rental", "Epoxy flooring", "Interior doors"]],
  ["Sharjah", ["Dewatering", "Shoring", "Excavation packages"]],
  ["Ajman", ["Dewatering", "Shoring", "Excavation packages"]],
];

const QUICK_LINKS = [
  ["Villa Construction", "Plan a villa", "/services/construction#contact"],
  ["G+1 Buildings", "Discuss a building", "/services/g1-buildings#contact"],
  ["Equipment Rental", "Check availability", "/rentals#contact"],
  ["Epoxy Flooring", "Get a flooring quote", "/services/epoxy-flooring#contact"],
];

function Talk() {
  const rule = "1px solid rgba(255,255,255,0.18)";
  return (
    <section id="contact" className="rf rf-dark" style={{ background: color.contactGreen, color: color.onDark, padding: "96px 5% 112px", scrollMarginTop: 104 }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "56px 80px", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 440px", minWidth: 0 }}>
          <HeroEyebrow>Contact</HeroEyebrow>
          <h1 style={{ fontSize: "clamp(48px, 6vw, 88px)", lineHeight: 0.98, fontWeight: 700, marginTop: 22, color: "#ffffff" }}>
            Talk to the people <em>who will build it.</em>
          </h1>
          <p style={{ ...type.lead, margin: "24px 0 0", color: color.heroLead, maxWidth: 500 }}>
            Messages go straight to the contractor, not a call centre. We reply on WhatsApp within 2 hours.
          </p>
          <div style={{ marginTop: 40, borderTop: rule }}>
            {ROWS.map(([label, value, href]) => (
              <a
                key={label}
                href={href}
                {...(label === "WhatsApp" ? { target: "_blank", rel: "noreferrer" } : {})}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "24px 0", borderBottom: rule, color: "#ffffff" }}
              >
                <span style={{ minWidth: 0 }}>
                  <span style={{ ...type.tag, display: "block", color: color.mint }}>{label}</span>
                  <span style={{ display: "block", fontFamily: font.heading, fontSize: 32, fontWeight: 700, marginTop: 4, overflowWrap: "anywhere" }}>{value}</span>
                </span>
                <span aria-hidden="true" style={{ fontSize: 22, color: color.mint }}>→</span>
              </a>
            ))}
          </div>
        </div>
        <EnquiryForm
          className="rf-form-large"
          rows={FORM_ROWS}
          footnote={({ service }) => (
            <p aria-live="polite" style={{ margin: 0, fontSize: 13, color: color.textMuted }}>
              Selected: <strong style={{ color: color.ink }}>{service}</strong>. No spam, ever.
            </p>
          )}
        >
          <h2 style={{ fontSize: 36, lineHeight: 1.1 }}>Tell us what you are planning</h2>
        </EnquiryForm>
      </div>
    </section>
  );
}

function Office() {
  const rows = [
    ["Address", office.address],
    ...(office.hours ? [["Office hours", [office.hours]]] : []),
    ["Site visits", ["Free, and usually within a few days of your message."]],
  ];
  return (
    <section className="rf" style={{ background: color.soft, padding: "112px 5% 120px" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "48px 72px", alignItems: "stretch" }}>
        <div style={{ flex: "1 1 380px", minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.green }}>Visit the office</div>
          <h2 style={{ ...type.h2, marginTop: 16 }}>Al Qusais, <em>Dubai.</em></h2>
          <div style={{ marginTop: 32, borderTop: "1px solid #d3dbd3" }}>
            {rows.map(([label, lines], i) => (
              <div key={label} style={{ padding: "20px 0", borderBottom: i < rows.length - 1 ? "1px solid #d3dbd3" : undefined }}>
                <div style={type.tag}>{label}</div>
                <p style={{ margin: "8px 0 0", fontSize: 17, lineHeight: 1.55 }}>
                  {lines.map((line) => (
                    <span key={line} style={{ display: "block" }}>{line}</span>
                  ))}
                </p>
              </div>
            ))}
          </div>
          <a className="rf-btn" href={office.directionsUrl} target="_blank" rel="noreferrer" style={{ marginTop: 20 }}>Get directions →</a>
        </div>
        {office.mapEmbedUrl && (
          <div style={{ flex: "1.3 1 480px", minWidth: 0, position: "relative", minHeight: 420 }}>
            <iframe title="Map of the office location" src={office.mapEmbedUrl} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} />
          </div>
        )}
      </div>
    </section>
  );
}

export default function ContactPage() {
  const meta = usePageMeta({
    title: "Contact Us | Al Hadeeqa Contracting",
    description:
      "Talk to the people who will build it. Call or WhatsApp +971 54 554 6341. Villas, G+1 buildings and equipment rental in Dubai; dewatering and shoring in Sharjah and Ajman.",
    canonical: "https://alhadeeqacontracting.com/contact",
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/services.jpg",
    schemas: [
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Contact", url: "https://alhadeeqacontracting.com/contact" },
      ]),
    ],
  });

  return (
    <>
      {meta}
      <Talk />
      <Section padding="120px 5% 112px">
        <SectionHead size="large" eyebrow="Where we work" title={<>Three emirates. <em>Different services in each.</em></>} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 52 }}>
          {EMIRATES.map(([name, services], i) => (
            <div
              key={name}
              style={{ flex: "1 1 320px", minWidth: 0, boxSizing: "border-box", border: `1px solid ${color.line}`, borderTop: `3px solid ${color.green}`, padding: "34px 32px 36px" }}
            >
              <div style={{ fontFamily: font.heading, fontSize: 22, fontWeight: 700, color: color.green }}>0{i + 1}</div>
              <h3 style={{ fontSize: 44, margin: "6px 0 20px" }}>{name}</h3>
              <DashList items={services} />
            </div>
          ))}
        </div>
      </Section>
      <Office />
      <Section dark padding="96px 5% 100px">
        <SectionHead dark eyebrow="Know what you need?" title={<>Go straight <em>to the right form.</em></>} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0 32px", marginTop: 40 }}>
          {QUICK_LINKS.map(([title, action, href]) => (
            <a key={href} href={href} style={{ flex: "1 1 240px", minWidth: 0, borderTop: `2px solid ${color.mint}`, padding: "22px 0 26px", color: "#ffffff", display: "block" }}>
              <span style={{ display: "block", fontFamily: font.heading, fontSize: 30, fontWeight: 700 }}>{title}</span>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: color.mint, marginTop: 12 }}>
                <span>{action}</span>
                <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
