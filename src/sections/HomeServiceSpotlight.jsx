import { WaIcon } from "../components/icons";
import { useInView } from "../hooks/useInView";
import { styles } from "../styles/styles";

const TONES = {
  dark: {
    background: "#0d1a10",
    accent: "#5aad6e",
    heading: "#fff",
    paragraph: { fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.85 },
    item: "rgba(255,255,255,0.78)",
    muted: "rgba(255,255,255,0.6)",
    line: "rgba(255,255,255,0.22)",
  },
  light: {
    background: "#fff",
    accent: "#1a4a26",
    heading: "#141f16",
    paragraph: styles.aboutDesc,
    item: "#3d5c42",
    muted: "#6b876f",
    line: "rgba(26,74,38,0.3)",
  },
};

// One core service on the home page: copy on one side, photos on the other.
// link and more are { label, href }, image and thumbs are { src, alt }.
// flip puts the photos on the left.
export default function HomeServiceSpotlight({
  tone = "dark", flip = false, eyebrow, title, titleEm, text, bullets, note, link, more, service, image, thumbs, onContact,
}) {
  const [ref, inView] = useInView();
  const t = TONES[tone];
  const slide = (side) => (inView ? "translateX(0)" : `translateX(${side === "left" ? -30 : 30}px)`);

  return (
    <section style={{ background: t.background, position: "relative", overflow: "hidden" }} className="glass-aluminium-spotlight">
      {tone === "dark" && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 50%, rgba(90,173,110,0.07) 0%, transparent 65%)", pointerEvents: "none" }} />
      )}

      <div
        ref={ref}
        style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}
        className={`glass-spotlight-inner${flip ? " is-flipped" : ""}`}
      >
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: slide(flip ? "right" : "left"),
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
          className="glass-spotlight-text"
        >
          <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: t.accent, fontWeight: 700, marginBottom: 12 }}>{eyebrow}</div>
          <div style={{ width: 36, height: 2, background: t.accent, marginBottom: 24 }} />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 44, fontWeight: 700, color: t.heading, lineHeight: 1.15, margin: "0 0 20px" }}>
            {title}<br />
            <em style={{ color: t.accent, fontStyle: "italic" }}>{titleEm}</em>
          </h2>
          <p style={{ ...t.paragraph, margin: "0 0 28px" }}>{text}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 11, marginBottom: note ? 22 : 36 }}>
            {bullets.map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: t.item }}>
                <span style={{ color: t.accent, fontWeight: 700, fontSize: 12, flexShrink: 0 }}>◆</span>
                {item}
              </div>
            ))}
          </div>
          {note && <div className="spotlight-note" style={{ fontSize: 13, lineHeight: 1.8, color: t.muted, marginBottom: 32 }}>{note}</div>}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href={link.href} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: t.accent, color: "#fff", padding: "13px 26px", textDecoration: "none", fontSize: 13, fontWeight: 700, letterSpacing: "0.07em" }}>
              {link.label} →
            </a>
            <button
              onClick={() => onContact(service)}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: t.item, border: `1px solid ${t.line}`, padding: "13px 22px", fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", cursor: "pointer" }}
            >
              <WaIcon /> Get a Quote
            </button>
          </div>
          {more && (
            <div style={{ borderTop: `1px solid ${t.line}`, marginTop: 32, paddingTop: 20, fontSize: 15, lineHeight: 1.7, color: t.item }}>
              {more.text}{" "}
              <a href={more.href} style={{ color: t.accent, fontWeight: 700, textDecoration: "none" }}>{more.label} →</a>
            </div>
          )}
        </div>

        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: slide(flip ? "left" : "right"),
            transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
          }}
          className="glass-spotlight-media"
        >
          <img src={image.src} alt={image.alt} loading="lazy" className="glass-spotlight-video" style={{ aspectRatio: "16 / 9", objectPosition: image.position }} />
          <div className="glass-spotlight-photo-strip">
            {thumbs.map((thumb) => (
              <img key={thumb.src} src={thumb.src} alt={thumb.alt} loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
