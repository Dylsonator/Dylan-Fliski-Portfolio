import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { freelancePaths, getMetadata } from './src/dual/metadata';

function routeDocuments(): Plugin {
  const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  return {
    name: 'freelance-route-documents',
    enforce: 'post',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url || '/', 'http://localhost');
        const path = url.pathname.replace(/\/$/, '');
        if (freelancePaths.includes(path)) req.url = path + '/index.html' + url.search;
        next();
      });
    },
    generateBundle(_, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') throw new Error('Missing SPA entry document');
      for (const path of freelancePaths) {
        const meta = getMetadata(path);
        const url = 'https://dylanfliski.com' + path;
        const image = new URL(meta.image || '/images/dylan-full-logo.png', url).href;
        let html = String(index.source).replace(/<title>.*?<\/title>/, '<title>'+escape(meta.title)+'</title>')
          .replace(/(<link rel="canonical" href=")[^"]*/, '$1'+url);
        const values: Record<string,string> = { description:meta.description, 'og:title':meta.title, 'og:description':meta.description, 'og:type':meta.type || 'website', 'og:image':image, 'og:url':url, 'theme-color':'#f9faf6' };
        for (const [key,value] of Object.entries(values)) {
          html = html.replace(new RegExp('(<meta (?:name|property)="'+key+'" content=")[^"]*'), (_, prefix) => prefix+escape(value));
        }
        html = html.replace('</head>', '<meta name="robots" content="index,follow"/></head>');
        this.emitFile({type:'asset', fileName:path.slice(1)+'/index.html', source:html});
      }
    }
  };
}
export default defineConfig({ plugins: [react(), routeDocuments()] });
