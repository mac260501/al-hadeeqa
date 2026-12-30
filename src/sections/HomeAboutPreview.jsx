import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";

export default function HomeAboutPreview() {
  const [ref, inView] = useInView();

  return (
    <section id="about" style={{ ...styles.section, background: "#f4f8f5", scrollMarginTop: 96 }} className="section-main">
      <div
        ref={ref}
        className="about-inner"
        style={{
          ...styles.aboutInner,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div style={styles.aboutText}>
          <div style={styles.sectionEyebrow}>About Us</div>
          <div style={{ ...styles.greenRule, margin: "12px 0 24px", marginLeft: 0 }} />
          <h2 style={{ ...styles.sectionH2, textAlign: "left" }}>
            Built on experience.<br />
            <em style={{ color: "var(--green)", fontStyle: "italic" }}>Delivered by one team.</em>
          </h2>
          <p style={styles.aboutDesc}>
            Al Hadeeqa Contracting was established in 2009. Our founder and team bring more than 35 years on UAE sites — from enabling works and specialist site packages to luxury pergolas, fit-outs, glass, waterproofing, and maintenance.
          </p>
          <p style={styles.aboutDesc}>
            Our in-house crew carries your project through, with specialist partners only for interior doors and car lifts. One point of contact, one accountable team, from site prep through to final finish.
          </p>
          <div style={styles.pageHeroActions}>
            <a href="/about" style={styles.btnPrimaryLink}>Read About Al Hadeeqa</a>
          </div>
        </div>
        <div style={styles.aboutImages} className="about-images">
          <img
            src="/assets/images/services/construction.jpg"
            alt="Construction site Dubai"
            style={styles.aboutImg}
          />
        </div>
      </div>
    </section>
  );
}
