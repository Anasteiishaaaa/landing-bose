import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const SRC_DIR = 'images-src';
const OUT_DIR = 'src/assets/images';

const WIDTHS = [
  [/^hero-mobile/, [320, 640]],
  [/^hero-tablet/, [744, 1488]],
  [/^hero-desktop/, [1260, 1920, 2520]],
  [/^banner-mobile/, [320, 640, 1080]],
  [/^banner-tablet/, [744, 1200]],
  [/^banner-desktop/, [1260, 1745]],
  [/^product/, [400, 800]],
  [/^cat-3-narrow/, [320, 460]],
  [/narrow/, [320, 648]],
  [/wide/, [640, 1280]],
];
const FORMATS = {
  avif: (img) => img.avif({ quality: 50 }),
  webp: (img) => img.webp({ quality: 75 }),
  jpg: (img) => img.jpeg({ quality: 78, mozjpeg: true }),
};

await mkdir(OUT_DIR, { recursive: true });
const files = (await readdir(SRC_DIR)).filter((file) => /\.(jpe?g|png)$/i.test(file));

for (const file of files) {
  const { name } = path.parse(file);
  const widths = WIDTHS.find(([re]) => re.test(name))?.[1] ?? [640];
  for (const width of widths) {
    for (const [ext, convert] of Object.entries(FORMATS)) {
      await convert(
        sharp(path.join(SRC_DIR, file)).resize({ width, withoutEnlargement: true }),
      ).toFile(path.join(OUT_DIR, `${name}-${width}.${ext}`));
    }
  }
  console.log(`done: ${file} -> ${widths.join(', ')}`);
}
