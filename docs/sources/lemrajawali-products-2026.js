// Data produk Lem Rajawali — sumber: ver mobile_Catalogue Rajawali _26.pdf
// Deskripsi teknis & rating aplikasi = copy resmi dari catalogue (bukan dikarang).
// Harga sengaja TIDAK ada di data ini — kebijakan brand.
const PRODUCTS = [
  // ---- SOLVENT-BASED (Polychloroprene Adhesive) ----
  {
    slug: "rajawali-merah",
    name: "Rajawali Merah",
    category: "solvent",
    categoryLabel: "Polychloroprene · Solvent Based",
    img: "merah",
    desc: "Rajawali Polychloroprene solusi lem serbaguna dengan kualitas terpercaya lebih dari tiga generasi. Dirancang untuk daya rekat sangat kuat dan tahan lama.",
    application: { "Furnitur": 4, "Otomotif": 4, "Kulit Imitasi": 4, "Sepatu": 4, "Busa / Sofa": 4 },
    waktuPenempelan: "Sangat Cepat",
    ketahananPanas: "Sangat Baik"
  },
  {
    slug: "rajawali-power",
    name: "Rajawali Power",
    category: "solvent",
    categoryLabel: "Polychloroprene · Solvent Based",
    img: "power",
    desc: "Rajawali Power pilihan andal untuk kebutuhan perekat furnituremu. Dengan daya rekat kuat dan formulasi khusus yang dirancang untuk material furniture, Rajawali Power memberikan hasil yang tahan lama.",
    application: { "Furnitur": 4, "Otomotif": 3, "Kulit Imitasi": 4, "Sepatu": 4, "Busa / Sofa": 4 },
    waktuPenempelan: "Panjang",
    ketahananPanas: "Baik"
  },
  {
    slug: "rajawali-power-hpl-pro",
    name: "Rajawali Power HPL Pro",
    category: "solvent",
    categoryLabel: "Polychloroprene · Solvent Based",
    img: "power-hpl-pro",
    desc: "Rajawali Polychloroprene solusi pengerjaan cepat di segala cuaca. Dirancang untuk daya rekat kuat, waktu pengeringan yang lebih panjang, dan performa unggul dalam berbagai kondisi cuaca.",
    application: { "Furnitur": 4, "Otomotif": 3, "Kulit Imitasi": 4, "Sepatu": 4, "Busa / Sofa": 4 },
    waktuPenempelan: "Sedang",
    ketahananPanas: "Baik"
  },
  {
    slug: "rajawali-power-hpl",
    name: "Rajawali Power HPL",
    category: "solvent",
    categoryLabel: "Polychloroprene · Solvent Based",
    img: "power-hpl",
    desc: "Rajawali Power HPL solusi pengeleman untuk High Pressure Laminate (HPL) dengan daya rekat kuat dan harga bersahabat.",
    application: { "Furnitur": 3, "Otomotif": 3, "Kulit Imitasi": 4, "Sepatu": 4, "Busa / Sofa": 4 },
    waktuPenempelan: "Sedang",
    ketahananPanas: "Baik"
  },
  {
    slug: "rajawali-super",
    name: "Rajawali Super",
    category: "solvent",
    categoryLabel: "Polychloroprene · Solvent Based",
    img: "super",
    desc: "Rajawali Super untuk pengeleman berkualitas pada bahan-bahan imitasi dengan harga terjangkau. Sobatnya para pengrajin yang paling super ya cuma Rajawali Super!",
    application: { "Furnitur": 2, "Otomotif": 2, "Kulit Imitasi": 4, "Sepatu": 4, "Busa / Sofa": 4 },
    waktuPenempelan: "Sedang",
    ketahananPanas: "Sedang"
  },
  {
    slug: "rajawali-pvc",
    name: "Rajawali PVC",
    category: "solvent",
    categoryLabel: "Polychloroprene · Solvent Based",
    img: "pvc",
    desc: "Pipa basah tidak masalah — lem pipa PVC yang mudah digunakan, ideal untuk perbaikan cepat, dan cocok untuk segala kondisi. Percayakan pada Lem Pipa PVC kami untuk performa terbaik!",
    application: null,
    waktuPenempelan: "Cepat",
    ketahananPanas: "Baik"
  },

  // ---- WATER-BASED (PVAc Adhesive) ----
  {
    slug: "rajawali-merah-ultimate",
    name: "Rajawali Merah Ultimate",
    category: "water",
    categoryLabel: "PVAc · Water Based",
    img: "ultimate",
    desc: "Kualitas terpercaya lebih dari tiga generasi untuk campuran pembuatan plamir tembok. Dengan formula khusus untuk membuat pengerjaan lebih ringan, tidak menggumpal, mencegah retak, hingga hasil akhir yang sempurna.",
    application: { "Finishing Tembok": 4, "Pengeleman": 3, "Penggunaan Serbaguna": 4 },
    waktuPenempelan: null,
    ketahananPanas: "Sangat Baik"
  },
  {
    slug: "rajawali-hitam-builder",
    name: "Rajawali Hitam Builder",
    category: "water",
    categoryLabel: "PVAc · Water Based",
    img: "builder",
    desc: "Solusi plamir hemat yang lebih mudah larut dalam air. Serbaguna untuk berbagai kebutuhan pengeleman seperti kayu dan kertas.",
    application: { "Finishing Tembok": 3, "Pengeleman": 3, "Penggunaan Serbaguna": 3 },
    waktuPenempelan: null,
    ketahananPanas: "Sangat Baik"
  },
  {
    slug: "rajawali-biru-easy-mix",
    name: "Rajawali Biru Easy Mix",
    category: "water",
    categoryLabel: "PVAc · Water Based",
    img: "easymix",
    desc: "Lem serbaguna yang lekat dan kuat. Diformulasikan khusus untuk campuran mortar / kornis yang lebih estetik. Juga dapat diaplikasikan untuk kebutuhan pengeleman lainnya.",
    application: { "Finishing Tembok": 3, "Pengeleman": 3, "Penggunaan Serbaguna": 2 },
    waktuPenempelan: null,
    ketahananPanas: "Sangat Baik"
  },
  {
    slug: "rajawali-hijau-expert",
    name: "Rajawali Hijau Expert",
    category: "water",
    categoryLabel: "PVAc · Water Based",
    img: "expert",
    desc: "Sangat cocok untuk campuran pembuatan plamir tembok maupun pengeleman kayu. Kualitas fantastis, harga ekonomis.",
    application: { "Finishing Tembok": 3, "Pengeleman": 4, "Penggunaan Serbaguna": 4 },
    waktuPenempelan: null,
    ketahananPanas: "Sangat Baik"
  },
  {
    slug: "rajawali-puma",
    name: "Rajawali Puma",
    category: "water",
    categoryLabel: "PVAc · Water Based",
    img: "puma",
    desc: "Lem sahabat para pengrajin. Cocok untuk pengeleman kertas dan kayu. Kualitas hebat, harga hemat, hasil karya mengagumkan.",
    application: { "Finishing Tembok": 2, "Pengeleman": 2, "Penggunaan Serbaguna": 3 },
    waktuPenempelan: null,
    ketahananPanas: "Sangat Baik"
  },
  {
    slug: "rajawali-plamir-instan",
    name: "Rajawali Plamir Instan",
    category: "water",
    categoryLabel: "PVAc · Water Based",
    img: "plamir-instan",
    desc: "Rajawali Plamir Instant adalah plamir siap pakai untuk permukaan tembok dan kayu. Menutup pori-pori dengan sempurna dan memperhalus permukaan yang kasar atau bergelombang.",
    application: null,
    waktuPenempelan: null,
    ketahananPanas: null
  },

  // ---- NEW PRODUCT ----
  {
    slug: "rajawali-sealant",
    name: "Rajawali Sealant",
    category: "new",
    categoryLabel: "Silicone Sealant · Produk Baru",
    img: "sealant",
    desc: "Rajawali Silicone Sealant adalah sealant yang sangat kuat, tahan lama, dan tahan air, sehingga dapat digunakan di berbagai bidang aplikasi seperti kaca, UPVC, ACP (Aluminium Composite Panel), wall panel, wall board, aluminium, logam, keramik, serta plastik — baik untuk kebutuhan rumah tangga maupun industri.",
    application: null,
    waktuPenempelan: null,
    ketahananPanas: null
  },
  {
    slug: "rajawali-ultra-glue",
    name: "Rajawali Ultra Glue",
    category: "new",
    categoryLabel: "Cyanoacrylate · Produk Baru",
    img: "ultra-glue",
    desc: "Rajawali Ultraglue adalah lem cyanoacrylate berkekuatan tinggi yang dirancang untuk penyambungan cepat, presisi, dan tahan lama untuk berbagai material. Formulanya memberikan ikatan instan pada plastik, kayu, karet, logam, kulit, dan keramik — cocok untuk kebutuhan rumah tangga maupun aplikasi industri ringan.",
    application: null,
    waktuPenempelan: null,
    ketahananPanas: null
  }
];

function checkmarks(n){
  if(!n) return '<span class="na">—</span>';
  let s = '';
  for(let i=0;i<5;i++){ s += `<span class="ck ${i<n?'on':'off'}">✓</span>`; }
  return s;
}
