import { useState } from "react";
import { buildWhatsAppUrl } from "../constants/contact";
import { WaIcon } from "../components/icons";
import { bunkerFAQs } from "../data/faqs";
import { breadcrumbSchema, compactShelterSchema, emergencyPodSchema, faqSchema, shelterSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";

const BASE_URL_BUNKER = "https://alhadeeqacontracting.com";

const BUNKER_SPECS = {
  "emergency-pod": {
    title: "Emergency Pod",
    price: "AED 100,000",
    metaTitle: "Emergency Pod — Precast Underground Shelter | AED 100,000 | Al Hadeeqa Contracting",
    metaDescription: "Precast underground shelter for 2–4 people. 7–8 sqm, AED 100,000. Manufactured in 5–7 days, installed in 1–2 days by crane. 220mm reinforced concrete walls. Al Hadeeqa Contracting, Dubai.",
    answer: "Al Hadeeqa's Emergency Pod is a precast reinforced concrete underground shelter for 2–4 people, starting from AED 100,000. Manufactured at our Ajman facility in 5–7 days and installed on your Dubai property by crane in 1–2 days. Includes a steel hatch, ventilation, water storage, and a chemical toilet.",
    specs: [
      { label: "Internal Area", value: "7–8 sqm" },
      { label: "Capacity", value: "2–4 people" },
      { label: "Construction", value: "Precast reinforced concrete" },
      { label: "Wall Thickness", value: "220mm" },
      { label: "Depth", value: "2.5–3.0m below grade" },
      { label: "Manufacturing", value: "5–7 days" },
      { label: "Installation", value: "1–2 days" },
      { label: "Autonomy", value: "12–24 hours" },
    ],
    included: ["Steel entry hatch", "Manual ventilation system", "50L water storage tank", "Chemical toilet", "Emergency supply space", "LED lighting"],
    faqs: bunkerFAQs.slice(0, 7),
    schema: emergencyPodSchema,
    url: `${BASE_URL_BUNKER}/bunkers/emergency-pod`,
  },
  "compact-shelter": {
    title: "Compact Shelter",
    price: "AED 200,000",
    metaTitle: "Compact Shelter — Precast Underground Shelter | AED 200,000 | Al Hadeeqa Contracting",
    metaDescription: "Precast underground shelter for 6–8 people. 15–20 sqm, AED 200,000. HEPA filtration, 24hr battery, intercom, 200L water tank. Installed in 2–3 days. Al Hadeeqa Contracting, Dubai.",
    answer: "Al Hadeeqa's Compact Shelter is a precast reinforced concrete underground shelter for 6–8 people, starting from AED 200,000. Two interlocking halves manufactured at our Ajman facility in 7–10 days, installed in 2–3 days. Includes HEPA filtration, 24-hour battery power, hardwired intercom, and a 200L water tank.",
    specs: [
      { label: "Internal Area", value: "15–20 sqm" },
      { label: "Capacity", value: "6–8 people" },
      { label: "Construction", value: "Precast reinforced concrete (2 halves)" },
      { label: "Wall Thickness", value: "250mm" },
      { label: "Depth", value: "3.0–3.5m below grade" },
      { label: "Manufacturing", value: "7–10 days" },
      { label: "Installation", value: "2–3 days" },
      { label: "Autonomy", value: "1–3 days" },
    ],
    included: ["HEPA air filtration system", "24-hour battery power backup", "Hardwired intercom", "200L water tank", "Steel entry hatch", "LED lighting", "Emergency supply space"],
    faqs: bunkerFAQs.slice(0, 8),
    schema: compactShelterSchema,
    url: `${BASE_URL_BUNKER}/bunkers/compact-shelter`,
  },
  shelter: {
    title: "Shelter",
    price: "From AED 500,000",
    metaTitle: "Shelter — Poured-in-Place Underground Shelter | From AED 500,000 | Al Hadeeqa Contracting",
    metaDescription: "Poured-in-place underground shelter for 8–15 people. 25–35 sqm, from AED 500,000. Blast door, HEPA filtration, full bathroom, 500L water, 48hr battery. Custom sizes at AED 15,200/sqm. Dubai.",
    answer: "Al Hadeeqa's Shelter is a poured-in-place reinforced concrete underground shelter for 8–15 people, from AED 500,000. Built on-site in 4–6 weeks. 25–35 sqm of internal space, 300–400mm concrete walls, certified blast door, full bathroom, HEPA filtration, and 48-hour battery system. Custom sizes at AED 15,200/sqm.",
    specs: [
      { label: "Internal Area", value: "25–35 sqm (7m × 4m)" },
      { label: "Capacity", value: "8–15 people" },
      { label: "Construction", value: "Poured-in-place reinforced concrete" },
      { label: "Wall Thickness", value: "300–400mm" },
      { label: "Depth", value: "3.0–4.0m below grade" },
      { label: "Construction Time", value: "4–6 weeks on-site" },
      { label: "Autonomy", value: "1–3 days (extendable)" },
      { label: "Custom Pricing", value: "AED 15,200 per sqm" },
    ],
    included: ["Certified blast door", "HEPA filtration", "Full bathroom", "500L water tank", "48-hour battery system", "LED lighting", "Communication system"],
    faqs: bunkerFAQs,
    schema: shelterSchema,
    url: `${BASE_URL_BUNKER}/bunkers/shelter`,
  },
};

export default function BunkerTierPage({ tierId }) {
  const tier = BUNKER_SPECS[tierId];
  const BASE_URL = "https://alhadeeqacontracting.com";

  const meta = usePageMeta({
    title: tier.metaTitle || `${tier.title} — Underground Shelter Dubai | Al Hadeeqa Contracting`,
    description: tier.metaDescription || tier.answer.slice(0, 155),
    canonical: tier.url,
    schemas: [
      tier.schema,
      faqSchema(tier.faqs),
      breadcrumbSchema([
        { name: "Home", url: BASE_URL },
        { name: "Underground Shelters", url: `${BASE_URL}/bunkers` },
        { name: tier.title, url: tier.url },
      ]),
    ],
  });

  const S = {
    page: { fontFamily: "'DM Sans', sans-serif", color: "#141f16" },
    hero: { padding: "160px 64px 60px", background: "#0a0f0b", borderBottom: "1px solid rgba(255,255,255,0.06)" },
    heroInner: { maxWidth: 820, margin: "0 auto" },
    eyebrow: { fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 700, marginBottom: 14 },
    h1: { fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 700, color: "#fff", lineHeight: 1.1, marginBottom: 8 },
    price: { fontSize: 22, color: "#5aad6e", fontWeight: 700, marginBottom: 20 },
    answer: { fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.85, maxWidth: 680, marginBottom: 32 },
    ctaBtn: { display: "inline-flex", alignItems: "center", gap: 10, background: "#25d366", color: "#fff", textDecoration: "none", padding: "14px 28px", fontSize: 14, fontWeight: 700, letterSpacing: "0.06em" },
    content: { maxWidth: 820, margin: "0 auto", padding: "56px 64px" },
    sectionTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, color: "#141f16", marginBottom: 24, paddingBottom: 10, borderBottom: "2px solid #5aad6e" },
    specsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "rgba(20,31,22,0.08)", marginBottom: 48, border: "1px solid rgba(20,31,22,0.08)" },
    specCell: { background: "#fff", padding: "14px 18px" },
    specLabel: { fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 700, marginBottom: 4 },
    specValue: { fontSize: 15, fontWeight: 600, color: "#141f16" },
    list: { listStyle: "none", padding: 0, margin: "0 0 48px" },
    listItem: { display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 0", borderBottom: "1px solid rgba(20,31,22,0.06)", fontSize: 15, color: "#3d5c42" },
    check: { color: "#5aad6e", fontWeight: 700, flexShrink: 0 },
    faqItem: { borderBottom: "1px solid rgba(20,31,22,0.08)" },
    faqQ: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "18px 0", cursor: "pointer", gap: 16 },
    faqQText: { fontSize: 15, fontWeight: 600, color: "#141f16", lineHeight: 1.5, flex: 1 },
    faqToggle: { fontSize: 18, color: "#5aad6e", fontWeight: 300, flexShrink: 0, lineHeight: 1 },
    faqA: { fontSize: 14, color: "#6b876f", lineHeight: 1.85, paddingBottom: 18 },
    ctaBlock: { background: "#0a0f0b", padding: "48px", textAlign: "center", marginTop: 48 },
    ctaTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, color: "#fff", marginBottom: 12 },
    ctaText: { fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.75, marginBottom: 24 },
    backLink: { display: "inline-block", fontSize: 13, color: "#5aad6e", textDecoration: "none", marginBottom: 32, letterSpacing: "0.04em" },
  };

  return (
    <div style={S.page}>
      {meta}
      <section style={S.hero}>
        <div style={S.heroInner}>
          <a href="/bunkers" style={{ ...S.eyebrow, display: "inline-block", marginBottom: 20, textDecoration: "none" }}>← Underground Shelters</a>
          <div style={S.eyebrow}>Al Hadeeqa Contracting</div>
          <h1 style={S.h1}>{tier.title}</h1>
          <div style={S.price}>{tier.price}</div>
          <p style={S.answer}>{tier.answer}</p>
          <a
            href={buildWhatsAppUrl(`Hi Al Hadeeqa, I'm interested in the ${tier.title} underground shelter. Please provide more details.`)}
            target="_blank"
            rel="noreferrer"
            style={S.ctaBtn}
          >
            <WaIcon /> Request Free Site Assessment
          </a>
        </div>
      </section>

      <div style={S.content}>
        <h2 style={S.sectionTitle}>Specifications</h2>
        <div style={S.specsGrid}>
          {tier.specs.map((spec) => (
            <div key={spec.label} style={S.specCell}>
              <div style={S.specLabel}>{spec.label}</div>
              <div style={S.specValue}>{spec.value}</div>
            </div>
          ))}
        </div>

        <h2 style={S.sectionTitle}>What's Included</h2>
        <ul style={S.list}>
          {tier.included.map((item) => (
            <li key={item} style={S.listItem}>
              <span style={S.check}>✓</span> {item}
            </li>
          ))}
        </ul>

        <h2 style={S.sectionTitle}>Frequently Asked Questions</h2>
        <div style={{ marginBottom: 48 }}>
          {tier.faqs.map((faq) => (
            <BunkerFAQItem key={faq.q} faq={faq} S={S} />
          ))}
        </div>

        <div style={S.ctaBlock}>
          <div style={S.ctaTitle}>Book a Free Site Assessment</div>
          <div style={S.ctaText}>
            Al Hadeeqa Contracting visits your Dubai property, assesses groundwater conditions, access, and available space, and provides a detailed quotation. No obligation.
          </div>
          <a
            href={buildWhatsAppUrl(`Hi Al Hadeeqa, I'd like a free site assessment for the ${tier.title} underground shelter.`)}
            target="_blank"
            rel="noreferrer"
            style={S.ctaBtn}
          >
            <WaIcon /> WhatsApp Us
          </a>
        </div>

        <div style={{ marginTop: 56 }}>
          <h2 style={S.sectionTitle}>Related Services</h2>
          <p style={{ fontSize: 14, color: "#6b876f", lineHeight: 1.75, marginBottom: 24 }}>
            Underground shelter installation is coordinated with these enabling works — often scoped together on the same project.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            {[
              { href: "/services/excavation", label: "Excavation", desc: "Site preparation and basement digs for shelter installation." },
              { href: "/services/dewatering-shoring", label: "Dewatering", desc: "Groundwater control to enable safe below-grade construction." },
              { href: "/services/waterproofing", label: "Waterproofing", desc: "Below-slab and perimeter waterproofing systems for underground structures." },
            ].map((link) => (
              <a key={link.href} href={link.href} style={{ textDecoration: "none", display: "block", background: "#f4f8f5", padding: "18px 20px", border: "1px solid rgba(20,31,22,0.08)" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#5aad6e", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>{link.label} →</div>
                <div style={{ fontSize: 13, color: "#3d5c42", lineHeight: 1.6 }}>{link.desc}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BunkerFAQItem({ faq, S }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={S.faqItem}>
      <div style={S.faqQ} onClick={() => setOpen((v) => !v)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setOpen((v) => !v)}>
        <div style={S.faqQText}>{faq.q}</div>
        <div style={S.faqToggle}>{open ? "−" : "+"}</div>
      </div>
      {open && <div style={S.faqA}>{faq.a}</div>}
    </div>
  );
}
