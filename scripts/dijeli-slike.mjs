// JPG kopije infografika za dijeljenje (Pinterest i dijeljenje slike s mobitela traže JPG/PNG).
// Stvaraju se pri svakom buildu (kao manje verzije slika); preuzimaju se tek kad netko klikne "Podijeli".
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { jeInfografika, slikaZaDijeljenje } from '../src/lib/dijeljenje.mjs';

export default function dijeliSlike() {
  return {
    name: 'cultivias-dijeli-slike',
    hooks: {
      'astro:config:setup': async ({ logger }) => {
        const content = 'src/content/articles';
        const slike = new Set();
        for (const file of fs.readdirSync(content)) {
          if (!file.endsWith('.md')) continue;
          const tekst = fs.readFileSync(path.join(content, file), 'utf8');
          for (const m of tekst.matchAll(/!\[([^\]]*)\]\((\/images\/[^)\s]+)\)/g)) {
            if (jeInfografika(m[1], m[2])) slike.add(m[2]);
          }
        }
        let napravljeno = 0;
        for (const src of slike) {
          const ulaz = path.join('public', src);
          if (!fs.existsSync(ulaz)) continue;
          const izlaz = path.join('public', slikaZaDijeljenje(src));
          if (fs.existsSync(izlaz) && fs.statSync(izlaz).mtimeMs >= fs.statSync(ulaz).mtimeMs) continue;
          fs.mkdirSync(path.dirname(izlaz), { recursive: true });
          await sharp(ulaz).rotate().flatten({ background: '#ffffff' }).jpeg({ quality: 88, mozjpeg: true }).toFile(izlaz);
          napravljeno++;
        }
        logger.info(`Slike za dijeljenje (JPG): ${napravljeno} novih, ukupno ${slike.size}`);
      },
    },
  };
}
