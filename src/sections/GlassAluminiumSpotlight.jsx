import { WaIcon } from "../components/icons";
import { useInView } from "../hooks/useInView";

export default function GlassAluminiumSpotlight({ onContact }) {
  const [ref, inView] = useInView();

  return (
    <section style={{ background: "#0d1a10", position: "relative", overflow: "hidden" }} className="glass-aluminium-spotlight">
      {/* subtle texture overlay */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 50%, rgba(90,173,110,0.07) 0%, transparent 65%)", pointerEvents: "none" }} />

      <div
        ref={ref}
        style={{ maxWidth: 1280, margin: "0 auto" }}
        className="glass-spotlight-inner"
      >
        {/* ── LEFT: copy ── */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(-30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
          className="glass-spotlight-text"
        >
          <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 700, marginBottom: 12 }}>Glass & Aluminium</div>
          <div style={{ width: 36, height: 2, background: "#5aad6e", marginBottom: 24 }} />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 44, fontWeight: 700, color: "#fff", lineHeight: 1.15, margin: "0 0 20px" }}>
            Seven categories.<br />
            <em style={{ color: "#5aad6e", fontStyle: "italic" }}>One specialist team.</em>
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.85, margin: "0 0 28px" }}>
            From frameless shower enclosures and LED-backlit mirrors to glass staircases, aluminium windows, office partitions, pergolas, and carports — Al Hadeeqa delivers every category of glass and aluminium work to a construction standard.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 11, marginBottom: 36 }}>
            {[
              "Shower enclosures & mirrors",
              "Glass staircases & balustrades",
              "Aluminium doors & windows",
              "Office & interior partitions",
              "Pergolas, carports & mashrabiya",
            ].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "rgba(255,255,255,0.78)" }}>
                <span style={{ color: "#5aad6e", fontWeight: 700, fontSize: 12, flexShrink: 0 }}>◆</span>
                {item}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="/services/glass-aluminium" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#5aad6e", color: "#fff", padding: "13px 26px", textDecoration: "none", fontSize: 13, fontWeight: 700, letterSpacing: "0.07em" }}>
              View Full Range →
            </a>
            <button
              onClick={() => onContact("Glass & Aluminium")}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: "rgba(255,255,255,0.78)", border: "1px solid rgba(255,255,255,0.22)", padding: "13px 22px", fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", cursor: "pointer" }}
            >
              <WaIcon /> Get a Quote
            </button>
          </div>
        </div>

        {/* ── RIGHT: video + photo grid ── */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(30px)",
            transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
          }}
          className="glass-spotlight-media"
        >
          {/* Primary: looping video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="glass-spotlight-video"
          >
            <source src="/assets/videos/aluminium-structure-walkthrough-1.mp4" type="video/mp4" />
          </video>

          {/* Photo strip below */}
          <div className="glass-spotlight-photo-strip">
            <img
              src="/assets/images/glass-aluminium/staircase-balustrade-led.png"
              alt="Glass staircase balustrade"
            />
            <img
              src="/assets/images/glass-aluminium/shower-enclosure-black-marble.png"
              alt="Frameless shower enclosure"
            />
            <img
              src="/assets/images/glass-aluminium/pergola-louvred-white-kitchen.jpeg"
              alt="Aluminium pergola with outdoor kitchen"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
