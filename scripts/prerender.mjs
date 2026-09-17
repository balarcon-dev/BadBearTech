import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const data = JSON.parse(readFileSync('src/data/store.json', 'utf8'));
const template = readFileSync('dist/index.html', 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const origin = (data.business.siteUrl || (host ? `https://${host}` : '')).replace(/\/$/, '');
function setMeta(html, name, value) {
  const attribute = name.startsWith('og:') ? 'property' : 'name';
  const pattern = new RegExp(`<meta\\s+${attribute}="${name}"\\s+content="[^"]*"\\s*/?>`);
  return html.replace(pattern, `<meta ${attribute}="${name}" content="${escape(value)}" />`);
}
function withUrl(html, path) {
  if (!origin) return html;
  return setMeta(html, 'og:image', `${origin}/images/banner.webp`).replace('</head>', `<link rel="canonical" href="${origin}${path}"/><meta property="og:url" content="${origin}${path}"/></head>`);
}
writeFileSync('dist/index.html', withUrl(template, '/'));
for (const product of data.products) {
  let html = template.replace(/<title>.*?<\/title>/, `<title>${escape(product.name)} | BadBear Tech</title>`);
  html = setMeta(html, 'og:title', `${product.name} | BadBear Tech`);
  html = setMeta(html, 'description', product.description);
  html = setMeta(html, 'og:description', product.description);
  const directory = `dist/producto/${product.slug}`;
  mkdirSync(directory, { recursive: true });
  writeFileSync(`${directory}/index.html`, withUrl(html, `/producto/${product.slug}`));
}
if (origin) {
  const urls = ['/', ...data.products.map(p => `/producto/${p.slug}`)];
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(path => `<url><loc>${origin}${path}</loc></url>`).join('')}</urlset>`);
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
}
