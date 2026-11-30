// Shrinks a picture for the website and saves it as public/images/<name>.webp.
// Usage: node .claude/skills/photos/optimize.mjs <input> <name> [maxWidth=1600]
import sharp from 'sharp';
import { statSync } from 'node:fs';
import { resolve } from 'node:path';

const [input, name, width = '1600'] = process.argv.slice(2);
if (!input || !name || !/^[a-z0-9-]+$/.test(name)) {
  console.error('Usage: node optimize.mjs <input> <name-with-dashes> [maxWidth]');
  process.exit(1);
}

const out = resolve('public/images', `${name}.webp`);
const info = await sharp(input)
  .rotate() // respect phone camera orientation
  .resize({ width: Number(width), withoutEnlargement: true })
  .webp({ quality: 78 })
  .toFile(out);

const kb = Math.round(statSync(out).size / 1024);
console.log(`Saved public/images/${name}.webp (${info.width}×${info.height}, ${kb} KB)`);
if (kb > 500) console.log('Over 500 KB: try again with a smaller width.');
