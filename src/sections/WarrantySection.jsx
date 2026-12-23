import { styles } from "../styles/styles";

export default function WarrantySection() {
  return (
    <section style={{ ...styles.section, background: "#f4f8f5" }} className="section-main">
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <div style={styles.sectionEyebrow}>Our Guarantee</div>
        <div style={{ ...styles.greenRule, marginLeft: 0, margin: "12px 0 24px" }} />
        <h2 style={{ ...styles.sectionH2, textAlign: "left", fontSize: 30, marginBottom: 24 }}>
          10-Year Warranty — What It Covers
        </h2>
        <p style={{ ...styles.aboutDesc, marginBottom: 16 }}>
          Al Hadeeqa Contracting offers a 10-year structural warranty on carports, pergolas, and shading structures manufactured and installed by our in-house team. The warranty covers structural failure, weld integrity, and powder-coat delamination attributable to manufacturing or installation defect.
        </p>
        <p style={{ ...styles.aboutDesc, marginBottom: 16 }}>
          Waterproofing systems installed by Al Hadeeqa carry a 10-year material and workmanship warranty, subject to the membrane manufacturer's own product guarantee (typically Sika, Fosroc, or equivalent). This applies to flat roof and terrace waterproofing where the substrate was prepared to our specification.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 24, marginBottom: 16 }}>
          <div style={{ background: "#fff", padding: "20px 24px", borderLeft: "3px solid #5aad6e" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 700, marginBottom: 10 }}>Covered</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                "Structural frame defects (carports, pergolas)",
                "Weld and connection failures",
                "Powder-coat delamination from defect",
                "Waterproofing membrane failure (substrate conditions met)",
                "Installation defects identified within warranty period",
              ].map((item) => (
                <li key={item} style={{ fontSize: 14, color: "#3d5c42", padding: "6px 0", borderBottom: "1px solid rgba(20,31,22,0.06)", display: "flex", gap: 8 }}>
                  <span style={{ color: "#5aad6e", fontWeight: 700, flexShrink: 0 }}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ background: "#fff", padding: "20px 24px", borderLeft: "3px solid rgba(20,31,22,0.2)" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(20,31,22,0.4)", fontWeight: 700, marginBottom: 10 }}>Exclusions</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                "Damage from external impact or modification",
                "Normal surface wear and UV fading over time",
                "Substrate movement or settlement not caused by our works",
                "Works not installed by Al Hadeeqa's in-house team",
                "Maintenance-dependent items where scheduled care was not followed",
              ].map((item) => (
                <li key={item} style={{ fontSize: 14, color: "#6b876f", padding: "6px 0", borderBottom: "1px solid rgba(20,31,22,0.06)", display: "flex", gap: 8 }}>
                  <span style={{ color: "rgba(20,31,22,0.3)", fontWeight: 700, flexShrink: 0 }}>—</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p style={{ fontSize: 13, color: "rgba(20,31,22,0.45)", lineHeight: 1.7, marginTop: 16 }}>
          Warranty terms are confirmed in writing at contract signature. Claims must be submitted within the warranty period with photographic evidence. Al Hadeeqa Contracting will inspect the site within 5 working days of a valid claim and carry out remedial works at no cost where the defect falls within scope.
        </p>
      </div>
    </section>
  );
}
