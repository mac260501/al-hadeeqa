import { projects } from "../data/projects";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";
import ProjectThumb from "./ProjectThumb";

// Photos that do not appear anywhere else on the home page
const FEATURED = ["proj-28.jpg", "proj-03.jpg", "proj-21.jpg"].map((file) =>
  projects.find(({ image }) => image.endsWith(file))
);

export default function HomeProjectsPreview() {
  const [ref, inView] = useInView();

  return (
    <section id="projects" style={{ ...styles.section, scrollMarginTop: 96 }} className="section-main">
      <div
        ref={ref}
        style={{
          ...styles.sectionHeader,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div style={styles.sectionEyebrow}>Projects</div>
        <div style={styles.greenRule} />
        <h2 style={styles.sectionH2}>Proof of work across the UAE.</h2>
        <p style={styles.sectionSub}>
          A selection of residential and commercial projects we have delivered — from luxury villa pergolas and premium carports to excavation, dewatering, and full fit-outs.
        </p>
      </div>
      <div style={styles.projectsGrid} className="projects-grid">
        {FEATURED.map((project, index) => (
          <ProjectThumb key={project.image} project={project} index={index} />
        ))}
      </div>
      <div style={styles.homeServicesFooter}>
        <a href="/projects" style={styles.servicesNavCta}>Browse the full Projects page →</a>
      </div>
    </section>
  );
}
