// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

/** De handleiding staat op GitHub Pages; zie de README in de root van de repository. */
export default defineConfig({
    site: 'https://nanolima-nl.github.io',
    base: '/eigen-lesstof',
    trailingSlash: 'always',
    integrations: [
        starlight({
            title: 'Eigen lesstof maken',
            description: 'Handleiding voor ouders en leraren: zelf oefeningen, vragen en modules maken voor Stofferblik, in de app, met AI of als bestand.',
            defaultLocale: 'root',
            locales: { root: { label: 'Nederlands', lang: 'nl' } },
            logo: { src: './src/assets/logo.svg', alt: 'Stofferblik' },
            favicon: '/favicon.svg',
            // Naast de SVG: PNG en ICO voor browsers zonder SVG-icoon en voor de zoekresultaten van Google (minstens 48 pixels).
            head: [
                { tag: 'link', attrs: { rel: 'icon', href: '/eigen-lesstof/favicon.ico', sizes: '48x48' } },
                { tag: 'link', attrs: { rel: 'icon', type: 'image/png', href: '/eigen-lesstof/favicon-96.png', sizes: '96x96' } },
                { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/eigen-lesstof/apple-touch-icon.png' } }
            ],
            customCss: ['./src/styles/huisstijl.css'],
            components: { Footer: './src/components/Voet.astro', SocialIcons: './src/components/NaarStofferblik.astro' },
            editLink: { baseUrl: 'https://github.com/nanolima-nl/eigen-lesstof/edit/main/site/' },
            lastUpdated: true,
            sidebar: [
                { label: 'Beginnen', items: [
                    { label: 'Wat is eigen lesstof?', slug: 'index' },
                    { label: 'Snel beginnen', slug: 'snel-beginnen' }
                ] },
                { label: 'Maken', items: [
                    { label: 'In de app', slug: 'maken-in-de-app' },
                    { label: 'Met je eigen AI-hulp', slug: 'maken-met-ai' },
                    { label: 'Per AI-hulp', slug: 'ai-hulpen' },
                    { label: 'Als bestand', slug: 'maken-als-bestand' },
                    { label: 'Goede vragen schrijven', slug: 'goede-vragen' }
                ] },
                { label: 'Pakketformaat', items: [
                    { label: 'Opbouw', slug: 'formaat/opbouw' },
                    { label: 'Leerdoelen en niveaus', slug: 'formaat/leerdoelen' },
                    { label: 'Oefenvormen', slug: 'formaat/oefenvormen' },
                    { label: 'Weergaven', slug: 'formaat/weergaven' },
                    { label: 'Kaarten', slug: 'formaat/kaarten' },
                    { label: 'Uitleg vooraf', slug: 'formaat/uitleg' },
                    { label: 'Woordenlijsten', slug: 'formaat/woordenlijsten' },
                    { label: 'Beeldbanken', slug: 'formaat/beeldbanken' },
                    { label: 'Tekenstijl (optioneel)', slug: 'formaat/tekenstijl' },
                    { label: 'Toetsen', slug: 'formaat/toetsen' },
                    { label: 'JSON Schema', slug: 'formaat/schema' }
                ] },
                { label: 'Gebruiken', items: [
                    { label: 'Toewijzen en delen', slug: 'delen' },
                    { label: 'Voorbeelden', slug: 'voorbeelden' },
                    { label: 'Foutmeldingen', slug: 'foutmeldingen' }
                ] }
            ]
        })
    ]
});
