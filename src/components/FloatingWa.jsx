import { buildWhatsAppUrl } from "../constants/contact";
import { styles } from "../styles/styles";
import { WaIcon } from "./icons";

export default function FloatingWa() {
  return (
    <a
      href={buildWhatsAppUrl("Hi Al Hadeeqa, I'd like a free consultation.")}
      target="_blank"
      rel="noreferrer"
      className="wa-float-btn"
      style={styles.waFloat}
      aria-label="WhatsApp Us"
    >
      <WaIcon />
      <span className="wa-float-text" style={styles.waFloatText}>WhatsApp Us</span>
    </a>
  );
}
