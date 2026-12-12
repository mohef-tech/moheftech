export type PortfolioVisual = 'app' | 'qr' | 'chart' | 'clock' | 'calendar' | 'receipt' | 'video';

export interface PortfolioItem {
    readonly number: '01' | '02' | '03' | '04' | '05' | '06';
    readonly category: string;
    readonly title: string;
    readonly headline: string;
    readonly visual: PortfolioVisual;
    readonly badge?: string;
    readonly href?: string;
    readonly hrefLabel?: string;
}

/**
 * Daftar karya disetujui Mohammed 12 Des 2026 dari audit GitHub.
 * Showcase = produk Mohef + QR Self-Order sebagai kartu produk tanpa
 * tautan (reponya privat). Dashboard Power BI dihapus atas
 * keputusannya. Repo privat tidak ditampilkan; nama klien/institusi
 * tidak dipakai di judul/deskripsi. Jangan menambah karya tanpa
 * persetujuannya.
 */
export const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
    {
        number: '01',
        category: 'Aplikasi Web',
        title: 'PeerNorm',
        headline: 'Aplikasi web pesanan klien; demonya bisa dicoba langsung.',
        visual: 'app',
        href: 'https://peernorm.vercel.app',
        hrefLabel: 'Lihat demo',
    },
    {
        number: '02',
        category: 'Sistem Self-Order',
        title: 'QR Self-Order',
        headline: 'Pemesanan mandiri multi-restoran yang sudah selesai dikerjakan.',
        visual: 'qr',
    },
    {
        number: '03',
        category: 'SaaS Absensi',
        title: 'Mohef Absensi',
        headline: 'Absensi karyawan multi-tenant: jadwal, clock-in/out berbasis lokasi, rekap kehadiran, dan ekspor laporan.',
        visual: 'clock',
        badge: 'Dalam pengembangan',
        href: 'https://github.com/mohef-tech/mohef-absensi',
        hrefLabel: 'Lihat repositori',
    },
    {
        number: '04',
        category: 'SaaS Reservasi',
        title: 'Mohef Booking',
        headline: 'Manajemen reservasi dan operasional lantai usaha tanpa bentrok jadwal dan tanpa catat manual.',
        visual: 'calendar',
        badge: 'Dalam pengembangan',
        href: 'https://github.com/mohef-tech/mohef-booking',
        hrefLabel: 'Lihat repositori',
    },
    {
        number: '05',
        category: 'SaaS Kasir',
        title: 'Mohef POS',
        headline: 'Kasir web/PWA yang cepat dan terkontrol untuk toko retail dan kelontong.',
        visual: 'receipt',
        badge: 'Dalam pengembangan',
        href: 'https://github.com/mohef-tech/mohef-pos',
        hrefLabel: 'Lihat repositori',
    },
    {
        number: '06',
        category: 'Studio Video',
        title: 'Mohef Content Studio',
        headline: 'Video promosi dan edukasi berbasis kode, dirender frame-by-frame agar selalu konsisten.',
        visual: 'video',
        href: 'https://github.com/mohef-tech/mohef-content-studio',
        hrefLabel: 'Lihat repositori',
    },
] as const;

export interface RepoGridItem {
    readonly title: string;
    readonly description: string;
    readonly language: string;
    readonly href: string;
}

/** Repositori publik lainnya, judul generik tanpa nama klien/institusi. */
export const REPO_GRID_ITEMS: readonly RepoGridItem[] = [
    {
        title: 'Sistem Pembayaran SPP',
        description: 'Pembayaran SPP sekolah yang tercatat rapi dan mudah direkap.',
        language: 'JavaScript',
        href: 'https://github.com/mohef-tech/Sistem-PembayaranSPP-SIT-Mojosari',
    },
    {
        title: 'Aplikasi Nota & Kasir',
        description: 'Kasir Flutter untuk otomatisasi cetak nota usaha jasa.',
        language: 'Dart',
        href: 'https://github.com/mohef-tech/zaraya-mua-invoiceGenerator',
    },
    {
        title: 'Sistem Manajemen Gudang',
        description: 'Otomatisasi stok dan pelacakan produk berbasis Laravel.',
        language: 'JavaScript',
        href: 'https://github.com/mohef-tech/Sistem-Managemen-Gudang',
    },
    {
        title: 'Sistem Informasi Organisasi',
        description: 'Sistem informasi dan administrasi dengan alur persetujuan SK.',
        language: 'Blade',
        href: 'https://github.com/mohef-tech/pmii-sidoarjo-web',
    },
    {
        title: 'Sistem Pemetaan Digital',
        description: 'Visualisasi sebaran proyek pembangunan infrastruktur di Kabupaten Mojokerto.',
        language: 'JavaScript',
        href: 'https://github.com/mohef-tech/peta-sebaran-infrastruktur-mojokerto',
    },
    {
        title: 'Sistem Ticketing',
        description: 'Permintaan dan laporan tercatat sebagai tiket yang terpantau.',
        language: 'TypeScript',
        href: 'https://github.com/mohef-tech/mohef-ticketing',
    },
    {
        title: 'Platform Ujian Digital',
        description: 'Ujian digital (CBT) yang tahan offline dan sinkron saat koneksi tersedia.',
        language: 'Go',
        href: 'https://github.com/mohef-tech/mohef-assessment',
    },
    {
        title: 'Perkakas Web Gratis',
        description: 'Olahan PDF, gambar, QR Code, kata sandi, dan teks, sepenuhnya di dalam browser.',
        language: 'Python',
        href: 'https://github.com/mohef-tech/mohef-toolhub',
    },
    {
        title: 'Chatbot AI',
        description: 'Layanan informasi pelanggan otomatis 24/7 dengan riwayat percakapan.',
        language: 'C++',
        href: 'https://github.com/mohef-tech/moheftech-chatbot',
    },
    {
        title: 'Aplikasi Android TV',
        description: 'Jadwal sholat masjid yang selalu menyala, sepenuhnya offline.',
        language: 'Dart',
        href: 'https://github.com/mohef-tech/barhokah_App',
    },
    {
        title: 'Aplikasi Kasir Android',
        description: 'POS lengkap dengan inventaris dan laporan keuangan periodik.',
        language: 'Dart',
        href: 'https://github.com/mohef-tech/Android-kasirApps',
    },
] as const;
