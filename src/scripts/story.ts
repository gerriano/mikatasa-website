// The story stage: a point cloud that bonds into the Mikatasa mark, turns as
// the reader scrolls into the factory chapter, then flows into the map of
// Indonesia with the two company sites lit. Points only, no lines, no glow.
//
// Floor: the page is complete without this script (the chapters carry every
// fact and the static mark shows). Reduced motion gets still frames that
// change per chapter without movement. Small screens get the mark only.
import mark from "../data/mark.json";
import indonesia from "../data/indonesia.json";

type Vec = { x: number; y: number; z: number; c: number };

const stage = document.querySelector<HTMLElement>("[data-stage]");
const canvas = stage?.querySelector<HTMLCanvasElement>("canvas");
const ctx = canvas?.getContext("2d");
if (stage && canvas && ctx) start(stage, canvas, ctx);

function start(stage: HTMLElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const wide = matchMedia("(min-width: 60rem)");
  const chapters = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
  const callouts = [...stage.querySelectorAll<HTMLElement>("[data-site]")];
  const css = getComputedStyle(document.documentElement);
  const steel = css.getPropertyValue("--point-hi").trim() || "#e8eef2";
  const red = css.getPropertyValue("--color-accent").trim() || "#E11A22";

  const N = wide.matches ? 4200 : 2200;
  const rand = mulberry32(1980);

  // Unit space: the longer side of each shape spans -1..1.
  const markPts = samplePaths(mark.paths, mark.box as [number, number, number, number], N, rand, 0.8);
  const mapBox: [number, number, number, number] = [0, 0, indonesia.width, indonesia.height];
  const siteCount = Math.round(N * 0.05);
  const mapPts = samplePaths([indonesia.d], mapBox, N - siteCount * 2, rand, 1);
  const sites = Object.fromEntries(
    Object.entries(indonesia.sites).map(([k, [x, y]]) => [k, toUnit(x, y, mapBox, 1)]),
  ) as Record<string, { x: number; y: number }>;
  for (const s of Object.values(sites)) {
    for (let i = 0; i < siteCount; i++) {
      const r = Math.sqrt(rand()) * 0.035, a = rand() * Math.PI * 2;
      mapPts.push({ x: s.x + Math.cos(a) * r, y: s.y + Math.sin(a) * r * 0.8, z: 0, c: 1 });
    }
  }
  shuffle(mapPts, rand);

  const scatter: Vec[] = Array.from({ length: N }, () => ({
    x: (rand() * 2 - 1) * 1.3, y: (rand() * 2 - 1) * 0.85, z: (rand() * 2 - 1) * 0.6, c: 0,
  }));
  const flat: Vec[] = markPts.map((p) => ({ ...p, c: 1 }));
  // An extrusion reads as solid when points sit on the two faces, with a few on the sides.
  const depth = 0.07;
  const solid: Vec[] = markPts.map((p) => {
    const r = rand();
    const z = r < 0.45 ? -depth / 2 : r < 0.9 ? depth / 2 : (rand() - 0.5) * depth;
    return { ...p, z, c: 1 };
  });
  const states = [flat, solid, mapPts];

  let w = 0, h = 0, dpr = 1, chapterF = 0, visible = true, raf = 0;
  const t0 = performance.now();
  const alphas = [0.28, 0.42, 0.56, 0.7, 0.85, 1];
  const buckets = alphas.map(() => [] as number[]);
  const redBuckets = alphas.map(() => [] as number[]);

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    request();
  };

  const readScroll = () => {
    if (!wide.matches) { chapterF = 0; return; }
    const centre = window.innerHeight / 2;
    const mids = chapters.map((c) => { const r = c.getBoundingClientRect(); return r.top + r.height / 2; });
    let f = 0;
    if (centre <= mids[0]) f = 0;
    else if (centre >= mids[mids.length - 1]) f = mids.length - 1;
    else for (let i = 0; i < mids.length - 1; i++) {
      if (centre >= mids[i] && centre <= mids[i + 1]) { f = i + (centre - mids[i]) / (mids[i + 1] - mids[i]); break; }
    }
    chapterF = reduce.matches ? Math.round(f) : f;
  };

  const project = (p: Vec, angle: number, scale: number, pitch = 0) => {
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const x = p.x * cos + p.z * sin;
    let z = -p.x * sin + p.z * cos;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y = p.y * cp - z * sp;
    z = p.y * sp + z * cp;
    const persp = 2.6 / (2.6 + z);
    return { x: x * persp * scale, y: y * persp * scale, z };
  };

  const frame = (now: number) => {
    raf = 0;
    readScroll();
    const time = (now - t0) / 1000;
    const still = reduce.matches;
    const intro = still ? 1 : easeOut(Math.min(1, (now - t0) / 1800));
    const sway = still ? 0 : Math.sin(time * 0.35) * 0.14;
    const i = Math.min(states.length - 2, Math.floor(chapterF));
    const t = easeInOut(Math.min(1, Math.max(0, chapterF - i)));
    const angleFor = (s: number) => (s === 0 ? sway : s === 1 ? 0.1 + chapterF * 0.4 + sway : 0);
    const pitchFor = (s: number) => (s === 1 ? -0.18 : 0);
    const scale = Math.min(w * 0.46, h * 0.9);
    const sweepX = still ? 9 : ((time % 7) / 7) * 2.8 - 1.4;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (const b of buckets) b.length = 0;
    for (const b of redBuckets) b.length = 0;

    const A = states[i], B = states[i + 1];
    const aA = angleFor(i), aB = angleFor(i + 1), pA = pitchFor(i), pB = pitchFor(i + 1);
    const cx = w / 2, cy = h / 2;
    for (let k = 0; k < N; k++) {
      const pa = project(A[k], aA, scale, pA), pb = project(B[k], aB, scale, pB);
      const s = scatter[k];
      let x = pa.x + (pb.x - pa.x) * t, y = pa.y + (pb.y - pa.y) * t, z = pa.z + (pb.z - pa.z) * t;
      let c = A[k].c + (B[k].c - A[k].c) * t;
      if (intro < 1) {
        const ps = project(s, 0, scale);
        x = ps.x + (x - ps.x) * intro; y = ps.y + (y - ps.y) * intro; z = ps.z + (z - ps.z) * intro; c *= intro;
      }
      const depth = Math.max(0, Math.min(1, 0.65 - z * 0.9));
      let level = Math.min(alphas.length - 1, Math.floor(depth * alphas.length));
      if (Math.abs(x / scale - sweepX) < 0.05) level = alphas.length - 1;
      (c > 0.5 ? redBuckets : buckets)[level].push(cx + x, cy + y);
    }
    const size = wide.matches ? 1.7 : 1.5;
    const paint = (list: number[][], colour: string) => {
      ctx.fillStyle = colour;
      list.forEach((pts, lv) => {
        if (!pts.length) return;
        ctx.globalAlpha = alphas[lv];
        ctx.beginPath();
        for (let q = 0; q < pts.length; q += 2) ctx.rect(pts[q], pts[q + 1], size, size);
        ctx.fill();
      });
    };
    paint(buckets, steel);
    paint(redBuckets, red);
    ctx.globalAlpha = 1;

    // Leaders for the two sites, shown only on the map chapter.
    const show = Math.max(0, Math.min(1, (chapterF - 1.6) / 0.4));
    for (const el of callouts) {
      const s = sites[el.dataset.site ?? ""];
      if (!s) continue;
      el.hidden = show === 0;
      el.style.opacity = String(show);
      el.style.transform = `translate(${cx + s.x * scale}px, ${cy + s.y * scale}px)`;
    }

    stage.classList.add("is-live");
    if (!still && visible) request();
  };

  function request() { if (!raf) raf = requestAnimationFrame(frame); }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) request(); }).observe(stage);
  addEventListener("scroll", () => request(), { passive: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) request(); });
  reduce.addEventListener("change", request);
  wide.addEventListener("change", request);
  resize();
}

function samplePaths(paths: string[], box: [number, number, number, number], n: number, rand: () => number, fit: number): Vec[] {
  const [bx, by, bw, bh] = box;
  const res = 700 / Math.max(bw, bh);
  const cw = Math.ceil(bw * res), ch = Math.ceil(bh * res);
  const off = document.createElement("canvas");
  off.width = cw; off.height = ch;
  const g = off.getContext("2d", { willReadFrequently: true })!;
  g.setTransform(res, 0, 0, res, -bx * res, -by * res);
  for (const d of paths) g.fill(new Path2D(d));
  const data = g.getImageData(0, 0, cw, ch).data;
  const filled: number[] = [];
  for (let y = 0; y < ch; y += 2) for (let x = 0; x < cw; x += 2) if (data[(y * cw + x) * 4 + 3] > 127) filled.push(x, y);
  const out: Vec[] = [];
  const count = filled.length / 2;
  for (let i = 0; i < n; i++) {
    const j = Math.floor(rand() * count) * 2;
    const x = bx + (filled[j] + rand() * 2) / res, y = by + (filled[j + 1] + rand() * 2) / res;
    const u = toUnit(x, y, box, fit);
    out.push({ x: u.x, y: u.y, z: 0, c: 0 });
  }
  return out;
}

function toUnit(x: number, y: number, [bx, by, bw, bh]: [number, number, number, number], fit: number) {
  const m = Math.max(bw, bh) / 2;
  return { x: ((x - bx - bw / 2) / m) * fit, y: ((y - by - bh / 2) / m) * fit };
}

function shuffle<T>(a: T[], rand: () => number) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
}

function mulberry32(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
