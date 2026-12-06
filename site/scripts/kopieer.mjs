// Zet de bestanden uit de root van de repository (gemaakt door de app, zie README) in public/, zodat de site ze serveert.
import { cpSync, mkdirSync } from 'node:fs';

for (const map of ['schema', 'voorbeelden', 'instructie']) {
    mkdirSync(`public/${map}`, { recursive: true });
    cpSync(`../${map}`, `public/${map}`, { recursive: true });
}
