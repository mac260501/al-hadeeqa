import { getServiceById } from "../data/services";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";
import ServicePreviewCard from "./ServicePreviewCard";

export default function HomeServicesPreview() {
  const [ref, inView] = useInView();
  const featuredServices = ["construction", "shoring", "waterproofing", "carports"]
    .map((serviceId) => getServiceById(serviceId))
    .filter(Boolean);

  return (
    <section id="services" style={{ ...styles.section, scrollMarginTop: 96 }} className="section-main">
      <div
        ref={ref}
        style={{
          ...styles.sectionHeader,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div style={styles.sectionEyebrow}>Our Services</div>
        <div style={styles.greenRule} />
        <h2 style={styles.sectionH2}>From groundwork to finishing detail — we do it all.</h2>
        <p style={styles.sectionSub}>
          Al Hadeeqa covers the full construction spectrum: enabling works, dewatering, shoring, luxury pergolas, carports, glass, waterproofing, and maintenance. One licensed team, one standard of work.
        </p>
      </div>

      <div style={styles.servicesGrid} className="services-grid home-services-grid">
        {featuredServices.map((service, index) => (
          <ServicePreviewCard key={service.id} service={service} index={index} />
        ))}
      </div>

      <div style={styles.homeServicesFooter}>
        <a href="/services" style={styles.servicesNavCta}>Explore all services and landing pages →</a>
      </div>
    </section>
  );
}
