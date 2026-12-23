import { SERVICES_ORDERED, getServiceAnchorId } from "../data/services";
import { styles } from "../styles/styles";

export default function ServicesQuickNav() {
  return (
    <section id="services-nav" style={{ ...styles.servicesNavSection, scrollMarginTop: 96 }} className="services-nav-section">
      <div style={styles.servicesNavInner}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={styles.sectionEyebrow}>Everything We Do</div>
          <div style={styles.greenRule} />
          <h2 style={{ ...styles.sectionH2, fontSize: 34 }}>
            Services at a Glance
          </h2>
          <p style={{ ...styles.sectionSub, marginTop: 12 }}>
            Select any service to jump straight to its section.
          </p>
        </div>

        <div style={styles.servicesNavGrid} className="services-nav-grid">
          {SERVICES_ORDERED.map((service, index) => (
            <a
              key={service.id}
              href={`#${getServiceAnchorId(service.id)}`}
              className="services-nav-tile"
              style={styles.servicesNavTile}
            >
              <span style={styles.servicesNavIndex}>{String(index + 1).padStart(2, "0")}</span>
              <span className="services-nav-tile-name" style={styles.servicesNavName}>{service.title}</span>
              <span className="services-nav-tile-sub" style={styles.servicesNavSub}>{service.subtitle}</span>
            </a>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 36 }}>
          <a href="#services-list" style={styles.servicesNavCta}>View Full Details ↓</a>
        </div>
      </div>
    </section>
  );
}
