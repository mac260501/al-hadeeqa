import { useState } from "react";
import { buildWhatsAppUrl } from "../constants/contact";
import { styles } from "../styles/styles";
import { WaIcon } from "./icons";

export default function ContactModal({ service, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [msg, setMsg] = useState("");

  const submit = () => {
    const text = `Hi Al Hadeeqa Contracting,\n\nI'd like to enquire about: *${service || "your services"}*\n\n*Name:* ${name || "Not provided"}\n*Phone:* ${phone || "Not provided"}\n*Area in Dubai:* ${area || "Not specified"}${msg ? `\n\n*Message:* ${msg}` : ""}\n\nPlease get in touch. Thank you.`;
    window.open(buildWhatsAppUrl(text), "_blank");
    onClose();
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modalBox} onClick={(event) => event.stopPropagation()}>
        <button style={styles.modalClose} onClick={onClose}>✕</button>
        <div style={styles.modalEyebrow}>Free Consultation</div>
        <h3 style={styles.modalTitle}>Let's talk about your project</h3>
        {service && <div style={styles.modalService}>{service}</div>}
        <div style={styles.formGrid}>
          <input style={styles.input} placeholder="Your Name" value={name} onChange={(event) => setName(event.target.value)} />
          <input style={styles.input} placeholder="WhatsApp (+971...)" value={phone} onChange={(event) => setPhone(event.target.value)} />
        </div>
        <select style={{ ...styles.input, width: "100%", marginBottom: 14 }} value={area} onChange={(event) => setArea(event.target.value)}>
          <option value="">Select Dubai area</option>
          <option>Dubai Marina</option>
          <option>Jumeirah</option>
          <option>Business Bay</option>
          <option>Dubai Hills</option>
          <option>Other Dubai Area</option>
        </select>
        <textarea
          style={{ ...styles.input, width: "100%", height: 90, resize: "vertical", marginBottom: 20 }}
          placeholder="Brief description of your project (optional)"
          value={msg}
          onChange={(event) => setMsg(event.target.value)}
        />
        <button style={styles.waBtn} onClick={submit}>
          <WaIcon /> Send via WhatsApp
        </button>
        <p style={styles.formNote}>We respond within 2 hours. No spam, ever.</p>
      </div>
    </div>
  );
}
