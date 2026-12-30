import { useEffect, useState } from "react";
import { CONTACT_WHATSAPP_URL } from "../constants/contact";
import { JAN_BRANDS } from "../data/janBrands";
import { SERVICES_ORDERED, getServiceHref } from "../data/services";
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

  const currentServiceId =
    route.type !== "not-found" && route.pathname.startsWith("/services/") ? route.pathname.slice("/services/".length) : null;
  const isServicesActive = route.type === "services";

  const navLinks = [
    { label: "Home", href: "/", active: route.type === "home" },
    { label: "Services", href: "/services", dropdown: "services" },
    { label: "Rentals", href: "/rentals", active: route.type === "rentals" || route.type === "rentals-category" },
    { label: "About", href: "/about", active: route.type === "about" },
    { label: "Projects", href: "/projects", active: route.type === "projects" },
    { label: "Contact", href: "/contact", active: route.type === "contact" },
  ];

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
              isServicesActive={isServicesActive}
              activeServiceId={currentServiceId}
            />
          ) : (
            <a
              key={link.label}
              href={link.href}
              style={{ ...styles.navLink, ...(link.active ? styles.navLinkActive : {}) }}
            >
              {link.label}
            </a>
          )
        )}
      </div>

      <button style={styles.navCta} className="nav-cta-desktop" onClick={onContact}>Free Consultation</button>

      <button
        style={styles.hamburger}
        className="hamburger"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span style={{ ...styles.hamburgerLine, transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
        <span style={{ ...styles.hamburgerLine, opacity: menuOpen ? 0 : 1 }} />
        <span style={{ ...styles.hamburgerLine, transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
      </button>

      {menuOpen && (
        <div style={styles.mobileMenu} className="mobile-menu">
          {navLinks.map((link) =>
            link.dropdown === "services" ? (
              <div key="services-mobile-group" style={{ display: "flex", flexDirection: "column", borderBottom: `1px solid ${GREEN_BORDER}`, paddingBottom: 4 }}>
                <a href="/services" style={{ ...styles.mobileLink, borderBottom: "none", ...(isServicesActive ? { color: "#5aad6e", fontWeight: 700 } : {}) }} onClick={() => setMenuOpen(false)}>
                  Services
                </a>
                {SERVICES_ORDERED.map((svc) => (
                  <a
                    key={svc.id}
                    href={getServiceHref(svc.id)}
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
                    ◆ {svc.title}
                  </a>
                ))}
              </div>
            ) : (
              <a key={link.label} href={link.href} style={styles.mobileLink} onClick={() => setMenuOpen(false)}>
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
