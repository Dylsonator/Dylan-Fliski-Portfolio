import { projects } from '../projects';
import { getMetadata } from '../dual/metadata';
export const portfolioPaths: Record<string, string> = {
  '#games': '/',
  '#archive': '/games/projects',
  '#about': '/games/about',
  '#reach': '/games/contact',
  '#web': '/web',
  '#web-work': '/web/demos',
  '#pricing': '/web/services',
  '#web-maintenance': '/web/maintenance',
  '#enquiry': '/web/contact',
  '#web-about': '/web/about',
  '#web-projects': '/web/projects',
  '#web-project-0': '/web/projects/web-development-portfolio',
  '#web-project-1': '/web/projects/games-programming-portfolio',
};
for (const p of projects) {
  if (p.workType !== 'Client' || p.clientApproved === true)
    portfolioPaths['#' + p.slug] = '/games/projects/' + p.slug;
}
export const routePaths = new Set([...Object.values(portfolioPaths), '/games']);
export function routeMetadata(path: string) {
  const canonical = path === '/games' ? '/' : path;
  const web = canonical.startsWith('/web');
  const meta = getMetadata(canonical);
  return {
    ...meta,
    canonical: 'https://dylanfliski.com' + canonical,
    web,
    image: 'https://dylanfliski.com/images/' + (web ? 'web' : 'games') + '-share.jpg',
  };
}
