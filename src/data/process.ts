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
            'Kami memeriksa kondisi lapangan atau alur kerja yang berjalan, lalu menyusun rancangan, ruang lingkup, dan batas tanggung jawab untuk disepakati sebelum pengerjaan dimulai.',
    },
    {
        stepOrder: 3,
        icon: 'check-circle',
        title: 'Pengerjaan dan Serah Terima',
        description:
            'Pekerjaan dilaksanakan sesuai rancangan yang disepakati, diuji bersama pengguna, lalu diserahterimakan dengan catatan teknis yang jelas.',
    },
] as const;