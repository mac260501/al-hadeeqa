import { useState } from "react";
import { CORE_SERVICES, MORE_SERVICES, NEW_SERVICES, getServiceHref } from "../data/services";
import { styles } from "../styles/styles";

const COLUMNS = [
  { heading: "Core services", services: [...CORE_SERVICES, ...NEW_SERVICES] },
  { heading: "More services", services: MORE_SERVICES },
];

export default function ServicesDropdown({ isServicesActive, activeServiceId }) {
  const [open, setOpen] = useState(false);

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
          width: 520,
          zIndex: 1100,
        }}>
          <div style={{
            background: "#fff",
            border: "1px solid rgba(20,31,22,0.12)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            padding: "8px 0",
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              {COLUMNS.map((column) => (
                <div key={column.heading}>
                  <div style={{ padding: "8px 20px 6px", fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#5aad6e" }}>
                    {column.heading}
                  </div>
                  {column.services.map((svc) => (
                    <a key={svc.id} href={getServiceHref(svc.id)} style={{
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
                      {svc.title}
                    </a>
                  ))}
                </div>
              ))}
            </div>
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
