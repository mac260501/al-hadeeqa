// Writes the visible text and asset links of every built page to a folder,
// so two builds can be compared with `diff -r`.
// Usage: node scripts/snapshot-routes.mjs <output-dir>
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2];
if (!out) {
  console.error("Usage: node scripts/snapshot-routes.mjs <output-dir>");
  process.exit(1);
}

const BUILD = "build";
const ASSET = /\.(jpe?g|png|webp|avif|svg|gif|ico|mp4|webm|pdf)(\?|#|$)/i;

const pages = fs
  .readdirSync(BUILD, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith(".html"))
  .sort();

for (const page of pages) {
  const html = fs.readFileSync(path.join(BUILD, page), "utf8");

  const text = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  const links = [];
  for (const [, , value] of html.matchAll(/\b(?:src|href|poster|content)=(["'])(.*?)\1/gi)) {
    if (ASSET.test(value)) links.push(value);
  }
  for (const [, value] of html.matchAll(/url\((?:&quot;|["'])?(.*?)(?:&quot;|["'])?\)/gi)) {
    if (ASSET.test(value)) links.push(value);
  }

  const file = path.join(out, page.replace(/\.html$/, ".txt"));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, ["# TEXT", ...text, "# ASSETS", ...links, ""].join("\n"));
}

console.log(`${pages.length} pages written to ${out}`);
