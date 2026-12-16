import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = 'https://d4bit.github.io';

export default defineConfig({
    site: SITE,
    integrations: [
        sitemap({
            // /blog carries noindex until it has posts; keep it out of the sitemap
            // so the two signals agree.
            filter: (page) => !page.includes('/blog'),
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
