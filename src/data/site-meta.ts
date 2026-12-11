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
        title: 'Mohef Tech | Layanan IT B2B di Mojokerto',
        description:
            'Penyedia layanan IT B2B di Mojokerto untuk perawatan sistem berjalan (IT Terurus), pembuatan software dan integrasi AI, serta pengadaan infrastruktur dan perangkat.',
    },
    solutions: {
        title: 'Solusi IT B2B | Mohef Tech Mojokerto',
        description:
            'Tiga kelompok solusi IT B2B Mohef Tech di Mojokerto: IT Terurus, Software dan AI, serta Infrastruktur dan Perangkat dengan batas layanan yang jelas.',
    },
    catalog: {
        title: 'Katalog Solusi dan Perangkat | Mohef Tech Mojokerto',
        description:
            'Indeks referensi solusi dan perangkat IT B2B Mohef Tech di Mojokerto. Rincian kebutuhan dan penyesuaian dibahas langsung melalui konsultasi gratis di WhatsApp.',
    },
    about: {
        title: 'Tentang Mohef Tech | Penyedia Layanan IT B2B Mojokerto',
        description:
            'Profil singkat Mohef Tech sebagai penyedia layanan IT B2B di Mojokerto, cara kerja tiga tahap, serta segmen pemerintahan, pendidikan, kesehatan, kecantikan, dan UMKM/Startup.',
    },
    contact: {
        title: 'Kontak Konsultasi Gratis | Mohef Tech Mojokerto',
        description:
            'Mulai konsultasi gratis kebutuhan IT instansi atau usaha Anda di Mojokerto langsung melalui WhatsApp resmi Mohef Tech.',
    },
    notFound: {
        title: 'Halaman Tidak Ditemukan | Mohef Tech',
        description:
            'Halaman yang Anda buka tidak tersedia. Kembali ke beranda Mohef Tech atau mulai konsultasi gratis melalui WhatsApp.',
    },
} as const satisfies Record<string, PageMeta>;

export const ABOUT_CONTENT = {
    eyebrow: 'Tentang Mohef Tech · Mojokerto',
    headline: 'Penyedia layanan IT B2B untuk instansi dan usaha di Mojokerto',
    paragraphs: [
        'Mohef Tech berbasis di Mojokerto dan berfokus menyediakan layanan teknologi informasi untuk kebutuhan instansi maupun pelaku usaha.',
        'Pekerjaan dibagi secara jelas ke dalam tiga kelompok sejajar: perawatan sistem yang sudah berjalan (IT Terurus), pembuatan aplikasi bisnis dan integrasi AI (Software dan AI), serta proyek pengadaan dan pemasangan perangkat keras maupun jaringan (Infrastruktur dan Perangkat).',
        'Pemisahan ini menjaga agar setiap calon klien mengetahui sejak awal apakah kebutuhannya masuk perawatan rutin, pengembangan perangkat lunak, atau proyek pemasangan fisik.',
    ],
    segmentsHeading: 'Segmen yang dilayani pada tahap awal',
    segmentsIntro:
        'Layanan B2B Mohef Tech diarahkan untuk mendukung kebutuhan kerja pada lima segmen utama di wilayah Mojokerto.',
} as const;

export const CONTACT_CONTENT = {
    eyebrow: 'Kontak · Mojokerto',
    headline: 'Mulai konsultasi gratis langsung melalui WhatsApp',
    intro:
        'Wilayah layanan tahap awal Mohef Tech berfokus di Mojokerto. Agar pembahasan awal berjalan cepat dan tepat sasaran, siapkan tiga informasi dasar berikut sebelum menghubungi kami.',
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