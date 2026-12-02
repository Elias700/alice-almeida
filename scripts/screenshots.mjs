/**
 * Capturas do site (precisa do servidor rodando).
 * Uso: node scripts/screenshots.mjs <url> <saída> [--full] [--sizes=1440x900,390x844] [--browser=chromium|webkit] [--reduced]
 * Com --full, rola a página inteira antes (dispara os reveals) e salva página inteira.
 */
import { chromium, webkit } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { join } from 'node:path';

const [url = 'http://localhost:4310/', out = 'docs/prints'] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const flag = (name) => process.argv.find((a) => a.startsWith(`--${name}`));
const full = Boolean(flag('full'));
const reduced = Boolean(flag('reduced'));
const sizes = (flag('sizes')?.split('=')[1] ?? '1440x900,390x844').split(',').map((s) => s.split('x').map(Number));
const engine = flag('browser')?.split('=')[1] === 'webkit' ? webkit : chromium;
const prefix = flag('prefix')?.split('=')[1] ?? '';

await mkdir(out, { recursive: true });
const browser = await engine.launch();

for (const [w, h] of sizes) {
  const mobile = w < 768;
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile && engine !== webkit ? true : undefined,
    hasTouch: mobile,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600);

  const name = `${prefix}${full ? 'pagina-inteira' : 'tela'}-${w}x${h}${reduced ? '-reduced' : ''}.png`;
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

  if (full) {
    // Página inteira "como o visitante vê": rola tela a tela (dispara reveals, pins e
    // scrubs) e costura as capturas. Header/botão flutuante só aparecem no primeiro quadro.
    const tiles = [];
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += h) {
      const top = Math.min(y, height - h);
      await page.evaluate((t) => window.scrollTo(0, t), top);
      await page.waitForTimeout(y === 0 ? 300 : 1100);
      if (y > 0) {
        await page.addStyleTag({ content: 'app-header, app-whatsapp-fab { visibility: hidden !important; }' });
      }
      const real = await page.evaluate(() => window.scrollY);
      tiles.push({ input: await page.screenshot(), top: Math.round(real) });
    }
    const scale = mobile ? 2 : 1;
    await sharp({ create: { width: w * scale, height: height * scale, channels: 3, background: '#FBF8F1' } })
      .composite(tiles.map((t) => ({ input: t.input, left: 0, top: t.top * scale })))
      .resize({ width: mobile ? w * 2 : w })
      .png({ compressionLevel: 9 })
      .toFile(join(out, name));
  } else {
    await page.screenshot({ path: join(out, name) });
  }

  console.log(`${name}  overflow-x=${overflow}px`);
  await ctx.close();
}

await browser.close();
