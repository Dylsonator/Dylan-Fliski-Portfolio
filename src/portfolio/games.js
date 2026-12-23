import { projects } from '../projects';
const presentation = {
  'the-last-service': {
    tone: '#ff6173',
    label: 'Inside the loop',
    hero: '/images/gallery/last-service/bus-stop.webp',
  },
  'twisted-guardians': {
    tone: '#ffbf77',
    label: 'How the enemies fight',
    hero: '/images/gallery/twisted-guardians/enemy-approach.jpg',
  },
  '3d-boids': {
    tone: '#8ddbd4',
    label: 'How the flock works',
    hero: '/images/gallery/boids-remaster/forest-gameplay.jpg',
  },
  'fish-evolution': {
    tone: '#9ecafe',
    label: 'Project walkthrough',
    hero: '/images/gallery/fish-ecosystem.jpg',
  },
  easyfoliage: {
    tone: '#b8df97',
    label: 'Project walkthrough',
    hero: '/images/gallery/foliage-preview.jpg',
  },
  'horror-bus': {
    tone: '#f9b980',
    label: 'Project walkthrough',
    hero: '/portfolio/3f62c6bffba243.png',
  },
  'sightline-command': {
    tone: '#dfc0ff',
    label: 'Project walkthrough',
    hero: '/portfolio/0b032e72fdc398.png',
  },
  'bound-in-time': {
    tone: '#ff9fd1',
    label: 'Project walkthrough',
    hero: '/portfolio/4abbcea595df8c.jpg',
  },
  'dijkstra-starmap': {
    tone: '#91cdff',
    label: 'Project walkthrough',
    hero: '/portfolio/758aa986c6c87b.png',
  },
  'multiplayer-menu': {
    tone: '#fddc91',
    label: 'Project walkthrough',
    hero: '/portfolio/e02e251bf1deae.png',
  },
  'character-creator': {
    tone: '#d8b9ff',
    label: 'Project walkthrough',
    hero: '/portfolio/690b2549d6f29a.png',
  },
};
const bySlug = new Map(
  projects
    .filter((p) => p.workType !== 'Client' || p.clientApproved === true)
    .map((project) => [project.slug, project]),
);
export const gameProjects = Object.entries(presentation).map(([slug, card]) => {
  const project = bySlug.get(slug);
  if (!project) throw new Error('Missing public project ' + slug);
  return { ...project, ...card };
});
