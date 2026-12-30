import { getServiceById } from "../data/services";
import { styles } from "../styles/styles";
import ServicePreviewCard from "./ServicePreviewCard";

// The related services of one service, from relatedIds in data/services.js.
// phrase finishes the heading: "Often paired with ...".
export default function RelatedServices({ serviceId, phrase }) {
  const relatedServices = (getServiceById(serviceId)?.relatedIds || [])
    .map((relatedId) => getServiceById(relatedId))
    .filter(Boolean);

  if (relatedServices.length === 0) return null;

  return (
    <section style={{ ...styles.section, paddingTop: 0 }} className="section-main">
      <div style={styles.sectionHeader}>
        <div style={styles.sectionEyebrow}>Related Services</div>
        <div style={styles.greenRule} />
        <h2 style={styles.sectionH2}>Often paired with {phrase}.</h2>
        <p style={styles.sectionSub}>
          Many clients use Al Hadeeqa across more than one scope. Here are the services most commonly combined with this one.
        </p>
      </div>
      <div style={styles.servicesGrid} className="services-grid">
        {relatedServices.map((relatedService, index) => (
          <ServicePreviewCard key={relatedService.id} service={relatedService} index={index} />
        ))}
      </div>
    </section>
  );
}
