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
            'Merawat komputer kerja, server, jaringan, dan pencadangan data yang sudah berjalan melalui helpdesk, maintenance berkala, monitoring, backup, dan laporan rutin.',
        boundaryNote:
            'Fokus merawat sistem dan perangkat yang sudah ada, bukan proyek pengadaan paket perangkat baru.',
        benefitHeadline:
            'Sistem dan perangkat yang sudah berjalan tetap terawat tanpa mengganggu kerja harian',
        introParagraph:
            'Layanan langganan untuk instansi dan usaha yang sudah memiliki perangkat atau jaringan aktif, tetapi membutuhkan tim teknis untuk merawat, memantau, dan menangani kendala harian secara rutin.',
        workScopes: [
            'Helpdesk untuk penanganan kendala teknis pengguna sehari-hari pada komputer kerja, aplikasi kantor, dan koneksi jaringan.',
            'Maintenance berkala untuk pembersihan sistem, pembaruan perangkat lunak, dan pengecekan kesehatan perangkat keras.',
            'Monitoring kondisi server, jaringan lokal, dan layanan penting agar gangguan terdeteksi lebih awal.',
            'Backup data rutin serta pengujian pemulihan berkas penting sesuai jadwal yang disepakati.',
            'Penyusunan laporan kondisi perangkat dan catatan pekerjaan perawatan sebagai bahan evaluasi pimpinan.',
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
            'Membangun aplikasi bisnis, menata database, mengerjakan sistem POS, absensi, booking, ticketing, integrasi AI atau chatbot, serta otomasi pencatatan kerja.',
        boundaryNote:
            'Pekerjaan pengembangan perangkat lunak dan integrasi alur digital sesuai kebutuhan instansi atau usaha.',
        benefitHeadline:
            'Bangun aplikasi bisnis dan otomasi kerja sesuai alur instansi atau usaha Anda',
        introParagraph:
            'Kami mengerjakan pembangunan perangkat lunak, penataan database, integrasi asisten AI, dan otomasi pencatatan agar pencatatan manual dan data yang tersebar menjadi rapi.',
        workScopes: [
            'Pembuatan aplikasi bisnis web maupun internal yang disesuaikan dengan alur kerja instansi atau usaha.',
            'Perancangan dan penataan database agar penyimpanan, pencarian, dan rekap data berjalan rapi.',
            'Pembangunan sistem kasir (POS), pencatatan absensi, sistem booking jadwal, dan sistem ticketing layanan sesuai kebutuhan.',
            'Integrasi AI dan chatbot untuk membantu menjawab pertanyaan berulang atau merangkum informasi dari dokumen internal.',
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
            'Menangani proyek pengadaan dan pemasangan server, jaringan, PC atau laptop, printer, dukungan perangkat, serta perencanaan tata ruang dan desain 3D.',
        boundaryNote:
            'Fokus pada proyek pengadaan baru, pemasangan fisik, dan penggantian perangkat satu paket besar.',
        benefitHeadline:
            'Siapkan perangkat keras, jaringan, dan tata ruang kerja dalam satu rancangan pemasangan yang rapi',
        introParagraph:
            'Layanan berbasis proyek untuk menyiapkan infrastruktur IT dari awal, memperluas jaringan kantor, atau mengganti perangkat kerja dalam satu paket pengadaan dan pemasangan.',
        workScopes: [
            'Pengadaan dan pemasangan unit server beserta pengaturan dasar ruang dan rak perangkat.',
            'Pemasangan dan penataan jaringan kabel maupun nirkabel antar-ruangan kerja.',
            'Pengadaan, perakitan, dan penyiapan awal PC, laptop, printer, serta perangkat pendukung kerja.',
            'Dukungan penyiapan perangkat di lokasi hingga seluruh unit siap dipakai oleh pengguna.',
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
                'Mohef Tech bertanggung jawab penuh atas perencanaan titik jaringan, instalasi perangkat keras, dan penyiapan infrastruktur IT.',
            partnerResponsibility:
                'Mitra tata ruang bertanggung jawab atas perencanaan tata letak ruangan dan pemodelan desain ruang 3D.',
            attributionText: 'Didukung mitra tata ruang.',
        },
    },
] as const;

export const SOLUTION_BOUNDARY_SUMMARY = {
    heading: 'Batas jelas antara perawatan sistem berjalan dan proyek pengadaan',
    description:
        'Agar ruang lingkup kerja tidak tumpang tindih sejak awal konsultasi, pekerjaan perawatan rutin dipisahkan dari proyek pengadaan dan pemasangan perangkat.',
    managedItTitle: '01 IT Terurus',
    managedItScope:
        'Merawat sistem dan perangkat yang sudah berjalan melalui helpdesk, maintenance, monitoring, backup, dan laporan rutin, tanpa pembelian paket perangkat baru.',
    infrastructureTitle: '03 Infrastruktur & Perangkat',
    infrastructureScope:
        'Menangani proyek pengadaan perangkat baru, pemasangan jaringan dan server, penggantian perangkat satu paket besar, serta penyiapan tata ruang bersama mitra.',
} as const;

export function getSolutionBySlug(slug: string): SolutionGroup | undefined {
    return SOLUTIONS.find((item) => item.slug === slug);
}