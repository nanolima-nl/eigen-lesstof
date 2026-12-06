// Controleert de handleiding: elk voorbeeldpakket en elk JSON-fragment met "def=..." past in het schema, en elke interne link
// in de gebouwde site (dist/) wijst naar iets wat bestaat. Draai na `npm run build`.
import Ajv2020 from 'ajv/dist/2020.js';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const schema = JSON.parse(readFileSync('../schema/nano-pakket.schema.json', 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: false });
ajv.addSchema(schema);
const fouten = [];
const check = (ref, data, waar) => {
    const validate = ajv.getSchema(ref);
    if (!validate(data)) fouten.push(`${waar}: ${ajv.errorsText(validate.errors, { separator: '\n  ' })}`);
};

let aantal = 0;
for (const bestand of readdirSync('../voorbeelden').filter(f => f.endsWith('.json'))) {
    check(schema.$id, JSON.parse(readFileSync(join('../voorbeelden', bestand), 'utf8')), `voorbeelden/${bestand}`);
    aantal++;
}

const pagina = dir => readdirSync(dir).flatMap(f => statSync(join(dir, f)).isDirectory() ? pagina(join(dir, f)) : [join(dir, f)]);
for (const bestand of pagina('src/content/docs').filter(f => ['.md', '.mdx'].includes(extname(f)))) {
    const tekst = readFileSync(bestand, 'utf8');
    for (const blok of tekst.matchAll(/```json def=([a-z-]+)\r?\n([\s\S]*?)```/g)) {
        const ref = blok[1] === 'pakket' ? schema.$id : `${schema.$id}#/$defs/${blok[1]}`;
        try {
            check(ref, JSON.parse(blok[2]), `${bestand} (${blok[1]})`);
        } catch (e) {
            fouten.push(`${bestand} (${blok[1]}): geen geldige JSON: ${e.message}`);
        }
        aantal++;
    }
}

if (existsSync('dist')) {
    const base = '/eigen-lesstof/';
    for (const html of pagina('dist').filter(f => f.endsWith('.html'))) {
        for (const [, href] of readFileSync(html, 'utf8').matchAll(/href="([^"#?]+)/g)) {
            if (!href.startsWith(base)) continue;
            const pad = join('dist', href.slice(base.length));
            const bestaat = href.endsWith('/') ? existsSync(join(pad, 'index.html')) : existsSync(pad);
            if (!bestaat) fouten.push(`${html}: dode link ${href}`);
        }
    }
}

if (fouten.length) {
    console.error([...new Set(fouten)].join('\n'));
    process.exit(1);
}
console.log(`In orde: ${aantal} pakketten en fragmenten passen in het schema${existsSync('dist') ? ', geen dode links' : ''}.`);
