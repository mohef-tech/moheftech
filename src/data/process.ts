export interface ProcessStep {
    readonly stepOrder: 1 | 2 | 3;
    readonly icon: 'chat' | 'survey' | 'check-circle';
    readonly title: string;
    readonly description: string;
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
    {
        stepOrder: 1,
        icon: 'chat',
        title: 'Konsultasi',
        description:
            'Anda menyampaikan masalah yang dihadapi, perangkat atau sistem yang sudah ada, serta gambaran jumlah pengguna atau lokasi melalui WhatsApp.',
    },
    {
        stepOrder: 2,
        icon: 'survey',
        title: 'Survei dan Rancangan',
        description:
            'Kami memeriksa kondisi lapangan atau alur kerja yang berjalan, lalu menyusun rancangan pekerjaan dan rincian batas tanggung jawab sebelum pengerjaan dimulai.',
    },
    {
        stepOrder: 3,
        icon: 'check-circle',
        title: 'Pengerjaan dan Serah Terima',
        description:
            'Pekerjaan dilaksanakan sesuai rancangan yang disepakati, diuji bersama pengguna di lokasi, dan diserahterimakan dengan catatan teknis yang jelas.',
    },
] as const;