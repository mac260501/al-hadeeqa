import { useState } from "react";
import { buildWhatsAppUrl } from "../constants/contact";
import { SERVICE_SELECT_OPTIONS } from "../data/services";
import { styles } from "../styles/styles";
import { WaIcon } from "./icons";

export default function ContactFormInline({ defaultService = "" }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [service, setService] = useState(defaultService);
  const [msg, setMsg] = useState("");

  const submit = () => {
    const text = `Hi Al Hadeeqa Contracting,\n\nI'm interested in a *free assessment*.\n\n*Name:* ${name || "Not provided"}\n*Phone:* ${phone || "Not provided"}\n*Area in Dubai:* ${area || "Not specified"}\n*Service:* ${service || "General enquiry"}${msg ? `\n\n*Message:* ${msg}` : ""}\n\nPlease get in touch.`;
    window.open(buildWhatsAppUrl(text), "_blank");
  };

  return (
    <div>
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
      <select style={{ ...styles.input, width: "100%", marginBottom: 14 }} value={service} onChange={(event) => setService(event.target.value)}>
        <option value="">Select Service</option>
        {SERVICE_SELECT_OPTIONS.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <textarea
        style={{ ...styles.input, width: "100%", height: 80, resize: "vertical", marginBottom: 18 }}
        placeholder="Project details (optional)"
        value={msg}
        onChange={(event) => setMsg(event.target.value)}
      />
      <button style={styles.waBtn} onClick={submit}>
        <WaIcon /> Send via WhatsApp
      </button>
      <p style={{ ...styles.formNote, marginTop: 10 }}>No spam, ever. Direct to our licensed contractor.</p>
    </div>
  );
}
