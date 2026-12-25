import { usePageMeta } from "../hooks/usePageMeta";
import { styles } from "../styles/styles";

export default function NotFoundPage() {
  const meta = usePageMeta({ title: "Page Not Found | Al Hadeeqa Contracting", noindex: true });
  return (
    <section style={styles.notFoundSection} className="section-main">
      {meta}
      <div style={styles.notFoundCard}>
        <div style={styles.sectionEyebrow}>Page Not Found</div>
        <div style={styles.greenRule} />
        <h1 style={styles.sectionH2}>That page does not exist.</h1>
        <p style={styles.sectionSub}>
          Use the links below to return to the main site or the services index.
        </p>
        <div style={styles.pageHeroActions} className="page-cta-row">
          <a href="/" style={styles.btnPrimaryLink}>Back to Home</a>
          <a href="/services" style={styles.btnSecondary}>Browse Services →</a>
        </div>
      </div>
    </section>
  );
}
