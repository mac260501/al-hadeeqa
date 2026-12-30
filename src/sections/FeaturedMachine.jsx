import { WaIcon } from "../components/icons";
import { fleet } from "../data/fleet";
import { styles } from "../styles/styles";

const VOLVO = fleet.find((machine) => machine.name.startsWith("Volvo L110F"));

const POINTS = [
  "Hired by the day, week or month",
  "With our operator, or your own licensed one",
  "Delivery to your site across Dubai included",
];

// The machine that leads the equipment section on the home page
export default function FeaturedMachine({ onContact }) {
  return (
    <article className="featured-machine">
      <div className="featured-machine-photo">
        <img src={VOLVO.image} alt="Al Hadeeqa's Volvo L110F wheel loader with its operator" loading="lazy" />
        <span className="featured-machine-tag">From our own yard</span>
      </div>
      <div className="featured-machine-copy">
        <div style={styles.sectionEyebrow}>Our main machine</div>
        <h3 className="featured-machine-title">Volvo L110F Wheel Loader</h3>
        <p style={{ ...styles.aboutDesc, fontSize: 16, margin: "0 0 22px" }}>
          Digs, loads and carries sand and soil on site. We own it, maintain it and use it on our own projects.
        </p>
        <ul className="featured-machine-points">
          {POINTS.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="featured-machine-actions">
          <button style={styles.btnPrimary} onClick={() => onContact("Volvo L110F Wheel Loader Hire")}>
            <WaIcon /> Check Availability
          </button>
          <a href="/rentals#volvo" style={styles.btnSecondary}>See it at work →</a>
        </div>
      </div>
    </article>
  );
}
