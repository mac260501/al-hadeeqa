import { useRef } from "react";
import equipmentCategories from "../data/equipmentCategories";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";
import FeaturedMachine from "./FeaturedMachine";

export default function HomeEquipmentCarousel({ onContact }) {
  const [ref, inView] = useInView();
  const carouselRef = useRef(null);
  const SCROLL_BY = 238; // card width (220) + gap (18)

  const scroll = (dir) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: dir * SCROLL_BY, behavior: "smooth" });
    }
  };

  return (
    <section style={{ background: "#f4f8f5", borderTop: "1px solid rgba(26,74,38,0.08)", padding: "80px 0 64px" }}>
      <div
        ref={ref}
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 64px",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
        className="home-equipment-header"
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36, flexWrap: "wrap", gap: 20 }}>
          <div>
            <div style={styles.sectionEyebrow}>Equipment Rentals</div>
            <div style={{ ...styles.greenRule, margin: "12px 0 16px", marginLeft: 0 }} />
            <h2 style={{ ...styles.sectionH2, textAlign: "left", fontSize: 38, margin: 0 }}>
              Construction equipment.<br />
              <em style={{ fontStyle: "italic", color: "#1a4a26" }}>Ready when you are.</em>
            </h2>
            <p style={{ fontSize: 16, color: "#6b876f", lineHeight: 1.8, fontWeight: 300, maxWidth: 520, marginTop: 14, marginBottom: 0 }}>
              Wheel loaders, excavators, pumps, cranes and specialist plant available for daily, weekly, or monthly hire across Dubai.
            </p>
          </div>
        </div>

        <FeaturedMachine onContact={onContact} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "44px 0 22px", flexWrap: "wrap", gap: "14px 20px" }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#141f16" }}>More equipment for hire</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexShrink: 0 }}>
            {/* Desktop arrows — hidden on mobile via CSS */}
            <div className="carousel-arrows" style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => scroll(-1)}
                aria-label="Previous"
                style={{ width: 40, height: 40, background: "#fff", border: "1px solid rgba(26,74,38,0.18)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#1a4a26", transition: "background 0.2s" }}
                className="carousel-arrow-btn"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="10,3 5,8 10,13"/></svg>
              </button>
              <button
                onClick={() => scroll(1)}
                aria-label="Next"
                style={{ width: 40, height: 40, background: "#fff", border: "1px solid rgba(26,74,38,0.18)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#1a4a26", transition: "background 0.2s" }}
                className="carousel-arrow-btn"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6,3 11,8 6,13"/></svg>
              </button>
            </div>
            <a href="/rentals" style={{ ...styles.servicesNavCta }}>View Equipment &amp; Rates →</a>
          </div>
        </div>
      </div>

      <div
        ref={carouselRef}
        className="equipment-carousel"
        style={{
          display: "flex",
          overflowX: "auto",
          gap: 18,
          padding: "0 64px 16px",
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        {equipmentCategories.map((cat, index) => (
          <a
            key={cat.id}
            href={`/rentals/${cat.id}`}
            style={{
              display: "flex",
              flexDirection: "column",
              minWidth: 220,
              maxWidth: 220,
              background: "#fff",
              border: "1px solid rgba(26,74,38,0.14)",
              borderTop: "3px solid #1a4a26",
              textDecoration: "none",
              color: "inherit",
              scrollSnapAlign: "start",
              flexShrink: 0,
              overflow: "hidden",
              transition: "box-shadow 0.25s, transform 0.25s",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transitionDelay: `${index * 0.05}s`,
            }}
            className="equipment-carousel-card"
          >
            <div style={{ height: 120, overflow: "hidden", flexShrink: 0 }}>
              <img src={cat.image} alt={cat.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#141f16", marginBottom: 6, lineHeight: 1.3 }}>{cat.name}</div>
              <div style={{ fontSize: 13, color: "#6b876f", lineHeight: 1.7, fontWeight: 300, flex: 1 }}>{cat.description}</div>
              <div style={{ fontSize: 12, color: "#1a4a26", fontWeight: 700, letterSpacing: "0.08em", marginTop: 12, textTransform: "uppercase" }}>See Fleet →</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
