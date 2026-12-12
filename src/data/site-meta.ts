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
    { label: 'Kontak', href: '/kontak' },
] as const;

export const FOOTER_SITEMAP_ITEMS: readonly NavItem[] = [
    { label: 'Beranda', href: '/' },
    { label: 'Solusi', href: '/solusi' },
    { label: 'Katalog', href: '/katalog' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Kontak', href: '/kontak' },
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
    contact: {
        title: 'Kontak Konsultasi Gratis | Mohef Tech Mojokerto',
        description:
            'Mulai konsultasi gratis kebutuhan IT perusahaan atau usahamu di Mojokerto langsung melalui WhatsApp Mohef Tech.',
    },
    notFound: {
        title: 'Halaman Tidak Ditemukan | Mohef Tech',
        description:
            'Halaman yang Anda buka tidak tersedia. Kembali ke beranda Mohef Tech atau mulai konsultasi gratis melalui WhatsApp.',
    },
} as const satisfies Record<string, PageMeta>;

export const ABOUT_CONTENT = {
    eyebrow: 'Tentang Mohef Tech · Mojokerto',
    headline: 'Konsultan dan layanan IT untuk perusahaan dan usaha di Mojokerto',
    paragraphs: [
        'Mohef Tech berbasis di Mojokerto dan membantu perusahaan serta usaha menangani kebutuhan IT dalam satu pintu.',
        'Pekerjaan dibagi menjadi tiga jalur sejajar: merawat sistem yang sudah berjalan, membangun software dan AI, serta menyiapkan infrastruktur dan perangkat. Pembagian ini membuat batas perawatan rutin, pengembangan, dan proyek pemasangan jelas sejak konsultasi.',
        'Setiap pekerjaan dimulai dari masalah yang dihadapi, dilanjutkan pemetaan kondisi atau alur kerja, lalu ruang lingkup dan batas tanggung jawab disepakati sebelum pengerjaan. Hasilnya diuji bersama pengguna dan diserahterimakan dengan catatan yang jelas.',
    ],
    segmentsHeading: 'Fokus segmen tahap awal',
    segmentsIntro:
        'Layanan diarahkan untuk kebutuhan IT pada lima bidang berikut di wilayah Mojokerto.',
} as const;

export const CONTACT_CONTENT = {
    eyebrow: 'Kontak · Mojokerto',
    headline: 'Ceritakan kebutuhan IT perusahaan atau usahamu',
    intro:
        'Wilayah layanan tahap awal berfokus di Mojokerto. Siapkan tiga informasi berikut agar pembahasan awal langsung tepat sasaran.',
    preparationHeading: 'Tiga hal yang perlu disiapkan',
    preparationItems: [
        {
            title: 'Masalah atau kendala yang sedang dihadapi',
            detail:
                'Jelaskan gangguan perangkat, kebutuhan pencatatan aplikasi, atau rencana penyiapan jaringan dan ruangan yang ingin ditangani.',
        },
        {
            title: 'Sistem atau perangkat yang sudah ada',
            detail:
                'Sebutkan perangkat komputer, server, jaringan, atau aplikasi yang saat ini sudah dipakai di lokasi Anda.',
        },
        {
            title: 'Jumlah pengguna atau lokasi',
            detail:
                'Sampaikan perkiraan jumlah pengguna, jumlah unit perangkat, atau berapa ruangan maupun titik lokasi yang terlibat.',
        },
    ],
} as const;