import { color, container, type } from "../styles/tokens";

const SHADES = {
  // How dark the left side of the photo is, so the headline stays readable.
  standard:
    "linear-gradient(90deg, rgba(9,17,11,0.92) 0%, rgba(9,17,11,0.70) 38%, rgba(9,17,11,0.12) 72%, rgba(9,17,11,0) 100%), linear-gradient(0deg, rgba(9,17,11,0.62) 0%, rgba(9,17,11,0) 36%)",
};

export function HeroEyebrow({ children, style }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, ...style }}>
      <span style={{ width: 36, height: 2, background: color.mint, flexShrink: 0 }} />
      <span style={type.heroEyebrow}>{children}</span>
    </div>
  );
}

// primary and secondary are { label, href }
export function HeroActions({ primary, secondary, style }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px", marginTop: 36, ...style }}>
      <a className="rf-btn-light" href={primary.href} style={primary.style}>{primary.label}</a>
      {secondary && <a className="rf-link-light" href={secondary.href}>{secondary.label}</a>}
    </div>
  );
}

const fill = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };

export function PhotoHero({
  image,
  alt,
  position = "50% 50%",
  shade = SHADES.standard,
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  backLink = true,
  minHeight = 720,
  padding = "64px 0 168px",
  titleStyle,
  leadStyle,
  actionsStyle,
}) {
  return (
    <section className="rf rf-dark" style={{ position: "relative", overflow: "hidden", background: color.dark, color: "#ffffff", padding: "0 5%" }}>
      <img className="rf-kb" src={image} alt={alt} fetchpriority="high" style={{ ...fill, objectPosition: position }} />
      <div className="rf-shade" aria-hidden="true" style={{ position: "absolute", inset: 0, background: shade }} />
      <div
        style={{
          ...container,
          position: "relative",
          minHeight,
          boxSizing: "border-box",
          padding,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        {backLink && <a href="/services" style={{ fontSize: 13, color: color.bandLabel, marginBottom: "auto" }}>← All services</a>}
        <HeroEyebrow style={backLink ? { marginTop: 48 } : undefined}>{eyebrow}</HeroEyebrow>
        <h1 style={{ ...type.h1Photo, marginTop: 22, color: "#ffffff", maxWidth: 920, ...titleStyle }}>{title}</h1>
        <p style={{ ...type.lead, margin: "26px 0 0", color: color.heroLead, maxWidth: 560, ...leadStyle }}>{lead}</p>
        <HeroActions primary={primary} secondary={secondary} style={actionsStyle} />
      </div>
    </section>
  );
}

export function SplitHero({ image, alt, position = "50% 50%", eyebrow, title, lead, tags = [], primary, secondary, backLink }) {
  return (
    <section className="rf rf-dark" style={{ display: "flex", flexWrap: "wrap", background: color.dark, color: "#ffffff" }}>
      <div
        style={{
          flex: "1 1 520px",
          minWidth: 0,
          boxSizing: "border-box",
          padding: "64px 6% 88px 5%",
          minHeight: 660,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {backLink && <a href={backLink.href} style={{ fontSize: 13, color: color.bandLabel }}>← {backLink.label}</a>}
        <HeroEyebrow style={{ marginTop: 44 }}>{eyebrow}</HeroEyebrow>
        <h1 style={{ ...type.h1Split, marginTop: 22, color: "#ffffff" }}>{title}</h1>
        <p style={{ ...type.lead, margin: "24px 0 0", color: color.heroLead, maxWidth: 540 }}>{lead}</p>
        {tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 26 }}>
            {tags.map((tag) => (
              <span
                key={tag}
                style={{ border: `1px solid ${color.outlineDark}`, padding: "9px 13px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: color.onDark }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {primary && <HeroActions primary={primary} secondary={secondary} />}
      </div>
      <div style={{ flex: "1.15 1 520px", minWidth: 0, minHeight: 420, position: "relative", overflow: "hidden" }}>
        <img className="rf-kb" src={image} alt={alt} fetchpriority="high" style={{ ...fill, objectPosition: position }} />
      </div>
    </section>
  );
}

// children is the photo group on the right
export function TypeHero({ eyebrow, title, lead, chips = [], children }) {
  return (
    <section className="rf rf-dark" style={{ background: color.dark, color: "#ffffff", padding: "88px 5% 96px" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "56px 72px", alignItems: "center" }}>
        <div style={{ flex: "1 1 480px", minWidth: 0 }}>
          <HeroEyebrow>{eyebrow}</HeroEyebrow>
          <h1 style={{ ...type.h1Type, marginTop: 22, color: "#ffffff" }}>{title}</h1>
          <p style={{ ...type.lead, margin: "26px 0 0", color: color.heroLead, maxWidth: 540 }}>{lead}</p>
          {chips.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 32 }}>
              {chips.map((chip) => (
                <a
                  key={chip.href}
                  href={chip.href}
                  style={{ border: `1px solid ${color.outlineDark}`, padding: "12px 16px", fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: color.onDark }}
                >
                  {chip.label}
                </a>
              ))}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
