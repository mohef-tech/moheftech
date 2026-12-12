import { SOLUTIONS, type SolutionSlug } from './solutions';

export interface CatalogItem {
    readonly id: string;
    readonly solutionSlug: SolutionSlug;
    readonly name: string;
    readonly summary: string;
}

export interface CatalogGroupSection {
    readonly number: '01' | '02' | '03';
    readonly slug: SolutionSlug;
    readonly name: string;
    readonly modelLabel: string;
    readonly items: readonly CatalogItem[];
}

// Contoh pekerjaan yang dapat dikonsultasikan, bukan daftar harga
// dan bukan janji produk jadi. Ruang lingkup disepakati per kebutuhan.
export const CATALOG_ITEMS: readonly CatalogItem[] = [
    {
        id: 'helpdesk-kendala-harian',
        solutionSlug: 'it-terurus',
        name: 'Helpdesk kendala harian',
        summary: 'Pencatatan dan penanganan kendala komputer, aplikasi kantor, printer, dan koneksi kerja.',
    },
    {
        id: 'maintenance-perangkat-berkala',
        solutionSlug: 'it-terurus',
        name: 'Maintenance perangkat berkala',
        summary: 'Pembersihan sistem, pembaruan perangkat lunak, dan pengecekan kesehatan perangkat.',
    },
    {
        id: 'monitoring-server-jaringan',
        solutionSlug: 'it-terurus',
        name: 'Monitoring server dan jaringan',
        summary: 'Pemantauan kondisi layanan penting agar gangguan diketahui lebih awal.',
    },
    {
        id: 'backup-pengujian-pemulihan',
        solutionSlug: 'it-terurus',
        name: 'Backup dan pengujian pemulihan',
        summary: 'Pencadangan data penting dan uji pemulihan berkas sesuai jadwal yang disepakati.',
    },
    {
        id: 'laporan-kondisi-it',
        solutionSlug: 'it-terurus',
        name: 'Laporan kondisi IT',
        summary: 'Catatan pekerjaan, kondisi perangkat, dan rekomendasi tindak lanjut untuk evaluasi.',
    },
    {
        id: 'aplikasi-bisnis-kustom',
        solutionSlug: 'software-ai',
        name: 'Aplikasi bisnis kustom',
        summary: 'Aplikasi web atau internal yang mengikuti alur kerja perusahaan atau usaha.',
    },
    {
        id: 'pos-kasir',
        solutionSlug: 'software-ai',
        name: 'POS kasir',
        summary: 'Katalog produk, transaksi, stok, dan laporan penjualan untuk desktop atau tablet Android.',
    },
    {
        id: 'absensi-booking',
        solutionSlug: 'software-ai',
        name: 'Absensi dan booking',
        summary: 'Pencatatan kehadiran, jadwal, pemesanan, dan rekap data.',
    },
    {
        id: 'ticketing-helpdesk',
        solutionSlug: 'software-ai',
        name: 'Ticketing dan helpdesk',
        summary: 'Keluhan tercatat sebagai tiket dengan kategori, urgensi, penanggung jawab, dan status.',
    },
    {
        id: 'chatbot-asisten-ai',
        solutionSlug: 'software-ai',
        name: 'Chatbot dan asisten AI',
        summary: 'Bantuan menjawab pertanyaan berulang dari informasi usaha atau dokumen internal yang disepakati.',
    },
    {
        id: 'pengadaan-perangkat-kerja',
        solutionSlug: 'infrastruktur-perangkat',
        name: 'Pengadaan PC, laptop, dan printer',
        summary: 'Pemilihan dan penyiapan perangkat kerja sesuai kebutuhan dan anggaran yang disepakati.',
    },
    {
        id: 'rakit-pc-workstation',
        solutionSlug: 'infrastruktur-perangkat',
        name: 'Rakit PC workstation',
        summary: 'Perakitan dan penyiapan awal PC untuk pekerjaan kantor, desain, atau operasional.',
    },
    {
        id: 'pemasangan-jaringan-kantor',
        solutionSlug: 'infrastruktur-perangkat',
        name: 'Pemasangan jaringan kantor',
        summary: 'Penataan jaringan kabel dan nirkabel antar-ruang kerja.',
    },
    {
        id: 'server-hosting-mandiri',
        solutionSlug: 'infrastruktur-perangkat',
        name: 'Penyiapan server dan hosting mandiri',
        summary: 'Pemasangan server, pengaturan dasar, backup, dan akses jarak jauh yang aman.',
    },
    {
        id: 'tata-ruang-visualisasi-3d',
        solutionSlug: 'infrastruktur-perangkat',
        name: 'Penataan ruang dan visualisasi 3D',
        summary: 'Perencanaan titik perangkat dan jalur kabel bersama mitra tata ruang sebelum pemasangan.',
    },
];

export function getCatalogGroups(
    items: readonly CatalogItem[] = CATALOG_ITEMS,
): readonly CatalogGroupSection[] {
    return SOLUTIONS.map((solution) => ({
        number: solution.number,
        slug: solution.slug,
        name: solution.name,
        modelLabel: solution.modelLabel,
        items: items.filter((item) => item.solutionSlug === solution.slug),
    }));
}