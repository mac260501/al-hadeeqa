import { CONTACT_PHONE_DISPLAY, CONTACT_TEL_URL, CONTACT_WHATSAPP_URL } from "../constants/contact";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";
import ContactFormInline from "./ContactFormInline";

export default function Contact({ pageOffset = false, defaultService = "" }) {
  const [ref, inView] = useInView();

  return (
    <section
      id="contact"
      className={pageOffset ? "page-contact-section" : undefined}
      style={{
        ...styles.contactSection,
        ...(pageOffset ? styles.contactPageSection : {}),
        scrollMarginTop: 96,
      }}
    >
      <div style={styles.contactBg} />
      <div
        ref={ref}
        className="contact-inner"
        style={{
          ...styles.contactInner,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div style={styles.contactText}>
          <div style={{ ...styles.sectionEyebrow, color: "rgba(255,255,255,0.6)" }}>Reach Out</div>
          <div style={{ ...styles.greenRule, margin: "12px 0 24px", marginLeft: 0 }} />
          <h2 style={{ ...styles.pageHeroTitle, color: "#fff", textAlign: "left", margin: "0 0 28px" }} className="page-hero-title">
            Ready to start?<br />
            <em style={{ color: "#5aad6e", fontStyle: "italic" }}>We're one call away.</em>
          </h2>
          <div style={styles.contactDetails}>
            <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noreferrer" style={styles.contactItem}>
              <span style={styles.contactItemLabel}>WhatsApp</span>
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <a href={CONTACT_TEL_URL} style={styles.contactItem}>
              <span style={styles.contactItemLabel}>Phone</span>
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <a href="mailto:alhadeeqallc@gmail.com" style={styles.contactItem}>
              <span style={styles.contactItemLabel}>Email</span>
              <span>alhadeeqallc@gmail.com</span>
            </a>
            <div style={styles.contactItem}>
              <span style={styles.contactItemLabel}>Office</span>
              <span>Office 404, PTC Building, Al Qusais Industrial First, Dubai, UAE</span>
            </div>
          </div>
        </div>
        <div style={styles.contactFormCard}>
          <h3 style={styles.contactFormTitle}>Request a Free Assessment</h3>
          <p style={styles.contactFormSub}>We'll respond via WhatsApp within 2 hours.</p>
          <ContactFormInline defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}
