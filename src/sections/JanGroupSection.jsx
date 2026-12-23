import { BrandIcon } from "../components/icons";
import { JAN_BRANDS } from "../data/janBrands";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";

export default function JanGroupSection() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} className="jan-group-section" style={styles.janGroupSection}>
      <div style={styles.janGroupSectionInner}>
        <div style={styles.janGroupSectionHeader}>
          <span style={styles.janGroupSectionEyebrow}>Part of the Jan Group</span>
          <span style={styles.janGroupSectionTagline}>Three specialised brands. One standard of excellence.</span>
        </div>
        <div className="jan-brands-grid" style={styles.janBrandsGrid}>
          {JAN_BRANDS.map((brand, i) => (
            <div
              key={brand.id}
              style={{
                ...styles.janBrandCard,
                ...(brand.current ? styles.janBrandCardCurrent : {}),
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(16px)",
                transition: `opacity 0.5s ${i * 0.1}s, transform 0.5s ${i * 0.1}s`,
              }}
            >
              {brand.current && (
                <div style={styles.janBrandCurrentBadge}>You are here</div>
              )}
              <div style={styles.janBrandIconBox}>
                <BrandIcon id={brand.id} />
              </div>
              <div style={styles.janBrandName}>{brand.name}</div>
              <p style={styles.janBrandDesc}>{brand.desc}</p>
              {brand.current ? (
                <span style={{ ...styles.janBrandVisit, opacity: 0.3, cursor: "default" }}>Current Site</span>
              ) : (
                <a href={brand.href} target="_blank" rel="noreferrer" style={styles.janBrandVisit}>
                  Visit Site →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
