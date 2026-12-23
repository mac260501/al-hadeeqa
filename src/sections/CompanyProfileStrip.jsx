import { styles } from "../styles/styles";

export default function CompanyProfileStrip() {
  return (
    <section className="rentals-rates-section" style={{ background: "#f4f8f5", borderTop: "1px solid rgba(26,74,38,0.08)", borderBottom: "1px solid rgba(26,74,38,0.08)", padding: "64px 64px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <div style={styles.sectionEyebrow}>Company Profile</div>
          <div style={{ ...styles.greenRule, margin: "12px 0 18px", marginLeft: 0 }} />
          <h2 style={{ ...styles.sectionH2, textAlign: "left", fontSize: 34, marginBottom: 14 }}>
            Download Our Company Profile
          </h2>
          <p style={{ fontSize: 16, color: "#6b876f", lineHeight: 1.8, fontWeight: 300, maxWidth: 480, marginBottom: 0 }}>
            An overview of Al Hadeeqa Contracting — our services, credentials, certifications, and completed projects across Dubai.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10, flexShrink: 0 }}>
          <button
            onClick={() => window.open("/assets/docs/al-hadeeqa-company-profile.pdf", "_blank", "noreferrer")}
            style={{ ...styles.btnPrimary, gap: 12, cursor: "pointer" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Company Profile
          </button>
          <span style={{ fontSize: 12, color: "#9aafa0", letterSpacing: "0.04em" }}>PDF · Al Hadeeqa Contracting</span>
        </div>
      </div>
    </section>
  );
}
