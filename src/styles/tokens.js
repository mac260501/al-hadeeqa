// Shared design values for the refreshed pages. Hover states and media queries
// for the same patterns are in App.css under "SITE REFRESH".
export const color = {
  ink: "#141f16",
  green: "#1a4a26",
  mint: "#a9d6b0",
  highlight: "#2e8b4b",
  dark: "#0f1a12",
  darker: "#0c140e",
  contactGreen: "#12301b",
  soft: "#f4f6f3",
  line: "#dde3dd",
  lineStrong: "#cfd8cf",
  lineDark: "#25362a",
  outlineDark: "#3a4d3e",
  textMuted: "#4a564c",
  text2: "#3d4a40",
  onDark: "#e8eee8",
  onDarkMuted: "#c9d3ca",
  heroLead: "#e3eae4",
  bandLabel: "#dfe7e0",
};

export const font = {
  heading: "'Cormorant Garamond', Georgia, serif",
  body: "'DM Sans', system-ui, sans-serif",
};

export const container = { maxWidth: 1240, margin: "0 auto" };

export const type = {
  h1Photo: { fontSize: "clamp(48px, 6.6vw, 96px)", lineHeight: 0.98, fontWeight: 700 },
  h1Split: { fontSize: "clamp(46px, 5.6vw, 84px)", lineHeight: 0.99, fontWeight: 700 },
  h1Type: { fontSize: "clamp(48px, 6.2vw, 92px)", lineHeight: 0.98, fontWeight: 700 },
  h2Large: { fontSize: "clamp(36px, 4.4vw, 60px)", lineHeight: 1.05 },
  h2: { fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: 1.1 },
  lead: { fontSize: 19, lineHeight: 1.6 },
  body: { fontSize: 16, lineHeight: 1.65, color: color.textMuted },
  eyebrow: { fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700 },
  heroEyebrow: { fontSize: 12, letterSpacing: "0.24em", textTransform: "uppercase", fontWeight: 700, color: color.mint },
  tag: { fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, color: color.green },
  label: { fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700 },
};
