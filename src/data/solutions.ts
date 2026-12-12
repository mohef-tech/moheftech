export type SolutionSlug =
    | 'it-terurus'
    | 'software-ai'
    | 'infrastruktur-perangkat';

export interface SolutionBoundaryRule {
    readonly title: string;
    readonly points: readonly string[];
}

export interface SolutionCollaborationNote {
    readonly heading: string;
    readonly summary: string;
    readonly mohefResponsibility: string;
    readonly partnerResponsibility: string;
    readonly attributionText: string;
}

export type SolutionTone = 'mist' | 'blue' | 'navy';

export interface SolutionGroup {
    readonly number: '01' | '02' | '03';
    readonly tone: SolutionTone;
    readonly slug: SolutionSlug;
    readonly href: `/solusi/${SolutionSlug}`;
    readonly name: string;
    readonly modelLabel: string;
    readonly shortSummary: string;
    readonly boundaryNote: string;
    readonly benefitHeadline: string;
    readonly introParagraph: string;
    readonly workScopes: readonly string[];
    readonly boundaryRule?: SolutionBoundaryRule;
    readonly collaborationNote?: SolutionCollaborationNote;
}

export const SOLUTIONS: readonly SolutionGroup[] = [
    {
        number: '01',
        tone: 'mist',
        slug: 'it-terurus',
        href: '/solusi/it-terurus',
        name: 'IT Terurus',
        modelLabel: 'Layanan langganan perawatan sistem berjalan',
        shortSummary:
            'Bantuan kendala harian, perawatan berkala, pemantauan, pencadangan data, dan laporan kondisi untuk perangkat serta jaringan yang sudah aktif.',
        boundaryNote:
            'Untuk sistem yang sudah ada, bukan pengadaan paket perangkat baru.',
        benefitHeadline:
            'Sistem yang sudah berjalan tetap terawat',
        introParagraph:
            'Layanan langganan untuk perusahaan dan usaha yang sudah memiliki perangkat atau jaringan aktif, tetapi membutuhkan bantuan teknis rutin untuk merawat, memantau, dan menangani kendala harian dengan jadwal serta ruang lingkup yang disepakati.',
        workScopes: [
            'Helpdesk, yaitu pencatatan dan penanganan kendala teknis pengguna sehari-hari pada komputer kerja, aplikasi kantor, printer, dan koneksi jaringan.',
            'Maintenance atau perawatan berkala untuk pembersihan sistem, pembaruan perangkat lunak, dan pengecekan kesehatan perangkat keras.',
            'Monitoring atau pemantauan kondisi server, jaringan lokal, dan layanan penting sesuai akses yang diberikan agar gangguan diketahui lebih awal.',
            'Backup atau pencadangan data rutin serta pengujian pemulihan berkas penting sesuai jadwal, media penyimpanan, dan batas tanggung jawab data yang disepakati.',
            'Laporan kondisi perangkat dan catatan pekerjaan perawatan sebagai bahan evaluasi.',
        ],
        boundaryRule: {
            title: 'Batas tanggung jawab perangkat pada IT Terurus',
            points: [
                'Layanan ini mencakup pekerjaan perawatan atau maintenance saja, tanpa janji SLA.',
                'Biaya pembelian maupun penggantian unit perangkat tidak termasuk dalam langganan perawatan.',
                'Perangkat yang rusak karena faktor umur pakai atau riwayat pemakaian tidak jelas bukan tanggung jawab penggantian Mohef Tech; klien membeli perangkat penggantinya dan Mohef Tech melanjutkan perawatannya.',
                'Perangkat dengan riwayat pemakaian yang tidak jelas akan dicek atau disurvei terlebih dahulu sebelum diputuskan layak masuk perawatan atau harus diganti.',
                'Pemasangan dan konfigurasi perangkat pengganti satuan termasuk cakupan perawatan (biaya unit perangkat tetap tanggungan klien), sedangkan penggantian satu paket besar sekaligus masuk proyek kelompok 03 Infrastruktur dan Perangkat.',
            ],
        },
    },
    {
        number: '02',
        tone: 'blue',
        slug: 'software-ai',
        href: '/solusi/software-ai',
        name: 'Software & AI',
        modelLabel: 'Pekerjaan pembuatan aplikasi, integrasi AI, dan otomasi',
        shortSummary:
            'Aplikasi bisnis, database, POS kasir, absensi, booking, ticketing, chatbot, dan otomasi pencatatan sesuai alur kerja yang disepakati.',
        boundaryNote:
            'Ruang lingkup, data, dan hasil pengujian disepakati sebelum dipakai.',
        benefitHeadline:
            'Software mengikuti cara kerja perusahaan atau usahamu',
        introParagraph:
            'Kami membangun aplikasi, menata database sebagai tempat data tersimpan dan dicari kembali, mengintegrasikan asisten AI, serta mengotomasi pencatatan agar data yang tersebar menjadi rapi.',
        workScopes: [
            'Pembuatan aplikasi bisnis web maupun internal yang disesuaikan dengan alur kerja perusahaan atau usaha.',
            'Perancangan dan penataan database agar penyimpanan, pencarian, dan rekap data berjalan rapi.',
            'Pembangunan POS kasir, pencatatan absensi, sistem booking jadwal, dan ticketing untuk mencatat keluhan, penanggung jawab, serta status penanganan.',
            'Integrasi AI dan chatbot untuk membantu menjawab pertanyaan berulang dari informasi usaha atau dokumen internal yang disepakati, dengan hak akses yang diatur dan hasil penting tetap ditinjau manusia.',
            'Otomasi alur administrasi dan pemindahan data antar-sistem untuk mengurangi pekerjaan input berulang.',
        ],
    },
    {
        number: '03',
        tone: 'navy',
        slug: 'infrastruktur-perangkat',
        href: '/solusi/infrastruktur-perangkat',
        name: 'Infrastruktur & Perangkat',
        modelLabel: 'Proyek pengadaan, pemasangan, dan kolaborasi ruang 3D',
        shortSummary:
            'Pengadaan dan pemasangan server, jaringan, PC, laptop, dan printer. Penataan ruang serta visualisasi 3D dikerjakan bersama mitra tata ruang.',
        boundaryNote:
            'Untuk proyek baru atau penggantian satu paket besar.',
        benefitHeadline:
            'Perangkat dan jaringan siap dipakai sejak awal',
        introParagraph:
            'Layanan berbasis proyek untuk menyiapkan infrastruktur IT dari awal, memperluas jaringan kantor, atau mengganti perangkat kerja dalam satu paket pengadaan dan pemasangan sesuai ruang lingkup yang disepakati.',
        workScopes: [
            'Pengadaan dan pemasangan unit server beserta pengaturan dasar ruang dan rak perangkat.',
            'Pemasangan dan penataan jaringan kabel maupun nirkabel antar-ruangan kerja.',
            'Pengadaan, perakitan, dan penyiapan awal PC, laptop, printer, serta perangkat pendukung kerja.',
            'Penyiapan perangkat di lokasi sesuai ruang lingkup proyek hingga unit yang disepakati siap dipakai pengguna.',
            'Perencanaan tata ruang dan visualisasi desain 3D untuk menyiapkan penempatan meja kerja, jalur kabel, dan titik perangkat sebelum pemasangan dimulai.',
        ],
        boundaryRule: {
            title: 'Garis batas antara kelompok 03 dan kelompok 01',
            points: [
                'Kelompok 03 menangani proyek pengadaan perangkat baru, pemasangan awal, penataan jaringan baru, serta penggantian perangkat satu paket besar sekaligus.',
                'Setelah proyek pemasangan selesai dan diserahterimakan, perawatan rutin jangka panjang dapat dilanjutkan melalui layanan langganan kelompok 01 IT Terurus.',
            ],
        },
        collaborationNote: {
            heading: 'Pembagian peran pada kolaborasi desain ruang 3D',
            summary:
                'Untuk kebutuhan penataan ruangan yang menggabungkan pekerjaan fisik ruangan dan perangkat teknologi, pengerjaan dilakukan melalui kolaborasi terbuka dengan pembagian tanggung jawab yang terpisah.',
            mohefResponsibility:
                'Mohef Tech bertanggung jawab atas perencanaan titik jaringan, instalasi perangkat keras, dan penyiapan infrastruktur IT sesuai ruang lingkup proyek yang disepakati.',
            partnerResponsibility:
                'Mitra tata ruang bertanggung jawab atas perencanaan tata letak ruangan dan pemodelan desain ruang 3D.',
            attributionText: 'Didukung mitra tata ruang.',
        },
    },
] as const;

export const SOLUTION_BOUNDARY_SUMMARY = {
    heading: 'Batas Layanan yang Jelas antara Perawatan Sistem Berjalan dan Proyek Pengadaan',
    description:
        'Agar ruang lingkup pekerjaan terdefinisi dengan jelas sejak tahap konsultasi awal, layanan perawatan rutin dipisahkan secara tegas dari proyek pengadaan dan pemasangan perangkat.',
    managedItTitle: 'IT Terurus',
    managedItScope:
        'Perawatan sistem dan perangkat yang telah beroperasi, meliputi layanan helpdesk, pemeliharaan berkala, pemantauan sistem, pencadangan data, dan pelaporan rutin. Layanan ini tidak mencakup pembelian perangkat baru.',
    infrastructureTitle: 'Infrastruktur & Perangkat',
    infrastructureScope:
        'Pengadaan perangkat baru, instalasi jaringan dan server, penggantian perangkat dalam satu paket, serta penyiapan tata ruang bersama mitra.',
} as const;

export function getSolutionBySlug(slug: string): SolutionGroup | undefined {
    return SOLUTIONS.find((item) => item.slug === slug);
}