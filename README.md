# mikatasa.com

Website korporat PT Mikatasa Agung. Situs statis (Astro), tanpa backend, siap ditambah CMS nanti.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # hasil di dist/
```

Butuh Node 22 atau lebih baru.

## Staging, artifact, dan production

| Lingkungan | Dari mana | Diindeks Google? |
| --- | --- | --- |
| Staging (Vercel) | setiap push ke branch kerja | Tidak (`noindex`, `robots.txt` memblokir) |
| Artifact review (claude.ai) | `npm run build:artifact`, dari build yang sama | Tidak |
| Production (mikatasa.com) | menunggu koordinasi tim teknis | Ya, hanya jika `PUBLIC_INDEXABLE=true` saat build |

Variabel `PUBLIC_INDEXABLE=true` **hanya** diset untuk build production di domain mikatasa.com. Tanpa variabel itu, semua halaman memakai `noindex` dan `robots.txt` memblokir semua crawler.

`npm run build:artifact` membuat folder `artifact/` dari `dist/`. Isinya sama, hanya beberapa hal yang disesuaikan untuk artifact:

- Halaman menjadi fragmen HTML.
- Path dibuat relatif.
- Font dimuat dari Google Fonts.

## Struktur

- `src/pages/index.astro`: homepage.
- `src/data/site.ts`: semua fakta di website (merek, tonggak, berita, kontak). Setiap fakta punya sumber. Jangan menambah angka, kutipan, atau logo tanpa sumber.
- `src/data/products.json`: data produk dari katalog Lem Rajawali 2026.
- `src/scripts/story.ts`: animasi titik di hero (logo, lalu 3D, lalu peta).
- `src/scripts/contact.ts`: validasi form. Form belum punya tujuan pengiriman.
- `src/styles/`: `tokens.css` (warna, ukuran), `base.css`, `site.css`.
- `scripts/gen-map.mjs`: membuat `src/data/indonesia.json` dari Natural Earth (public domain).
- `scripts/build-artifact.mjs`: membuat artifact review.
- `docs/`: brief, audit konten website lama, laporan keamanan skill.

## Aturan gambar

- **Foto asli** untuk semua hal faktual: pabrik, orang, produk.
- **Gambar AI** hanya untuk ilustrasi konsep, dan tidak boleh ditampilkan sebagai fasilitas atau karyawan Mikatasa.

## Lisensi aset

- Font Geologica: SIL Open Font License (`public/fonts/Geologica-OFL.txt`).
- Peta: Natural Earth (public domain).
- Logo, foto, dan foto produk milik PT Mikatasa Agung.
