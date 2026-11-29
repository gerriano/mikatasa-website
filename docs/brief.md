# Brief proyek: mikatasa.com baru

Dokumen hidup. Diperbarui setiap ada keputusan baru. Repo ini publik, jadi dokumen ini tidak memuat nama karyawan, email internal, atau data sensitif.

## Posisi dan tujuan

- **mikatasa.com adalah website korporat PT Mikatasa Agung.** Perusahaan ini membawahi beberapa merek. Lem Rajawali punya website sendiri (`lemrajawali-website.vercel.app`, segera production).
- **Tujuan utama:**
  1. Kredibilitas korporat.
  2. Kredibilitas B2B industri.
- **Lini cat (coatings) dihentikan sejak 2025.** Ke-15 halaman cat lama di-redirect 301 dan tidak dibangun ulang.
- **Bahasa:** Indonesia sebagai bahasa utama (`/`), Inggris kedua (`/en/`).
- **Deadline:** Q1 2027.

## Fakta yang sudah dikonfirmasi

- Berdiri 1980. Angka 1976 di homepage lama salah.
- Lem Rajawali: sejak 1980, menurut klien. Website Rajawali masih menulis 1986 dan perlu diselaraskan.
- Semua merek adhesive di website lama masih dijual: Rajawali, RCA, Tora, Rajaplas, Neo Super, dan Hibon. Yang dihentikan hanya bisnis coatings.
- ISO 9001:2015 berlaku untuk PT Mikatasa Agung. Nomor sertifikat belum ada.
- Email publik di website lama: ask@mikatasa.com. Email tujuan form akan diatur belakangan.
- Angka jaringan, pabrik, dan kapasitas sama dengan versi terakhir di website lama (lihat `content-audit/README.md`). Perubahan akan dikabarkan lewat komentar artifact.

## Keputusan teknis

| Hal | Keputusan |
| --- | --- |
| Arsitektur | Website statis (Astro). Konten di file dalam repo, siap ditambah CMS nanti tanpa membangun ulang. |
| Review | Artifact claude.ai yang dibuat dari build yang sama dengan staging. Komentar di artifact. |
| Staging | Vercel, paket Hobby. Ini keputusan klien setelah diberi tahu bahwa ToS Vercel membatasi Hobby untuk penggunaan non-komersial. |
| Production | Menunggu koordinasi tim teknis internal (DNS/hosting). |
| Form | Dikirim ke email. Tujuan belum ditentukan, jadi saat ini form hanya memvalidasi dan memberi tahu bahwa pesan belum terkirim. |
| Analytics | Google Search Console dan GA4 dipasang di website baru (belum ada akses ke data lama). |

## Aset

| Aset | Sumber | Status |
| --- | --- | --- |
| Logo Mikatasa | `assets/brand/logo/`, dari PDF vektor resmi | Siap. Merah `#E11A22`, ada varian putih dan hitam |
| Logo, foto kemasan, data produk Rajawali | Website Lem Rajawali, snapshot data di `sources/lemrajawali-products-2026.js` | Siap. Foto 1600 px |
| Foto produk resolusi tinggi | Google Drive (folder product-new, render-gabungan) | Belum diunduh |
| Foto pabrik, gudang, kantor | Google Drive (folder illustration): 8 foto | Resolusi kecil (±1280 px) |
| Font | Klien meminta kami memilih. Dipilih Geologica (SIL OFL, self-hosted, aman untuk repo publik) | Siap |

**Logo dengan tagline "Adhesives & Coatings" tidak dipakai,** karena lini coatings sudah berhenti. Yang dipakai adalah versi horizontal dan stacked tanpa tagline.

## Referensi desain

- **Korporat dan industri:** pidilite.com, bond.co.jp, sika.com.
- **Konsep scroll:** mpstore.co.id. Mekanismenya:
  - Satu canvas yang menempel di layar.
  - 288 frame gambar (video yang dipecah) yang diputar sesuai posisi scroll.
  - Panel teks per "bab".
  - Smooth scroll (Lenis).

## Usulan struktur website (menunggu persetujuan)

1. **Beranda.** Cerita sinematik berbasis scroll:
   - Dari bahan perekat, ke industri yang disatukan, ke jaringan distribusi Indonesia.
   - Disusul portofolio merek, industri yang dilayani, angka kunci, berita, dan ajakan kontak B2B.
2. **Tentang Kami:** sejarah 1980–sekarang, visi-misi, nilai I-A-C-C, prinsip G-L-A-D.
3. **Manufaktur & Kualitas:** pabrik Surabaya dan Tangerang, kapasitas, kontrol kualitas, sertifikasi.
4. **Industri & Solusi (B2B):**
   - Satu halaman per industri: furnitur, alas kaki dan kulit, otomotif, busa dan sofa, konstruksi, HPL dan interior.
   - Setiap halaman berisi produk yang cocok dan dukungan teknis.
5. **Produk:**
   - Katalog per teknologi: solvent-based, water-based, lini baru.
   - Sudut pandangnya teknis/industri. Detail konsumen tetap di website Rajawali, supaya dua website tidak bersaing dengan konten duplikat di Google.
6. **Merek Kami:** Rajawali dan merek aktif lain, dengan tautan ke website masing-masing.
7. **Berita:** 4 artikel lama dimigrasikan.
8. **Karier:** termasuk peringatan rekrutmen palsu.
9. **Kontak:**
   - Form inquiry B2B dan distributor (dikirim ke email).
   - Alamat kantor pusat Surabaya.
10. **Kebijakan Privasi** (UU PDP).

## Aturan gambar

- **Foto asli** untuk semua hal yang faktual: pabrik, orang Mikatasa, produk, sertifikat.
- **Gambar AI** hanya untuk ilustrasi konseptual: tekstur perekat, adegan aplikasi umum, peta, atmosfer. Gambar AI tidak boleh ditampilkan seolah-olah fasilitas, karyawan, atau produk Mikatasa.

## Arah desain (Hallmark)

- **Tema Vantage,** dari 3 tema yang ditawarkan Hallmark untuk genre modern-minimal:
  - Latar gelap biru-hitam.
  - Rangka tipis yang hanya bertanda di sudut.
  - Satu warna sinyal. Aksen lime bawaan tema diganti merah merek `#E11A22`.
- **Signature:** titik-titik yang menyatu menjadi simbol Mikatasa, berputar menjadi 3D saat bab pabrik, lalu mengalir menjadi peta Indonesia dengan Surabaya dan Tangerang menyala.
- **Pola scroll:** satu saja, sticky diptych. Teks bab di kiri bergulir melewati panggung yang menempel di kanan. Di layar kecil dan untuk pengguna reduced-motion, halaman tampil lengkap tanpa animasi scroll.
- **Pemeriksaan:** sloplint versi terakhir 0 FAIL.

## Pertanyaan terbuka

1. Repo dijadikan private dan branch default diganti ke `main` (keduanya dilakukan klien di pengaturan GitHub).
2. Logo merek RCA, Tora, Rajaplas, Neo Super, dan Hibon (sekarang hanya ditampilkan namanya).
3. Alamat email tujuan form, dan layanan pengirimnya.
4. Nomor sertifikat ISO 9001:2015.
5. Pembuatan gambar AI lewat Gemini (jalur B, menunggu Remote Control di komputer klien).
6. URL production Lem Rajawali (sekarang tautan ke `lemrajawali-website.vercel.app`).
