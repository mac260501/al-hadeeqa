import { useState } from "react";
import { getServiceAnchorId, getServiceHref } from "../data/services";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";

export default function ServiceDetailCard({ service, index }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      id={getServiceAnchorId(service.id)}
      ref={ref}
      style={{
        ...styles.serviceCard,
        ...(service.highlight ? styles.serviceCardHighlight : {}),
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${index * 0.08}s, transform 0.6s ease ${index * 0.08}s`,
        ...(hovered ? styles.serviceCardHover : {}),
        scrollMarginTop: 96,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={styles.serviceImgWrap}>
        <img
          src={service.image}
          alt={service.title}
          style={{
            ...styles.serviceImg,
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
        />
        <div style={styles.serviceImgOverlay} />
      </div>
      <div style={styles.serviceBody}>
        {service.highlight && <div style={styles.highlightBadge}>Featured</div>}
        <div style={styles.serviceSubtitle}>{service.subtitle}</div>
        <h3 style={styles.serviceTitle}>{service.title}</h3>
        <p style={styles.serviceDesc}>{service.desc}</p>
        <div style={styles.serviceTags}>
          {service.tags.map((tag) => (
            <span key={tag} style={styles.serviceTag}>{tag}</span>
          ))}
        </div>
        <a href={service.ctaHref || getServiceHref(service.id)} style={styles.serviceLinkBtn}>Learn More →</a>
      </div>
    </div>
  );
}
