/**
 * Generates optimized images, orbit crops, transparent logo, favicons and og-image
 * from the originals in /public. Originals are never modified.
 *
 * Usage: npm run assets
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const PUB = 'public';
const OUT = join(PUB, 'img');
const BRAND_BG = '#FBF8F1'; // creme

await mkdir(OUT, { recursive: true });

/** Writes webp + avif for each width. */
async function responsive(src, name, widths, { extract, quality = 78 } = {}) {
  for (const w of widths) {
    let img = sharp(join(PUB, src)).rotate();
    if (extract) img = img.extract(extract);
    img = img.resize({ width: w, withoutEnlargement: true });
    await img.clone().webp({ quality }).toFile(join(OUT, `${name}-${w}.webp`));
    await img.clone().avif({ quality: quality - 22 }).toFile(join(OUT, `${name}-${w}.avif`));
  }
}

// ---------- Fotos da Alice ----------
await responsive('alice-almeida.jpeg', 'alice-frente', [480, 720, 896]);
await responsive('alice-almeida-de-lado.jpeg', 'alice-perfil', [480, 720, 896]);
// close do rosto para o CTA final (outro enquadramento da foto do hero)
await responsive('alice-almeida.jpeg', 'alice-close', [480, 720], {
  extract: { left: 150, top: 40, width: 600, height: 700 },
});

// ---------- Pratos (galeria) ----------
await responsive('comida-saudavel-1.jpeg', 'prato-cafe-colorido', [412]);
// recorte acima do texto do story
await responsive('comida-saudavel-2.jpeg', 'prato-mamao-e-pao', [408], {
  extract: { left: 0, top: 0, width: 408, height: 345 },
});
await responsive('comida-saudavel-3.jpeg', 'prato-mamao-mirtilo', [413]);
await responsive('comida-saudavel-4.jpeg', 'prato-panquecas-frutas', [407]);

// ---------- Material de trabalho (tela do monitor) ----------
await responsive('notebook-de-trabalho.jpg', 'material-refeicao-livre', [640, 960, 1280], {
  extract: { left: 0, top: 640, width: 2180, height: 1400 },
});

// ---------- Recortes circulares da órbita ----------
const orbit = [
  ['comida-saudavel-1.jpeg', 'orbita-ovo', { left: 12, top: 80, width: 210, height: 210 }],
  ['comida-saudavel-1.jpeg', 'orbita-morango', { left: 212, top: 130, width: 200, height: 200 }],
  ['comida-saudavel-1.jpeg', 'orbita-tangerina', { left: 20, top: 330, width: 230, height: 230 }],
  ['comida-saudavel-3.jpeg', 'orbita-mamao', { left: 70, top: 0, width: 260, height: 220 }],
  ['comida-saudavel-3.jpeg', 'orbita-mirtilo', { left: 70, top: 270, width: 270, height: 270 }],
  ['comida-saudavel-4.jpeg', 'orbita-panquecas', { left: 40, top: 40, width: 330, height: 330 }],
  ['comida-saudavel-2.jpeg', 'orbita-banana', { left: 170, top: 400, width: 200, height: 200 }],
];
for (const [src, name, box] of orbit) {
  const size = Math.min(box.width, box.height);
  const base = sharp(join(PUB, src))
    .extract(box)
    .resize(size, size, { fit: 'cover' })
    .resize(240, 240);
  await base.clone().webp({ quality: 80 }).toFile(join(OUT, `${name}.webp`));
  await base.clone().avif({ quality: 58 }).toFile(join(OUT, `${name}.avif`));
}

// ---------- Logo com fundo transparente (sem redesenhar) ----------
// Separa o dourado do fundo branco: alfa vem do canal azul (o dourado tem B baixo).
async function transparentLogo(extract) {
  const { data, info } = await sharp(join(PUB, 'logo-alice-almeida.jpeg'))
    .extract(extract)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    let a = (255 - b) / (255 - 72);
    a = Math.max(0, Math.min(1, a));
    if (a < 0.04) a = 0;
    const un = (c) => (a > 0 ? Math.max(0, Math.min(255, (c - (1 - a) * 255) / a)) : 0);
    out[j] = un(r);
    out[j + 1] = un(g);
    out[j + 2] = un(b);
    out[j + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
}

const monogramBox = { left: 283, top: 185, width: 460, height: 460 };
const lettersBox = { left: 365, top: 285, width: 300, height: 250 };
const fullBox = { left: 160, top: 180, width: 704, height: 730 };

const monogram = await (await transparentLogo(monogramBox)).png().toBuffer();
const letters = await (await transparentLogo(lettersBox)).png().toBuffer();
const full = await (await transparentLogo(fullBox)).png().toBuffer();

await sharp(monogram).resize(96, 96).webp({ quality: 90 }).toFile(join(OUT, 'logo-monograma-96.webp'));
await sharp(monogram).resize(160, 160).webp({ quality: 90 }).toFile(join(OUT, 'logo-monograma-160.webp'));
await sharp(monogram).resize(320, 320).webp({ quality: 90 }).toFile(join(OUT, 'logo-monograma-320.webp'));
await sharp(monogram).resize(320, 320).png().toFile(join(OUT, 'logo-monograma-320.png'));
await sharp(full).resize({ width: 480 }).webp({ quality: 90 }).toFile(join(OUT, 'logo-completa-480.webp'));
await sharp(full).resize({ width: 960 }).webp({ quality: 90 }).toFile(join(OUT, 'logo-completa-960.webp'));

// ---------- Favicons ----------
async function iconOn(bg, mark, size, padRatio) {
  const inner = Math.round(size * (1 - padRatio * 2));
  const markBuf = await sharp(mark).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: markBuf, gravity: 'center' }])
    .png()
    .toBuffer();
}

const ico16 = await iconOn(BRAND_BG, letters, 16, 0.02);
const ico32 = await iconOn(BRAND_BG, letters, 32, 0.04);
const ico48 = await iconOn(BRAND_BG, letters, 48, 0.06);
await writeFile(join(PUB, 'icon-192.png'), await iconOn(BRAND_BG, monogram, 192, 0.06));
await writeFile(join(PUB, 'icon-512.png'), await iconOn(BRAND_BG, monogram, 512, 0.06));
await writeFile(join(PUB, 'icon-maskable-512.png'), await iconOn(BRAND_BG, monogram, 512, 0.2));
await writeFile(join(PUB, 'apple-touch-icon.png'), await iconOn(BRAND_BG, monogram, 180, 0.12));

/** Builds a .ico that embeds PNG images (supported by all modern browsers). */
function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length);
  let offset = 6 + dir.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...pngs.map((p) => p.buf)]);
}
await writeFile(
  join(PUB, 'favicon.ico'),
  buildIco([
    { size: 16, buf: ico16 },
    { size: 32, buf: ico32 },
    { size: 48, buf: ico48 },
  ]),
);

// ---------- og-image 1200×630 (Alice + alimentos + logo; nunca antes e depois) ----------
{
  const W = 1200, H = 630;
  const alice = await sharp(join(PUB, 'alice-almeida.jpeg')).resize({ height: 600 }).toBuffer();
  const aliceMeta = await sharp(alice).metadata();
  const blob = Buffer.from(
    `<svg width="520" height="560" xmlns="http://www.w3.org/2000/svg"><path fill="#CDE8D6" d="M260 10c120 0 230 70 250 200s-20 260-120 320-260 40-330-40S0 300 30 190 140 10 260 10z"/></svg>`,
  );
  const circle = async (name, size) => {
    const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`);
    const ring = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 3}" fill="none" stroke="${BRAND_BG}" stroke-width="6"/></svg>`);
    return sharp(join(OUT, `${name}.webp`))
      .resize(size, size)
      .composite([{ input: mask, blend: 'dest-in' }, { input: ring }])
      .png()
      .toBuffer();
  };
  const logoOg = await sharp(full).resize({ width: 400 }).png().toBuffer();
  // Alice photo has white background: multiply over the blob so it blends with the cream.
  const aliceLeft = 1200 - aliceMeta.width - 90;
  await sharp({ create: { width: W, height: H, channels: 4, background: BRAND_BG } })
    .composite([
      { input: blob, left: 640, top: 60 },
      { input: alice, left: aliceLeft, top: 30, blend: 'multiply' },
      { input: await circle('orbita-morango', 150), left: 600, top: 80 },
      { input: await circle('orbita-panquecas', 170), left: 1010, top: 360 },
      { input: await circle('orbita-mamao', 120), left: 1050, top: 60 },
      { input: await circle('orbita-mirtilo', 130), left: 620, top: 400 },
      { input: logoOg, left: 90, top: 110 },
    ])
    .flatten({ background: BRAND_BG })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(join(PUB, 'og-image.jpg'));
}

console.log('assets ok');
