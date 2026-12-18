import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Asumsi langkah 6 (2026-12-16): domain custom belum diputuskan, jadi site URL
// memakai subdomain Cloudflare Pages. Bila domain final sudah ada, ganti satu
// baris ini (dan SITE_CONFIG.siteUrl di src/config/site.ts) lalu build ulang;
// canonical, Open Graph, robots, dan sitemap mengikuti otomatis.
export default defineConfig({
    site: 'https://moheftech.pages.dev',
    output: 'static',
    trailingSlash: 'ignore',
    build: {
        format: 'directory',
    },
    integrations: [sitemap()],
});
