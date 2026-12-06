// Google Search Console haalt de XML-sitemap van een github.io-projectsite niet goed op. Een tekstsitemap
// (één adres per regel) werkt wel. Dit script maakt na de build dist/sitemap.txt uit de sitemap van Astro.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const adressen = readdirSync(dist)
    .filter(f => /^sitemap-\d+\.xml$/.test(f))
    .flatMap(f => [...readFileSync(join(dist, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
if (adressen.length === 0) throw new Error('Geen adressen gevonden in de sitemap van Astro.');
writeFileSync(join(dist, 'sitemap.txt'), [...new Set(adressen)].join('\n') + '\n');
console.log(`sitemap.txt: ${adressen.length} adressen`);
