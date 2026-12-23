import { useState } from "react";
import { SERVICE_SELECT_OPTIONS } from "../data/services";
import { styles } from "../styles/styles";
import { buildEnquiry, sendEnquiry } from "../utils/enquiry";
import { WaIcon } from "./icons";

export default function ContactFormInline({ defaultService = "" }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [msg, setMsg] = useState("");

  const submit = () => {
    sendEnquiry(buildEnquiry(service || "a free assessment", [["Name", name], ["Phone", phone], ["Message", msg]]));
  };

  return (
    <div>
      <div style={styles.formGrid}>
        <input style={styles.input} placeholder="Your Name" value={name} onChange={(event) => setName(event.target.value)} />
        <input style={styles.input} placeholder="WhatsApp (+971...)" value={phone} onChange={(event) => setPhone(event.target.value)} />
      </div>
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
