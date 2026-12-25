import { color, container, font, type } from "../styles/tokens";

const cover = { width: "100%", objectFit: "cover", display: "block" };

const SIDE_SHADES = {
  left: "linear-gradient(90deg, rgba(9,17,11,0.92) 0%, rgba(9,17,11,0.72) 40%, rgba(9,17,11,0.12) 76%, rgba(9,17,11,0) 100%)",
  right: "linear-gradient(270deg, rgba(9,17,11,0.92) 0%, rgba(9,17,11,0.74) 36%, rgba(9,17,11,0.10) 70%, rgba(9,17,11,0) 100%)",
};

const captionStyle = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  padding: "48px 20px 16px",
  background: "linear-gradient(0deg, rgba(9,17,11,0.80), rgba(9,17,11,0))",
  color: "#ffffff",
  fontSize: 14,
  letterSpacing: "0.04em",
};

// Eyebrow, H2 and an optional link or short paragraph (aside) on the right.
// size: "large" | "standard". inline keeps a short heading and its link on one row.
export function SectionHead({ eyebrow, title, link, aside, size = "standard", inline = false, dark = false }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px 48px" }}>
      <div style={{ flex: inline ? undefined : "1 1 480px", maxWidth: 860, minWidth: 0 }}>
        <div style={{ ...type.eyebrow, color: dark ? color.mint : color.green }}>{eyebrow}</div>
        <h2 style={{ ...(size === "large" ? type.h2Large : type.h2), marginTop: 16, color: dark ? "#ffffff" : undefined }}>{title}</h2>
      </div>
      {aside && (
        <p style={{ ...type.body, flex: "1 1 320px", maxWidth: 400, margin: 0, color: dark ? color.onDarkMuted : color.textMuted }}>{aside}</p>
      )}
      {link && <a className="rf-head-link" href={link.href}>{link.label}</a>}
    </div>
  );
}

// Section padding and background, with the content centred
export function Section({ id, background, padding = "112px 5% 120px", dark = false, children }) {
  return (
    <section id={id} className={dark ? "rf rf-dark" : "rf"} style={{ background: background || (dark ? color.dark : undefined), color: dark ? color.onDark : undefined, padding, scrollMarginTop: 104 }}>
      <div style={container}>{children}</div>
    </section>
  );
}

// White card pulled up over the bottom of a photo hero. Each cell is one of
// { value, label } for a figure, { title, text } for a point, { tag, text } for a fact.
// large sets the points in slightly bigger type, for a card of three.
export function OverlapCard({ cells, large = false }) {
  return (
    <section className="rf" style={{ padding: "0 5%", position: "relative" }}>
      <div
        style={{
          maxWidth: 1240,
          margin: "-84px auto 0",
          position: "relative",
          background: "#ffffff",
          boxShadow: "0 28px 70px rgba(20,31,22,0.18)",
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {cells.map((cell) => (
          <div key={cell.label || cell.title || cell.tag} style={{ flex: "1 1 240px", minWidth: 0, padding: "34px 36px 36px", boxSizing: "border-box", borderLeft: "1px solid #e3e8e3" }}>
            {cell.value && (
              <>
                <div style={{ fontFamily: font.heading, fontSize: 40, fontWeight: 700, lineHeight: 1, color: color.green }}>{cell.value}</div>
                <div style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: color.textMuted, marginTop: 12, lineHeight: 1.5 }}>{cell.label}</div>
              </>
            )}
            {cell.title && (
              <>
                <h2 style={large ? { fontSize: 28 } : { fontSize: 25, lineHeight: 1.12 }}>{cell.title}</h2>
                <p style={{ ...type.body, fontSize: large ? 15 : 14, margin: `${large ? 10 : 8}px 0 0` }}>{cell.text}</p>
              </>
            )}
            {cell.tag && (
              <>
                <div style={type.tag}>{cell.tag}</div>
                <p style={{ margin: "10px 0 0", fontFamily: font.heading, fontSize: 24, fontWeight: 700, lineHeight: 1.2, color: color.ink }}>{cell.text}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// Photo tile that is one big link: number, title and a sub-label.
// variant: "tall" | "wide" | "landscape"
const TILES = {
  tall: { basis: 250, ratio: "4 / 5", titleSize: 30 },
  wide: { basis: 420, ratio: "16 / 11", titleSize: 40 },
  landscape: { basis: 440, ratio: "16 / 10", titleSize: 38 },
};

export function FocusTile({ number, title, sub, href, image, alt, position = "50% 50%", variant = "tall" }) {
  const { basis, ratio, titleSize } = TILES[variant];
  return (
    <a
      className="rf-zoom"
      href={href}
      style={{ flex: `1 1 ${basis}px`, minWidth: 0, position: "relative", display: "block", color: "#ffffff", background: color.dark, boxShadow: "0 24px 56px rgba(9,17,11,0.30)" }}
    >
      <img src={image} alt={alt} loading={variant === "tall" ? undefined : "lazy"} style={{ ...cover, aspectRatio: ratio, objectPosition: position }} />
      <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(9,17,11,0.94) 0%, rgba(9,17,11,0.30) 52%, rgba(9,17,11,0) 100%)" }} />
      <span style={{ position: "absolute", left: 24, right: 24, bottom: 22, display: "block" }}>
        {number && <span style={{ display: "block", fontFamily: font.heading, fontSize: 18, fontWeight: 700, color: color.mint }}>{number}</span>}
        <span style={{ display: "block", fontFamily: font.heading, fontSize: titleSize, fontWeight: 700, lineHeight: 1.08, marginTop: 4 }}>{title}</span>
        <span
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            marginTop: 12,
            paddingTop: 12,
            borderTop: "1px solid rgba(255,255,255,0.28)",
            fontSize: 11,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: color.bandLabel,
          }}
        >
          <span>{sub}</span>
          <span aria-hidden="true">→</span>
        </span>
      </span>
    </a>
  );
}

// stats: { value, label }
export function StatBand({ stats }) {
  return (
    <section className="rf rf-dark" style={{ background: color.green, color: "#ffffff", padding: "0 5%" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap" }}>
        {stats.map((stat) => (
          <div key={stat.label} style={{ flex: "1 1 220px", minWidth: 0, padding: "64px 24px 66px 0", boxSizing: "border-box" }}>
            <div style={{ fontFamily: font.heading, fontSize: "clamp(60px, 7.4vw, 112px)", fontWeight: 700, lineHeight: 0.9 }}>{stat.value}</div>
            <div style={{ width: 36, height: 2, background: color.mint, marginTop: 22 }} />
            <div style={{ fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: color.bandLabel, marginTop: 14, lineHeight: 1.5 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Short dashed list
export function DashList({ items, style, dashColor = color.green }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {items.map((item) => (
        <div key={item} style={{ display: "flex", gap: 12, fontSize: 15, lineHeight: 1.55, color: color.textMuted, ...style }}>
          <span aria-hidden="true" style={{ color: dashColor }}>—</span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

// steps: { title, text }, numbered in order
export function StepsRow({ steps, basis = 200, marginTop = 52 }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0 28px", marginTop }}>
      {steps.map((step, i) => (
        <div key={step.title} style={{ flex: `1 1 ${basis}px`, minWidth: 0, borderTop: `2px solid ${color.green}`, padding: "22px 0 28px" }}>
          <div style={{ fontFamily: font.heading, fontSize: 40, fontWeight: 700, color: color.green, lineHeight: 1 }}>{String(i + 1).padStart(2, "0")}</div>
          <h3 style={{ fontSize: 25, marginTop: 12 }}>{step.title}</h3>
          <p style={{ ...type.body, fontSize: 15, margin: "8px 0 0" }}>{step.text}</p>
        </div>
      ))}
    </div>
  );
}

// Photo with a statement and a button on one side
export function PhotoBandSide({ image, alt, position = "50% 50%", side = "left", eyebrow, title, text, link }) {
  return (
    <section className="rf rf-dark" style={{ position: "relative", overflow: "hidden", background: color.dark, color: "#ffffff", padding: "0 5%" }}>
      <img src={image} alt={alt} loading="lazy" style={{ ...cover, position: "absolute", inset: 0, height: "100%", objectPosition: position }} />
      <div
        className="rf-shade"
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, background: SIDE_SHADES[side] }}
      />
      <div style={{ ...container, position: "relative", padding: side === "right" ? "128px 0" : "120px 0" }}>
        <div style={side === "right" ? { maxWidth: 520, marginLeft: "auto" } : { maxWidth: 620 }}>
          <div style={type.heroEyebrow}>{eyebrow}</div>
          <h2 style={{ fontSize: "clamp(36px, 4.6vw, 62px)", lineHeight: 1.04, color: "#ffffff", marginTop: 18 }}>{title}</h2>
          <p style={{ margin: "22px 0 0", fontSize: 17, lineHeight: 1.6, color: color.heroLead }}>{text}</p>
          <a className="rf-btn-light rf-btn-light-small" href={link.href} style={{ marginTop: 30 }}>{link.label}</a>
        </div>
      </div>
    </section>
  );
}

export function PhotoBand({ image, alt, position = "50% 50%", eyebrow, title, text, children }) {
  return (
    <section className="rf rf-dark" style={{ position: "relative", overflow: "hidden", background: color.dark, color: "#ffffff", padding: "0 5%" }}>
      <img src={image} alt={alt} loading="lazy" style={{ ...cover, position: "absolute", inset: 0, height: "100%", objectPosition: position }} />
      <div className="rf-shade" aria-hidden="true" style={{ position: "absolute", inset: 0, background: "rgba(9,17,11,0.74)" }} />
      <div style={{ ...container, position: "relative", padding: "136px 0", textAlign: "center" }}>
        <div style={type.heroEyebrow}>{eyebrow}</div>
        <h2 style={{ fontSize: "clamp(38px, 5.4vw, 78px)", lineHeight: 1.03, color: "#ffffff", maxWidth: 1040, margin: "20px auto 0" }}>{title}</h2>
        <p style={{ margin: "26px auto 0", fontSize: 18, lineHeight: 1.6, color: color.heroLead, maxWidth: 600 }}>{text}</p>
        {children}
      </div>
    </section>
  );
}

// Photo grid. The first photo is twice the size. photos: { image, caption, alt?, position? }
export function Mosaic({ photos, marginTop = 52 }) {
  return (
    <div className="rf-mosaic" style={{ marginTop }}>
      {photos.map((photo, i) => (
        <figure key={photo.image} className="rf-zoom" style={{ margin: 0, position: "relative", ...(i === 0 ? { gridColumn: "span 2", gridRow: "span 2" } : {}) }}>
          <img src={photo.image} alt={photo.alt || photo.caption} loading="lazy" style={{ ...cover, height: "100%", objectPosition: photo.position }} />
          <figcaption style={captionStyle}>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// Row of equal photos with captions
export function PhotoRow({ photos, ratio = "3 / 2", basis = 340 }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 48 }}>
      {photos.map((photo) => (
        <figure key={photo.image} className="rf-zoom" style={{ flex: `1 1 ${basis}px`, minWidth: 0, margin: 0, position: "relative" }}>
          <img src={photo.image} alt={photo.alt || photo.caption} loading="lazy" style={{ ...cover, aspectRatio: ratio }} />
          <figcaption style={captionStyle}>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// basis is the narrowest a card gets before the row wraps
export function ServiceCard({ image, alt, position = "50% 50%", tag, title, text, link, basis = 260 }) {
  return (
    <article className="rf-card" style={{ flex: `1 1 ${basis}px`, minWidth: 0, border: `1px solid ${color.line}`, background: "#ffffff", display: "flex", flexDirection: "column" }}>
      <div className="rf-zoom">
        <img src={image} alt={alt} loading="lazy" style={{ ...cover, aspectRatio: "4 / 3", objectPosition: position }} />
      </div>
      <div style={{ padding: "24px 26px 28px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        {tag && <div style={type.tag}>{tag}</div>}
        <h3 style={{ fontSize: 28, lineHeight: 1.12 }}>{title}</h3>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: color.textMuted }}>{text}</p>
        <a href={link.href} style={{ ...type.label, marginTop: "auto", paddingTop: 10 }}>{link.label}</a>
      </div>
    </article>
  );
}

// Green strip that points to a related page
export function CrossLinkBand({ title, text, link }) {
  return (
    <section className="rf" style={{ padding: "0 5%" }}>
      <div
        className="rf-dark"
        style={{
          ...container,
          background: color.green,
          color: "#ffffff",
          padding: "44px 48px",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px 40px",
        }}
      >
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <h3 style={{ fontSize: 34, color: "#ffffff" }}>{title}</h3>
          <p style={{ ...type.body, margin: "10px 0 0", color: color.bandLabel, maxWidth: 600 }}>{text}</p>
        </div>
        <a className="rf-btn-light" href={link.href} style={{ fontSize: 12, padding: "18px 24px" }}>{link.label}</a>
      </div>
    </section>
  );
}

// Questions still waiting for an answer are hidden. Pass the same list through
// answeredFaqs() for the page's FAQ schema.
export const answeredFaqs = (faqs) => faqs.filter((faq) => faq.a);

export function FaqSection({ title, faqs, eyebrow = "Common questions" }) {
  return (
    <section className="rf" style={{ padding: "96px 5% 104px" }}>
      <div className="rf-faq" style={{ maxWidth: 880, margin: "0 auto" }}>
        <div style={{ ...type.eyebrow, color: color.green }}>{eyebrow}</div>
        <h2 style={{ ...type.h2, marginTop: 16 }}>{title}</h2>
        <div style={{ marginTop: 36, borderTop: `1px solid ${color.line}` }}>
          {answeredFaqs(faqs).map((faq, i) => (
            <details key={faq.q} open={i === 0} style={{ borderBottom: `1px solid ${color.line}`, padding: "22px 0" }}>
              <summary>{faq.q}</summary>
              <p style={{ ...type.body, margin: "14px 0 0", maxWidth: 760 }}>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
