import { useEffect, useState } from "react";
import { CONTACT_WHATSAPP_URL } from "../constants/contact";
import { JAN_BRANDS } from "../data/janBrands";
import { GREEN_BORDER, styles } from "../styles/styles";
import { BrandIcon, WaIcon } from "./icons";
import LogoImg from "./LogoImg";
import ServicesDropdown from "./ServicesDropdown";

export default function Nav({ onContact, route }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const SERVICES_LINK = { label: "Services", href: "/services", dropdown: "services" };
  const VAULT_LINK = { label: "The Vault", href: "/the-vault", vault: true };

  const isOnGlassAluminium = route.type === "service" && route.service && route.service.id === "glass-aluminium";
  const currentServiceId = route.type === "service" && route.service ? route.service.id : null;

  let navLinks = [
    { label: "Home", href: "/", active: route.type === "home" },
    { ...SERVICES_LINK },
    { label: "Rentals", href: "/rentals" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Bunkers", href: "/bunkers" },
    VAULT_LINK,
    { label: "Contact", href: "/contact" },
  ];

  if (route.type === "services") {
    navLinks = [
      { label: "Home", href: "/" },
      { ...SERVICES_LINK, active: true },
      { label: "Rentals", href: "/rentals" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Bunkers", href: "/bunkers" },
      VAULT_LINK,
      { label: "Contact", href: "/contact" },
    ];
  } else if (route.type === "service") {
    navLinks = [
      { label: "Home", href: "/" },
      { ...SERVICES_LINK, active: true, glassActive: isOnGlassAluminium },
      { label: "Rentals", href: "/rentals" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Bunkers", href: "/bunkers" },
      VAULT_LINK,
      { label: "Contact", href: "/contact" },
    ];
  } else if (route.type === "rentals" || route.type === "rentals-category") {
    navLinks = [
      { label: "Home", href: "/" },
      { ...SERVICES_LINK },
      { label: "Rentals", href: "/rentals", active: true },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Bunkers", href: "/bunkers" },
      VAULT_LINK,
      { label: "Contact", href: "/contact" },
    ];
  } else if (route.type === "about") {
    navLinks = [
      { label: "Home", href: "/" },
      { ...SERVICES_LINK },
      { label: "Rentals", href: "/rentals" },
      { label: "About", href: "/about", active: true },
      { label: "Projects", href: "/projects" },
      { label: "Bunkers", href: "/bunkers" },
      VAULT_LINK,
      { label: "Contact", href: "/contact" },
    ];
  } else if (route.type === "projects") {
    navLinks = [
      { label: "Home", href: "/" },
      { ...SERVICES_LINK },
      { label: "Rentals", href: "/rentals" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects", active: true },
      { label: "Bunkers", href: "/bunkers" },
      VAULT_LINK,
      { label: "Contact", href: "/contact" },
    ];
  } else if (route.type === "contact") {
    navLinks = [
      { label: "Home", href: "/" },
      { ...SERVICES_LINK },
      { label: "Rentals", href: "/rentals" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Bunkers", href: "/bunkers" },
      VAULT_LINK,
      { label: "Contact", href: "/contact", active: true },
    ];
  } else if (route.type === "not-found") {
    navLinks = [
      { label: "Home", href: "/" },
      { ...SERVICES_LINK },
      { label: "Rentals", href: "/rentals" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Bunkers", href: "/bunkers" },
      VAULT_LINK,
      { label: "Contact", href: "/contact" },
    ];
  }

  return (
    <nav
      style={{
        ...styles.nav,
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.10)" : "0 2px 12px rgba(0,0,0,0.04)",
      }}
      className="main-nav"
    >
      <a href="/" style={styles.navBrandLink}>
        <LogoImg size={42} />
        <div>
          <div style={styles.navName}>Al Hadeeqa Contracting</div>
        </div>
      </a>

      <div style={styles.navLinks} className="nav-links">
        {navLinks.map((link) =>
          link.dropdown === "services" ? (
            <ServicesDropdown
              key="services-dropdown"
              isServicesActive={route.type === "services"}
              activeServiceId={currentServiceId}
            />
          ) : (
            <a
              key={link.label}
              href={link.href}
              style={{ ...styles.navLink, ...(link.active ? styles.navLinkActive : {}), ...(link.vault ? styles.navLinkVault : {}) }}
            >
              {link.label}
            </a>
          )
        )}
      </div>

      <button style={styles.navCta} className="nav-cta-desktop" onClick={onContact}>Free Consultation</button>

      <button style={styles.hamburger} className="hamburger" onClick={() => setMenuOpen((open) => !open)}>
        <span style={{ ...styles.hamburgerLine, transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
        <span style={{ ...styles.hamburgerLine, opacity: menuOpen ? 0 : 1 }} />
        <span style={{ ...styles.hamburgerLine, transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
      </button>

      {menuOpen && (
        <div style={styles.mobileMenu} className="mobile-menu">
          {navLinks.map((link) =>
            link.dropdown === "services" ? (
              <div key="services-mobile-group" style={{ display: "flex", flexDirection: "column", borderBottom: `1px solid ${GREEN_BORDER}`, paddingBottom: 4 }}>
                <a href="/services" style={{ ...styles.mobileLink, borderBottom: "none", ...(route.type === "services" ? { color: "#5aad6e", fontWeight: 700 } : {}) }} onClick={() => setMenuOpen(false)}>
                  Services
                </a>
                {[
                  { label: "Glass & Aluminium Solutions", href: "/services/glass-aluminium", id: "glass-aluminium" },
                  { label: "Luxury Pergolas", href: "/services/pergolas", id: "pergolas" },
                  { label: "Premium Carports", href: "/services/carports", id: "carports" },
                  { label: "Construction & Remodeling", href: "/services/construction", id: "construction" },
                  { label: "Waterproofing", href: "/services/waterproofing", id: "waterproofing" },
                ].map((svc) => (
                  <a
                    key={svc.id}
                    href={svc.href}
                    style={{
                      display: "block",
                      textDecoration: "none",
                      paddingLeft: 16,
                      paddingTop: 8,
                      paddingBottom: 10,
                      fontSize: 14,
                      borderLeft: "2px solid #5aad6e",
                      marginLeft: 4,
                      color: currentServiceId === svc.id ? "#1a4a26" : "#3d5c42",
                      fontWeight: currentServiceId === svc.id ? 700 : 500,
                    }}
                    onClick={() => setMenuOpen(false)}
                  >
                    ◆ {svc.label}
                  </a>
                ))}
              </div>
            ) : (
              <a key={link.label} href={link.href} style={{ ...styles.mobileLink, ...(link.vault ? styles.mobileLinkVault : {}) }} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            )
          )}
          <div style={styles.mobileCta}>
            <button
              style={{ ...styles.navCta, width: "100%" }}
              onClick={() => {
                setMenuOpen(false);
                onContact();
              }}
            >
              Free Consultation
            </button>
            <a
              href={CONTACT_WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              style={styles.mobileWaBtn}
              onClick={() => setMenuOpen(false)}
            >
              <WaIcon /> Chat on WhatsApp
            </a>
          </div>
          <div style={styles.mobileJanGroup}>
            <div style={styles.mobileJanGroupLabel}>Part of the Jan Group</div>
            {JAN_BRANDS.map((brand) =>
              brand.current ? (
                <div key={brand.id} style={styles.mobileJanBrandRow}>
                  <div style={styles.mobileJanBrandIconBox}>
                    <BrandIcon id={brand.id} />
                  </div>
                  <span style={styles.mobileJanBrandName}>{brand.name}</span>
                  <span style={styles.mobileJanBrandTag}>Current</span>
                </div>
              ) : (
                <a
                  key={brand.id}
                  href={brand.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ ...styles.mobileJanBrandRow, textDecoration: "none" }}
                  onClick={() => setMenuOpen(false)}
                >
                  <div style={styles.mobileJanBrandIconBox}>
                    <BrandIcon id={brand.id} />
                  </div>
                  <span style={styles.mobileJanBrandName}>{brand.name}</span>
                </a>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
