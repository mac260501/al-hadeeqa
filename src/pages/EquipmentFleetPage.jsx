import { buildWhatsAppUrl } from "../constants/contact";
import Contact from "../components/Contact";
import { EQUIPMENT_ICONS, WaIcon } from "../components/icons";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import CompanyProfileStrip from "../sections/CompanyProfileStrip";
import ServiceFAQItem from "../sections/ServiceFAQItem";
import { styles } from "../styles/styles";

export default function EquipmentFleetPage({ category }) {
  const BASE_URL = "https://alhadeeqacontracting.com";
  const categoryUrl = `${BASE_URL}/rentals/${category.id}`;
  const categoryFAQs = category.faqs || [];

  const meta = usePageMeta({
    title: category.metaTitle || `${category.name} Rental in Dubai | Al Hadeeqa Contracting`,
    description: category.metaDescription || `Rent ${category.name.toLowerCase()} in Dubai. ${category.description}. Daily, weekly and monthly rates. Delivery to your site. Al Hadeeqa Contracting.`,
    canonical: categoryUrl,
    ogImage: `${BASE_URL}${category.image}`,
    schemas: [
      serviceSchema({
        serviceType: `${category.name} Rental`,
        name: category.metaTitle || `${category.name} Rental in Dubai`,
        description: category.metaDescription || `${category.description}. Available for daily, weekly, and monthly hire across Dubai.`,
        serviceUrl: categoryUrl,
      }),
      ...(categoryFAQs.length > 0 ? [faqSchema(categoryFAQs)] : []),
      breadcrumbSchema([
        { name: "Home", url: BASE_URL },
        { name: "Equipment Rentals", url: `${BASE_URL}/rentals` },
        { name: category.name, url: categoryUrl },
      ]),
    ],
  });

  const waText = `Hi Al Hadeeqa, I'd like to enquire about renting ${category.name}. Can you send me availability and rates?`;

  return (
    <>
      {meta}

      {/* Hero */}
      <section style={{ padding: "168px 64px 64px", background: "#132017", position: "relative", overflow: "hidden" }} className="rentals-hero">
        {category.image && (
          <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "50%", overflow: "hidden", pointerEvents: "none" }}>
            <img src={category.image} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.22, display: "block" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #132017 0%, transparent 60%)" }} />
          </div>
        )}
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, background: "radial-gradient(ellipse at 70% 50%, rgba(26,74,38,0.25) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <a href="/rentals" style={{ ...styles.backToOverview, color: "rgba(255,255,255,0.5)", borderBottomColor: "rgba(255,255,255,0.15)", marginBottom: 24, display: "inline-block" }}>← Back to Equipment Rentals</a>
          <div style={{ color: "#1a4a26", marginBottom: 20 }}>
            <div style={{ color: "#5aad6e" }}>{EQUIPMENT_ICONS[category.id]}</div>
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 60, lineHeight: 1.06, fontWeight: 700, color: "#fff", margin: "0 0 16px", maxWidth: 760 }} className="page-hero-title">
            {category.h1 || category.name}
          </h1>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.72)", lineHeight: 1.75, fontWeight: 300, maxWidth: 560, margin: "0 0 36px" }}>
            {category.intro ? category.intro[0] : `${category.description}. Available for daily, weekly, or monthly hire across Dubai. Delivery and collection included.`}
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href={buildWhatsAppUrl(waText)} target="_blank" rel="noreferrer" style={styles.btnPrimaryLink}>
              <WaIcon /> Enquire on WhatsApp
            </a>
            <span
              style={{ ...styles.btnSecondary, color: "rgba(255,255,255,0.45)", borderBottomColor: "rgba(255,255,255,0.15)", fontSize: 14, letterSpacing: "0.08em", cursor: "default" }}
            >
              Download Rate Card PDF ↓
            </span>
          </div>
        </div>
      </section>

      {/* Fleet Listing */}
      <section style={{ ...styles.section, padding: "80px 64px" }} className="section-main">
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }}>
            <div style={styles.sectionEyebrow}>Available Fleet</div>
            <div style={{ ...styles.greenRule, margin: "12px 0 0", marginLeft: 0 }} />
          </div>

          {category.items && category.items.length > 0 ? (
            /* Rates table — shown once Jan provides data */
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'DM Sans', sans-serif" }}>
                <thead>
                  <tr style={{ background: "#1a4a26", color: "#fff" }}>
                    <th style={{ padding: "14px 18px", textAlign: "left", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>Equipment</th>
                    <th style={{ padding: "14px 18px", textAlign: "left", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>Specification</th>
                    <th style={{ padding: "14px 18px", textAlign: "right", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>Daily</th>
                    <th style={{ padding: "14px 18px", textAlign: "right", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>Weekly</th>
                    <th style={{ padding: "14px 18px", textAlign: "right", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>Monthly</th>
                    <th style={{ padding: "14px 18px", textAlign: "center", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>Enquire</th>
                  </tr>
                </thead>
                <tbody>
                  {category.items.map((item, i) => (
                    <tr key={item.name} style={{ background: i % 2 === 0 ? "#fff" : "#f4f8f5", borderBottom: "1px solid rgba(26,74,38,0.08)" }}>
                      <td style={{ padding: "14px 18px", fontSize: 15, fontWeight: 600, color: "#141f16" }}>{item.name}</td>
                      <td style={{ padding: "14px 18px", fontSize: 14, color: "#6b876f" }}>{item.spec || "—"}</td>
                      <td style={{ padding: "14px 18px", fontSize: 14, color: "#3d5c42", textAlign: "right" }}>{item.dailyRate ? `AED ${item.dailyRate}` : "—"}</td>
                      <td style={{ padding: "14px 18px", fontSize: 14, color: "#3d5c42", textAlign: "right" }}>{item.weeklyRate ? `AED ${item.weeklyRate}` : "—"}</td>
                      <td style={{ padding: "14px 18px", fontSize: 14, color: "#3d5c42", textAlign: "right" }}>{item.monthlyRate ? `AED ${item.monthlyRate}` : "—"}</td>
                      <td style={{ padding: "14px 18px", textAlign: "center" }}>
                        <a
                          href={buildWhatsAppUrl(`Hi Al Hadeeqa, I'd like to enquire about renting the ${item.name}. Can you confirm availability and rates?`)}
                          target="_blank"
                          rel="noreferrer"
                          style={{ ...styles.serviceLinkBtn, padding: "8px 14px", fontSize: 11 }}
                        >
                          Enquire
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Placeholder — shown until Jan provides the fleet list */
            <div style={{ background: "#f4f8f5", border: "1px solid rgba(26,74,38,0.14)", borderLeft: "4px solid #1a4a26", padding: "40px 36px", maxWidth: 680 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "#1a4a26", fontWeight: 700, marginBottom: 14 }}>Fleet listing coming soon</div>
              <p style={{ fontSize: 16, color: "#556d5b", lineHeight: 1.8, margin: "0 0 28px", fontWeight: 300 }}>
                We're updating our {category.name.toLowerCase()} inventory list with full specs and rates. In the meantime, WhatsApp us directly — we'll confirm availability and send a quote the same day.
              </p>
              <a href={buildWhatsAppUrl(waText)} target="_blank" rel="noreferrer" style={styles.btnPrimaryLink}>
                <WaIcon /> Check Availability on WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Photo Gallery */}
      {category.gallery && category.gallery.length > 0 && (
        <section style={{ padding: "0 64px 80px" }} className="section-main">
          <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }} className="fleet-gallery">
            {category.gallery.map((src, i) => (
              <div key={i} style={{ aspectRatio: "4/3", overflow: "hidden" }}>
                <img src={src} alt={`${category.name} ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* About / Intro second paragraph */}
      {category.intro && category.intro.length > 1 && (
        <section style={{ ...styles.section, paddingTop: 0, paddingBottom: 0 }} className="section-main">
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <p style={{ fontSize: 16, color: "#556d5b", lineHeight: 1.85, maxWidth: 760, margin: 0 }}>{category.intro[1]}</p>
          </div>
        </section>
      )}

      {/* Use Cases */}
      {category.useCases && category.useCases.length > 0 && (
        <section style={{ ...styles.section, paddingTop: "60px" }} className="section-main">
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div style={{ marginBottom: 36 }}>
              <div style={styles.sectionEyebrow}>Applications</div>
              <div style={{ ...styles.greenRule, margin: "12px 0 0", marginLeft: 0 }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
              {category.useCases.map((uc, i) => (
                <div key={uc.title} style={{ padding: "24px 24px 20px", borderLeft: "3px solid #5aad6e", background: "#f4f8f5" }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.18em", color: "#5aad6e", fontWeight: 700, marginBottom: 8 }}>0{i + 1}</div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: "#141f16", lineHeight: 1.4, marginBottom: 8 }}>{uc.title}</h3>
                  <p style={{ fontSize: 14, color: "#6b876f", lineHeight: 1.8, margin: 0 }}>{uc.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {categoryFAQs.length > 0 && (
        <section style={{ ...styles.section, paddingTop: "60px" }} className="section-main">
          <div style={{ maxWidth: 760 }}>
            <div style={styles.sectionEyebrow}>Common Questions</div>
            <div style={{ ...styles.greenRule, margin: "12px 0 24px", marginLeft: 0 }} />
            <h2 style={{ ...styles.sectionH2, textAlign: "left", fontSize: "clamp(24px, 3vw, 36px)", marginBottom: 32 }}>
              Frequently asked about {category.name.toLowerCase()} rental.
            </h2>
            <div>
              {categoryFAQs.map((faq) => (
                <ServiceFAQItem key={faq.q} faq={faq} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Rate Card Request */}
      <section className="rentals-rates-section" style={{ background: "#f4f8f5", borderTop: "1px solid rgba(26,74,38,0.08)", padding: "56px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 40, flexWrap: "wrap" }}>
          <div>
            <div style={styles.sectionEyebrow}>Pricing</div>
            <div style={{ ...styles.greenRule, margin: "10px 0 14px", marginLeft: 0 }} />
            <p style={{ fontSize: 16, color: "#556d5b", lineHeight: 1.75, margin: 0, fontWeight: 300, maxWidth: 480 }}>
              Daily, weekly and monthly rates available. Download our full rate card PDF for complete pricing.
            </p>
          </div>
          <button
            style={{ ...styles.btnPrimaryLink, gap: 12, flexShrink: 0, cursor: "default", opacity: 0.72, border: "none" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Rate Card PDF
          </button>
        </div>
      </section>

      {/* Cross-sell */}
      <section style={{ background: "#1a4a26", padding: "40px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.82)", lineHeight: 1.7, margin: 0, fontWeight: 300, maxWidth: 580 }}>
            Need the full package? Al Hadeeqa handles excavation, demolition and construction in Dubai, and dewatering and shoring in Sharjah and Ajman — with our own fleet on site.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="/rentals" style={{ ...styles.btnPrimaryLink, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}>← All Equipment</a>
            <a href="/services" style={{ ...styles.btnPrimaryLink, background: "#fff", color: "#1a4a26" }}>View All Services →</a>
          </div>
        </div>
      </section>

      <CompanyProfileStrip />
      <Contact defaultService="Equipment Rental" />
    </>
  );
}
