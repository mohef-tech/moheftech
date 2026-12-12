# Mohef Tech — Website Company Profile

Website company profile B2B Mohef Tech (konsultan dan layanan IT, Mojokerto).
Astro + TypeScript, statis, tanpa database. Konten terpisah dari layout:
teks halaman ada di `src/data/` dan `src/pages/`, komponen di `src/components/`.

## Menjalankan lokal

Butuh Node >= 22.23.5 dan pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # cek tipe/template
pnpm build      # hasil statis ke dist/
pnpm preview    # pratinjau hasil build
```

## Deploy (Cloudflare)

Rencana hosting: Cloudflare Pages/Workers static assets (`wrangler.jsonc`
sudah menunjuk ke `./dist`). Deploy hanya setelah website final.

```bash
pnpm build
pnpm wrangler deploy
```

Sebelum deploy pertama, selesaikan checklist: domain final + `site` di
`astro.config.mjs`, canonical, Open Graph + gambar OG, `robots.txt`,
sitemap, dan `public/_headers` (cache aset + header keamanan).

## Rollback

Setiap perubahan masuk lewat commit Git. Untuk kembali ke keadaan
sebelumnya:

```bash
git log --oneline -10     # cari commit tujuan
git revert <commit>       # batalkan satu commit, aman untuk riwayat bersama
pnpm build && pnpm wrangler deploy
```

Jangan `git reset --hard` pada branch yang sudah ter-push.

## Mengubah isi

- Nomor WhatsApp, wilayah layanan, nama brand: `src/config/site.ts`
- Tiga kelompok solusi: `src/data/solutions.ts`
- Segmen: `src/data/segments.ts`
- Tahap cara kerja: `src/data/process.ts`
- Portofolio: `src/data/portfolio.ts`
- Katalog contoh pekerjaan: `src/data/catalog.ts`
- Judul/deskripsi halaman: `src/data/site-meta.ts`

Jangan menampilkan nomor rekening/e-wallet di website; cukup nama metode
pembayaran, nomor diberikan ke klien saat pembayaran. Jangan mengarang
harga, paket, SLA, testimoni, atau angka hasil.

## Dokumen proyek

- `docs/PRD-v1.md` — kebutuhan produk
- `docs/DESIGN_DIRECTION.md` — arah desain terkunci v1
- `docs/PROGRESS.md` — status pengerjaan
- `AGENTS.md` — aturan kerja agen AI di repo ini
