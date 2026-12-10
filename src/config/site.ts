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
    domainPlaceholder: '[PLACEHOLDER_DOMAIN_FINAL]',
    whatsappDisplay: '082336744354',
    whatsappInternational: '6282336744354',
} as const;

export function buildWhatsAppMessage(context: WhatsAppContext): string {
    switch (context.type) {
        case 'solution':
            return `Halo Mohef Tech, saya ingin konsultasi gratis mengenai solusi ${context.solutionName} untuk instansi atau usaha kami di ${SITE_CONFIG.serviceRegion}.`;
        case 'catalog':
            return `Halo Mohef Tech, saya ingin konsultasi gratis mengenai item ${context.itemName} dari katalog Mohef Tech.`;
        case 'general':
        default:
            return `Halo Mohef Tech, saya ingin konsultasi gratis mengenai kebutuhan IT instansi atau usaha kami di ${SITE_CONFIG.serviceRegion}.`;
    }
}

export function buildWhatsAppUrl(context: WhatsAppContext = { type: 'general' }): string {
    const message = encodeURIComponent(buildWhatsAppMessage(context));
    return `https://wa.me/${SITE_CONFIG.whatsappInternational}?text=${message}`;
}