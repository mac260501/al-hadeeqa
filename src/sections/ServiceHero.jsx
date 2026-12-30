import { WaIcon } from "../components/icons";
import { styles } from "../styles/styles";

// The hero at the top of every service page. primary is { label, href } or
// { label, onClick }, secondary is { label, href }. position moves the crop of
// a photo whose subject is off centre.
export default function ServiceHero({ title, subtitle, description, tags, image, alt, position, primary, secondary }) {
  return (
    <section style={styles.serviceHero} className="service-detail-hero">
      <div style={styles.serviceHeroInner} className="service-detail-hero-inner">
        <div style={styles.serviceHeroCopy}>
          <a href="/services" style={styles.backToOverview}>← Back to Services</a>
          <div style={styles.sectionEyebrow}>Al Hadeeqa Contracting</div>
          <div style={{ ...styles.greenRule, marginLeft: 0 }} />
          <h1 style={styles.serviceHeroTitle} className="page-hero-title">{title}</h1>
          <div style={styles.serviceHeroSubtitle}>{subtitle}</div>
          <p style={styles.serviceHeroSub}>{description}</p>
          <div style={styles.serviceHeroTags}>
            {tags.map((tag) => (
              <span key={tag} style={styles.serviceHeroTag}>{tag}</span>
            ))}
          </div>
          <div style={styles.pageHeroActions} className="page-cta-row">
            {primary.href ? (
              <a href={primary.href} style={styles.btnPrimaryLink}>
                <WaIcon /> {primary.label}
              </a>
            ) : (
              <button style={styles.btnPrimary} onClick={primary.onClick}>
                <WaIcon /> {primary.label}
              </button>
            )}
            <a href={secondary.href} style={styles.btnSecondary}>{secondary.label}</a>
          </div>
        </div>

        <div style={styles.serviceHeroMedia}>
          <img src={image} alt={alt} style={position ? { ...styles.serviceHeroImage, objectPosition: position } : styles.serviceHeroImage} />
        </div>
      </div>
    </section>
  );
}
