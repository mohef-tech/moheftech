export interface NavItem {
    readonly label: string;
    readonly href: string;
}

export interface PageMeta {
    readonly title: string;
    readonly description: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
    { label: 'Solusi', href: '/solusi' },
    { label: 'Katalog', href: '/katalog' },
    { label: 'Tentang', href: '/tentang' },
] as const;

export const FOOTER_SITEMAP_ITEMS: readonly NavItem[] = [
    { label: 'Beranda', href: '/' },
    { label: 'Solusi', href: '/solusi' },
    { label: 'Katalog', href: '/katalog' },
    { label: 'Tentang', href: '/tentang' },
] as const;

export const PAGE_META = {
    home: {
        title: 'Mohef Tech | Konsultan dan Layanan IT di Mojokerto',
        description:
            'Mohef Tech membantu perusahaan dan usaha di Mojokerto merawat sistem yang sudah berjalan, membangun software dan AI, serta menyiapkan infrastruktur dan perangkat.',
    },
    solutions: {
        title: 'Solusi IT | Mohef Tech Mojokerto',
        description:
            'Tiga jalur solusi Mohef Tech di Mojokerto: IT Terurus, Software dan AI, serta Infrastruktur dan Perangkat dengan batas layanan yang jelas.',
    },
    catalog: {
        title: 'Katalog Contoh Pekerjaan IT | Mohef Tech Mojokerto',
        description:
            'Contoh pekerjaan IT Terurus, Software dan AI, serta Infrastruktur dan Perangkat yang dapat dikonsultasikan bersama Mohef Tech di Mojokerto.',
    },
    about: {
        title: 'Tentang Mohef Tech | Konsultan dan Layanan IT Mojokerto',
        description:
            'Mohef Tech adalah konsultan dan penyedia layanan IT di Mojokerto dengan batas layanan, cara kerja, dan tanggung jawab yang disepakati sejak awal.',
    },
    notFound: {
        title: 'Halaman Tidak Ditemukan | Mohef Tech',
        description:
            'Halaman yang Anda buka tidak tersedia. Kembali ke beranda Mohef Tech atau mulai konsultasi gratis melalui WhatsApp.',
    },
} as const satisfies Record<string, PageMeta>;

export const ABOUT_CONTENT = {
    eyebrow: 'Tentang Mohef Tech · Mojokerto',
    headline: 'Satu pintu untuk persoalan IT perusahaan atau usaha Anda',
    paragraphs: [
        'Mohef Tech berbasis di Mojokerto, berawal dari servis laptop, PC, dan printer, lalu berkembang ke pembangunan software, database, dan integrasi AI. Sekarang perusahaan dan usaha bisa menangani kebutuhan IT-nya dalam satu pintu.',
        'Pekerjaan dibagi menjadi tiga jalur sejajar: merawat sistem yang sudah berjalan, membangun software dan AI, serta menyiapkan infrastruktur dan perangkat. Pembagian ini membuat batas perawatan rutin, pengembangan, dan proyek pemasangan jelas sejak konsultasi.',
        'Setiap pekerjaan dimulai dari masalah yang dihadapi, dilanjutkan pemetaan kondisi atau alur kerja, lalu ruang lingkup dan batas tanggung jawab disepakati sebelum pengerjaan. Hasilnya diuji bersama pengguna dan diserahterimakan dengan catatan yang jelas. Sebagian karya yang sudah dibangun dapat dilihat pada Portofolio di Beranda.',
    ],
    segmentsHeading: 'Fokus segmen tahap awal',
    segmentsIntro:
        'Layanan diarahkan untuk kebutuhan IT pada lima bidang berikut di wilayah Mojokerto.',
} as const;

