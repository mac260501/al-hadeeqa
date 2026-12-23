import { useState } from "react";
import { styles } from "../styles/styles";
import { buildEnquiry, sendEnquiry } from "../utils/enquiry";
import { WaIcon } from "./icons";

export default function ContactModal({ service, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const submit = () => {
    sendEnquiry(buildEnquiry(service, [["Name", name], ["Phone", phone], ["Message", msg]]));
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
