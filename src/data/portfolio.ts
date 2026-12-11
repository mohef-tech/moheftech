export interface PortfolioItem {
    readonly number: '01' | '02' | '03';
    readonly category: string;
    readonly title: string;
    readonly headline: string;
    readonly href?: string;
    readonly hrefLabel?: string;
}

/**
 * Isi awal hanya dari karya yang terverifikasi; teksnya milik Mohammed
 * untuk diubah. Jangan menambah karya, nama klien, atau angka tanpa
 * persetujuannya — kunci PRD: tanpa kasus/nama/angka yang dikarang.
 */
export const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
    {
        number: '01',
        category: 'Aplikasi Web',
        title: 'PeerNorm',
        headline: 'Aplikasi web pesanan klien; demonya bisa dicoba langsung.',
        href: 'https://peernorm.vercel.app',
        hrefLabel: 'Lihat demo',
    },
    {
        number: '02',
        category: 'Sistem Self-Order',
        title: 'QR Self-Order',
        headline: 'Pemesanan mandiri multi-restoran yang sudah selesai dikerjakan.',
    },
    {
        number: '03',
        category: 'Dashboard & Data',
        title: 'Dashboard Power BI',
        headline: 'Dashboard karya portofolio untuk rekap dan visualisasi data.',
    },
] as const;
