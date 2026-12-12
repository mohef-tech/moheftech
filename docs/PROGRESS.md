# Progress — Web Company Profile B2B Mohef Tech (v1)

## Status Saat Ini
- **Fase (diperbarui 2026-12-13):** implementasi berjalan. Astro + TypeScript statis, lokal di Mac (`localhost:4321`), belum deploy Cloudflare — deploy hanya setelah final. Homepage sudah dirombak (hero gelap + objek Three.js tiga lapis, Solusi tiga kolom hover biru, Segmentasi marquee chip, Proses pill-card ala KOTA, Portofolio stacked card ala KOTA, CTA/footer baru, pembeda tiap sesi). Halaman Kontak dihapus 2026-12-12. Perbaikan teknis audit 2026-12-13: struktur HTML Beranda dibetulkan, reduced-motion dihormati Lenis/reveal, kontras nomor Solusi + fokus keyboard diperbaiki, logo SVG jadi satu sprite. Versi mobile masih ditahan (belum dikerjakan, rencana bottom navbar melayang). Motion dipertahankan atas keputusan pemilik meski dial awal MOTION 1; portofolio demo AI adalah pengecualian sadar dari PRD v1.
- **Fase awal (riwayat):** `docs/DESIGN_DIRECTION.md` v1 **Final / Terkunci** (Langkah 1, 2, dan 3 selesai).
- **Sumber Kebenaran:** `docs/PRD-v1.md` (Final v1), `docs/DESIGN_DIRECTION.md` (Final v1), dan aset identitas di `docs/brand/` (`logo-mockup.jpg`, `mokap_logo.txt`).

## Langkah Selesai
- **Langkah 1 — Karakter Visual, Palet Warna, Tipografi, dan Spesifikasi Logo (Selesai & Dikunci):**
  - Mengunci arah karakter dan dials `ENERGY 1 / RHYTHM 2 / MOTION 1`.
  - Mengunci 5 warna identitas dari `docs/brand/mokap_logo.txt` (`#0056D2`, `#0A2A35`, `#1F1F1F`, `#555555`, `#FFFFFF`), mode terang dominan + section gelap `#0A2A35`, token semantik 3 lapis, dan verifikasi kontras WCAG AA (termasuk aturan larangan `#0056D2` langsung di atas `#0A2A35` dan pemakaian `#63A4FF` / tombol putih `#FFFFFF` di atas `#0A2A35`).
  - Mengunci tipografi tunggal **Poppins** (Bold `700` untuk judul, `400`/`500`/`600` untuk UI & isi, `tabular-nums`, skala `rem` + `clamp()` tanpa override `html` font-size).
  - Menetapkan spesifikasi penyempurnaan presisi logo berbasis `docs/brand/logo-mockup.jpg`, varian latar gelap `#0A2A35`, dan spesifikasi favicon.
  - Skill dipakai: `mohef-skills`, `ui-ux-pro-max-skill` (`ui-ux-pro-max`, `design-system`), `modern-web-guidance`.
  - Output: `docs/DESIGN_DIRECTION.md` (Bagian 0–4).
- **Langkah 2 — Spacing, Ritme Layout, Pola Komponen, dan Contoh Tampilan Desktop & Mobile (Selesai):**
  - Mengunci skala spacing grid 4px (`rem`), lebar wadah (`72rem` / `46rem`), panjang baris (`56ch–62ch`), *nested radii*, garis pemisah tipis, disiplin ikon SVG, dan aturan gerak `MOTION 1`.
  - Mengunci distribusi latar Beranda (`#FFFFFF` + `#F5F8FA` untuk Bukti 5 Segmen + `#0A2A35` untuk Penutup CTA & Footer) serta spesifikasi komponen seluruh rute PRD (`/`, `/solusi`, `/solusi/*`, `/katalog`, `/tentang`, `/kontak`, `404`), termasuk prinsip perawatan data terpisah dari layout.
  - Menyusun contoh tampilan halaman utama Desktop (`1280px–1440px`) dan Mobile (`360px–390px`).
  - Skill dipakai: `mohef-skills`, `ui-ux-pro-max-skill` (`ui-ux-pro-max`), `modern-web-guidance` (`css-layout`, `responsive-design`, `navbar`, `navigation-drawer`).
  - Output: `docs/DESIGN_DIRECTION.md` (Bagian 5–7).
- **Langkah 3 — Kriteria Mobile-First yang Dapat Diuji & Finalisasi Checklist Penerimaan (Selesai):**
  - Menetapkan matriks uji 6 viewport (`320px`, `360px`, `390px`, `768px`, `1024px`, `1440px`), kriteria objektif nol *horizontal scroll*, target sentuh >= `44x44px` dengan jarak >= `8px`, zoom 200%, OS text scale, WCAG 1.4.12 text spacing, alur `<dialog>` menu mobile, verifikasi 3 konteks pesan awal WhatsApp `082336744354`, kriteria performa jaringan seluler, dan Checklist Penerimaan Final.
  - Memperbarui status `docs/DESIGN_DIRECTION.md` menjadi Final / Terkunci (v1) tanpa memilih tech stack.
  - Skill dipakai: `mohef-skills`, `ui-ux-pro-max-skill` (`ui-ux-pro-max`), `modern-web-guidance` (`accessibility`, `performance`).
  - Output: `docs/DESIGN_DIRECTION.md` (Bagian 0, Bagian 8, dan status Final).

## Rencana Tahap Berikutnya (Di Luar Sesi Design Direction Ini)
1. **Keputusan Tech Stack & Hosting:** Memutuskan *tech stack* statis dan rencana hosting (misal mengevaluasi rekomendasi Astro + Cloudflare) sesudah `docs/DESIGN_DIRECTION.md` disetujui final oleh pemilik.
2. **Finalisasi Materi Pra-Implementasi:** Menerima daftar contoh item final indeks `/katalog`, konfirmasi status izin nama mitra 3D, dan konfirmasi domain final (menjelang rilis).
3. **Produksi Aset Logo & Implementasi v1:** Menyempurnakan berkas vektor SVG logo + varian gelap `#0A2A35` + favicon sesuai Bagian 4 `docs/DESIGN_DIRECTION.md`, lalu membangun seluruh rute PRD v1 dengan `README.md` perawatan/deploy/rollback.
