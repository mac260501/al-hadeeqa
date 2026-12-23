import { useEffect, useState } from "react";
import { CONTACT_WHATSAPP_URL } from "../constants/contact";
import { JAN_BRANDS } from "../data/janBrands";
import { styles } from "../styles/styles";
import { BrandIcon, WaIcon } from "./icons";

const LINKS = [
  { id: "villa", label: "Villa Construction", href: "/services/construction" },
  { id: "g1", label: "G+1 Buildings", href: "/services/g1-buildings" },
  { id: "rentals", label: "Equipment Rental", href: "/rentals" },
  { id: "services", label: "All Services", href: "/services" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
];

function activeLink({ pathname }) {
  const exact = LINKS.find((link) => link.href === pathname);
  if (exact) return exact.id;
  if (pathname.startsWith("/rentals/")) return "rentals";
  if (pathname.startsWith("/services/")) return "services";
  return null;
}

function TopBar() {
  return (
    <div className="rf-topbar">
      {JAN_BRANDS.map((brand) =>
        brand.current ? (
          <span key={brand.id} style={{ color: "#ffffff", fontWeight: 700 }}>{brand.name}</span>
        ) : (
          <a key={brand.id} href={brand.href} target="_blank" rel="noreferrer">{brand.name}</a>
        )
      )}
    </div>
  );
}

function MobileMenu({ active, onClose, onContact }) {
  return (
    <div id="site-menu" className="rf-menu">
      <nav aria-label="Main menu" style={{ display: "flex", flexDirection: "column" }}>
        {LINKS.map((link) => (
          <a key={link.id} href={link.href} aria-current={link.id === active ? "page" : undefined} onClick={onClose}>
            {link.label}
          </a>
        ))}
      </nav>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
        <button
          type="button"
          className="rf-btn"
          onClick={() => {
            onClose();
            onContact();
          }}
        >
          Free Consultation
        </button>
        <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noreferrer" className="rf-menu-wa" onClick={onClose}>
          <WaIcon /> Chat on WhatsApp
        </a>
      </div>
      <div style={{ ...styles.mobileJanGroup, marginTop: 24 }}>
        <div style={styles.mobileJanGroupLabel}>Part of the Jan Group</div>
        {JAN_BRANDS.map((brand) => {
          const row = (
            <>
              <div style={styles.mobileJanBrandIconBox}>
                <BrandIcon id={brand.id} />
              </div>
              <span style={styles.mobileJanBrandName}>{brand.name}</span>
            </>
          );
          return brand.current ? (
            <div key={brand.id} style={styles.mobileJanBrandRow}>
              {row}
              <span style={styles.mobileJanBrandTag}>Current</span>
            </div>
          ) : (
            <a
              key={brand.id}
              href={brand.href}
              target="_blank"
              rel="noreferrer"
              className="rf-menu-brand"
              style={styles.mobileJanBrandRow}
              onClick={onClose}
            >
              {row}
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default function SiteHeader({ route, onContact }) {
  const [open, setOpen] = useState(false);
  const active = activeLink(route);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="rf rf-head">
      <TopBar />
      <header className="rf-header">
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 12, color: "#141f16" }}>
          <img src="/logo.jpeg" alt="Al Hadeeqa logo" width="44" height="44" style={{ objectFit: "contain" }} />
          <span style={{ fontWeight: 700, fontSize: 14, letterSpacing: "0.08em", lineHeight: 1.25 }}>
            AL HADEEQA
            <br />
            CONTRACTING
          </span>
        </a>
        <nav className="rf-navlinks" aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.id} href={link.href} aria-current={link.id === active ? "page" : undefined}>{link.label}</a>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button type="button" className="rf-btn rf-header-cta" onClick={onContact}>Free Consultation</button>
          <button
            type="button"
            className="rf-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <svg aria-hidden="true" width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="#141f16" strokeWidth="1.6">
              <path d={open ? "M3 0l14 14M17 0L3 14" : "M0 1h20M0 7h20M0 13h20"} />
            </svg>
          </button>
        </div>
      </header>
      {open && <MobileMenu active={active} onClose={() => setOpen(false)} onContact={onContact} />}
    </div>
  );
}
