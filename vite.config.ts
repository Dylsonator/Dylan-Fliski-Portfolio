import { defineConfig, type Plugin, type ViteDevServer, type PreviewServer } from 'vite';
import react from '@vitejs/plugin-react';
import { freelancePaths, getMetadata } from './src/dual/metadata';
import { routePaths, routeMetadata } from './src/portfolio/routes';

const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const allRoutes = new Set([...freelancePaths, ...routePaths]);
const documentName = (path: string) =>
  path === '/' ? 'index.html' : path.slice(1) + '/index.html';

function resources(path: string) {
  const { web } = routeMetadata(path);
  const fonts = [
    '/fonts/dm-sans.woff2',
    ...(web
      ? ['/portfolio/9cede435056e96.woff2', '/portfolio/fd6128a21ac6e0.woff2']
      : ['/portfolio/53550669f93c07.woff2']),
  ];
  let links = fonts
    .map((src) => '<link rel="preload" href="' + src + '" as="font" type="font/woff2" crossorigin>')
    .join('\n');
  if (path === '/' || path === '/games')
    links +=
      '<link rel="preload" as="image" href="/images/gallery/last-service/bus-stop.webp" fetchpriority="high">';
  if (path === '/web')
    links +=
      '<link rel="preload" as="image" imagesrcset="/portfolio/cabin-mobile.webp 800w, /portfolio/d1f05d00046ef2.jpg 1440w" imagesizes="(max-width: 760px) 90vw, 52vw" fetchpriority="high">';
  return links;
}

function pageDocument(template: string, path: string) {
  const isPortfolio = routePaths.has(path);
  const { canonical, web } = routeMetadata(path);
  const meta = isPortfolio ? routeMetadata(path) : getMetadata(path);
  const image = new URL(meta.image || '/images/dylan-full-logo.png', canonical).href;
  const values: Record<string, string> = {
    description: meta.description,
    'og:title': meta.title,
    'og:description': meta.description,
    'og:url': canonical,
    'og:type': meta.type || 'website',
    'og:image': image,
    'theme-color': web ? '#f9f8f1' : '#0b0c10',
    'twitter:title': meta.title,
    'twitter:description': meta.description,
    'twitter:image': image,
  };
  let html = template
    .replace(/<title>.*?<\/title>/, '<title>' + escape(meta.title) + '</title>')
    .replace(/(<link rel="canonical" href=")[^"]*/, '$1' + canonical);
  for (const [name, content] of Object.entries(values))
    html = html.replace(
      new RegExp('(<meta (?:name|property)="' + name + '" content=")[^"]*'),
      (_, prefix) => prefix + escape(content),
    );
  html = html.replace('</head>', '<meta name="robots" content="index,follow"/></head>');
  if (isPortfolio) {
    html = html.replace('</title>', '</title>' + resources(path));
    const email = web ? 'dylsonator.b@gmail.com' : 'dylanfliski@gmail.com';
    html = html.replace(
      '</body>',
      '<noscript><h1>' +
        escape(meta.title) +
        '</h1><p>' +
        escape(meta.description) +
        '</p><p>Enable JavaScript to explore the portfolio or <a href="mailto:' +
        email +
        '">email Dylan</a>.</p></noscript></body>',
    );
  }
  return html;
}

function mountPages(server: ViteDevServer | PreviewServer, preview: boolean) {
  server.middlewares.use((req, _res, next) => {
    const url = new URL(req.url || '/', 'http://localhost');
    const path = url.pathname.replace(/\/index\.html$|\/$/, '') || '/';
    if (allRoutes.has(path)) {
      if (preview) req.url = '/' + documentName(path) + url.search;
      else if (routePaths.has(path)) req.url = '/portfolio.html' + url.search;
    }
    next();
  });
}

function routeDocuments(): Plugin {
  return {
    name: 'portfolio-route-documents',
    enforce: 'post',
    configureServer(server) {
      mountPages(server, false);
    },
    configurePreviewServer(server) {
      mountPages(server, true);
    },
    generateBundle(_, bundle) {
      const index = bundle['index.html'],
        portfolio = bundle['portfolio.html'];
      if (index?.type !== 'asset' || portfolio?.type !== 'asset')
        throw new Error('Missing portfolio page template');
      const support = String(index.source),
        main = String(portfolio.source);
      const form = support.match(/<form name="web-enquiry"[^>]*>[\s\S]*?<\/form>/)?.[0];
      if (!form) throw new Error('Missing enquiry form definition');
      for (const path of allRoutes) {
        const html = pageDocument(routePaths.has(path) ? main : support, path);
        if (path === '/') index.source = html.replace('</body>', form + '</body>');
        else this.emitFile({ type: 'asset', fileName: documentName(path), source: html });
      }
      delete bundle['portfolio.html'];
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: support.replace('</head>', '<meta name="robots" content="noindex"></head>'),
      });
    },
  };
}
export default defineConfig({
  plugins: [react(), routeDocuments()],
  build: { rollupOptions: { input: ['index.html', 'portfolio.html'] } },
});
