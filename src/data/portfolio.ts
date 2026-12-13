export type PortfolioSilhouette =
    | 'web' | 'qr' | 'pos' | 'chat' | 'ticket' | 'org' | 'school'
    | 'box' | 'cal' | 'invoice' | 'map' | 'assess' | 'studio';

export interface PortfolioItem {
    readonly category: string;
    readonly title: string;
    readonly headline: string;
    readonly silhouette: PortfolioSilhouette;
    readonly href?: string;
    readonly hrefLabel?: string;
}

/**
 * Karya yang ditampilkan atas persetujuan Mohammed (2026-12-13), termasuk
 * karya bernama klien/institusi yang ia izinkan. Jangan menambah karya,
 * nama klien, atau angka hasil tanpa persetujuannya.
 */
export const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
    { category: 'Aplikasi Web', title: 'PeerNorm', headline: 'Aplikasi web pesanan klien; demonya bisa dicoba langsung.', silhouette: 'web', href: 'https://peernorm.vercel.app', hrefLabel: 'Lihat demo' },
    { category: 'Sistem Self-Order', title: 'QR Self-Order', headline: 'Pemesanan mandiri multi-restoran yang sudah selesai dikerjakan.', silhouette: 'qr' },
    { category: 'Point of Sale', title: 'Mohef POS', headline: 'Kasir dengan inventaris dan laporan keuangan untuk retail dan pendidikan.', silhouette: 'pos' },
    { category: 'AI & Chatbot', title: 'Mohef Chatbot', headline: 'CS otomatis menjawab pertanyaan umum 24 jam, sisanya diteruskan admin.', silhouette: 'chat' },
    { category: 'Helpdesk B2B', title: 'Mohef Ticketing', headline: 'Keluhan IT satu pintu: kategori, urgensi, penanggung jawab, status.', silhouette: 'ticket' },
    { category: 'Sistem Organisasi', title: 'PMII Sidoarjo', headline: 'Administrasi organisasi dengan alur persetujuan SK.', silhouette: 'org' },
    { category: 'Sistem Sekolah', title: 'Pembayaran SPP', headline: 'Pembayaran SPP untuk SIT Permata Mulia Mojosari.', silhouette: 'school' },
    { category: 'Manajemen Gudang', title: 'Gudang Clarice Beauty', headline: 'Otomatisasi stok dan pelacakan produk berbasis Laravel.', silhouette: 'box' },
    { category: 'Penjadwalan', title: 'Penjadwalan Samapta', headline: 'Penjadwalan satuan Sabhara Polres Mojokerto, dipakai internal di sana.', silhouette: 'cal' },
    { category: 'POS & Invoice', title: 'Zaraya MUA', headline: 'Kasir Flutter untuk otomatisasi cetak nota Zaraya MUA Sidoarjo.', silhouette: 'invoice' },
    { category: 'Pemetaan Digital', title: 'Peta Sebaran Infrastruktur', headline: 'Visualisasi sebaran proyek infrastruktur Kabupaten Mojokerto.', silhouette: 'map' },
    { category: 'Penilaian', title: 'Mohef Assessment', headline: 'Sistem penilaian untuk kenaikan jabatan, rekrutmen, dan ujian sekolah. Sedang dikembangkan.', silhouette: 'assess' },
    { category: 'Studio Konten', title: 'Mohef Content Studio', headline: 'Produksi video programatik untuk konten Mohef Tech.', silhouette: 'studio' },
] as const;
