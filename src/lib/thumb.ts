import fs from 'node:fs';
import path from 'node:path';

/** Adresa manje verzije slike (vidi scripts/thumbs.mjs); ako je nema, vraća original. */
export function thumb(src: string, size: 'sm' | 'md'): string {
  const out = `/images/thumbs/${size}/${path.parse(src).name}.webp`;
  return fs.existsSync(path.join(process.cwd(), 'public', out)) ? out : src;
}
