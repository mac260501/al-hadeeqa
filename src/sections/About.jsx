import { STATS } from "../data/stats";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" style={{ ...styles.section, scrollMarginTop: 96 }} className="section-main">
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
          <div style={styles.sectionEyebrow}>Who We Are</div>
          <div style={{ ...styles.greenRule, margin: "12px 0 24px", marginLeft: 0 }} />
          <h2 style={{ ...styles.sectionH2, textAlign: "left" }}>
            An Established Name.<br />
            <em style={{ color: "var(--green)", fontStyle: "italic" }}>Delivered by people who stay.</em>
          </h2>
          <p style={styles.aboutDesc}>
            Al Hadeeqa Contracting was established in 2009 by Engr. Muhammad Ashraf Jan. Our founder and team bring over 35 years of UAE construction experience — across residential villas, commercial fit-outs, and specialist enabling works. We are a fully licensed contractor serving Dubai with a team that has seen and solved every site condition the city can throw at a project.
          </p>
          <p style={styles.aboutDesc}>
            We do not subcontract your project to strangers. Our in-house crew handles groundwork, structure, glass, aluminum, finishes, and maintenance. One point of contact. One accountable team.
          </p>
          <p style={styles.aboutDesc}>
            That continuity is why clients come back. Whether the scope is enabling works on a new plot, a luxury carport or pergola, a full interior fit-out, or ongoing maintenance — the same crew, the same standards, and the same accountability applies every time.
          </p>
          <div style={styles.aboutStats} className="about-stats">
            {STATS.map((stat) => (
              <div key={stat.label} style={styles.aboutStat} className="about-stat">
                <div style={styles.aboutStatVal}>{stat.val}</div>
                <div style={styles.aboutStatLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={styles.aboutImages} className="about-images">
          <img
            src="/assets/images/services/construction.jpg"
            alt="Construction site Dubai"
            style={styles.aboutImg}
          />
          <img
            src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=500&q=80"
            alt="Al Hadeeqa team at work"
            style={styles.aboutImg}
          />
        </div>
      </div>
    </section>
  );
}
