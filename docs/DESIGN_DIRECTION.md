# Design Direction — Web Company Profile B2B Mohef Tech (v1)

**Status Dokumen:** Final / Terkunci (v1) — Siap untuk Keputusan Tech Stack  
**Sumber Kebenaran Utama:** Keputusan Pemilik (Mohammed), [docs/PRD-v1.md](./PRD-v1.md), [docs/brand/logo-mockup.jpg](./brand/logo-mockup.jpg), dan [docs/brand/mokap_logo.txt](./brand/mokap_logo.txt) *(hanya token warna dan jenis font; templat invoice diabaikan)*  
**Batasan Ruang Lingkup:** Dokumen ini tidak memilih atau mengunci *tech stack*. Token, palet, tipografi, dan kesan web lama (`company-moheftech`) ditinggalkan sepenuhnya.

---

## 0. Hierarki Sumber Kebenaran & Jejak Skill

### Hierarki Acuan
1. **Keputusan Mohammed & Dokumen Resmi Mohef Tech (`docs/PRD-v1.md`, `docs/brand/`):** Menang mutlak atas seluruh acuan lain.
2. **Elevo Foundry:** Acuan pola penyajian dan ritme narasi (posisi singkat, bidang kerja sebagai pintu pilih, bukti secukupnya, proses satu perjalanan, penutup dan satu CTA utama). Tidak menyalin model bisnis, copy, identitas visual, maupun aset.
3. **aura.build:** Acuan kelapangan ruang, jarak antar-section, skala proporsi, dan lebar baca. Tidak menyalin template, warna, atau aset.
4. **21st.dev:** Acuan pola interaksi komponen ringan seperlunya (dibangun ulang ringan sesuai kebutuhan Mohef Tech).

### Jejak Skill yang Dipakai
- **Langkah 1 (Karakter, Palet Warna, Tipografi, Spesifikasi Logo):**
  - `mohef-skills` (`.agents/skills/mohef-skills/SKILL.md`): perumusan *Direction & 3 Dials*, disiplin warna anti-slop, penjagaan aset merek eksisting, dan verifikasi kontras WCAG AA.
  - `ui-ux-pro-max-skill` (`ui-ux-pro-max` + `design-system`): struktur token 3 lapis (*primitive -> semantic -> component*) dan validasi pola editorial B2B.
  - `modern-web-guidance` (`.agents/skills/modern-web-guidance/SKILL.md`): panduan `color`, `typography`, `respect-os-text-scale`, `fluid-scaling`, `improve-text-layout-and-legibility`, dan `visually-stable-font-fallbacks`.
  - `context7`: belum dipanggil pada Langkah 1 karena tidak ada pemilihan atau penulisan kode library.
- **Langkah 2 (Spacing, Ritme Layout, Pola Komponen, dan Contoh Tampilan):**
  - `mohef-skills` (`.agents/skills/mohef-skills/SKILL.md`): grid spacing 4px, disiplin ikon SVG bebas emoji, ritme `RHYTHM 2` non-kartu, *nested radii*, dan gerak `MOTION 1`.
  - `ui-ux-pro-max-skill` (`ui-ux-pro-max`): pencarian domain `landing` (pola `minimal-single-column`), `ux` (`Keyboard Navigation`, `Sticky Navigation`, `Focus Appearance`, `Modal Dialog Focus`), dan `icons` (ikon garis outline dengan `aria-hidden` bila dekoratif).
  - `modern-web-guidance` (`.agents/skills/modern-web-guidance/SKILL.md`): panduan `css-layout`, `responsive-design`, `navbar`, dan `navigation-drawer`.
  - `context7`: belum dipanggil pada Langkah 2 karena tech stack belum diputuskan.
- **Langkah 3 (Kriteria Mobile-First yang Dapat Diuji & Checklist Penerimaan Final):**
  - `mohef-skills` (`.agents/skills/mohef-skills/SKILL.md`): *Hard Gates* aksesibilitas, *mobile reflow*, target sentuh minimum 44px, larangan klaim/angka fiktif, dan *Delivery Gate*.
  - `ui-ux-pro-max-skill` (`ui-ux-pro-max`): pencarian domain `ux` (`Touch Target Size`, `Touch Spacing`, `Viewport Meta`, `Viewport Units`, `Touch Friendly`).
  - `modern-web-guidance` (`.agents/skills/modern-web-guidance/SKILL.md`): panduan `accessibility` (landmark, heading, skip link, fokus `:focus-visible`, WCAG 2.5.8 target size & `@media (pointer: coarse)`) dan `performance` (CRP, larangan `@import` CSS, statis tanpa loader JS Hero, stabilitas dimensi/CLS).
  - `context7`: tidak dipanggil pada seluruh sesi penyusunan `DESIGN_DIRECTION.md` karena keputusan *tech stack* dan inisialisasi library dilakukan setelah dokumen ini terkunci.

---

## 1. Arah Karakter & Design Read

- **Product:** Wajah resmi B2B Mohef Tech di Mojokerto yang menyajikan tiga kelompok solusi sejajar (IT Terurus, Software & AI, Infrastruktur & Perangkat) menuju satu tindakan utama, yaitu Konsultasi Gratis lewat WhatsApp.
- **Character:** Lugas, presisi, berwibawa.
- **World:** Dokumen proposal teknis dan ruang rapat rekayasa berlatar putih jernih dengan aksen biru teknik (`#0056D2`) dan blok kontras biru tua institusional (`#0A2A35`).
- **Moments:** (1) Pernyataan posisi utama pada Hero yang langsung bermuara ke satu tombol Konsultasi Gratis beraksen Biru Mohef, dan (2) section gelap berlatar Biru Tua Mohef `#0A2A35` yang memberi jeda visual kuat tanpa bergantung pada dekorasi atau tumpukan kartu.
- **Signature:** Geometri tegas dari logomark Mohef, peralihan kontras bersih antara permukaan terang `#FFFFFF` dan band gelap `#0A2A35`, serta penomoran `01`, `02`, `03` berformat `tabular-nums` yang dipakai eksklusif pada tiga kelompok solusi.
- **Design Read:** `Reading this as: B2B IT solution company profile for institutional decision-makers and business owners in Mojokerto, style editorial light-dominant with #0A2A35 dark contrast sections, dial ENERGY 1 / RHYTHM 2 / MOTION 1.`

### Kunci Dials
| Dial | Nilai | Arti Operasional |
| :--- | :---: | :--- |
| **ENERGY** | `1` | Tenang, fokus baca, tanpa elemen mencolok yang bersaing dengan pesan dan CTA. |
| **RHYTHM** | `2` | Variasi ritme antar-section seimbang (perpaduan latar terang dominan, band gelap `#0A2A35`, daftar bergaris pemisah, dan blok teks lapang; bukan tumpukan kartu seragam). |
| **MOTION** | `1` | Hanya umpan balik interaksi hover, fokus, dan tekan (`120ms–180ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) pada properti `color`, `background-color`, `border-color`, `opacity`, dan `transform`. Menghormati `prefers-reduced-motion: reduce`. |

---

## 2. Sistem Warna & Token Semantik

Mode visual adalah **latar terang dominan (`#FFFFFF`) dipadukan dengan section gelap Biru Tua Mohef (`#0A2A35`)** sesuai identitas resmi, bukan tema terang penuh tanpa kontras dan bukan tema gelap menyeluruh.

### 2.1 Lapisan Primitive (5 Warna Identitas Terkunci + Turunan Fungsional)

| Token Primitive | Kode Hex | Asal & Peran Dasar |
| :--- | :--- | :--- |
| `--brand-blue-600` | `#0056D2` | **Biru Mohef** (terkunci dari `mokap_logo.txt`): aksen utama, CTA di latar terang, tautan, highlight aktif, bilah kiri logo di latar terang. |
| `--brand-blue-700` | `#0044A8` | Turunan hover/aktif lebih gelap dari Biru Mohef untuk tombol dan tautan di latar terang. |
| `--brand-blue-300` | `#63A4FF` | Turunan cerah dari hue Biru Mohef khusus untuk tautan/highlight teks dan bilah kiri logo di atas latar gelap `#0A2A35` agar lulus WCAG AA. |
| `--brand-navy-900` | `#0A2A35` | **Biru Tua Mohef** (terkunci dari `mokap_logo.txt`): latar section gelap kontras, sudut kanan & wordmark logo di latar terang, teks tombol putih di latar gelap. |
| `--brand-navy-800` | `#103745` | Permukaan angkat halus di dalam section gelap `#0A2A35` (dipakai hemat bila diperlukan pemisahan blok). |
| `--neutral-900` | `#1F1F1F` | **Hitam Elegan** (terkunci dari `mokap_logo.txt`): teks utama judul dan paragraf di latar terang. |
| `--neutral-600` | `#555555` | **Abu Tua** (terkunci dari `mokap_logo.txt`): teks sekunder, keterangan, dan catatan kecil di latar terang. |
| `--neutral-0` | `#FFFFFF` | **Putih** (terkunci dari `mokap_logo.txt`): latar halaman utama terang, teks di atas `#0A2A35` dan `#0056D2`, latar tombol CTA di section gelap. |
| `--neutral-50` | `#F5F8FA` | Permukaan terang bertinta dingin sangat tipis (turunan `#0A2A35`) untuk jeda latar atau baris sorotan halus. |
| `--neutral-100` | `#EBF2F7` | Keadaan hover halus untuk permukaan terang dan tombol CTA putih di atas section gelap. |
| `--line-light-subtle` | `#E2E8EC` | Garis pemisah (*hairline*) 1px di latar terang. |
| `--line-light-control` | `#7A868E` | Batas kontrol interaktif non-teks di latar terang (WCAG 1.4.11). |
| `--line-dark-subtle` | `#254652` | Garis pemisah (*hairline*) 1px di dalam section gelap `#0A2A35`. |
| `--line-dark-control` | `#6D8F9C` | Batas kontrol interaktif non-teks di dalam section gelap `#0A2A35` (WCAG 1.4.11). |
| `--ink-dark-secondary` | `#C8D7DD` | Teks sekunder di atas section gelap `#0A2A35`. |
| `--ink-dark-muted` | `#9AB4BF` | Teks metadata/catatan kaki di atas section gelap `#0A2A35`. |

### 2.2 Lapisan Semantic & Verifikasi Kontras WCAG AA

Seluruh pasangan teks dan batas kontrol diverifikasi secara matematis terhadap WCAG 1.4.3 (teks normal >= `4.5:1`, teks besar >= `3.0:1`) dan WCAG 1.4.11 (komponen UI & fokus >= `3.0:1`):

| Konteks Permukaan | Token Semantic | Warna Teks / Elemen | Warna Latar | Rasio Kontras | Status WCAG |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **Latar Terang** | `--text-primary` | `#1F1F1F` | `#FFFFFF` | `16.48:1` | Lulus AAA |
| **Latar Terang** | `--text-secondary` | `#555555` | `#FFFFFF` | `7.46:1` | Lulus AAA |
| **Latar Terang (Tint)** | `--text-primary` | `#1F1F1F` | `#F5F8FA` | `15.45:1` | Lulus AAA |
| **Latar Terang (Tint)** | `--text-secondary` | `#555555` | `#F5F8FA` | `6.99:1` | Lulus AA |
| **Latar Terang** | `--link-default` / `--accent` | `#0056D2` | `#FFFFFF` | `6.44:1` | Lulus AA |
| **Latar Terang (Tint)** | `--link-default` / `--accent` | `#0056D2` | `#F5F8FA` | `6.04:1` | Lulus AA |
| **CTA di Latar Terang** | `--cta-bg` / `--cta-fg` | `#FFFFFF` | `#0056D2` | `6.44:1` | Lulus AA |
| **CTA di Latar Terang (Hover)** | `--cta-bg-hover` / `--cta-fg` | `#FFFFFF` | `#0044A8` | `8.78:1` | Lulus AAA |
| **Kontrol UI Latar Terang** | `--border-control` | `#7A868E` | `#FFFFFF` | `3.73:1` | Lulus AA (UI) |
| **Fokus Latar Terang** | `--focus-ring-light` | `#0056D2` | `#FFFFFF` | `6.44:1` | Lulus AA (UI) |
| **Section Gelap** | `--text-on-dark-primary` | `#FFFFFF` | `#0A2A35` | `15.05:1` | Lulus AAA |
| **Section Gelap** | `--text-on-dark-secondary` | `#C8D7DD` | `#0A2A35` | `10.19:1` | Lulus AAA |
| **Section Gelap** | `--text-on-dark-muted` | `#9AB4BF` | `#0A2A35` | `6.92:1` | Lulus AA |
| **Section Gelap (Raised)** | `--text-on-dark-primary` | `#FFFFFF` | `#103745` | `12.69:1` | Lulus AAA |
| **Section Gelap (Raised)** | `--text-on-dark-secondary` | `#C8D7DD` | `#103745` | `8.60:1` | Lulus AAA |
| **Aksen/Tautan di Gelap** | `--accent-on-dark` | `#63A4FF` | `#0A2A35` | `5.94:1` | Lulus AA |
| **Aksen/Tautan di Gelap (Raised)** | `--accent-on-dark` | `#63A4FF` | `#103745` | `5.01:1` | Lulus AA |
| **CTA di Section Gelap** | `--cta-dark-bg` / `--cta-dark-fg` | `#0A2A35` | `#FFFFFF` | `15.05:1` | Lulus AAA |
| **CTA di Section Gelap (Hover)** | `--cta-dark-hover` / `--cta-dark-fg` | `#0A2A35` | `#EBF2F7` | `13.31:1` | Lulus AAA |
| **Kontrol UI Section Gelap** | `--border-dark-control` | `#6D8F9C` | `#0A2A35` | `4.34:1` | Lulus AA (UI) |
| **Fokus Section Gelap** | `--focus-ring-dark` | `#FFFFFF` | `#0A2A35` | `15.05:1` | Lulus AA (UI) |

### 2.3 Aturan Pemakaian & Larangan Warna
1. **Larangan `#0056D2` langsung di atas `#0A2A35`:** Rasio kontras `#0056D2` terhadap `#0A2A35` hanya `2.34:1` (gagal WCAG AA). Di dalam section gelap `#0A2A35`, tombol CTA utama **Konsultasi Gratis** wajib menggunakan latar `#FFFFFF` berteks `#0A2A35`, sedangkan tautan teks dan bilah kiri logo menggunakan `--accent-on-dark` (`#63A4FF`).
2. **Satu Aksen Sengaja:** Biru Mohef `#0056D2` hanya dipakai untuk CTA utama, tautan interaktif, penanda fokus/aktif, dan nomor penanda kelompok solusi (`01`, `02`, `03`). Dilarang menghias seluruh halaman dengan latar blok biru atau hijau neon WhatsApp.
3. **Bebas Efek AI:** Dilarang menggunakan gradien latar, gradien teks, *radial glow*, *neon border*, atau *glassmorphism*.
4. **Kemandirian Non-Warna & Forced Colors:** Status atau tautan tidak boleh hanya mengandalkan warna (tautan inline memiliki garis bawah jelas saat diam atau hover + penanda ikon arah bila relevan). Stylesheet wajib menyertakan dukungan `@media (forced-colors: active)` dengan *system color keywords* (`Canvas`, `CanvasText`, `LinkText`, `ButtonText`, `Highlight`) dan tidak mengandalkan `box-shadow` sebagai satu-satunya pemisah atau batas tombol.
5. **Pencampuran Warna Dinamis:** Prioritaskan token statis pada tabel di atas. Bila di tahap implementasi dibutuhkan pencampuran dinamis dengan `color-mix()`, gunakan ruang warna `in oklab` (bukan `in oklch` saat mencampur dengan netral untuk menghindari bug chroma rendah di Chromium).

---

## 3. Sistem Tipografi

### 3.1 Keluarga Huruf & Bobot
- **Keluarga Font Tunggal:** **Poppins** saja (`'Poppins', system-ui, -apple-system, 'Segoe UI', sans-serif`). Tidak menambah font kedua (tanpa serif dan tanpa monospace terpisah).
- **Bobot yang Diizinkan:**
  - `700` (**Bold**): khusus judul (`H1`, `H2`) sesuai identitas pada `docs/brand/mokap_logo.txt`.
  - `600` (**SemiBold**): subjudul (`H3`), teks tombol CTA **Konsultasi Gratis**, penomoran kelompok solusi (`01`, `02`, `03`), dan penekanan penting.
  - `500` (**Medium**): tautan navigasi, label kelompok/segmen, dan tautan aksi inline.
  - `400` (**Regular**): paragraf utama, penjelasan solusi, daftar isi, dan catatan kaki.
- **Bobot yang Dilarang:** `300` (terlalu tipis di layar ponsel), `800`, dan `900`.

### 3.2 Skala Tipografi & Hierarki

Seluruh ukuran menggunakan unit relatif `rem` dan `clamp()` berbasis komponen `rem + vw` agar merespons pengaturan skala teks sistem operasi dan zoom browser hingga 200% (rasio ukuran maksimum terhadap minimum dijaga <= `2.5x`, sesuai WCAG 1.4.4).

| Peran Tipografi | Ukuran Responsif (`rem` / perkiraan `px`) | Rasio Max/Min | Bobot | Line-Height (Unitless) | Letter-Spacing | Aturan Pembungkusan & Lebar |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **H1 — Hero Beranda** | `clamp(2rem, 1.4rem + 2.4vw, 3.5rem)` *(32px–56px)* | `1.75x` | `700` | `1.15` | `-0.02em` | `text-wrap: balance`; maks ~18ch–24ch |
| **H1 — Sub-halaman** | `clamp(1.75rem, 1.35rem + 1.6vw, 2.75rem)` *(28px–44px)* | `1.57x` | `700` | `1.20` | `-0.015em` | `text-wrap: balance` |
| **H2 — Judul Manfaat Section** | `clamp(1.5rem, 1.25rem + 1vw, 2.25rem)` *(24px–36px)* | `1.50x` | `700` | `1.25` | `-0.01em` | `text-wrap: balance` |
| **H3 — Judul Solusi / Tahap Proses** | `clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)` *(18px–22px)* | `1.22x` | `600` | `1.35` | `0` | `text-wrap: balance` |
| **Lead — Pengantar Hero / Section** | `clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)` *(17px–20px)* | `1.18x` | `400` | `1.60` | `0` | `text-wrap: pretty`; `max-width: 56ch` |
| **Body — Isi Utama** | `1rem` *(16px)* | `1.00x` | `400` | `1.65` | `0` | `text-wrap: pretty`; `max-width: 62ch` |
| **UI — Navigasi & Tombol CTA** | `0.9375rem` – `1rem` *(15px–16px)* | `1.07x` | `500` / `600` | `1.25` | `0` | Tanpa `letter-spacing` negatif; `min-block-size` mengikuti target sentuh |
| **Nomor Solusi (`01`, `02`, `03`)** | `0.875rem` *(14px)* | `1.00x` | `600` | `1.20` | `0.04em` | `font-variant-numeric: tabular-nums`; khusus 3 kelompok solusi |
| **Meta / Catatan Kaki** | `0.875rem` *(14px; min mutlak `0.8125rem`/13px)* | `1.00x` | `400` / `500` | `1.50` | `0` | Tidak pernah di bawah `12px` |

### 3.3 Aturan Kebersihan & Standar Web Modern untuk Tipografi
1. **Hormati Skala Teks OS:** Dokumen HTML wajib menyertakan `<meta name="text-scale" content="scale">` dan **dilarang** menimpa `font-size` pada `html` atau `:root`.
2. **Stabilitas Fallback (Anti-CLS):** Gunakan `font-size-adjust: from-font` pada tumpukan Poppins agar peralihan dari font sistem ke Poppins tidak menggeser tinggi baris secara drastis.
3. **Target Pembungkusan Selektif:** Terapkan `text-wrap: balance` hanya pada heading pendek (`h1`, `h2`, `h3`) yang tidak berada di dalam kotak tertutup berlatar, dan `text-wrap: pretty` hanya pada `<p>` dan `<li>`. Jangan pernah menerapkan pada selektor universal `*`.
4. **Ketinggian Kontainer Fleksibel:** Dilarang memasang `height` atau `block-size` tetap pada tombol, label, atau blok teks; gunakan `min-block-size` dan padding relatif agar aman pada WCAG 1.4.12 (*Text Spacing*) dan zoom 200%.
5. **Gaya Penulisan Teks UI:**
   - Gunakan *sentence case* untuk seluruh judul, label, dan tombol (tanpa `ALL CAPS` berjarak lebar).
   - Gunakan `text-align: start` (hindari `justify`) dan `overflow-wrap: break-word` agar kata panjang atau tautan tidak memicu *horizontal scroll* di ponsel.
   - Dilarang menggunakan *em-dash* (`—`) atau *en-dash* (`–`) di dalam copy antarmuka publik; gunakan koma, titik, titik dua, atau tanda kurung.
   - Penomoran `01`, `02`, `03` hanya muncul pada 3 kelompok solusi (sesuai `docs/PRD-v1.md`), tidak diulang pada Bukti Segmen atau Proses Kerja.

---

## 4. Spesifikasi Penyempurnaan Logo & Favicon

Acuan dasar adalah [docs/brand/logo-mockup.jpg](./brand/logo-mockup.jpg): logomark geometris berupa **dua bilah miring kiri berwarna Biru Mohef (`#0056D2`)** yang berpasangan dengan **satu bentuk sudut panah/chevron kanan berwarna Biru Tua Mohef (`#0A2A35`)**, dipadukan dengan wordmark berkarakter Poppins Bold.

### 4.1 Batas Penyempurnaan (Tanpa Membuat Logo Baru)
- **Dipertahankan utuh:** Siluet dasar dua bilah miring + sudut kanan serta identitas dua warna `#0056D2` dan `#0A2A35`.
- **Disempurnakan saat pembuatan aset vektor SVG di tahap implementasi:**
  1. **Presisi Geometri:** Sudut kemiringan sisi sejajar pada dua bilah biru disamakan persis; jari-jari pembulatan sudut (*corner radius*) diseragamkan pada skala kelipatan tetap; lebar celah (*negative space*) vertikal dan diagonal antar-bidang dibuat konsisten agar tidak menutup/melebur pada ukuran kecil.
  2. **Keseimbangan Optik:** Titik berat logomark disejajarkan dengan *cap-height* dan *baseline* wordmark pada varian horizontal agar rapi di *header* mobile dan desktop.
  3. **Bebas Kesan Web Lama:** Tidak menambahkan efek bayangan, *glow*, bingkai kotak, atau gradien pada logo.

### 4.2 Varian Penggunaan & Ruang Bebas
| Varian | Warna Bilah Kiri | Warna Sudut Kanan & Wordmark | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Utama (Latar Terang)** | `#0056D2` | `#0A2A35` | Header utama, halaman berlatar `#FFFFFF` atau `#F5F8FA`. |
| **Inversi (Latar Gelap `#0A2A35`)** | `#63A4FF` *(5.94:1)* | `#FFFFFF` *(15.05:1)* | Footer atau section berlatar `#0A2A35`. |
| **Monokrom Gelap / Terang** | `#0A2A35` / `#FFFFFF` | `#0A2A35` / `#FFFFFF` | Cadangan khusus cetakan satu warna atau ukuran mikro di bawah `20px`. |

- **Susunan Lockup:**
  - **Horizontal (Utama untuk Web):** Logomark di kiri + wordmark di kanan; menjaga tinggi header tetap ringkas di layar mobile. *(Penulisan teks wordmark di header, `Mohef` atau `Mohef Tech`, dikunci pada diskusi Navigasi Langkah 2.)*
  - **Vertikal / Stacked (Sesuai Mokup):** Dipakai hanya bila diperlukan pada gambar pratinjau tautan (Open Graph) atau aset dokumen identitas, bukan di header web.
- **Ruang Bebas (*Clear Space*):** Minimum `0.5x` tinggi logomark di keempat sisi.
- **Ukuran Minimum di Web:** Tinggi logomark minimum `24px` di mobile dan `28px–32px` di desktop.

### 4.3 Spesifikasi Favicon & Ikon Peramban
- **Bentuk:** Hanya menggunakan **logomark** (tanpa wordmark teks) agar terbaca jelas pada ukuran `16x16` hingga `32x32`.
- **Margin Aman:** Padding ~`12%–15%` di sekeliling logomark dalam kanvas persegi `1:1` (`viewBox="0 0 64 64"`).
- **Paket Berkas saat Implementasi:**
  - `favicon.svg`: vektor adaptif memakai `@media (prefers-color-scheme: dark)` (latar transparan; bilah `#0056D2` + sudut `#0A2A35` pada tab terang, dan bilah `#63A4FF` + sudut `#FFFFFF` pada tab gelap).
  - `favicon.ico` (`32x32`): cadangan browser lama pada latar transparan atau persegi terang.
  - `apple-touch-icon.png` (`180x180`): logomark varian terang di atas latar penuh `#FFFFFF` (atau varian inversi di atas `#0A2A35` — dikunci di Langkah 2 bersamaan dengan distribusi warna gelap).

---

## 5. Jarak (Spacing), Lebar Konten, Radius, Garis Pemisah, Ikon, dan Gerak

### 5.1 Skala Spacing (Grid Dasar 4px / `0.25rem`)

Seluruh margin, padding, dan `gap` menggunakan kelipatan `4px` dalam satuan relatif `rem` agar ikut bernapas saat skala teks berubah. Jarak di dalam satu kelompok elemen wajib lebih kecil daripada jarak antar-kelompok.

| Token Spacing | Nilai (`rem` / `px`) | Penggunaan Baku |
| :--- | :--- | :--- |
| `--space-1` | `0.25rem` (`4px`) | Celah mikro ikon-label atau perataan halus. |
| `--space-2` | `0.5rem` (`8px`) | Jarak antar-elemen kecil dalam satu baris, batas aman antar-target sentuh. |
| `--space-3` | `0.75rem` (`12px`) | Padding vertikal tombol kompak, jarak judul kecil ke keterangan. |
| `--space-4` | `1rem` (`16px`) | Jarak antar-paragraf, celah dasar grid mobile. |
| `--space-6` | `1.5rem` (`24px`) | Padding internal baris solusi/katalog di mobile, jarak sub-blok. |
| `--space-8` | `2rem` (`32px`) | Jarak kepala section ke isi konten, jarak antar-kolom desktop. |
| `--space-12` | `3rem` (`48px`) | Padding blok sorotan atau batas antar sub-bagian besar. |
| `--space-16` | `4rem` (`64px`) | Padding vertikal minimum section pada layar mobile. |
| `--space-20` | `5rem` (`80px`) | Padding vertikal standar section pada layar tablet. |
| `--space-24` | `6rem` (`96px`) | Padding vertikal standar section pada desktop (`clamp(4rem, 3rem + 4vw, 6.5rem)`). |

### 5.2 Lebar Konten, Gutter, dan Mekanika Viewport
- **Lebar Maksimum Wadah Utama (`--container-max`):** `72rem` (`1152px`), cukup lega untuk ritme editorial tanpa membuat baris terlalu lebar di monitor besar.
- **Lebar Wadah Baca Fokus (`--container-prose`):** `46rem` (`736px`), dipakai untuk halaman berbasis teks seperti `/tentang`, `/kontak`, pengantar detail `/solusi/*`, dan `404`.
- **Panjang Baris Paragraf:** Maksimum `56ch`–`62ch` (di bawah batas keterbacaan 80 karakter).
- **Gutter Tepi Horizontal:** `clamp(1.25rem, 4vw, 3rem)` (`20px` di ponsel kecil hingga `48px` di desktop) menggunakan properti logis `padding-inline`.
- **Aturan Viewport Modern:** Gunakan `inline-size: 100%` (dilarang `100vw` karena mengabaikan lebar scrollbar dan memicu geser menyamping). Hindari tinggi kaku `100vh` pada Hero atau section; biarkan tinggi ditentukan oleh isi + padding vertikal, dan gunakan `svh`/`dvh` hanya untuk panel navigasi penuh bila dibutuhkan.
- **Kompensasi Header Sticky:** Gunakan `scroll-padding-top` pada dokumen (dan `scroll-margin-top` pada jangkar kelompok `/katalog`) sebesar tinggi header ditambah `1.5rem` agar judul sasaran tidak pernah tertutup header.

### 5.3 Radius Bersarang (*Nested Radii*) & Garis Pemisah
- **Radius Terkendali (bukan serba kapsul/pill):**
  - Penanda/tag datar (misal penanda kelompok aktif): `4px` (`0.25rem`).
  - Tombol CTA utama & kontrol navigasi loncat: `8px` (`0.5rem`).
  - Panel dialog menu mobile, blok pembanding batas `01 vs 03`, atau kotak info ringan: `12px` (`0.75rem`); elemen di dalamnya mengikuti `inner = outer - padding` (minimum `4px`).
- **Garis Pemisah (*Hairlines*) sebagai Tulang Struktur:**
  - Latar terang: `1px solid #E2E8EC` (`--line-light-subtle`) untuk memisahkan baris solusi, daftar katalog, dan batas header.
  - Section gelap `#0A2A35`: `1px solid #254652` (`--line-dark-subtle`) untuk memisahkan area Penutup CTA dari Footer dan antar-kolom footer.
  - Tanpa `box-shadow` berat pada daftar konten. Bayangan halus netral hanya boleh muncul pada permukaan melayang (seperti panel popover/drawer menu mobile).

### 5.4 Disiplin Ikon & Gerak (`MOTION 1`)
- **Ikon:** Satu set ikon garis SVG minimalis (`16px`–`18px`, ketebalan garis `1.5px`, `stroke="currentColor"`, kotak ikon tetap, `display: block`) hanya untuk kebutuhan fungsional: panah arah tautan (`arrow-right` / `arrow-up-right`), ikon menu (`menu`), ikon tutup (`close`), dan ikon obrolan/tautan eksternal pada CTA bila relevan. **Larangan mutlak:** nol emoji di seluruh antarmuka, nol ikon dekoratif klise AI (roket, kilat, robot, kilau/sparkle). Ikon di samping teks wajib diberi `aria-hidden="true"`.
- **Gerak (`MOTION 1`):**
  - Hanya transisi umpan balik interaksi (`hover`, `focus-visible`, `active`) berdurasi `150ms` dengan kurva tunggal `cubic-bezier(0.22, 1, 0.36, 1)`.
  - Properti yang boleh dianimasikan: `color`, `background-color`, `border-color`, `opacity`, dan `transform` (misal pergeseran mikro `2px` pada ikon panah saat tautan di-hover).
  - **Dilarang:** `transition: all`, animasi properti layout (`width`/`height`), efek `hover:scale` pada blok/baris, parallax berat, atau animasi berulang (`animate-pulse`).
  - Seluruh transisi dan `scroll-behavior: smooth` dinonaktifkan saat `@media (prefers-reduced-motion: reduce)` aktif.

---

## 6. Ritme Layout, Distribusi Section Terang vs `#0A2A35`, & Pola Komponen

Struktur halaman mengunci urutan [docs/PRD-v1.md](./PRD-v1.md) dengan ritme editorial adaptasi Elevo Foundry (satu pesan utama per section, ruang napas lega) dan kelapangan proporsi acuan aura.build. Seluruh pola interaksi komponen (acuan 21st.dev) dibangun ulang ringan memakai HTML/CSS standar tanpa dependensi UI berat.

### 6.1 Distribusi Warna Latar Beranda (`/`)

| Urutan PRD | Section | Latar | Alasan Ritme |
| :---: | :--- | :--- | :--- |
| Global | **Header (Navigasi)** | `#FFFFFF` + garis bawah `#E2E8EC` | Ringkas, kontras tinggi, tidak mendominasi pandangan pertama di mobile. |
| 1 | **Hero (Posisi + 1 CTA)** | `#FFFFFF` | Lapang dan langsung ke inti; aksen Biru Mohef `#0056D2` fokus penuh pada tombol **Konsultasi Gratis**. |
| 2 | **Indeks 3 Solusi (1x)** | `#FFFFFF` (dipisah garis tipis `#E2E8EC`) | Fokus keterbacaan maksimum untuk 3 baris solusi sejajar dan batas `01 vs 03`. |
| 3 | **Bukti (5 Nama Segmen v1)** | `#F5F8FA` (tint halus) | Memberi jeda visual lembut untuk 5 nama segmen tanpa terasa terlalu berat sebelum ada kasus anonim di v2. |
| 4 | **Proses Kerja (3 Tahap)** | `#FFFFFF` | Mengembalikan kejelasan alur 3 tahap sebelum penutup. |
| 5 | **Penutup & CTA Utama** | **`#0A2A35` (Biru Tua Mohef)** | Jangkar visual gelap berwibawa sesuai identitas merek; tombol putih `#FFFFFF` berteks `#0A2A35` langsung menarik perhatian. |
| Global | **Footer** | **`#0A2A35`** (dipisah garis `#254652`) | Menyatu rapi dengan penutup gelap dan menjaga identitas `#0A2A35` konsisten di seluruh rute. |

### 6.2 Bentuk Tiap Komponen & Halaman (Seluruh Rute PRD v1)

#### A. Navigasi Global (`<header>`)
- **Susunan Desktop:** Satu baris horizontal `min-block-size: 72px`, `position: sticky; top: 0` (latar solid `#FFFFFF`, tanpa *glassmorphism* blur).
  - Kiri: Lockup logo horizontal varian terang (logomark + wordmark `Mohef` sesuai [logo-mockup.jpg](./brand/logo-mockup.jpg), dibungkus `<a href="/" aria-label="Mohef Tech — Beranda">`).
  - Tengah/Kanan: Satu `<nav aria-label="Navigasi utama">` berisi 4 tautan datar (`Solusi`, `Katalog`, `Tentang`, `Kontak`) dengan `aria-current="page"` pada halaman aktif (ditandai teks `#0056D2` bobot `600` + garis bawah tegas `2px`).
  - Ujung Kanan: 1 tombol CTA **Konsultasi Gratis** (`#0056D2`, teks `#FFFFFF`, radius `8px`).
- **Susunan Mobile:** Tinggi ringkas `min-block-size: 64px`. Kiri: Lockup logo horizontal (tinggi logomark `24px`). Kanan: Tombol **Menu** (`<button type="button">` dengan ikon garis + teks `Menu`, target sentuh >= `44x44px`, batas `#7A868E` / teks `#1F1F1F`).
  - **Panel Menu Mobile:** Menggunakan elemen native `<dialog>` dengan `.showModal()` (atau `popover="auto"` satu pohon `<nav>` sesuai panduan `modern-web-guidance` `navbar`/`navigation-drawer`), tanpa `role="menubar"`/`role="menu"`. Panel memuat tombol `Tutup` (`autofocus`), 4 tautan halaman (tinggi baris >= `48px` dengan garis pemisah tipis), dan 1 tombol penuh lebar **Konsultasi Gratis** (WhatsApp) di bawah daftar tautan. Mendukung tombol `Escape`, klik latar luar untuk menutup, dan mengembalikan fokus ke tombol `Menu` saat ditutup.
- **Skip Link:** Tautan tersembunyi `Lewati ke konten utama` yang muncul jelas saat fokus keyboard pertama (`Tab`).

#### B. Hero Beranda (`/`)
- **Layout:** Rata kiri (*left-aligned editorial*), 1 kolom terkendali (`max-width: 48rem`) dengan padding atas/bawah lega (`clamp(3.5rem, 2.5rem + 4vw, 6rem)`). Tanpa gambar stok generik, tanpa ilustrasi 3D, tanpa kartu layanan ganda, tanpa tombol kedua.
- **Isi Wajib (singkat & lugas):**
  1. Penanda konteks singkat di atas judul berupa teks polos `#555555` (`0.875rem`, tanpa bingkai kapsul *eyebrow pill*): wilayah & peran B2B (contoh pola: `Layanan IT B2B · Mojokerto`).
  2. `<h1>` satu kalimat posisi utama (maks 2–3 baris, Poppins Bold `700`, `#1F1F1F`).
  3. 1 paragraf pengantar singkat (`Lead`, maks 2–3 baris, `#555555`) yang menjelaskan nilai nyata tanpa mengulang daftar 3 kelompok solusi secara berlebihan.
  4. **1 CTA Utama:** Tombol **Konsultasi Gratis** (`#0056D2`, teks `#FFFFFF`, `min-block-size: 48px`, `padding-inline: 1.5rem`, radius `8px`) mengarah langsung ke WhatsApp `082336744354` dengan pesan awal kontekstual Beranda. Di mobile (`< 480px`), tombol dapat merentang lebar penuh atau `min-width: 100%` agar mudah dijangkau ibu jari.

#### C. Indeks 3 Solusi di Beranda (`/`) — Tampil 1x Saja
- **Kepala Section:** `<h2>` berupa kalimat manfaat singkat + 1 kalimat orientasi batas kerja (`01` merawat sistem berjalan, `03` pengadaan dan pemasangan).
- **Bentuk Komponen (Anti Tumpukan Kartu):** **3 baris editorial bergaris pemisah horizontal (`1px solid #E2E8EC` di atas tiap baris dan bawah baris terakhir)** — bukan 3 kotak kartu berkotak bayangan.
  - Di desktop (`>= 768px`), setiap baris memakai CSS Grid 3 kolom: `[Nomor 01/02/03 (4rem)] [Judul H3 + Ringkasan konkret + catatan batas singkat (1fr)] [Tautan detail "Lihat rincian ->" (auto)]`.
  - Di mobile (`< 768px`), setiap baris tersusun vertikal rapi: baris atas `[01] [Judul H3]`, tengah `[Ringkasan 1–2 kalimat konkret]`, bawah `[Tautan detail dengan area sentuh >= 44px]`.
  - Nomor `01`, `02`, `03` memakai Poppins `600`, `tabular-nums`, warna `#0056D2`. **Penomoran `01–03` hanya muncul di sini dan di `/solusi`.**
  - Urutan sejajar terkunci: `01` IT Terurus -> `02` Software & AI -> `03` Infrastruktur & Perangkat.

#### D. Bukti Kerja (Hanya Nama 5 Segmen di v1)
- **Latar:** `#F5F8FA` (jeda halus dari latar `#FFFFFF`).
- **Bentuk Komponen:** Kepala section (`<h2>` singkat mengenai jangkauan segmen B2B) + **daftar 5 segmen datar bergaris pemisah** (di desktop: 5 item dalam satu baris `flex-wrap: wrap` / grid ringan dengan pemisah vertikal tipis atau garis atas tipis; di mobile: daftar 2 kolom rapi atau daftar vertikal bergaris tipis tanpa kotak kartu berat).
- **Isi Terkunci v1:** Hanya menampilkan 5 nama segmen: **Pemerintahan**, **Pendidikan**, **Kesehatan**, **Kecantikan**, dan **UMKM/Startup**. Tanpa penomoran `01–05`, tanpa nama instansi, tanpa logo klien, tanpa angka, tanpa testimoni, tanpa kasus anonim.
- **Kesiapan Transisi v2:** Ruang di bawah daftar 5 segmen disiapkan secara arsitektural agar v2 kelak dapat menampung daftar baris kasus anonim nyata terverifikasi tanpa mengubah komponen 5 segmen di atasnya.

#### E. Proses Kerja (3 Tahap)
- **Latar:** `#FFFFFF`.
- **Kepala Section:** `<h2>` satu kalimat manfaat perjalanan kerja sama.
- **Bentuk Komponen (Tanpa Penomoran `01–03` & Tanpa Kartu Kotak):**
  - Di desktop (`>= 768px`): Grid 3 kolom horizontal (`repeat(3, 1fr)`, `gap: 2rem`), tiap kolom memiliki **garis atas tipis `2px solid #E2E8EC`** (tahap awal dapat beraksen garis kecil `#0056D2` sepanjang `2rem` sebagai penanda mulai alur), diikuti `<h3>` nama tahap dan 1–2 kalimat konkret.
  - Di mobile (`< 768px`): Alur vertikal dengan **garis vertikal tipis `1px solid #E2E8EC`** di sisi kiri dan titik penanda statis solid `#0056D2` (`8px`, tanpa animasi berkedip) di tiap tahap agar langsung terbaca sebagai satu perjalanan berurutan.
- **Urutan Tahap Terkunci PRD:** (1) **Konsultasi**, (2) **Survei dan Rancangan**, (3) **Pengerjaan dan Serah Terima** — tanpa memakai kode angka `01`, `02`, `03`.

#### F. Penutup & CTA Utama (Band Gelap `#0A2A35`)
- **Latar:** `#0A2A35` penuh lebar layar (*full-bleed*), isi tetap terkendali dalam `--container-max`.
- **Layout:** Di desktop, 2 kolom asimetris ringan (`[Pesan penutup + konteks wilayah Mojokerto (1fr)] [1 Tombol CTA Utama (auto)]`); di mobile, tersusun vertikal rata kiri dengan tombol penuh lebar.
- **Isi:** `<h2>` putih `#FFFFFF` satu kalimat ajakan konkret, 1 kalimat pendek `#C8D7DD` (menyebut wilayah layanan awal Mojokerto), dan **1 tombol CTA Konsultasi Gratis** (`#FFFFFF`, teks `#0A2A35`, hover `#EBF2F7`, `min-block-size: 48px`, radius `8px`) ke WhatsApp `082336744354`.

#### G. Footer Global (Menyatu pada `#0A2A35`)
- **Latar:** `#0A2A35`, dipisahkan dari band Penutup CTA oleh garis horizontal `1px solid #254652`.
- **Susunan Ringkas (bukan 4 kolom boilerplate generik):** Grid 3 bagian di desktop (`[Identitas + wilayah Mojokerto (1.4fr)] [Navigasi & 3 Kelompok Solusi (1fr + 1fr)]`), bertumpuk bersih 1 kolom di mobile:
  1. **Identitas:** Logo horizontal varian inversi (`#63A4FF` + `#FFFFFF`), 1 kalimat posisi B2B, dan teks wilayah `Wilayah layanan tahap awal: Mojokerto`.
  2. **Peta Situs:** `Beranda`, `Solusi`, `Katalog`, `Tentang`, `Kontak`.
  3. **Kelompok Solusi & Kontak:** Tautan ke `IT Terurus`, `Software & AI`, `Infrastruktur & Perangkat`, serta tautan teks tegas **Konsultasi Gratis (WhatsApp)** memakai warna `#63A4FF` bergaris bawah.
- **Baris Bawah:** Garis tipis `#254652` + nama `Mohef Tech` (tanpa status badan usaha PT/CV, tanpa tahun berdiri, tanpa alamat lengkap).

#### H. Halaman Pendukung (Sesuai Peta Situs PRD v1)
1. **`/solusi` (Indeks Solusi):**
   - Header halaman singkat (`#FFFFFF`), 3 kelompok solusi sejajar (`01`, `02`, `03`) bergaris pemisah horizontal lengkap dengan ringkasan konkret dan tautan ke masing-masing detail.
   - **Blok Garis Batas `01 vs 03`:** Panel terang `#F5F8FA` berbatas `1px solid #E2E8EC` (radius `12px`), 2 kolom berdampingan di desktop (1 kolom bertumpuk di mobile): kiri `01 IT Terurus` (merawat sistem berjalan), kanan `03 Infrastruktur & Perangkat` (pengadaan, pemasangan, penggantian paket besar).
   - Diakhiri band Penutup CTA `#0A2A35` + Footer.
2. **`/solusi/it-terurus`, `/solusi/software-ai`, `/solusi/infrastruktur-perangkat` (Detail Solusi):**
   - Wadah baca `--container-prose`, tautan kembali `<- Semua Solusi` (`/solusi`), kode nomor kelompok (`01`/`02`/`03`), `<h1>` judul manfaat, dan daftar cakupan konkret memakai baris teks/daftar bergaris tipis (bukan grid kartu).
   - **Blok Catatan Batas Wajib:**
     - Pada `/solusi/it-terurus`: blok terpisah berlatar `#F5F8FA` dengan garis aksen atas `#0A2A35` merinci batas tegas perangkat (tanpa janji SLA, tidak termasuk pembelian/penggantian perangkat, survei awal untuk perangkat berriwayat tidak jelas, penggantian satuan termasuk perawatan dengan biaya perangkat tanggungan klien, penggantian paket besar masuk grup `03`).
     - Pada `/solusi/infrastruktur-perangkat`: blok pemisahan batas `03 vs 01` + blok **Kolaborasi Ruang 3D** yang memisahkan tanggung jawab secara eksplisit (Mohef Tech: instalasi IT; mitra: desain ruang; teks wajib **"didukung mitra tata ruang"** tanpa nama mitra selama izin belum pasti).
   - Diakhiri band CTA `#0A2A35` dengan pesan awal otomatis WhatsApp yang menyebut nama kelompok solusi yang sedang dibaca.
3. **`/katalog` (Indeks Referensi Terpisah — v1 Indeks Saja):**
   - Terpisah penuh dari Beranda. Header halaman (`#FFFFFF`): `<h1>` singkat + 1 kalimat bahwa halaman ini adalah indeks referensi (tanpa harga/keranjang, rincian dibahas via WhatsApp).
   - **Navigasi Loncat Cepat 3 Kelompok:** Baris 3 tautan jangkar (`#it-terurus`, `#software-ai`, `#infrastruktur-perangkat`) yang membungkus alami (`flex-wrap: wrap`, `gap: 0.5rem`, target sentuh >= `44px`, latar `#F5F8FA` berbatas `#7A868E`, aktif `#0A2A35` teks `#FFFFFF`) — tanpa tab scroll menyamping yang terpotong di mobile.
   - **Daftar Indeks per Kelompok:** Setiap kelompok memiliki `<h2>` + daftar vertikal bergaris pemisah horizontal (`1px solid #E2E8EC`) berisi 4 field wajib PRD: nama contoh item (`Poppins 600`), 1 kalimat ringkasan konkret (`#555555`), dan 1 tautan aksi **Konsultasi Gratis** (`#0056D2`, mengarah ke WhatsApp dengan nama item pada pesan awal otomatis). Di mobile, seluruh baris mengalir vertikal murni tanpa *horizontal scroll*. *(Daftar contoh item final menunggu materi final pemilik sebelum implementasi.)*
4. **`/tentang` (Identitas Minimal & Aman):**
   - 1 kolom `--container-prose` berlatar `#FFFFFF`: `<h1>`, perkenalan singkat (nama Mohef Tech, berbasis di Mojokerto, penyedia layanan IT B2B), ringkasan cara kerja, dan daftar 5 segmen yang dilayani. Tanpa bentuk badan usaha (PT/CV), alamat lengkap, tahun berdiri, jumlah tim, atau foto stok tim. Diakhiri band CTA `#0A2A35`.
5. **`/kontak` (Pintu Konsultasi Paling Ringkas):**
   - 1 kolom `--container-prose` berlatar `#FFFFFF`: `<h1>`, informasi wilayah fokus tahap awal Mojokerto, daftar ringkas **3 hal yang disiapkan sebelum menghubungi** (`(1) masalahnya`, `(2) sistem atau perangkat yang sudah ada`, `(3) jumlah pengguna atau lokasi`), dan **1 tombol CTA Konsultasi Gratis** (`#0056D2`, teks `#FFFFFF`) ke WhatsApp `082336744354`. Tanpa Google Maps embed, tanpa formulir email, tanpa kotak kontak bertumpuk.
6. **Halaman `404`:**
   - 1 kolom ringkas berlatar `#FFFFFF`: pesan singkat bahwa halaman tidak ditemukan, tautan kembali ke Beranda (`/`), dan 1 tombol **Konsultasi Gratis** (WhatsApp).

### 6.3 Prinsip Perawatan Struktur Konten (Tanpa Mengunci Tech Stack)
- **Pemisahan Data dan Tata Letak:** Data 3 kelompok solusi, rincian batas layanan, indeks contoh item `/katalog`, dan daftar 5 segmen disimpan sebagai berkas data/Markdown terstruktur terpisah dari template tampilan — 100% statis saat dipublikasikan, tanpa ketergantungan database atau panel admin.
- **Sumber Tunggal Konfigurasi Bisnis:** Nomor WhatsApp resmi (`082336744354`), generator tautan `wa.me` + templat pesan awal otomatis (Beranda/Umum, per Kelompok Solusi, per Contoh Item `/katalog`), wilayah Mojokerto, dan placeholder domain dikelola pada satu berkas konfigurasi terpusat.

---

## 7. Contoh Tampilan Halaman Utama (Desktop & Mobile)

Diagram di bawah adalah patokan tata letak, proporsi, ritme ruang kosong, dan pergantian latar terang vs `#0A2A35` (bukan teks copy final pemasaran; seluruh copy aktual saat implementasi tetap patuh pada aturan anti-klise PRD v1).

### 7.1 Tampilan Desktop (`1280px–1440px`, Wadah Maks `1152px`)

```text
+------------------------------------------------------------------------------+
| HEADER [bg: #FFFFFF | border-b: #E2E8EC | min-height: 72px | sticky]         |
|  [Logomark] Mohef          Solusi   Katalog   Tentang   Kontak   [Konsultasi Gratis]
+------------------------------------------------------------------------------+
|                                                                              |
| HERO [bg: #FFFFFF | padding-block: 88px–96px]                                |
|   Layanan IT B2B · Mojokerto                                (#555555, 14px)  |
|                                                                              |
|   Satu kalimat posisi utama B2B Mohef Tech                  (Poppins Bold,   |
|   yang lugas, singkat, dan langsung dipahami.                56px, #1F1F1F)  |
|                                                                              |
|   Paragraf pendek maks 2 baris menjelaskan siapa yang       (18px–20px,      |
|   dibantu dan cakupan kerja nyata tanpa mengulang daftar.    #555555, <=56ch)|
|                                                                              |
|   [ Konsultasi Gratis -> ]   (bg: #0056D2 | text: #FFFFFF | 1 CTA tunggal)   |
|                                                                              |
+------------------------------------------------------------------------------+
| INDEKS 3 SOLUSI [bg: #FFFFFF | padding-block: 80px–96px]                     |
|   Judul manfaat: Pilih jalur solusi sesuai kebutuhan        (36px, #1F1F1F)  |
|   Catatan batas singkat 01 perawatan vs 03 pengadaan.       (16px, #555555)  |
|                                                                              |
|   ------------------------------------------------------------------------   |
|   01     IT Terurus                                         Lihat rincian -> |
|          Ringkasan konkret perawatan sistem berjalan.                        |
|   ------------------------------------------------------------------------   |
|   02     Software & AI                                      Lihat rincian -> |
|          Ringkasan konkret aplikasi bisnis, AI, otomasi.                     |
|   ------------------------------------------------------------------------   |
|   03     Infrastruktur & Perangkat                          Lihat rincian -> |
|          Ringkasan konkret pengadaan, instalasi, 3D.                         |
|   ------------------------------------------------------------------------   |
+------------------------------------------------------------------------------+
| BUKTI (5 SEGMEN v1) [bg: #F5F8FA | padding-block: 72px–88px]                 |
|   Judul singkat: Segmen yang dilayani di tahap awal         (32px, #1F1F1F)  |
|                                                                              |
|   Pemerintahan  |  Pendidikan  |  Kesehatan  |  Kecantikan  |  UMKM/Startup  |
|   (Daftar datar tanpa nomor, tanpa logo klien, tanpa angka/testimoni)        |
+------------------------------------------------------------------------------+
| PROSES KERJA [bg: #FFFFFF | padding-block: 80px–96px]                        |
|   Judul manfaat: Cara kerja dalam tiga tahap                (36px, #1F1F1F)  |
|                                                                              |
|   ====-------------      -----------------      -----------------            |
|   Konsultasi             Survei dan Rancangan   Pengerjaan dan Serah Terima  |
|   Bahasan masalah dan    Pengecekan kondisi     Pelaksanaan sesuai rencana   |
|   kondisi awal via WA.   dan rancangan kerja.   hingga serah terima rapi.    |
|   (Tanpa nomor 01-03; tanpa kotak kartu bayangan)                            |
+------------------------------------------------------------------------------+
| PENUTUP & CTA [bg: #0A2A35 (Biru Tua Mohef) | padding-block: 80px–96px]       |
|   Siap membahas kebutuhan IT instansi        [ Konsultasi Gratis -> ]        |
|   atau usaha Anda di Mojokerto?              (bg: #FFFFFF | text: #0A2A35)   |
|   Sampaikan masalah dan kondisi awal Anda via WhatsApp. (#C8D7DD)            |
+------------------------------------------------------------------------------+
| FOOTER [bg: #0A2A35 | border-t: #254652 | padding-block: 56px]               |
|   [Logo Inversi] Mohef       Peta Situs           Solusi & Kontak            |
|   Penyedia layanan IT B2B    Beranda · Solusi     IT Terurus · Software & AI |
|   Fokus tahap awal:          Katalog · Tentang    Infrastruktur & Perangkat  |
|   Mojokerto                  Kontak               Konsultasi Gratis (WA)     |
|   ------------------------------------------------------------------------   |
|   Mohef Tech · Mojokerto                                   (#9AB4BF, 14px)   |
+------------------------------------------------------------------------------+
```

### 7.2 Tampilan Mobile (`360px–390px`, Prioritas Utama — 1 Kolom, Nol Geser Samping)

```text
+--------------------------------------+
| HEADER [bg: #FFFFFF | min-h: 64px]   |
| [Logo] Mohef             [= Menu ]   |  <- target >= 44x44px; buka <dialog>
+--------------------------------------+
| HERO [bg: #FFFFFF | py: 56px]        |
| Layanan IT B2B · Mojokerto           |
|                                      |
| Satu kalimat posisi utama            |  <- Poppins Bold 32px–36px, balance
| Mohef Tech yang lugas.               |
|                                      |
| Paragraf singkat 2-3 baris           |  <- 17px, line-height 1.6
| menjelaskan bantuan nyata.           |
|                                      |
| [      Konsultasi Gratis ->      ]   |  <- lebar penuh, min-h 48px, #0056D2
+--------------------------------------+
| INDEKS 3 SOLUSI [bg: #FFFFFF]        |
| Pilih jalur solusi sesuai kebutuhan  |
| ------------------------------------ |
| 01  IT Terurus                       |
| Ringkasan konkret perawatan sistem.  |
| Lihat rincian ->                     |  <- tap target >= 44px
| ------------------------------------ |
| 02  Software & AI                    |
| Ringkasan konkret aplikasi & AI.     |
| Lihat rincian ->                     |
| ------------------------------------ |
| 03  Infrastruktur & Perangkat        |
| Ringkasan konkret pengadaan & 3D.    |
| Lihat rincian ->                     |
| ------------------------------------ |
+--------------------------------------+
| BUKTI 5 SEGMEN [bg: #F5F8FA]         |
| Segmen yang dilayani                 |
| ------------------------------------ |
| Pemerintahan       | Pendidikan      |
| Kesehatan          | Kecantikan      |
| UMKM/Startup                         |
+--------------------------------------+
| PROSES KERJA [bg: #FFFFFF]           |
| Cara kerja dalam tiga tahap          |
|                                      |
| • Konsultasi                         |  <- garis alir vertikal 1px kiri
| | Bahasan masalah awal lewat WA.     |
| |                                    |
| • Survei dan Rancangan               |
| | Pengecekan kondisi & rancangan.    |
| |                                    |
| • Pengerjaan dan Serah Terima        |
|   Pelaksanaan hingga serah terima.   |
+--------------------------------------+
| PENUTUP CTA [bg: #0A2A35]            |
| Siap membahas kebutuhan IT Anda?     |  <- #FFFFFF
| Fokus layanan awal: Mojokerto.       |  <- #C8D7DD
|                                      |
| [      Konsultasi Gratis ->      ]   |  <- lebar penuh, #FFFFFF / #0A2A35
+--------------------------------------+
| FOOTER [bg: #0A2A35 | bt: #254652]   |
| [Logo Inversi] Mohef                 |
| Layanan IT B2B · Mojokerto           |
|                                      |
| Peta Situs: Solusi, Katalog, ...     |  <- jarak tap antar tautan >= 8px
| Solusi: IT Terurus, Software & AI... |
| Konsultasi Gratis (WhatsApp)         |
| ------------------------------------ |
| Mohef Tech · Mojokerto               |
+--------------------------------------+
```

---

## 8. Kriteria Mobile-First yang Dapat Diuji & Checklist Penerimaan

Seluruh halaman v1 dirancang dan diuji pertama kali untuk layar seluler agar pimpinan instansi atau pemilik usaha di Mojokerto dapat memahami posisi Mohef Tech dan membuka WhatsApp dengan cepat, ringan, dan bebas hambatan, lalu diverifikasi proporsionalitasnya hingga layar desktop lebar.

### 8.1 Matriks Viewport & Breakpoint Uji Wajib

Setiap halaman pada Peta Situs PRD (`/`, `/solusi`, `/solusi/it-terurus`, `/solusi/software-ai`, `/solusi/infrastruktur-perangkat`, `/katalog`, `/tentang`, `/kontak`, `404`) wajib lulus uji pada 6 lebar layar berikut:

| Lebar Uji | Kategori | Kriteria Tata Letak Wajib |
| :---: | :--- | :--- |
| **`320px`** | Reflow Minimum (WCAG 1.4.10 / 400% zoom dari 1280px) | 1 kolom murni, nol *horizontal scroll*, tidak ada kata panjang atau tombol yang terpotong keluar wadah. |
| **`360px`** | Mobile Utama (Android umum) | Header ringkas (`<= 64px`), H1 + pengantar + CTA **Konsultasi Gratis** tampil utuh di pandangan pertama tanpa sesak. |
| **`390px`** | Mobile Utama (iOS umum) | Seluruh baris solusi, 5 segmen, alur proses 3 tahap, dan daftar indeks `/katalog` nyaman dipindai vertikal. |
| **`768px`** | Tablet / Keadaan Menengah | Transisi halus tanpa lompatan ekstrem; baris solusi 3 kolom grid mulai aktif, proses 3 tahap 3 kolom sejajar, footer tertata rapi. |
| **`1024px`** | Laptop Kecil | Navigasi inline header penuh (`Solusi`, `Katalog`, `Tentang`, `Kontak` + CTA) tampil dalam satu baris tanpa membungkus berantakan. |
| **`1440px`** | Desktop Lebar | Wadah konten tetap terkunci di `--container-max` (`72rem` / `1152px`), teks paragraf <= `62ch`, ruang napas sisi kanan-kiri seimbang. |

### 8.2 Kriteria Uji Mobile-First (Objektif: Lulus / Gagal)

1. **Meta Viewport & Skala Teks OS:**
   - Wajib memiliki `<meta name="viewport" content="width=device-width, initial-scale=1">` (dilarang `user-scalable=no` atau `maximum-scale=1`).
   - Wajib memiliki `<meta name="text-scale" content="scale">` tanpa menimpa `font-size` pada `html`/`:root`.
2. **Nol Geser Menyamping (*Horizontal Overflow*):**
   - Pada seluruh 6 lebar uji dan 9 rute (termasuk `/katalog` dan panel menu mobile), nilai `document.documentElement.scrollWidth <= document.documentElement.clientWidth` wajib terpenuhi.
3. **Target Sentuh & Jarak Aman (`pointer: coarse`):**
   - Seluruh elemen interaktif (tombol CTA **Konsultasi Gratis**, tombol `Menu`/`Tutup`, tautan navigasi, tautan `Lihat rincian`, tombol loncat 3 kelompok `/katalog`, tautan aksi item `/katalog`, dan tautan footer) wajib memiliki area sentuh minimum **`44x44px`** (melampaui batas dasar WCAG 2.5.8 `24x24px`), ditegakkan dengan `min-block-size`/`min-inline-size` dan padding relatif (bukan `height` tetap) serta diperkuat lewat `@media (pointer: coarse)`.
   - Jarak celah antar-elemen sentuh yang berdekatan minimum **`8px`** (`0.5rem`).
   - Dilarang memakai `touch-action: none` pada kontainer halaman/daftar agar gulir vertikal alami tidak terblokir.
4. **Zoom 200% & Text Spacing (WCAG 1.4.4 & 1.4.12):**
   - Pada zoom browser `200%`, OS text scaling aktif, maupun penggantian spasi teks (line-height `1.5`, jarak antar-paragraf `2em`, letter-spacing `0.12em`, word-spacing `0.16em`), tidak boleh ada teks yang terpotong, tumpang tindih, atau tombol yang kehilangan teksnya.
5. **Kemandirian Tanpa Hover & Keamanan Header Sticky:**
   - Tidak ada informasi penting atau aksi yang tersembunyi di balik `:hover` semata.
   - Saat tautan loncat `#it-terurus`, `#software-ai`, `#infrastruktur-perangkat` di `/katalog` diaktifkan atau saat pengguna berpindah fokus dengan keyboard (`Tab`), elemen sasaran tidak pernah tertutup header sticky (`scroll-padding-top` dan `scroll-margin-top` terpasang).
6. **Alur Panel Menu Mobile (`<dialog>`):**
   - Tombol `Menu` membuka panel modal dengan fokus langsung masuk ke kontrol awal panel; latar halaman menjadi *inert*; tombol `Escape`, tombol `Tutup`, maupun klik area luar menutup panel dan mengembalikan fokus ke tombol `Menu`.

### 8.3 Kriteria Aksesibilitas, Semantik, & Alur WhatsApp

1. **Semantik Dokumen & Keyboard:**
   - Setiap halaman memiliki `<html lang="id">`, `<title>` dan `<meta name="description">` unik yang wajar memuat konteks B2B dan Mojokerto, landmark lengkap (`<header>`, `<nav>`, `<main>`, `<footer>`), tepat satu `<h1>`, urutan heading berjenjang tanpa melompat, dan satu *skip link* ke konten utama.
   - Seluruh interaksi memakai `<button>` untuk aksi dan `<a href>` untuk navigasi (nol `<div>`/`<span>` yang bisa diklik), tanpa `tabindex > 0`, serta `cursor: pointer` terpusat pada elemen interaktif aktif.
   - Indikator `:focus-visible` minimal `2px solid` dengan `outline-offset: 2px` (`#0056D2` di latar terang, `#FFFFFF` di latar `#0A2A35`) + dukungan `@media (forced-colors: active)` dan `@media (prefers-reduced-motion: reduce)`.
2. **Verifikasi Tautan & Pesan Awal WhatsApp (`082336744354`):**
   - Seluruh CTA **Konsultasi Gratis** di semua rute mengarah ke satu sumber konfigurasi nomor `082336744354` (`https://wa.me/6282336744354?text=...`) dengan 3 konteks pesan awal otomatis terverifikasi:
     - **Beranda / Header / Footer / `/tentang` / `/kontak` / `404`:** menyapa dan menyampaikan ingin berkonsultasi mengenai kebutuhan IT instansi atau usaha.
     - **`/solusi/[kelompok]`:** menyebut nama kelompok solusi yang sedang dibaca (`IT Terurus`, `Software & AI`, atau `Infrastruktur & Perangkat`).
     - **Contoh Item di `/katalog`:** menyebut nama contoh item yang dipilih.
   - Tidak ada tombol CTA kedua yang bersaing, tidak ada formulir email, tidak ada embed Google Maps, dan tidak ada tautan mati.

### 8.4 Kriteria Performa & Kebersihan Jaringan Seluler

1. **Render Statis Penuh:** Seluruh halaman publik tampil penuh sebagai HTML statis tanpa proses tulis database dan tanpa menunggu JavaScript client untuk merender teks Hero/LCP.
2. **Jalur Render Kritis Ringan:**
   - Dilarang menggunakan `@import` di dalam CSS (mencegah rantai permintaan berurutan).
   - Dilarang menaruh skrip pihak ketiga yang memblokir render di `<head>`.
   - Bebas aset berat yang tidak relevan (tanpa embed peta, skrip toko online, widget chat pihak ketiga, atau pustaka animasi/UI raksasa).
3. **Stabilitas Visual (Anti-CLS):**
   - Pemuatan Poppins dibatasi pada 4 bobot (`400`, `500`, `600`, `700`) dipadukan `font-size-adjust: from-font`.
   - Setiap elemen visual/SVG/gambar memiliki dimensi eksplisit (`width`/`height` atau `aspect-ratio`); elemen di atas lipatan layar tidak diberi `loading="lazy"`.
4. **Kejujuran Pengukuran:** Nilai Core Web Vitals (LCP, INP, CLS) atau skor Lighthouse hanya boleh dilaporkan setelah benar-benar diukur pada build implementasi, bukan perkiraan.

### 8.5 Checklist Penerimaan Final (`DESIGN_DIRECTION.md` v1)

Seluruh butir berikut menjadi syarat sah *handoff* sebelum pemilihan *tech stack* dan tahap implementasi:

- [x] **Urutan section & peta situs terkunci PRD + Elevo:** Beranda mengikuti urutan Hero -> Indeks 3 Solusi (1x) -> Bukti 5 Segmen -> Proses Kerja 3 Tahap -> Penutup CTA -> Footer, tanpa menambah section besar baru.
- [x] **Hero singkat & satu CTA tunggal:** Langsung menjelaskan nilai B2B, 1 tombol **Konsultasi Gratis** ke WhatsApp `082336744354`, tanpa mengulang 3 kelompok solusi sebagai kartu di Hero dan tanpa CTA kedua yang bersaing.
- [x] **Tiga kelompok kerja sejajar & batas jelas:** `01` IT Terurus (perawatan sistem berjalan), `02` Software & AI, `03` Infrastruktur & Perangkat (pengadaan, pemasangan, paket besar, kolaborasi 3D dengan pemisahan peran `"didukung mitra tata ruang"`). Penomoran `01–03` hanya pada 3 kelompok solusi.
- [x] **Identitas merek terkunci & bebas web lama:** Memakai 5 warna resmi `docs/brand/` (`#0056D2`, `#0A2A35`, `#1F1F1F`, `#555555`, `#FFFFFF`), mode terang dominan + section gelap `#0A2A35`, tipografi tunggal **Poppins**, serta penyempurnaan presisi logo berbasis `docs/brand/logo-mockup.jpg` tanpa membuat logo baru dan tanpa mengulang token/kesan web lama.
- [x] **Katalog terpisah & v1 indeks saja:** `/katalog` tidak diulang di Beranda, hanya indeks 3 kelompok + contoh item tanpa harga/keranjang/checkout, dengan navigasi loncat cepat dan aksi WhatsApp per item.
- [x] **Bebas karangan & aset mentah pihak lain:** Tidak ada paket, harga, SLA, jam layanan, angka proyek, testimoni, nama instansi klien, status badan usaha (PT/CV), alamat lengkap, tahun berdiri, jumlah tim, maupun janji keamanan siber tersendiri; tidak menyalin template/komponen/aset mentah dari referensi.
- [x] **Lapang & bukan tumpukan kartu:** Struktur ditopang ruang kosong, tipografi hierarkis, dan garis pemisah tipis (`#E2E8EC` / `#254652`), dengan kontras seluruh pasangan warna terverifikasi matematis lulus WCAG AA.
- [x] **Mobile-first dapat diuji:** Memuat matriks 6 viewport (`320px`–`1440px`), target sentuh >= `44x44px`, spasi >= `8px`, nol *horizontal scroll*, zoom 200%, OS text scale, dan panel menu `<dialog>` yang aksesibel.
- [x] **Mudah dirawat & tanpa mengunci stack:** Konten solusi/katalog/konfigurasi bisnis dipisahkan dari layout sebagai data statis terstruktur tanpa database/admin/settings rapuh; dokumen ini tidak memilih *tech stack* (keputusan *tech stack* dan hosting dilakukan pada sesi/tahap berikutnya).

### 8.6 Materi yang Masih Menunggu Finalisasi Pemilik Sebelum Implementasi
*(Sesuai `docs/PRD-v1.md` §8 — tidak dikarang dalam dokumen ini):*
1. **Daftar contoh item final indeks `/katalog`** (masih bersifat usulan di PRD).
2. **Izin penyebutan nama mitra 3D** (selama belum pasti, tetap ditulis `"didukung mitra tata ruang"`).
3. **Domain final** (tetap placeholder hingga menjelang rilis).
4. **Penyempurnaan berkas aset SVG logo & favicon** (diproduksi saat tahap implementasi mengikuti spesifikasi Bagian 4).

