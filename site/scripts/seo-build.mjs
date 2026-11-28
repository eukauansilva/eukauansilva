/**
 * SEO no build (roda depois do `vite build`):
 *  1. Pré-renderiza o HTML de cada página (src/entry-server.tsx) dentro de <div id="root">.
 *  2. Insere canonical, og:url, og:image e JSON-LD — somente se SITE_URL estiver definido.
 *  3. Gera dist/robots.txt e, com SITE_URL, dist/sitemap.xml.
 *
 * Variáveis de ambiente:
 *  SITE_URL                 domínio de produção, ex.: https://www.seudominio.com.br  (sem barra final)
 *  CLEAN_URLS=true          use se a hospedagem servir /livro (sem .html) como URL principal
 *  GOOGLE_SITE_VERIFICATION token da meta tag do Search Console (opcional; prefira verificação por DNS)
 */
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const SITE = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
const CLEAN = process.env.CLEAN_URLS === 'true';
const VERIFY = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();

if (SITE && !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(SITE)) {
  console.error(`SITE_URL inválido: "${SITE}". Use o formato https://dominio.com.br (sem barra final).`);
  process.exit(1);
}

const pages = [
  { name: 'index', file: 'index.html', path: '/', sitemap: true, og: '/og/og-site.jpg', ogAlt: 'Poltrona clara ao lado de uma janela com luz suave' },
  { name: 'livro', file: 'livro.html', path: CLEAN ? '/livro' : '/livro.html', sitemap: true, og: '/og/og-livro.jpg', ogAlt: 'Retrato da psicóloga Tatiane Cori ao lado do texto: entender o transtorno de personalidade narcisista e seus efeitos nas relações' },
  { name: 'politica-de-privacidade', file: 'politica-de-privacidade.html', path: CLEAN ? '/politica-de-privacidade' : '/politica-de-privacidade.html', sitemap: false },
];

const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const page of pages) {
  const file = resolve(dist, page.file);
  let html = readFileSync(file, 'utf8');

  // 1. conteúdo pré-renderizado
  const markup = render(page.name);
  if (!html.includes('<div id="root"></div>')) throw new Error(`${page.file}: <div id="root"></div> não encontrado`);
  html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);

  // 2. metadados que dependem do domínio
  const head = [];
  if (SITE) {
    const url = SITE + page.path;
    head.push(`<link rel="canonical" href="${esc(url)}" />`, `<meta property="og:url" content="${esc(url)}" />`);
    if (page.og) {
      head.push(
        `<meta property="og:image" content="${esc(SITE + page.og)}" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        `<meta property="og:image:alt" content="${esc(page.ogAlt)}" />`,
      );
    }
  }
  if (page.name === 'index') {
    if (VERIFY) head.push(`<meta name="google-site-verification" content="${esc(VERIFY)}" />`);
    // Dados estruturados mínimos e verdadeiros: a pessoa (psicóloga) e o site.
    const person = {
      '@type': 'Person',
      name: 'Tatiane Cori',
      jobTitle: 'Psicóloga',
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: 'CRP 06/122633',
        credentialCategory: 'Registro profissional',
        recognizedBy: { '@type': 'Organization', name: 'Conselho Regional de Psicologia da 6ª Região (CRP-06)' },
      },
    };
    if (SITE) Object.assign(person, { '@id': `${SITE}/#tatiane-cori`, url: `${SITE}/`, image: `${SITE}/fotos/tatiane-cori.webp` });
    const graph = [person];
    if (SITE) graph.push({ '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Tatiane Cori · Psicóloga', inLanguage: 'pt-BR', publisher: { '@id': `${SITE}/#tatiane-cori` } });
    head.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`);
  }
  if (head.length) html = html.replace('</head>', `    ${head.join('\n    ')}\n  </head>`);
  writeFileSync(file, html);
  console.log(`✓ ${page.file}: HTML pré-renderizado (${(markup.length / 1024).toFixed(0)} KB)${SITE ? ', canonical ' + SITE + page.path : ''}`);
}

// 3. robots.txt e sitemap.xml
const robots = ['User-agent: *', 'Allow: /', ...(SITE ? ['', `Sitemap: ${SITE}/sitemap.xml`] : []), ''].join('\n');
writeFileSync(resolve(dist, 'robots.txt'), robots);
console.log('✓ robots.txt');

if (SITE) {
  const urls = pages
    .filter((p) => p.sitemap)
    .map((p) => `  <url>\n    <loc>${esc(SITE + p.path)}</loc>\n  </url>`)
    .join('\n');
  writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  console.log('✓ sitemap.xml');
} else {
  console.warn('⚠ SITE_URL não definido: build SEM canonical, og:url, og:image e sitemap.xml. Defina antes de publicar (veja README → SEO).');
}

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
