import { useState } from "react";
import Contact from "../components/Contact";
import { CONTACT_PHONE_E164 } from "../constants/contact";
import equipmentCategories from "../data/equipmentCategories";
import { breadcrumbSchema, faqSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import CompanyProfileStrip from "../sections/CompanyProfileStrip";
import { styles } from "../styles/styles";

const RENTALS_FAQS = [
  { q: "What equipment do you have available?", a: "We offer excavators, dewatering pumps, concrete pumps, cranes, compactors, generators, dump trucks, and scaffolding. Contact us for the full current inventory." },
  { q: "What are your rental rates?", a: "Rates depend on equipment type and rental duration. We offer daily, weekly, and monthly pricing with discounts for longer periods. WhatsApp us for a quote." },
  { q: "Do you deliver equipment to site?", a: "Yes. All equipment is delivered to your project site and collected when you're finished. Delivery is available across Dubai." },
  { q: "Can I rent equipment with an operator?", a: "Yes. Trained operators are available with select equipment. Let us know your requirements when you enquire." },
  { q: "What is the minimum rental period?", a: "Most equipment is available from a single day. Some specialist items have a minimum weekly rental. We'll confirm when you enquire." },
  { q: "Do you serve areas outside Dubai?", a: "Our primary service area is Dubai. For projects in Sharjah, Ajman, or Abu Dhabi, contact us to discuss availability." },
];

export default function RentalsPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const rentalsServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Construction Equipment Rentals Dubai",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Al Hadeeqa Contracting Co. L.L.C",
      "url": "https://alhadeeqacontracting.com",
      "telephone": `+${CONTACT_PHONE_E164}`,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Dubai",
        "addressCountry": "AE"
      }
    },
    "areaServed": { "@type": "City", "name": "Dubai" },
    "description": "Construction equipment rentals in Dubai. Excavators, dewatering pumps, concrete pumps, cranes and more. Daily, weekly and monthly rates.",
    "url": "https://alhadeeqacontracting.com/rentals"
  };

  const meta = usePageMeta({
    title: "Equipment Rentals Dubai | Al Hadeeqa Contracting — Excavators, Pumps, Cranes",
    description: "Rent construction equipment in Dubai. Excavators, dewatering pumps, concrete pumps, cranes and more from Al Hadeeqa Contracting. Competitive daily, weekly and monthly rates. Delivery available across Dubai.",
    canonical: "https://alhadeeqacontracting.com/rentals",
    ogImage: "https://alhadeeqacontracting.com/assets/images/rentals/dump-truck.jpg",
    schemas: [
      rentalsServiceSchema,
      faqSchema(RENTALS_FAQS),
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Equipment Rentals", url: "https://alhadeeqacontracting.com/rentals" },
      ]),
    ],
  });

  return (
    <>
      {meta}

      {/* A. Hero */}
      <section style={{ padding: "168px 64px 72px", background: "#132017", position: "relative", overflow: "hidden" }} className="rentals-hero">
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, background: "radial-gradient(ellipse at 70% 50%, rgba(26,74,38,0.35) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <div style={{ ...styles.sectionEyebrow, color: "rgba(255,255,255,0.6)", marginBottom: 10 }}>Al Hadeeqa Contracting</div>
          <div style={{ width: 36, height: 2, background: "#5aad6e", margin: "0 0 28px" }} />
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 60, lineHeight: 1.06, fontWeight: 700, color: "#fff", margin: "0 0 20px", maxWidth: 820 }} className="page-hero-title">
            Construction Equipment Rentals
          </h1>
          <p style={{ fontSize: 20, color: "rgba(255,255,255,0.72)", lineHeight: 1.75, fontWeight: 300, maxWidth: 600, margin: "0 0 36px" }}>
            Excavators, pumps, cranes and specialist plant — available daily, weekly, or monthly across Dubai.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="#contact" style={styles.btnPrimaryLink}>Get a Rental Quote</a>
            <a href="#equipment" style={{ ...styles.btnSecondary, color: "rgba(255,255,255,0.72)", borderBottomColor: "rgba(255,255,255,0.3)", fontSize: 14, letterSpacing: "0.08em" }}>View Equipment ↓</a>
          </div>
          <div style={{ display: "flex", gap: 0, marginTop: 56, borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 28, flexWrap: "wrap" }} className="rentals-stats-bar">
            {[
              { val: "XX+", label: "Machines Available" },
              { val: "Daily / Weekly / Monthly", label: "Flexible Hire Periods" },
              { val: "Dubai-Wide", label: "Delivery Included" },
            ].map((stat, i) => (
              <div key={stat.label} style={{ flex: 1, minWidth: 160, padding: "0 28px 0 0", borderRight: i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none", marginRight: i < 2 ? 28 : 0 }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>{stat.val}</div>
                <div style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginTop: 6 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B. Equipment Categories Grid */}
      <section id="equipment" style={{ ...styles.section, scrollMarginTop: 96 }} className="section-main">
        <div style={styles.sectionHeader}>
          <div style={styles.sectionEyebrow}>Our Fleet</div>
          <div style={styles.greenRule} />
          <h2 style={styles.sectionH2}>Equipment available for hire</h2>
          <p style={styles.sectionSub}>Select any category to enquire. All equipment delivered to your site across Dubai.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20, maxWidth: 1280, margin: "0 auto" }} className="rentals-equipment-grid">
          {equipmentCategories.map((cat) => (
            <div key={cat.id} id={cat.id} style={{ background: "#fff", border: "1px solid rgba(26,74,38,0.14)", borderTop: "3px solid #1a4a26", display: "flex", flexDirection: "column", scrollMarginTop: 96, overflow: "hidden" }}>
              <div style={{ height: 180, overflow: "hidden", flexShrink: 0 }}>
                <img src={cat.image} alt={cat.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 700, color: "#141f16", margin: 0, lineHeight: 1.2 }}>{cat.name}</h3>
                <p style={{ fontSize: 14, color: "#6b876f", lineHeight: 1.7, margin: 0, fontWeight: 300 }}>{cat.description}</p>
                <a
                  href={`/rentals/${cat.id}`}
                  style={{ ...styles.serviceLinkBtn, marginTop: "auto", alignSelf: "flex-start" }}
                >
                  See Our Fleet →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* C. How It Works */}
      <section style={{ ...styles.section, background: "#f4f8f5", padding: "80px 64px" }} className="section-main rentals-how-it-works">
        <div style={styles.sectionHeader}>
          <div style={styles.sectionEyebrow}>The Process</div>
          <div style={styles.greenRule} />
          <h2 style={styles.sectionH2}>How it works</h2>
        </div>
        <div className="rentals-how-it-works-cards" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, maxWidth: 1280, margin: "0 auto" }}>
          {[
            { number: "01", title: "Tell us what you need", body: "Call or WhatsApp with your equipment requirements and project dates." },
            { number: "02", title: "We confirm availability", body: "Same-day confirmation on equipment and delivery schedule." },
            { number: "03", title: "Delivered to your site", body: "Equipment transported, set up, and ready to operate." },
            { number: "04", title: "Flexible returns", body: "Extend, swap, or return. We handle collection." },
          ].map((step) => (
            <div key={step.number} style={{ background: "#fff", borderTop: "3px solid #1a4a26", padding: "28px 24px 24px" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#1a4a26", fontWeight: 700, marginBottom: 14 }}>{step.number}</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, color: "#141f16", margin: "0 0 10px", lineHeight: 1.25 }}>{step.title}</h3>
              <p style={{ fontSize: 15, color: "#6b876f", lineHeight: 1.75, margin: 0, fontWeight: 300 }}>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* D. Why Rent From Al Hadeeqa */}
      <section style={{ ...styles.section, padding: "80px 64px" }} className="section-main">
        <div style={styles.sectionHeader}>
          <div style={styles.sectionEyebrow}>Why Al Hadeeqa</div>
          <div style={styles.greenRule} />
          <h2 style={styles.sectionH2}>Why rent from us</h2>
        </div>
        <div className="rentals-why-rent-cards" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20, maxWidth: 1280, margin: "0 auto" }}>
          {[
            { title: "Licensed & Insured", body: "All equipment maintained and insured. Al Hadeeqa is a Dubai-licensed contractor." },
            { title: "Delivery & Pickup Included", body: "Equipment delivered to your site and collected when you're done. Dubai-wide." },
            { title: "Daily, Weekly, Monthly Rates", body: "Flexible rental periods. Long-term discounts available." },
            { title: "Operator Available", body: "Need an operator? We supply trained operators with select equipment." },
            { title: "35+ Years in Dubai Construction", body: "We know what works on UAE sites. Get the right machine for your scope." },
          ].map((point) => (
            <div key={point.title} style={{ background: "#fff", border: "1px solid rgba(26,74,38,0.14)", borderLeft: "4px solid #1a4a26", padding: "24px 24px 22px" }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#141f16", margin: "0 0 10px" }}>{point.title}</h3>
              <p style={{ fontSize: 14, color: "#6b876f", lineHeight: 1.75, margin: 0, fontWeight: 300 }}>{point.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* E. Rates / Brochure Section */}
      <section className="rentals-rates-section" style={{ background: "#f4f8f5", borderTop: "1px solid rgba(26,74,38,0.08)", borderBottom: "1px solid rgba(26,74,38,0.08)", padding: "72px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <div style={styles.sectionEyebrow}>Pricing</div>
            <div style={{ ...styles.greenRule, margin: "12px 0 18px", marginLeft: 0 }} />
            <h2 style={{ ...styles.sectionH2, textAlign: "left", fontSize: 36, marginBottom: 14 }}>
              Rental Rate Card
            </h2>
            <p style={{ fontSize: 17, color: "#6b876f", lineHeight: 1.8, fontWeight: 300, maxWidth: 480, marginBottom: 0 }}>
              Daily, weekly and monthly rates across all equipment categories. Download our full rate card PDF for a complete pricing overview.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14, flexShrink: 0 }}>
            <button
              style={{ ...styles.btnPrimaryLink, gap: 12, cursor: "default", opacity: 0.72, border: "none" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Rate Card PDF
            </button>
            <span style={{ fontSize: 13, color: "#6b876f", letterSpacing: "0.04em" }}>PDF available soon</span>
          </div>
        </div>
      </section>

      {/* F. Cross-Sell Banner */}
      <section style={{ background: "#1a4a26", padding: "48px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.88)", lineHeight: 1.7, margin: 0, fontWeight: 300, maxWidth: 680 }}>
            Need the full package? Al Hadeeqa handles excavation, dewatering, shoring and construction — with our own fleet on site.
          </p>
          <a href="/services" style={{ ...styles.btnPrimaryLink, background: "#fff", color: "#1a4a26", flexShrink: 0 }}>View All Services →</a>
        </div>
      </section>

      <CompanyProfileStrip />

      {/* G. FAQ Section */}
      <section style={{ ...styles.section, padding: "80px 64px" }} className="section-main">
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={styles.sectionEyebrow}>Common Questions</div>
          <div style={{ ...styles.greenRule, margin: "12px 0 32px", marginLeft: 0 }} />
          <h2 style={{ ...styles.sectionH2, textAlign: "left", fontSize: 36, marginBottom: 36 }}>
            Equipment rental FAQs
          </h2>
          {RENTALS_FAQS.map((faq, i) => (
            <div key={faq.q} style={{ borderBottom: "1px solid rgba(20,31,22,0.08)", overflow: "hidden" }}>
              <div
                style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "18px 0", cursor: "pointer", gap: 16 }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setOpenFaq(openFaq === i ? null : i)}
              >
                <div style={{ fontSize: 15, fontWeight: 600, color: "#141f16", lineHeight: 1.5, flex: 1 }}>{faq.q}</div>
                <div style={{ fontSize: 18, color: "#5aad6e", fontWeight: 300, flexShrink: 0, lineHeight: 1, marginTop: 2 }}>{openFaq === i ? "−" : "+"}</div>
              </div>
              {openFaq === i && <div style={{ fontSize: 14, color: "#6b876f", lineHeight: 1.85, paddingBottom: 18 }}>{faq.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* H. Contact Form */}
      <Contact defaultService="Equipment Rental" />
    </>
  );
}
