import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = 'https://d4bit.github.io';

export default defineConfig({
    site: SITE,
    // Inglés en "/" y español en "/es/". Los textos están en src/i18n.
    i18n: { defaultLocale: 'en', locales: ['en', 'es'] },
    // Las insignias originales miden 1.893 px: se reducen al compilar.
    image: { domains: ['developer.salesforce.com'] },
    integrations: [
        sitemap({
            i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
            // /blog carries noindex until it has posts; keep it out of the sitemap
            // so the two signals agree.
            filter: (page) => !page.includes('/blog'),
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
