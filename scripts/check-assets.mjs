// Fails if src/ or public/*.html points at an asset that is not in public/.
// Usage: npm run check:assets
import fs from "node:fs";
import path from "node:path";

const sources = [
  ...fs.readdirSync("src", { recursive: true }).map((f) => path.join("src", String(f))),
  ...fs.readdirSync("public").map((f) => path.join("public", f)).filter((f) => f.endsWith(".html")),
].filter((f) => /\.(jsx?|css|html)$/.test(f));

// Listed once, so the check is case-sensitive like the live server, even on macOS.
const existing = new Set(
  fs.readdirSync("public", { recursive: true }).map((f) => "/" + String(f).split(path.sep).join("/"))
);

const REFERENCE = /\/assets\/[^"'`)\\<>?#\n]+|\/logo\.jpeg/g;
const missing = [];
let checked = 0;

for (const file of sources) {
  fs.readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    for (const [ref] of line.matchAll(REFERENCE)) {
      checked += 1;
      if (!existing.has(decodeURIComponent(ref.trim()))) missing.push(`${file}:${i + 1}  ${ref}`);
    }
  });
}

if (missing.length) {
  console.error(`Missing assets (${missing.length}):\n${missing.join("\n")}`);
  process.exit(1);
}
console.log(`${checked} asset references checked, all present.`);
