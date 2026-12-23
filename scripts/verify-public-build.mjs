// Run after Vite, against the files the host will actually serve.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
const dist = resolve('dist');
const origin = 'https://dylanfliski.com';
const read = (name) => readFileSync(join(dist, name), 'utf8');
const pages = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname,
);

function checkResources(path, html) {
  for (const [, attribute, ref] of html.matchAll(/\b(src|href|poster)="([^"]+)"/g)) {
    if (ref.startsWith('#')) continue;
    const url = new URL(ref, origin + path);
    if (url.origin !== origin) continue;
    const file = join(dist, decodeURIComponent(url.pathname));
    assert(existsSync(file), path + ' has a missing ' + attribute + ' ' + ref);
    if (statSync(file).isDirectory())
      assert(existsSync(join(file, 'index.html')), path + ' links to an empty directory ' + ref);
  }
}
for (const path of [...pages, '/games']) {
  const doc = read(join(path, 'index.html'));
  const expected = origin + (path === '/games' ? '/' : path);
  assert(doc.includes('rel="canonical" href="' + expected + '"'), 'Canonical URL for ' + path);
  assert(doc.includes('property="og:url" content="' + expected + '"'), 'Share URL for ' + path);
  assert(
    !doc.includes('Open.html') && !doc.includes('noindex'),
    'Unexpected preview markup on ' + path,
  );
  checkResources(path, doc);
}
const demos = readdirSync(join(dist, 'demos'), { recursive: true }).filter((p) =>
  p.endsWith('.html'),
);
assert.equal(demos.filter((p) => p.split(/[\\/]/).length === 2).length, 10, 'Business demo count');
for (const file of demos) {
  const path = '/demos/' + file.replaceAll('\\', '/');
  const html = read(path);
  assert(
    html.includes('noindex') && !html.includes('Open.html'),
    path + ' indexing or offline URL',
  );
  checkResources(path, html);
}
assert(read('index.html').includes('name="web-enquiry"'), 'Enquiry form definition');
assert(read('404.html').includes('noindex'), 'Not-found page should not be indexed');
assert(existsSync(join(dist, 'Dylan_Fliski_Games_Programmer_CV.pdf')), 'CV download');
console.log(
  'Verified ' +
    pages.length +
    ' sitemap pages, the Games alias and ' +
    demos.length +
    ' demo pages.',
);
