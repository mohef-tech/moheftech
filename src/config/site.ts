export type WhatsAppContext =
    | { type: 'general' }
    | { type: 'solution'; solutionName: string }
    | { type: 'catalog'; itemName: string };

export const SITE_CONFIG = {
    brandName: 'Mohef Tech',
    headerWordmark: 'Mohef',
    headerAriaLabel: 'Mohef Tech — Beranda',
    serviceRegion: 'Mojokerto',
    hostingPlatform: 'Cloudflare Workers Static Assets',
    // Asumsi langkah 6: subdomain Cloudflare Pages sampai domain custom
    // diputuskan. Samakan dengan `site` di astro.config.mjs bila diganti.
    siteUrl: 'https://moheftech.pages.dev',
    whatsappDisplay: '082336744354',
    whatsappInternational: '6282336744354',
} as const;

export function buildWhatsAppMessage(context: WhatsAppContext): string {
    const preparation = [
        '',
        'Masalah atau kebutuhan:',
        'Sistem/perangkat yang sudah ada:',
        'Jumlah pengguna/lokasi:',
    ].join('\n');

    switch (context.type) {
        case 'solution':
            return `Halo Mohef Tech, saya ingin konsultasi gratis mengenai solusi ${context.solutionName} untuk perusahaan atau usaha kami di ${SITE_CONFIG.serviceRegion}.${preparation}`;
        case 'catalog':
            return `Halo Mohef Tech, saya ingin konsultasi gratis mengenai ${context.itemName} dari katalog Mohef Tech.${preparation}`;
        case 'general':
        default:
            return `Halo Mohef Tech, saya ingin konsultasi gratis mengenai kebutuhan IT perusahaan atau usaha kami di ${SITE_CONFIG.serviceRegion}.${preparation}`;
    }
}

export function buildWhatsAppUrl(context: WhatsAppContext = { type: 'general' }): string {
    const message = encodeURIComponent(buildWhatsAppMessage(context));
    return `https://wa.me/${SITE_CONFIG.whatsappInternational}?text=${message}`;
}