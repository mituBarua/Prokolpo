// Pre-builds resized WebP copies of the project photos so the static site
// doesn't need a server for image optimization (Cloudflare static hosting).
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'public/projects';
const OUT = 'public/_img';
export const WIDTHS = [390, 640, 828, 1080, 1600];

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));
let made = 0;
for (const f of files) {
  const base = f.replace(/\.[^.]+$/, '');
  const srcPath = path.join(SRC, f);
  const srcTime = (await stat(srcPath)).mtimeMs;
  for (const w of WIDTHS) {
    const out = path.join(OUT, `${base}-${w}.webp`);
    try { if ((await stat(out)).mtimeMs >= srcTime) continue; } catch {}
    await sharp(srcPath).resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(out);
    made++;
  }
}
console.log(`images: ${files.length} photos, ${made} new WebP files`);
