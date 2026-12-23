import { WaIcon } from "../components/icons";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";

export default function LuxurySpotlight({ onContact }) {
  const [ref, inView] = useInView();

  return (
    <section style={styles.spotlightSection} className="spotlight-section">
      <div style={styles.spotlightBg} />
      <div ref={ref} style={styles.spotlightInner} className="spotlight-inner">
        <div
          style={{
            ...styles.spotlightText,
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(-30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <div style={styles.sectionEyebrow}>Exclusive to Al Hadeeqa</div>
          <div style={{ ...styles.greenRule, margin: "12px 0 20px" }} />
          <h2 style={{ ...styles.sectionH2, color: "#fff", textAlign: "left" }}>
            Your Premium Vehicle<br />
            <em style={{ color: "#5aad6e", fontStyle: "italic" }}>Deserves Better</em>
          </h2>
          <p style={{ ...styles.sectionSub, color: "rgba(255,255,255,0.72)", textAlign: "left", maxWidth: 440 }}>
            We design and build architectural carports and luxury pergolas specifically for clients with exceptional vehicles. Powder-coated steel, polycarbonate or louvred aluminium roofing, custom footprints - engineered to protect what matters most.
          </p>
          <div style={styles.spotlightFeatures}>
            {[
              "DM Approved & Licensed",
              "10-Year Structural Warranty",
              "UV & Heat-Resistant Materials",
              "Custom Sizing - 1 to 6+ Cars",
              "Integrated Drainage & Lighting",
            ].map((feature) => (
              <div key={feature} style={styles.spotlightFeature}>
                <span style={styles.checkmark}>✓</span> {feature}
              </div>
            ))}
          </div>
          <div style={styles.spotlightPricing}>
            <div style={styles.pricingRow}>
              <span>1 Car</span><span>AED 5,000</span>
            </div>
            <div style={styles.pricingRow}>
              <span>2 Cars</span><span>AED 10,000</span>
            </div>
            <div style={styles.pricingRow}>
              <span>3 Cars</span><span>AED 15,000</span>
            </div>
            <div style={styles.pricingRow}>
              <span>4+ Cars</span><span>Custom Quote</span>
            </div>
          </div>
          <button style={styles.btnPrimary} onClick={() => onContact("Luxury Carport / Pergola")}>
            <WaIcon /> Get a Custom Quote
          </button>
        </div>
        <div
          style={{
            ...styles.spotlightImages,
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(30px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          }}
        >
          <img
            src="/assets/images/services/carport-1.jpg"
            alt="Premium carport"
            style={styles.spotlightImg1}
          />
          <img
            src="/assets/images/services/carport-2.jpg"
            alt="Premium carport"
            style={styles.spotlightImg2}
          />
        </div>
      </div>
    </section>
  );
}
