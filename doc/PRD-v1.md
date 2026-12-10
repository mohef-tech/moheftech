# PRD v1 — Web Company Profile B2B Mohef Tech

**Status Dokumen:** Final / Terkunci (v1)  
**Nomor WhatsApp Resmi:** `082336744354`  
**Domain:** `[Placeholder — diputuskan menjelang rilis; rencana menggunakan layanan gratis Cloudflare]`  
**Wilayah Fokus Tahap Awal:** Mojokerto  

---

## 1. Tujuan Web & Batasan Cakupan

### Tujuan Utama
Menjadi wajah resmi B2B Mohef Tech untuk pasar tahap awal di Mojokerto yang menyajikan tiga kelompok solusi secara sejajar (**IT Terurus**, **Software & AI**, dan **Infrastruktur & Perangkat**) serta mengarahkan calon klien ke satu tindakan utama: **Konsultasi Gratis melalui WhatsApp**.

### Peran dalam Akuisisi Klien
* Membangun kepercayaan awal dalam sekali baca bagi pimpinan instansi, kepala bagian, atau pemilik usaha tanpa terdistraksi kesan toko retail.
* Memperjelas batas layanan sebelum percakapan dimulai agar pesan yang masuk ke WhatsApp sudah spesifik.
* Memisahkan indeks referensi item ke halaman `/katalog` agar Beranda dan halaman solusi tetap fokus pada posisi penyedia solusi B2B.

### Kriteria Keberhasilan Fungsional v1
* Pengunjung memahami 3 kelompok solusi dan tidak tertukar antara perawatan sistem berjalan dengan pengadaan/pemasangan perangkat.
* Seluruh alur halaman bermuara bersih pada satu CTA utama (**Konsultasi Gratis** ke WhatsApp) tanpa tombol aksi kedua yang bersaing.
* Pengalaman membaca dan menekan CTA di layar **mobile** menjadi prioritas utama—cepat, ringan, dan nyaman—sambil tetap rapi di **desktop**.
* Seluruh halaman publik tampil penuh secara statis tanpa bergantung pada proses tulis ke database.

---

## 2. Posisi Bisnis & Keputusan Terkunci

1. **Tiga Kelompok Solusi Sejajar:**
   * **01 — IT Terurus:** Layanan langganan perawatan atau *maintenance* untuk sistem yang sudah berjalan (*helpdesk, maintenance, monitoring, backup, laporan*), **tanpa janji SLA**.
     * **Batas Perangkat:** Tidak termasuk pembelian dan penggantian perangkat. Perangkat rusak karena umur atau riwayat tidak jelas bukan tanggung jawab penggantian Mohef Tech; klien membeli perangkat penggantinya dan Mohef Tech merawatnya.
     * **Pengecekan Awal:** Perangkat dengan riwayat tidak jelas dicek atau disurvei dulu sebelum diputuskan layak dirawat atau harus diganti.
     * **Penggantian Satuan vs Paket Besar:** Pemasangan dan konfigurasi perangkat pengganti satuan termasuk cakupan perawatan (biaya perangkat tetap tanggungan klien); penggantian satu paket besar sekaligus masuk proyek kelompok **03**.
   * **02 — Software & AI:** Pembuatan dan integrasi sistem digital (*aplikasi bisnis, database, POS, absensi, booking, ticketing, integrasi AI/chatbot, otomasi*).
   * **03 — Infrastruktur & Perangkat:** Proyek pengadaan dan pemasangan (*server, jaringan, PC/laptop, printer, dukungan perangkat*) serta **kolaborasi terbuka desain ruang 3D**.
     * **Pembagian Peran Kolaborasi 3D:** Mohef Tech mengerjakan instalasi IT-nya; mitra mengerjakan desain ruangnya. Tanggung jawab ditulis terpisah di halaman `/solusi/infrastruktur-perangkat`.
     * **Penyebutan Mitra:** Nama mitra hanya ditampilkan jika sudah ada izin jelas. Selama izin belum pasti, ditulis **"didukung mitra tata ruang"** tanpa menyebut nama.
2. **Aturan Garis Batas:** Kelompok **01** merawat sistem yang sudah jalan; kelompok **03** menangani proyek pengadaan, pemasangan, dan penggantian paket besar. Keduanya tidak boleh tumpang tindih.
3. **Segmen Pasar:** Pemerintahan, Pendidikan, Kesehatan, Kecantikan, dan UMKM/Startup.
4. **Aturan Bukti:**
   * **Keadaan v1:** Belum ada kasus anonim terverifikasi; blok Bukti di v1 **hanya menampilkan nama 5 segmen saja** (tanpa kasus anonim, nama instansi, logo klien, angka, maupun testimoni).
   * **Aturan Penambahan Berikutnya:** Kasus anonim hanya boleh ditambahkan untuk kasus yang sudah pasti nyata dan terverifikasi (tetap tanpa nama instansi, angka, dan testimoni), tanpa memaksakan jumlah 5 kasus.
5. **CTA Tunggal:** Hanya satu CTA utama, yaitu **Konsultasi Gratis** langsung ke WhatsApp (`082336744354`). Tidak ada CTA kedua yang bersaing.
6. **Pola Penyajian (Adaptasi Elevo Foundry):**
   * **Yang diambil:** Satu kalimat besar + paragraf pendek, judul section berupa kalimat manfaat, whitespace berani, dan teks tidak dipaksa masuk kotak kartu berat.
   * **Yang dipotong/disesuaikan:** Tanpa posisi venture studio, tanpa tombol CTA ganda di Hero, tanpa slider showcase produk, tanpa kanal email/janji waktu balas di Kontak, tanpa pemilih multi-bahasa, tanpa gaya bahasa abstrak, dan tanpa pengulangan penomoran di semua section.
7. **Pelajaran Web Lama yang Dilarang Diulang:** Pilar layanan tampil dua kali; pola kartu bernomor berulang di semua section; katalog muncul berkali-kali di Beranda; halaman Kontak menumpuk tombol/kotak/Maps; copy berputar di kata klise tanpa isi konkret; halaman publik bergantung pada tulis database.

---

## 3. Peta Situs (Sitemap) & Peran Halaman

| Rute | Halaman | Peran Utama | Urutan / Isi Inti |
| :--- | :--- | :--- | :--- |
| `/` | **Beranda** | Wajah utama B2B Mohef Tech di Mojokerto. | Posisi (Hero + CTA) -> Indeks 3 Solusi (1x) -> Bukti (hanya nama 5 segmen di v1) -> Proses Kerja (3 tahap: Konsultasi, Survei dan Rancangan, Pengerjaan dan Serah Terima) -> Penutup & CTA. |
| `/solusi` | **Indeks Solusi** | Pemetaan 3 kelompok solusi agar calon klien memilih jalur yang tepat. | 3 kelompok solusi sejajar, ringkasan konkret, garis batas 01 vs 03, tautan ke detail. |
| `/solusi/it-terurus` | **Detail IT Terurus** | Penjabaran layanan langganan perawatan sistem berjalan. | Judul manfaat, cakupan perawatan, batas tegas perangkat (tanpa SLA, pembelian/penggantian oleh klien, survei riwayat, satuan vs paket besar ke 03), CTA. |
| `/solusi/software-ai` | **Detail Software & AI** | Penjabaran pembangunan aplikasi, integrasi AI, dan otomasi. | Judul manfaat, cakupan konkret, CTA. |
| `/solusi/infrastruktur-perangkat` | **Detail Infrastruktur & Perangkat** | Penjabaran proyek pengadaan, pemasangan, dan kolaborasi ruang 3D. | Judul manfaat, cakupan konkret, batas layanan 03 vs 01, pemisahan tanggung jawab kolaborasi 3D (Mohef Tech: instalasi IT; mitra: desain ruang; ditulis **"didukung mitra tata ruang"** tanpa nama selama izin belum jelas), CTA. |
| `/katalog` | **Katalog Solusi & Perangkat** | Indeks referensi ringkas terpisah dari wajah B2B utama (statis v1). | Kelompok solusi dan contoh item saja, tanpa daftar panjang; daftar contoh item final menyusul sebelum desain; tanpa keranjang/checkout; detail dibahas via WhatsApp. |
| `/tentang` | **Tentang** | Identitas minimal dan aman Mohef Tech. | Nama Mohef Tech, berbasis di Mojokerto, penyedia layanan IT B2B, cara kerja, dan 5 segmen yang dilayani. Tanpa bentuk badan usaha/PT, alamat lengkap, tahun berdiri, dan jumlah tim. Diakhiri CTA. |
| `/kontak` | **Kontak** | Pintu paling ringkas untuk memulai **Konsultasi Gratis**. | 1 tombol WhatsApp, info wilayah Mojokerto, dan 3 hal yang disiapkan calon klien: **(1) masalahnya, (2) sistem atau perangkat yang sudah ada, (3) jumlah pengguna atau lokasi**. Tanpa Maps/kotak bertumpuk. |

### Navigasi Global
* **Header:** Tautan `Solusi`, `Katalog`, `Tentang`, `Kontak` + 1 CTA **Konsultasi Gratis** (WhatsApp).
* **Footer:** Tautan peta situs, 3 kelompok solusi, wilayah layanan Mojokerto, dan akses **Konsultasi Gratis**.

---

## 4. Aturan Konten, Copywriting & Struktur `/katalog`

### Aturan Editorial
* **Bahasa:** Bahasa Indonesia formal-lugas khas B2B; tanpa istilah ritel (*promo, diskon, beli sekarang*).
* **Anti-Klise:** Dilarang menggunakan kata abstrak seperti *pengelolaan, operasional, terstruktur, terukur, optimalisasi, solusi menyeluruh, terintegrasi, transformasi digital* tanpa langsung menyebut objek pekerjaan nyatanya.
* **Penomoran Tunggal:** Penomoran (`01`, `02`, `03`) hanya digunakan pada 3 kelompok solusi, tidak diulang di Bukti Segmen atau Proses Kerja.
* **Anti-Karangan:** Dilarang mencantumkan paket, harga, SLA, jam layanan, angka proyek, testimoni, nama instansi klien, status badan usaha (PT/CV), alamat lengkap, tahun berdiri, atau jumlah tim.

### Struktur `/katalog` (v1 Statis — Indeks Ringkas)
* **Prinsip v1:** Katalog berfungsi sebagai **indeks saja**, menampilkan 3 kelompok solusi dan contoh item tanpa daftar panjang. Daftar contoh item masih bersifat usulan dan finalisasinya menyusul sebelum tahap desain. Detail lengkap dibahas di WhatsApp.
* **Field Minimum per Contoh Item:**

| Field | Status | Keterangan |
| :--- | :--- | :--- |
| **Kelompok Solusi** | Wajib | IT Terurus / Software & AI / Infrastruktur & Perangkat. |
| **Nama Contoh Item** | Wajib | Nama contoh solusi atau perangkat yang spesifik dan mudah dipahami. |
| **Ringkasan Singkat** | Wajib | 1 kalimat konkret tentang fungsi atau kegunaannya. |
| **Aksi Item** | Wajib | Tautan tunggal **Konsultasi Gratis** (WhatsApp) yang membawa nama item sebagai konteks chat. |

---

## 5. Kebutuhan Fungsional & Alur Interaksi WhatsApp

* **Akses Rute & 404:** Seluruh rute pada Peta Situs dapat diakses langsung. Halaman tidak ditemukan (404) menampilkan pesan ringkas dengan jalan kembali ke Beranda atau langsung ke **Konsultasi Gratis**.
* **Navigasi Kelompok di `/katalog`:** Pengunjung dapat melompat cepat ke salah satu dari 3 kelompok solusi di `/katalog`.
* **Pesan Awal Otomatis (Pre-filled Message) WhatsApp ke `082336744354`:**

| Asal Klik CTA | Konteks Pesan Awal Otomatis |
| :--- | :--- |
| **Beranda / Header / Footer / Tentang / Kontak** | Menyapa dan menyampaikan ingin berkonsultasi mengenai kebutuhan IT instansi atau usaha. |
| **Halaman `/solusi/[kelompok]`** | Menyebut kelompok solusi yang sedang dibaca (*IT Terurus*, *Software & AI*, atau *Infrastruktur & Perangkat*). |
| **Contoh Item di `/katalog`** | Menyebut nama contoh item yang dipilih sebagai bahan konsultasi. |

---

## 6. Kriteria Non-Fungsional & Prioritas Mobile-First

* **Prioritas Utama Mobile-First (tetap kuat di Desktop):**
  * Alur baca, ukuran teks, jarak antar-elemen, dan akses tombol **Konsultasi Gratis** dirancang dan diuji pertama kali untuk layar **mobile** agar pengunjung cepat memahami layanan dan langsung membuka WhatsApp.
  * Daftar indeks `/katalog` harus nyaman dipindai vertikal di ponsel tanpa geser menyamping (*horizontal scroll*).
  * Versi **desktop** tetap proporsional untuk menjaga kesan editorial B2B yang lega dan rapi.
* **Ringan & Cepat di Jaringan Seluler:** Bebas aset berat yang tidak relevan (tanpa embed peta, skrip toko online, atau widget chat tambahan).
* **Statis Tanpa Tulis Database:** Seluruh halaman publik v1 tampil penuh secara statis tanpa ketergantungan koneksi atau proses tulis database saat diakses.
* **Pengaturan Terpusat:** Nomor WhatsApp (`082336744354`) dan alamat domain dikelola di satu konfigurasi terpusat agar mudah diperbarui saat domain final ditetapkan.
* **Kesiapan Indeksasi Dasar:** Setiap halaman memiliki judul dan deskripsi unik yang memuat konteks B2B dan wilayah awal Mojokerto secara wajar.

---

## 7. Batasan Tegas (*Out of Scope* v1) & Transisi v2

### Tidak Dibangun di v1
* Panel admin, login, dan pengelolaan konten berbasis database.
* Daftar katalog panjang, keranjang belanja, checkout, pembayaran online, atau kalkulator harga otomatis.
* Formulir email, live chat tertanam, portal tiket bantuan klien, atau embed Google Maps.
* Saluran kontak kedua yang bersaing dengan WhatsApp.
* Kasus anonim (belum ada yang terverifikasi untuk v1), studi kasus rinci, nama instansi klien, testimoni, rincian paket/SLA, jam layanan, status badan usaha, alamat lengkap, tahun berdiri, jumlah tim, dan multi-bahasa.

### Kesiapan & Pemicu Transisi v2
* **`/katalog` ke Database + Admin (v2):** Baru dipindahkan jika sudah ada permintaan perubahan isi katalog secara rutin dari calon klien atau mitra.
* **Bukti Segmen:** Blok Bukti di Beranda siap menampung penambahan kasus anonim nyata yang terverifikasi di kemudian hari tanpa merombak struktur halaman.

---

## 8. Status Daftar Cek Materi PRD v1

| No | Materi | Status Saat Ini |
| :--- | :--- | :--- |
| 1 | **Nomor WhatsApp resmi** | Terisi: `082336744354`. |
| 2 | **Contoh item indeks `/katalog`** | Masih usulan; daftar final menyusul sebelum tahap desain. Katalog v1 tetap indeks saja. |
| 3 | **Kasus anonim terverifikasi** | Belum ada untuk v1; blok Bukti tampilkan nama 5 segmen saja. |
| 4 | **Izin nama mitra 3D** | Belum pasti; selama belum ada izin jelas, tulis *"didukung mitra tata ruang"* tanpa nama. |
| 5 | **Domain final** | Belum diputuskan; tetap placeholder dan diputuskan menjelang rilis (rencana memakai Cloudflare gratis). |