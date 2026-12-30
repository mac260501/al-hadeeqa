import { useState } from "react";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";

export default function ProjectThumb({ project, index }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      style={{
        ...styles.projectThumb,
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.5s ease ${Math.min(index * 0.06, 0.25)}s, transform 0.5s ease ${Math.min(index * 0.06, 0.25)}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={project.image}
        alt={project.caption}
        style={{
          ...styles.projectImg,
          transform: hovered ? "scale(1.07)" : "scale(1)",
        }}
      />
      <div style={{ ...styles.projectOverlay, opacity: hovered ? 1 : 0 }}>
        <span style={styles.projectLabel}>{project.caption}</span>
      </div>
    </div>
  );
}
