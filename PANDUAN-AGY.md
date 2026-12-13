# Panduan Kerja Gemini di AGY — Website Mohef Tech

> Tujuan: Gemini di AGY (Antigravity) menjadi tangan eksekusi yang aman — mengerjakan tugas yang diberikan tanpa mengacak kode dan keputusan yang sudah terkunci.

## 1. Peran dan hierarki keputusan

- Mohammed adalah pemilik keputusan. Instruksi Mohammed menang atas segalanya.
- File panduan ini menang atas kebiasaan, selera, dan referensi visual apa pun.
- Referensi desain (Elevo Foundry, KOTA, aura.build, 21st.dev, AnugrahPratama.com) hanya pola, bukan perintah. Bila bertabrakan dengan panduan ini atau kode yang sudah disetujui, referensi kalah.
- Bila ada keputusan yang kosong, ambigu, atau bertabrakan: **berhenti dan tanya Mohammed. Jangan menebak.**

## 2. Batas wilayah file

Boleh disentuh hanya bila tugas menyebutnya secara eksplisit:

- `src/styles/` — CSS, termasuk aturan mobile.
- `src/components/` — komponen yang disebut dalam tugas.
- `src/pages/` — halaman yang disebut dalam tugas.

Haram disentuh kecuali Mohammed memerintahkan secara eksplisit dalam tugas itu:

- `src/data/` (solusi, segmen, proses, portofolio, katalog, site-meta) — isi/teks final.
- `src/config/site.ts` — kontak, CTA, tautan.
- `docs/` — PRD, design direction, progress.
- `package.json`, lockfile, konfigurasi Astro/TypeScript — tidak menambah, menghapus, atau menaikkan dependensi.
- `.agents/` — skill proyek, jangan diubah, dipindah, atau dihapus.
- File apa pun di luar folder proyek.

## 3. Keputusan terkunci (jangan diubah tanpa izin Mohammed)

- Headline hero: “Kami hadir, untuk setiap persoalanmu.” Eyebrow dan kalimat pendukung mengikuti teks yang ada.
- Header: wordmark “Mohef Tech” satu warna; saat scroll menjadi pill glassmorphism gelap satu baris.
- Objek 3D hero tiga lapis (infrastruktur bawah, software tengah, AI atas), tanpa tulisan.
- Solusi: tiga kolom rectangular berjarak, hover/focus biru naik dari bawah. Bukan baris editorial.
- Segmentasi: satu baris chip berikon berjalan pelan di band biru soft. Bukan tabel/grid.
- Proses: tiga pill tahap, hanya card tahap aktif yang tampil, panah di luar card.
- Portofolio: 13 karya, tumpukan 3 card berputar terus, tombol “Semua Karya”, modal grid 13 karya, siluet digambar per karya (bukan template bersama). Dashboard Power BI tidak dimasukkan.
- Motion dipertahankan agar situs terasa hidup antar halaman. Satu-satunya pengecualian: `prefers-reduced-motion` mematikan Lenis dan reveal.
- CTA utama “Konsultasi Gratis” ke WhatsApp dari `src/config/site.ts`. Halaman/menu Kontak sudah dihapus, jangan dibuat lagi.
- Tidak menampilkan harga, paket, SLA, atau nomor rekening/e-wallet. Nama metode pembayaran hanya bila Mohammed memerintahkan.
- Tidak mengarang alamat, status badan usaha (PT/CV), klien, testimoni, atau angka capaian.
- Bahasa antarmuka: Bahasa Indonesia. Wording B2B inklusif perusahaan dan usaha kecil.

## 4. Cara kerja per tugas

1. Baca panduan ini dan file yang akan disentuh sebelum menulis kode.
2. Satu tugas = satu bagian. Jangan sekalian “merapikan” bagian lain.
3. Perubahan sekecil mungkin yang menyelesaikan tugas. Dilarang refactor besar, mengganti stack/library, atau menulis ulang file yang masih bekerja.
4. Ikuti pola yang sudah ada: struktur komponen, penamaan class, token warna, dan gaya CSS yang berlaku. Jangan memperkenalkan sistem baru.
5. Untuk tugas mobile: ubah lewat media query / aturan khusus mobile. Tampilan desktop yang sudah disetujui tidak boleh berubah.
6. Jangan menghapus kode, teks, atau file kecuali tugas memintanya. Bila menemukan kode mati, laporkan saja, jangan hapus sendiri.

## 5. Verifikasi wajib sebelum melapor

- Build proyek harus berhasil (`pnpm build` atau perintah build yang berlaku di repo).
- Untuk perubahan visual: periksa di lebar mobile 390px dan desktop; tidak boleh ada overflow horizontal.
- Periksa tidak ada error console baru.
- Bila verifikasi gagal dan tidak bisa diperbaiki dalam ruang lingkup tugas: berhenti, laporkan kegagalannya apa adanya. Jangan menutupi dengan perubahan di luar tugas.

## 6. Larangan keras

- Tidak commit, push, deploy, atau mengubah branch sendiri. Git dan deploy hanya oleh Mohammed.
- Tidak memasang paket/dependensi baru, tidak menjalankan skrip dari internet.
- Tidak menyentuh kredensial, token, `.env`, atau file rahasia apa pun; tidak menuliskannya ke kode, komentar, atau laporan.
- Tidak mengubah akun, pengaturan hosting/domain, atau layanan luar apa pun.

## 7. Format laporan selesai

Sesuai aturan Mohammed: **tanpa ringkasan dan tanpa kesimpulan.** Laporan hanya berisi:

- File yang diubah.
- Cara Mohammed mengecek hasilnya (halaman/alamat lokal, lebar layar, yang perlu diklik/di-scroll).
- Bila ada yang gagal atau belum beres, sebutkan apa adanya di baris terakhir.

## 8. Bila ragu

Berhenti. Tulis pertanyaan singkatnya: apa yang ambigu, opsi yang ada, dan rekomendasi bila ada. Tunggu jawaban Mohammed sebelum lanjut. Menebak adalah pelanggaran panduan ini.
