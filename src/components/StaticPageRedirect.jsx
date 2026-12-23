import { useEffect } from "react";
import { styles } from "../styles/styles";

export default function StaticPageRedirect({ to }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return (
    <section style={styles.notFoundSection} className="section-main">
      <div style={styles.notFoundCard}>
        <div style={styles.sectionEyebrow}>Redirecting</div>
        <div style={styles.greenRule} />
        <h1 style={styles.sectionH2}>Opening page…</h1>
      </div>
    </section>
  );
}
