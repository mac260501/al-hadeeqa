import { WaIcon } from "../components/icons";
import { PAGE_HERO_IMAGES } from "../data/pageHeroImages";
import { SERVICES } from "../data/services";
import { styles } from "../styles/styles";

export default function ServicesPageHero({ onContact }) {
  return (
    <section style={styles.pageHero} className="services-page-hero">
      <div
        style={{
          ...styles.pageHeroBg,
          backgroundImage: `url('${PAGE_HERO_IMAGES.services}')`,
        }}
      />
      <div style={styles.pageHeroOverlay} />
      <div style={styles.pageHeroInner} className="services-page-hero-inner">
        <div style={styles.pageHeroCopyCard} className="page-hero-copy-card">
          <a href="/" style={styles.backToOverview}>← Back to Home</a>
          <div style={styles.sectionEyebrow}>Dedicated Services</div>
          <div style={{ ...styles.greenRule, marginLeft: 0 }} />
          <h1 style={styles.pageHeroTitle} className="page-hero-title">
            Ten services. One team. Nothing subcontracted.
          </h1>
          <p style={styles.pageHeroSub}>
            Every scope Al Hadeeqa takes on is delivered by the same in-house crew — from deep enabling works to luxury finishes. Find the service you need and request a quote directly.
          </p>
          <div style={styles.pageHeroActions} className="page-cta-row">
            <button style={styles.btnPrimary} onClick={() => onContact("General Enquiry")}>
              <WaIcon /> Request Consultation
            </button>
            <a href="#services-nav" style={styles.btnSecondary}>Browse Service List ↓</a>
          </div>
        </div>

        <div style={styles.pageHeroMeta} className="services-page-meta">
          <div style={styles.pageHeroMetaCard}>
            <div style={styles.pageHeroMetaValue}>{SERVICES.length}</div>
            <div style={styles.pageHeroMetaLabel}>Service Offerings</div>
            <div style={styles.pageHeroMetaCopy}>From enabling works and groundwork through to luxury finishes and maintenance.</div>
          </div>
          <div style={styles.pageHeroMetaCard}>
            <div style={styles.pageHeroMetaValue}>35+</div>
            <div style={styles.pageHeroMetaLabel}>Years in UAE</div>
            <div style={styles.pageHeroMetaCopy}>Licensed experience across residential, commercial, and specialist site work.</div>
          </div>
          <div style={styles.pageHeroMetaCard}>
            <div style={styles.pageHeroMetaValue}>One Team</div>
            <div style={styles.pageHeroMetaLabel}>Single Point of Accountability</div>
            <div style={styles.pageHeroMetaCopy}>Groundworks, structure, glass, waterproofing, and maintenance under one contractor.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
