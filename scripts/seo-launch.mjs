/**
 * Lançamento: gera robots.txt liberado e sitemap.xml com o domínio real.
 * Uso: npm run seo:launch -- https://www.seudominio.com.br
 * Depois, em src/app/core/data/site-content.ts: SITE.launched = true e SITE.url = '<domínio>'.
 */
import { writeFile } from 'node:fs/promises';

const domain = (process.argv[2] ?? '').replace(/\/+$/, '');
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)) {
  console.error('Informe o domínio com https, sem barra no fim. Ex.: npm run seo:launch -- https://www.seudominio.com.br');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const pages = [
  { path: '/', priority: '1.0' },
  { path: '/politica-de-privacidade', priority: '0.3' },
];

await writeFile(
  'public/robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${domain}/sitemap.xml\n`,
);
await writeFile(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${domain}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);

console.log(`robots.txt e sitemap.xml gerados para ${domain}.`);
console.log("Agora edite site-content.ts: SITE.launched = true e SITE.url = '" + domain + "', e rode npm run build.");
