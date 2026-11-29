# Pemeriksaan keamanan skill desain (SkillSpector)

Tanggal: 29 November 2026. Alat: SkillSpector v2.13.7 (NVIDIA), mode statis (`--no-llm`). Tahap analisis LLM tidak dijalankan.

## Yang diperiksa

| Skill | Sumber | Versi |
| --- | --- | --- |
| Hallmark | github.com/Nutlope/hallmark, folder `skills/hallmark` | commit `04977e1` (11 Nov 2026), v2.0.0 |
| UI UX Pro Max (upstream) | github.com/nextlevelbuilder/ui-ux-pro-max-skill, `.claude/skills/*` | commit `968fb31` (29 Nov 2026), v2.15.0 |
| UI UX Pro Max (terpasang di sesi) | salinan yang sudah tersinkron di lingkungan Claude | versi lebih lama dari upstream |

## Skor dari scanner

| Skill | Skor | Rekomendasi scanner | Temuan |
| --- | --- | --- | --- |
| Hallmark | 100 / CRITICAL | DO_NOT_INSTALL | 14 HIGH, 12 MEDIUM |
| UUPM `ui-ux-pro-max` (inti) | 100 / CRITICAL | DO_NOT_INSTALL | 35 |
| UUPM `design` | 100 / CRITICAL | DO_NOT_INSTALL | 23 (2 CRITICAL) |
| UUPM `brand` | 87 / CRITICAL | DO_NOT_INSTALL | 5 |
| UUPM `ui-styling` / `design-system` | 42 / 36 MEDIUM | – | 15 / 6 |
| UUPM `slides` / `banner-design` | 0 / LOW | – | 0 |

## Hasil pemeriksaan manual atas setiap temuan HIGH/CRITICAL

### Hallmark: semua temuan HIGH adalah false positive

- **AE1 "analysis evasion" (7×):** scanner tidak selesai membaca file besar (`references/flow.md`, `scripts/capture.mjs`). Ini bukan bukti penyamaran. Karena itu script-nya diperiksa manual (lihat di bawah).
- **SSRF1 `169.254.169.254`:** muncul di aturan yang justru *melarang* fetch ke alamat internal/metadata.
- **AS1 `~/.codex/config.toml`:** muncul di instruksi "jangan pernah menyarankan mengedit file ini".
- **PE3 "keyring" (2×):** judul foto gantungan kunci di katalog foto Wikimedia.
- **P6 "return rules" (3×):** fungsi parser CSS di sloplint yang mengembalikan daftar aturan CSS.

Pemeriksaan manual script:

- Perintah shell hanya menjalankan Node untuk script Hallmark sendiri, ditambah `npm root -g` untuk mencari puppeteer.
- Akses jaringan hanya dua:
  - Unduh foto dari `upload.wikimedia.org` (dibatasi di kode).
  - `scripts/imagegen.mjs` ke `api.together.xyz`, hanya jika ada `TOGETHER_API_KEY`.
- Variabel lingkungan yang dibaca: `CHROME_PATH`, `HALLMARK_PUPPETEER`, `TOGETHER_API_KEY`.
- Menulis ke folder home hanya lewat installer (`install.mjs`, ke `~/.claude/skills`) dan `install-hook.mjs` (ke `~/.claude/settings.json`, opsional).

**Putusan: aman dipakai**, dengan syarat:

- `imagegen.mjs` tidak dijalankan, supaya tidak ada prompt yang terkirim ke Together AI.
- `install-hook.mjs` tidak dijalankan.

### UUPM inti (`ui-ux-pro-max`): semua temuan HIGH adalah false positive

- Temuan ada di file data CSV yang berisi teks panduan UX. Contohnya:
  - "Override system gestures" sebagai contoh yang harus dihindari.
  - `.env.local` di panduan Next.js.
  - "keychain" di daftar kategori produk.
  - `dangerouslySetInnerHTML` di panduan React.
- Sisanya ada di file test.
- Script runtime (`search.py`, `core.py`, `design_system.py`) tidak memanggil jaringan maupun shell. Isinya hanya pencarian di CSV lokal.

**Putusan: aman dipakai.**

### UUPM sub-skill `design` dan `brand`: tidak dipakai

- `design/scripts/logo/generate.py`, `icon/generate.py`, dan `cip/generate.py` membaca file `.env` dari folder skill, `~/.claude/skills/.env`, dan `~/.claude/.env`, lalu mengirim request HTTP ke layanan generator gambar.
- Tujuannya memang untuk API key skill itu sendiri. Tapi skill ini membaca file kredensial bersama yang bisa berisi rahasia lain.
- Proyek ini tidak butuh generator logo atau ikon, jadi sub-skill ini tidak dipakai.

## Keterbatasan

- Analisis semantik LLM dari SkillSpector tidak dijalankan. Putusan di atas berdasarkan scan statis ditambah pembacaan manual kode yang dapat dieksekusi.
- Versi skill dikunci ke commit di atas. Update skill perlu di-scan ulang.
