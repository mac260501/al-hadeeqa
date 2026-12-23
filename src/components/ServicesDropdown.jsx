import { useState } from "react";
import { styles } from "../styles/styles";

export default function ServicesDropdown({ isServicesActive, activeServiceId }) {
  const [open, setOpen] = useState(false);

  const NAV_SERVICES = [
    { label: "Glass & Aluminium Solutions", href: "/services/glass-aluminium", id: "glass-aluminium" },
    { label: "Luxury Pergolas", href: "/services/pergolas", id: "pergolas" },
    { label: "Premium Carports", href: "/services/carports", id: "carports" },
    { label: "Construction & Remodeling", href: "/services/construction", id: "construction" },
    { label: "Waterproofing", href: "/services/waterproofing", id: "waterproofing" },
  ];

  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <a
        href="/services"
        style={{
          ...styles.navLink,
          ...(isServicesActive || !!activeServiceId ? styles.navLinkActive : {}),
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        Services <span style={{ fontSize: 9, opacity: 0.6, marginTop: 1 }}>▾</span>
      </a>
      {open && (
        <div style={{
          position: "absolute",
          top: "100%",
          left: "50%",
          transform: "translateX(-50%)",
          paddingTop: 8,
          minWidth: 250,
          zIndex: 1100,
        }}>
          <div style={{
            background: "#fff",
            border: "1px solid rgba(20,31,22,0.12)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            padding: "8px 0",
          }}>
            {NAV_SERVICES.map((svc) => (
              <a key={svc.id} href={svc.href} style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 20px",
                fontSize: 13,
                color: "#1a4a26",
                textDecoration: "none",
                fontWeight: activeServiceId === svc.id ? 700 : 500,
                letterSpacing: "0.03em",
                background: activeServiceId === svc.id ? "rgba(90,173,110,0.08)" : "transparent",
              }}>
                <span style={{ color: "#5aad6e", fontSize: 10 }}>◆</span>
                {svc.label}
              </a>
            ))}
            <div style={{ borderTop: "1px solid rgba(20,31,22,0.08)", margin: "4px 0" }} />
            <a href="/services" style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 20px",
              fontSize: 13,
              color: "#3d5c42",
              textDecoration: "none",
              fontWeight: isServicesActive ? 700 : 500,
              letterSpacing: "0.03em",
              background: isServicesActive ? "rgba(90,173,110,0.06)" : "transparent",
            }}>
              View All Services
              <span style={{ fontSize: 12, color: "#5aad6e" }}>→</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
