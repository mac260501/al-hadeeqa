import { CONTACT_PHONE_DISPLAY, CONTACT_TEL_URL, CONTACT_WHATSAPP_URL } from "../constants/contact";
import { SERVICES, getServiceHref } from "../data/services";
import { styles } from "../styles/styles";
import { FbIcon, IgIcon, WaIcon } from "./icons";
import LogoImg from "./LogoImg";

export default function Footer() {
  return (
    <footer style={styles.footer} className="footer-pad">
      <div style={styles.footerInner} className="footer-inner">
        <div style={styles.footerBrand}>
          <LogoImg size={40} />
          <div>
            <div style={styles.footerName}>Al Hadeeqa Contracting</div>
            <div style={styles.footerSub}>Dewatering · Aluminum & Glass LLC</div>
            <div style={styles.footerSub}>Building Trust, Crafting Excellence</div>
          </div>
        </div>
        <div style={styles.footerLinks}>
          <div style={styles.footerLinkGroup}>
            <div style={styles.footerLinkHead}>Services</div>
            {SERVICES.map((service) => (
              <a key={service.id} href={service.ctaHref || getServiceHref(service.id)} style={styles.footerLink}>{service.title}</a>
            ))}
          </div>
          <div style={styles.footerLinkGroup}>
            <div style={styles.footerLinkHead}>Contact</div>
            <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noreferrer" style={styles.footerLink}>{CONTACT_PHONE_DISPLAY}</a>
            <a href={CONTACT_TEL_URL} style={styles.footerLink}>{CONTACT_PHONE_DISPLAY}</a>
            <a href="mailto:alhadeeqallc@gmail.com" style={styles.footerLink}>alhadeeqallc@gmail.com</a>
            <div style={{ ...styles.footerLink, cursor: "default" }}>Office 404, PTC Building, Al Qusais Industrial First, Dubai, UAE</div>
            <div style={styles.footerSocialRow}>
              <a
                href="https://www.facebook.com/p/Al-Hadeeqa-Contracting-100088397351845/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="footer-social-btn"
                style={styles.footerSocialBtn}
              >
                <FbIcon />
              </a>
              <a
                href="https://www.instagram.com/alhadeeqallc/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="footer-social-btn"
                style={styles.footerSocialBtn}
              >
                <IgIcon />
              </a>
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="footer-social-btn footer-social-btn-wa"
                style={{ ...styles.footerSocialBtn, ...styles.footerSocialBtnWa }}
              >
                <WaIcon />
              </a>
            </div>
          </div>
          <div style={styles.footerLinkGroup}>
            <div style={styles.footerLinkHead}>Company</div>
            <a href="/about" style={styles.footerLink}>About</a>
            <a href="/projects" style={styles.footerLink}>Projects</a>
            <a href="/contact" style={styles.footerLink}>Contact</a>
            <a href="/bunkers" style={styles.footerLink}>Underground Shelters</a>
            <a href="/faq" style={styles.footerLink}>FAQs</a>
            <a href="/the-vault" style={{ ...styles.footerLink, color: "#c9a54e" }}>The Vault ↗</a>
          </div>
        </div>
      </div>
      <div style={styles.footerBottom}>
        <span>Dubai Licensed Contractor · Serving Dubai Only</span>
        <span>© 2026 Al Hadeeqa Contracting. All rights reserved.</span>
      </div>
    </footer>
  );
}
