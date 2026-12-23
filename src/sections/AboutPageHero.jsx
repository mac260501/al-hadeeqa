import { WaIcon } from "../components/icons";
import { PAGE_HERO_IMAGES } from "../data/pageHeroImages";
import { styles } from "../styles/styles";

export default function AboutPageHero({ onContact }) {
  return (
    <section style={styles.pageHero} className="services-page-hero">
      <div
        style={{
          ...styles.pageHeroBg,
          backgroundImage: `url('${PAGE_HERO_IMAGES.about}')`,
        }}
      />
      <div style={styles.pageHeroOverlay} />
      <div style={styles.pageHeroInner} className="services-page-hero-inner">
        <div style={styles.pageHeroCopyCard} className="page-hero-copy-card">
          <a href="/" style={styles.backToOverview}>← Back to Home</a>
          <div style={styles.sectionEyebrow}>About Al Hadeeqa</div>
          <div style={{ ...styles.greenRule, marginLeft: 0 }} />
          <h1 style={styles.pageHeroTitle} className="page-hero-title">
            A licensed contractor with depth, not just range.
          </h1>
          <p style={styles.pageHeroSub}>
            Established in 2009, with a founder and team bringing over 35 years of UAE construction experience — a fully licensed in-house crew, and a track record that spans residential villas, commercial fit-outs, and complex enabling works — all under one contractor.
          </p>
          <div style={styles.pageHeroActions} className="page-cta-row">
            <button style={styles.btnPrimary} onClick={() => onContact("General Enquiry")}>
              <WaIcon /> Speak to Our Team
            </button>
            <a href="#about" style={styles.btnSecondary}>Read Our Story ↓</a>
          </div>
        </div>

        <div style={styles.pageHeroMeta} className="services-page-meta">
          <div style={styles.pageHeroMetaCard}>
            <div style={styles.pageHeroMetaValue}>35+</div>
            <div style={styles.pageHeroMetaLabel}>Years in UAE</div>
            <div style={styles.pageHeroMetaCopy}>Longstanding delivery experience across specialist site works and finishing scopes.</div>
          </div>
          <div style={styles.pageHeroMetaCard}>
            <div style={styles.pageHeroMetaValue}>500+</div>
            <div style={styles.pageHeroMetaLabel}>Completed Projects</div>
            <div style={styles.pageHeroMetaCopy}>A working history that spans villas, commercial spaces, and enabling works.</div>
          </div>
          <div style={styles.pageHeroMetaCard}>
            <div style={styles.pageHeroMetaValue}>One Team</div>
            <div style={styles.pageHeroMetaLabel}>Single Accountability</div>
            <div style={styles.pageHeroMetaCopy}>Groundworks, structure, glass, waterproofing, and maintenance handled under one contractor.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
