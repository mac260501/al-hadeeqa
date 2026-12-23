import { CONTACT_PHONE_DISPLAY, CONTACT_TEL_URL } from "../constants/contact";
import { color, container } from "../styles/tokens";

const COLUMNS = [
  {
    title: "Core services",
    links: [
      ["Villa Construction", "/services/construction"],
      ["G+1 Buildings", "/services/g1-buildings"],
      ["Equipment Rental", "/rentals"],
      ["Dewatering & Shoring", "/services/dewatering-shoring"],
    ],
  },
  {
    title: "More",
    links: [
      ["Villa Add-ons", "/services/construction#addons"],
      ["Epoxy Flooring", "/services/epoxy-flooring"],
      ["Interior Doors", "/services/doors"],
      ["All Services", "/services"],
      ["Underground Shelters", "/bunkers"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Projects", "/projects"],
      ["Contact", "/contact"],
      ["FAQs", "/faq"],
      ["The Vault ↗", "/the-vault"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="rf rf-dark" style={{ background: color.darker, color: color.onDarkMuted, padding: "72px 5% 32px" }}>
      <div style={container}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px" }}>
          <div style={{ flex: "1.4 1 260px", minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: "0.08em", color: "#ffffff" }}>AL HADEEQA CONTRACTING</div>
            <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.65, maxWidth: 320 }}>
              Villa and building construction in Dubai. Building trust, crafting excellence.
            </p>
            <p style={{ margin: "18px 0 0", fontSize: 14, lineHeight: 1.65 }}>
              <a href={CONTACT_TEL_URL} style={{ color: "inherit" }}>{CONTACT_PHONE_DISPLAY}</a>
              <br />
              <a href="mailto:alhadeeqallc@gmail.com" style={{ color: "inherit" }}>alhadeeqallc@gmail.com</a>
            </p>
          </div>
          {COLUMNS.map((column) => (
            <div key={column.title} style={{ flex: "1 1 170px", display: "flex", flexDirection: "column", gap: 10, fontSize: 14 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "#ffffff", fontWeight: 700, marginBottom: 4 }}>
                {column.title}
              </div>
              {column.links.map(([label, href]) => (
                <a key={href} href={href}>{label}</a>
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.14)",
            marginTop: 48,
            paddingTop: 22,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "10px 24px",
            fontSize: 12,
            letterSpacing: "0.06em",
          }}
        >
          <span>Dubai licensed contractor · Dewatering &amp; shoring in Sharjah &amp; Ajman</span>
          <span>© {new Date().getFullYear()} Al Hadeeqa Contracting · Part of the Jan Group</span>
        </div>
      </div>
    </footer>
  );
}
