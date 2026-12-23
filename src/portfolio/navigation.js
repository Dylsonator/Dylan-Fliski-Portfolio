import { portfolioPaths, routeMetadata } from './routes';
const keys = new Map(Object.entries(portfolioPaths).map(([key, path]) => [path, key]));

// Keep shared project URLs and old bookmarks usable alongside in-page controls.
export function routeKey() {
  const path = location.pathname.replace(/\/index\.html$|\/$/, '') || '/';
  const { hash } = location;
  if (hash === '#top') return path.startsWith('/web') ? '#web' : '#games';
  if (hash === '#work') return '#web-work';
  if (hash === '#about' && path.startsWith('/web')) return '#web-about';
  if (Object.hasOwn(portfolioPaths, hash)) return hash;
  if (path.startsWith('/web') && /^#(idea-|demo-|web-|aftercare|journey|hello)/.test(hash))
    return hash;
  return keys.get(path) || (path.startsWith('/web') ? '#web' : '#games');
}
export function pushRoute(state, title, fragment) {
  const home = location.pathname.startsWith('/web') ? '/web' : '/';
  const path = fragment === '#top' ? home : portfolioPaths[fragment] || home + fragment;
  history.pushState(state, title, path);
  updateCard();
}
export function updateCard() {
  const path = portfolioPaths[routeKey()] || (location.pathname.startsWith('/web') ? '/web' : '/');
  const { title, description, canonical } = routeMetadata(path);
  document.title = title;
  document.querySelector('link[rel=canonical]').href = canonical;
  const fields = {
    description: description,
    'og:description': description,
    'twitter:description': description,
    'og:title': title,
    'twitter:title': title,
    'og:url': canonical,
  };
  for (const [key, value] of Object.entries(fields)) {
    const el = document.querySelector('meta[name="' + key + '"],meta[property="' + key + '"]');
    if (el && el.content !== value) el.content = value;
  }
}
