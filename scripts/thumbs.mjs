// Manje verzije slika članaka za kartice na naslovnici.
// Stvaraju se pri svakom buildu (i `astro dev`), pa ih za nove članke ne treba raditi ručno.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// Najmanja širina i visina u pikselima (kartice slike obrezuju s object-cover).
const SIZES = { sm: [200, 200], md: [800, 400] };

export default function thumbs() {
  return {
    name: 'cultivias-thumbs',
    hooks: {
      'astro:config:setup': async ({ logger }) => {
        const content = 'src/content/articles';
        const images = new Set();
        for (const file of fs.readdirSync(content)) {
          if (!file.endsWith('.md')) continue;
          const m = fs.readFileSync(path.join(content, file), 'utf8')
            .match(/^image:\s*["']?(\/images\/.+?)["']?\s*$/m);
          if (m && /\.(webp|jpe?g|png)$/i.test(m[1])) images.add(m[1]);
        }
        let made = 0;
        for (const src of images) {
          const input = path.join('public', src);
          if (!fs.existsSync(input)) continue;
          for (const [size, [width, height]] of Object.entries(SIZES)) {
            const output = path.join('public/images/thumbs', size, path.parse(src).name + '.webp');
            if (fs.existsSync(output) && fs.statSync(output).mtimeMs >= fs.statSync(input).mtimeMs) continue;
            fs.mkdirSync(path.dirname(output), { recursive: true });
            await sharp(input)
              .rotate()
              .resize({ width, height, fit: 'outside', withoutEnlargement: true })
              .webp({ quality: 75 })
              .toFile(output);
            made++;
          }
        }
        logger.info(`Manje verzije slika: ${made}`);
      },
    },
  };
}
