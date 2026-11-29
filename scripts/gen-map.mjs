// Generates src/data/indonesia.json: Indonesia's outline as one SVG path in a
// 1000 x 420 box, plus the projected positions of the company's sites.
// Source: Natural Earth 1:50m via the world-atlas package (public domain).
// Run once with `node scripts/gen-map.mjs`; the output is committed.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { feature } from "topojson-client";
import { geoMercator, geoPath } from "d3-geo";

const require = createRequire(import.meta.url);
const topo = JSON.parse(readFileSync(require.resolve("world-atlas/countries-50m.json"), "utf8"));
const indonesia = feature(topo, topo.objects.countries).features.find((f) => f.id === "360");
if (!indonesia) throw new Error("Indonesia (360) not found in world-atlas");

const W = 1000, H = 420;
const projection = geoMercator().fitExtent([[10, 10], [W - 10, H - 10]], indonesia);
const path = geoPath(projection).digits(1);

const sites = {
  surabaya: [112.75, -7.25],
  tangerang: [106.63, -6.18],
};
const projected = Object.fromEntries(
  Object.entries(sites).map(([k, lonlat]) => [k, projection(lonlat).map((n) => Math.round(n * 10) / 10)]),
);

mkdirSync("src/data", { recursive: true });
writeFileSync("src/data/indonesia.json", JSON.stringify({ width: W, height: H, d: path(indonesia), sites: projected }));
console.log("wrote src/data/indonesia.json", projected);
