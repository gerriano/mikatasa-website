// Every fact on the site comes from this file or products.json.
// Sources: the old mikatasa.com (crawled 29 Nov 2026, see docs/content-audit),
// the Lem Rajawali 2026 catalogue (docs/sources), and answers from the client.
// Never add a number, quote or logo here without a source.
import productsRaw from "./products.json";

export const company = {
  legalName: "PT Mikatasa Agung",
  name: "Mikatasa",
  founded: 1980,
  address: { street: "Jl. Rungkut Industri II/2-4", city: "Surabaya", postal: "60293", country: "Indonesia" },
  phones: ["+62 31 843 8427", "+62 31 843 1644"],
  email: "ask@mikatasa.com",
  certification: "ISO 9001:2015",
};

export type Brand = { name: string; summary: string; use: string; href?: string };

// Old-site product pages describe each brand; the client confirmed in Nov 2026
// that every adhesive brand is still sold (only the coatings business closed).
export const brands: Brand[] = [
  { name: "Rajawali", summary: "Lem polychloroprene dan PVAc untuk industri dan bangunan.", use: "Industri dan toko bangunan", href: "https://lemrajawali-website.vercel.app/" },
  { name: "RCA", summary: "Skimcoat, perekat keramik, plester, dan acian.", use: "Konstruksi" },
  { name: "Tora", summary: "Lem PVAc untuk kayu, bambu, dan rotan.", use: "Kerajinan dan kayu" },
  { name: "Rajaplas", summary: "Lem khusus untuk PVC keras.", use: "PVC" },
  { name: "Neo Super", summary: "Lem karet sintetis untuk bahan imitasi.", use: "Bahan imitasi" },
  { name: "Hibon", summary: "Lem karet sintetis untuk kerajinan dan rumah.", use: "Kerajinan dan rumah tangga" },
];

// Timeline from the old About page (1980-2016) plus the 2026 Rajawali rebrand article.
// The paint milestones (1992, 1995) are left out: the coatings business has closed.
export const milestones = [
  { year: 1980, text: "PT Mikatasa Agung berdiri. Produk pertamanya lem chloroprene rubber." },
  { year: 1982, text: "Pabrik pertama dibangun." },
  { year: 1985, text: "Lem PVAc water-based pertama diproduksi." },
  { year: 2000, text: "Lem kami menjangkau 5.000 retailer di seluruh Indonesia." },
  { year: 2006, text: "Jaringan pelanggan menembus 10.000 retailer." },
  { year: 2009, text: "Ekspansi ke pasar Afrika." },
  { year: 2011, text: "Ekspansi ke pasar Asia yang lebih luas." },
  { year: 2013, text: "Pabrik adhesive di Tangerang beroperasi. Kapasitas naik 600% dari volume 1990-an." },
  { year: 2026, text: "Lem Rajawali meluncurkan identitas baru, Next Level." },
];

export const news = [
  {
    title: "Lem Rajawali rebranding, luncurkan logo baru untuk respon dinamika industri",
    date: "2026-06-29",
    href: "https://mikatasa.com/article/lem-rajawali-rebranding-luncurkan-logo-baru-untuk-respon-dinamika-industri/",
  },
  {
    title: "Lem Rajawali perkuat dukungan industri kreatif di Seminar Nasional Vastra 2026",
    date: "2026-05-12",
    href: "https://mikatasa.com/article/lem-rajawali-perkuat-dukungan-industri-kreatif-di-seminar-nasional-vastra-2026/",
  },
  {
    title: "Lem Rajawali kawal pameran tugas akhir kriya kulit SMKN 1 Jabon",
    date: null,
    href: "https://mikatasa.com/article/lem-rajawali-kawal-pameran-tugas-akhir-kriya-kulit-smkn-1-jabon/",
  },
];

type RawProduct = {
  slug: string; name: string; category: "solvent" | "water" | "new"; categoryLabel: string; img: string; desc: string;
  application: Record<string, number> | null; waktuPenempelan?: string; ketahananPanas?: string;
};
const products = productsRaw as RawProduct[];

// The catalogue rates each product 1-4 per use. Industries map onto those keys.
const industryKeys = [
  { id: "furnitur", label: "Furnitur", key: "Furnitur" },
  { id: "sepatu", label: "Sepatu", key: "Sepatu" },
  { id: "kulit", label: "Kulit imitasi", key: "Kulit Imitasi" },
  { id: "busa", label: "Busa dan sofa", key: "Busa / Sofa" },
  { id: "otomotif", label: "Otomotif", key: "Otomotif" },
  { id: "konstruksi", label: "Finishing tembok", key: "Finishing Tembok" },
] as const;

const fit = (n: number) => (n >= 4 ? "Sangat cocok" : "Cocok");
const tech = (p: RawProduct) =>
  p.category === "solvent" ? "Polychloroprene, solvent-based" : p.category === "water" ? "PVAc, water-based" : "Lini baru";

export const industries = industryKeys.map(({ id, label, key }) => ({
  id,
  label,
  products: products
    .filter((p) => (p.application?.[key] ?? 0) >= 3)
    .sort((a, b) => (b.application![key] - a.application![key]) || a.name.localeCompare(b.name))
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      tech: tech(p),
      fit: fit(p.application![key]),
      rating: p.application![key],
      img: `/images/products/${p.img}-800.webp`,
      open: p.waktuPenempelan ?? null,
      heat: p.ketahananPanas ?? null,
    })),
}));

export const productCount = products.length;

export const formatDate = (iso: string | null) =>
  iso ? new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso)) : "2026";
