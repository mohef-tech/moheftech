import { defineConfig } from 'astro/config';

// Properti `site` sengaja belum diisi sampai domain final ditetapkan menjelang rilis.
export default defineConfig({
    output: 'static',
    trailingSlash: 'ignore',
    build: {
        format: 'directory',
    },
});