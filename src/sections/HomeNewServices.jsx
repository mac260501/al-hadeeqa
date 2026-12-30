import { NEW_SERVICES } from "../data/services";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";
import ServicePreviewCard from "./ServicePreviewCard";

export default function HomeNewServices() {
  const [ref, inView] = useInView();

  return (
    <section style={{ background: "#f4f8f5" }}>
      <div style={styles.section} className="section-main">
        <div
          ref={ref}
          style={{
            ...styles.sectionHeader,
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <div style={styles.sectionEyebrow}>New at Al Hadeeqa</div>
          <div style={styles.greenRule} />
          <h2 style={styles.sectionH2}>
            Two finishes <em style={{ color: "#1a4a26", fontStyle: "italic" }}>we now offer.</em>
          </h2>
        </div>
        <div style={{ ...styles.servicesGrid, gridTemplateColumns: "1fr 1fr", maxWidth: 1000, margin: "0 auto" }} className="services-grid">
          {NEW_SERVICES.map((service, index) => (
            <ServicePreviewCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
