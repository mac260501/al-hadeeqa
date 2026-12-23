import { WaIcon } from "../components/icons";
import { STATS } from "../data/stats";
import { styles } from "../styles/styles";

export default function Hero({ onContact }) {
  return (
    <section style={styles.hero} id="home" className="hero-section">
      <div
        style={{
          ...styles.heroBg,
          backgroundImage: "url('https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600&q=80')",
        }}
      />
      <div style={styles.heroOverlay} />

      <div style={styles.heroContent} className="hero-content">
        <div style={styles.eyebrow} className="hero-eyebrow">
          <span style={styles.eyebrowLine} /> Al Hadeeqa Contracting
        </div>
        <div style={styles.alertBadge} className="hero-alert">
          <span style={styles.alertDot} />
          <span style={styles.alertText}>35 Years Building UAE's Finest Homes</span>
        </div>
        <h1 style={styles.heroH1} className="hero-h1">
          Building Trust.<br />
          <em style={styles.heroEm}>Crafting Excellence.</em>
        </h1>
        <p style={styles.heroSub} className="hero-sub">
          From luxury pergolas and premium carports to dewatering, shoring, excavation, and full construction - one Dubai team, decades of proof.
        </p>
        <div style={styles.heroCtas}>
          <button style={styles.btnPrimary} onClick={onContact}>
            <WaIcon /> Get a Free Quote
          </button>
          <a href="/services" style={styles.btnSecondary}>View Services →</a>
        </div>
      </div>

      <div style={styles.heroStats} className="hero-stats">
        {STATS.map((stat) => (
          <a key={stat.label} href={stat.href} style={{ ...styles.heroStatItem, textDecoration: "none" }} className="hero-stat-item">
            <div style={styles.heroStatVal}>{stat.val}</div>
            <div style={styles.heroStatLabel}>{stat.label}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
