import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";

export default function HomeBunkerPreview() {
  const [ref, inView] = useInView();

  return (
    <section style={styles.homeBunkerSection} className="home-bunker-section">
      <div
        ref={ref}
        className="home-bunker-card"
        style={{
          ...styles.homeBunkerCard,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <img
          src="/assets/images/shelters/vault-door.jpg"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            height: "100%",
            width: "45%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.13,
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 40%, black 100%)",
            maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 40%, black 100%)",
            pointerEvents: "none",
          }}
        />
        <div style={styles.homeBunkerCopy} className="home-bunker-copy">
          <div style={styles.homeBunkerBadge}>Select Clients Only</div>
          <div style={styles.homeBunkerEyebrow}>Underground Protection</div>
          <div style={{ ...styles.greenRule, background: "#7fb38a", margin: "12px 0 20px", marginLeft: 0 }} />
          <h2 style={styles.homeBunkerTitle}>
            A discreet bunker offering for a very specific kind of brief.
          </h2>
          <p style={styles.homeBunkerText}>
            Al Hadeeqa delivers underground safe rooms for select villa clients in the UAE. Three tiers available — from a compact precast pod to a fully custom shelter. Properly engineered, properly built.
          </p>
        </div>
        <div style={styles.homeBunkerActions} className="home-bunker-actions">
          <a href="/bunkers" style={styles.btnPrimaryLink}>Explore Our Solutions</a>
          <div style={styles.homeBunkerNote}>Available by consultation only.</div>
        </div>
      </div>
    </section>
  );
}
