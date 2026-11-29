# Audit Konten mikatasa.com (website lama)

Crawl: 29 November 2026, dari `wp-sitemap.xml` (67 URL). Data mentah per halaman ada di `inventory.json`, teks per halaman ada di `pages/`.

## Ringkasan angka

| Hal | Temuan |
| --- | --- |
| URL di sitemap | 67 (62 berhasil diambil, 5 gagal) |
| Halaman produk | 33 (18 adhesive, 15 coatings) |
| Isi halaman produk | 14–68 kata per produk, 1 gambar |
| Resolusi foto produk (file asli) | 323–450 px sisi terpanjang, diunggah 2016 |
| Halaman dengan meta description | 0 dari 62 |
| Halaman dengan structured data (JSON-LD) | 0 dari 62 |
| Bahasa halaman (`lang`) | `en-US`, padahal artikel berbahasa Indonesia |
| Artikel/berita | 4 (semuanya 2026) |

## Masalah konten

1. **Tahun berdiri tidak konsisten.** Hero homepage menulis 1976. Halaman About dan timeline menulis 1980 ("PT Mikatasa Agung is founded"). Kemungkinan besar 1980 yang benar, tapi perlu konfirmasi.
2. **Timeline berhenti di 2016.** Sepuluh tahun terakhir (termasuk rebranding Lem Rajawali, Juni 2026) tidak ada.
3. **"40 tahun" sudah usang.** Kalau berdiri 1980, tahun 2026 adalah tahun ke-46.
4. **Lini coatings ambigu.** 15 halaman cat masih live, tapi `/products/` dialihkan ke adhesive dan homepage hanya menampilkan adhesive.
5. **Foto produk tidak bisa dipakai ulang.** Resolusi maksimal 450 px dan masih menampilkan kemasan/logo lama sebelum rebranding.
6. **Halaman rusak atau kosong yang masih publik:**
   - `/career/` (5 kata)
   - `/career-old/` (shortcode `[jobs]` tidak jalan)
   - `/news/` (kosong)
   - `/newhome/` (halaman terproteksi password, tapi tetap ada di sitemap)
   - `/page-not-found/`
7. **URL mati di sitemap (404):**
   - `/portofolio-list/taka-florence/`
   - `/essential_grid_category/coatings/`
   - `/portofolio-list-category/coatings/`
8. **Server tidak stabil.** `/article/` mengembalikan error 522 (Cloudflare tidak bisa menghubungi server asal) saat crawl, dan `/essential_grid/taka-florance/` timeout.
9. **Bahasa campur.** Halaman produk dan About dalam bahasa Inggris, artikel dalam bahasa Indonesia.

## Fakta yang bisa dipakai (perlu verifikasi sebelum terbit)

- PT Mikatasa Agung, Jl. Rungkut Industri II/2-4, Surabaya 60293. Telp +62 31 843 8427 / +62 31 843 1644.
- Produk pertama: lem chloroprene rubber, lalu PVAc dengan merek Rajawali.
- Timeline 1980–2016:
  - 1980: berdiri
  - 1982: pabrik pertama
  - 1985: PVAc pertama
  - 1992: masuk bisnis cat
  - 1995: pabrik cat
  - 2000: 5.000 retailer
  - 2006: 10.000 retailer
  - 2009: Afrika
  - 2011: Asia
  - 2013: pabrik adhesive di Tangerang
  - 2016: konsolidasi
- Klaim jaringan: "lebih dari 15.000 outlet" (homepage).
- Visi, misi, nilai I-A-C-C, prinsip G-L-A-D (halaman About).
- Rebranding Lem Rajawali "Next Level", 29 Juni 2026:
  - Penjualan 2025 naik 35%.
  - Target ekspansi: Kalimantan, Sulawesi, Maluku, Papua, dan ekspor.

## URL yang perlu redirect 301 saat migrasi

Semua URL berstatus 200 di `inventory.json` perlu tujuan baru. Peta redirect lengkap dibuat setelah struktur website baru disetujui.
