import { PROJECT_IMGS } from "../data/projects";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";
import ProjectThumb from "./ProjectThumb";

export default function Projects() {
  const [ref, inView] = useInView();

  return (
    <section id="projects" style={{ ...styles.section, background: "#f4f8f5", scrollMarginTop: 96 }} className="section-main">
      <div
        ref={ref}
        style={{
          ...styles.sectionHeader,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div style={styles.sectionEyebrow}>Recent Work</div>
        <div style={styles.greenRule} />
        <h2 style={styles.sectionH2}>Work Across Dubai.</h2>
        <p style={styles.sectionSub}>
          Residential and commercial projects spanning excavation, shoring, luxury pergolas, premium carports, glass installations, waterproofing, and full construction — all delivered by one licensed team.
        </p>
      </div>
      <div style={styles.projectsGrid} className="projects-grid">
        {PROJECT_IMGS.map((project, index) => (
          <ProjectThumb key={project.label} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
