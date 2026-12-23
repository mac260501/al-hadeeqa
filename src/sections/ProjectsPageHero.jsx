import { WaIcon } from "../components/icons";
import { PAGE_HERO_IMAGES } from "../data/pageHeroImages";
import { styles } from "../styles/styles";

export default function ProjectsPageHero({ onContact }) {
  return (
    <section style={styles.pageHero} className="services-page-hero">
      <div
        style={{
          ...styles.pageHeroBg,
          backgroundImage: `url('${PAGE_HERO_IMAGES.projects}')`,
        }}
      />
      <div style={styles.pageHeroOverlay} />
      <div style={styles.pageHeroInner} className="services-page-hero-inner">
        <div style={styles.pageHeroCopyCard} className="page-hero-copy-card">
          <a href="/" style={styles.backToOverview}>← Back to Home</a>
          <div style={styles.sectionEyebrow}>Projects</div>
          <div style={{ ...styles.greenRule, marginLeft: 0 }} />
          <h1 style={styles.pageHeroTitle} className="page-hero-title">
            A clearer look at the kind of work we deliver.
          </h1>
          <p style={styles.pageHeroSub}>
            Browse completed work across pergolas, carports, excavation, dewatering, glass, waterproofing, and fit-outs — all delivered by one licensed team across Dubai.
          </p>
          <div style={styles.pageHeroActions} className="page-cta-row">
            <button style={styles.btnPrimary} onClick={() => onContact("General Enquiry")}>
              <WaIcon /> Discuss Your Project
            </button>
            <a href="#projects" style={styles.btnSecondary}>View Gallery ↓</a>
          </div>
        </div>

        <div style={styles.pageHeroMeta} className="services-page-meta">
          <div style={styles.pageHeroMetaCard}>
            <div style={styles.pageHeroMetaValue}>Residential</div>
            <div style={styles.pageHeroMetaLabel}>Luxury and Lifestyle Work</div>
            <div style={styles.pageHeroMetaCopy}>Pergolas, carports, waterproofing, glass, and villa upgrade scopes.</div>
          </div>
          <div style={styles.pageHeroMetaCard}>
            <div style={styles.pageHeroMetaValue}>Commercial</div>
            <div style={styles.pageHeroMetaLabel}>Fit-Out and Site Works</div>
            <div style={styles.pageHeroMetaCopy}>Office partitions, excavation support, demolition, and enabling packages.</div>
          </div>
          <div style={styles.pageHeroMetaCard}>
            <div style={styles.pageHeroMetaValue}>Dubai</div>
            <div style={styles.pageHeroMetaLabel}>Local Delivery Focus</div>
            <div style={styles.pageHeroMetaCopy}>Projects structured around Dubai-only delivery with one licensed contractor.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
