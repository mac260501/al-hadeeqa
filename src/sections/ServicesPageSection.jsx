import { SERVICES_ORDERED } from "../data/services";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";
import ServiceDetailCard from "./ServiceDetailCard";

export default function ServicesPageSection() {
  const [ref, inView] = useInView();

  return (
    <section id="services-list" style={{ ...styles.section, scrollMarginTop: 96 }} className="section-main">
      <div
        ref={ref}
        style={{
          ...styles.sectionHeader,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <a href="#services-nav" style={styles.backToOverview}>← Back to Overview</a>
        <div style={styles.sectionEyebrow}>What We Build</div>
        <div style={styles.greenRule} />
        <h2 style={styles.sectionH2}>Our Services</h2>
        <p style={styles.sectionSub}>
          From groundwork to finishing detail - we handle every phase with the same licensed team and the same standards.
        </p>
      </div>

      <div style={styles.servicesGrid} className="services-grid">
        {SERVICES_ORDERED.map((service, index) => (
          <ServiceDetailCard key={service.id} service={service} index={index} />
        ))}
      </div>

      <div style={styles.bunkerNote}>
        <div>
          <strong>Underground Protection</strong> — Al Hadeeqa builds underground safe rooms for UAE villas. Three tiers from AED 100,000.{" "}
          <a href="/bunkers" style={styles.bunkerLink}>Learn more →</a>
        </div>
      </div>
    </section>
  );
}
