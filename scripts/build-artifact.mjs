// Turns the production build in dist/ into a claude.ai review artifact in artifact/.
// Same HTML, CSS, JS and images as staging; only what the artifact frame requires changes:
//  - the page is a fragment (the frame adds doctype, html, head and body itself)
//  - paths are relative (the artifact is not served from a domain root)
//  - the font loads from Google Fonts (the frame's CSP allows only that font host)
//  - search and social tags are dropped (the artifact is never indexed)
// Run after `astro build`: `node scripts/build-artifact.mjs`. Prints the files map for publishing.
import { readFileSync, writeFileSync, rmSync, mkdirSync, cpSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = "dist", OUT = "artifact";
const TITLE = "Website Mikatasa Baru";
const FONT = "https://fonts.googleapis.com/css2?family=Geologica:wght,CRSV,SHRP@100..900,0..1,0..100&display=swap";

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
// "_astro" becomes "assets": the artifact service reserves names that start with "_".
cpSync(join(DIST, "_astro"), join(OUT, "assets"), { recursive: true });
for (const dir of ["images", "brand"]) cpSync(join(DIST, dir), join(OUT, dir), { recursive: true });

const relativise = (s) => s.replace(/(["'\s,(])\/_astro\//g, "$1assets/").replace(/(["'\s,(])\/(images|brand|fonts)\//g, "$1$2/");

// CSS: drop the self-hosted @font-face rules; Google Fonts supplies the same family.
for (const f of readdirSync(join(OUT, "assets")).filter((f) => f.endsWith(".css"))) {
  const p = join(OUT, "assets", f);
  const css = readFileSync(p, "utf8").replace(/@font-face\{[^}]*\/fonts\/[^}]*\}/g, "");
  writeFileSync(p, relativise(css));
}

const html = readFileSync(join(DIST, "index.html"), "utf8");
const head = html.match(/<head>([\s\S]*?)<\/head>/)[1];
const body = html.match(/<body>([\s\S]*?)<\/body>/)[1];

const styles = head.match(/<link rel="stylesheet"[^>]*>/g) ?? [];
const modules = head.match(/<script type="module"[^>]*><\/script>/g) ?? [];
const inline = (head.match(/<script>[\s\S]*?<\/script>/g) ?? []).filter((s) => !s.includes("ld+json"));

const page = [
  `<title>${TITLE}</title>`,
  `<meta name="claude:viewport-fit-sides" content="cover">`,
  `<link rel="stylesheet" href="${FONT}">`,
  ...styles,
  ...inline,
  body.trim(),
  ...modules,
].join("\n");

writeFileSync(join(OUT, "index.html"), relativise(page));

// Files map for the Artifact publish call: published path -> source path.
const files = {};
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) return walk(p);
  const rel = relative(OUT, p);
  if (rel !== "index.html") files[rel] = p;
});
walk(OUT);
writeFileSync(join(OUT, "files.json"), JSON.stringify(files, null, 1));
console.log(`artifact: ${Object.keys(files).length + 1} files in ${OUT}/ (map in ${OUT}/files.json)`);
