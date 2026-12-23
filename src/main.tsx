import { routePaths } from './portfolio/routes';
import { WebDemos } from './web/Demos';
import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Navigate, Outlet, Route, Routes, useParams, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Gamepad2,
  Play,
  Github,
  Mail,
  Menu,
  X,
  Code2,
  Cpu,
  Layers,
  MapPin,
  Linkedin,
  BrainCircuit,
  Wrench,
  Blocks,
  GraduationCap,
  BriefcaseBusiness,
  Copy,
  Check
} from 'lucide-react';
import { projects, Project } from './projects';
import './style.css';
import './games/design-pass.css';
import './games/overhaul.css';
import CurrentProjects from './components/CurrentProjects';
import { AmbientScene } from './components/AmbientScene';
import { SeoManager } from './dual/SeoManager';
import { WebLayout, WebHome, WebServices, WebProjects, WebProjectDetail, WebAbout, WebContact, WebPrivacy, WebNotFound } from './web/WebPortfolio';
import { ExtraServiceDetail, WebMaintenance } from './web/ServiceCatalog';
import './dual/not-found.css';
import './web/web.css';

// Client projects stay private until permission to showcase them has been confirmed.
const publishedProjects = projects.filter(p => p.workType !== 'Client' || p.clientApproved === true);
const featured = publishedProjects.filter(p => p.featured);
const EMAIL = 'Dylsonator.b@gmail.com';
// Email clipboard helper with a fallback for older browsers.
async function copyBusinessEmail(): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(EMAIL);
      return true;
    }
  }
  catch { }
  try {
    const el = document.createElement('textarea');
    el.value = EMAIL;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(el);
    return copied;
  }
  catch {
    return false;
  }
}
// Game portfolio navigation (independent of the web development site).
function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);
  return <header className="site-header">
    <div className="shell nav">
      <Link className="brand" to="/games" onClick={() => setOpen(false)}>
        <span className="brand-icon brand-logo">
          <img src="/images/logo-mark.png" alt="" />
        </span>
        <span>DYLAN<span className="brand-red"> FLISKI</span>
          <small>GAMES PROGRAMMER</small>
        </span>
      </Link>
      <button ref={menuButton} className="menu-button" type="button" aria-label={open ? "Close game navigation" : "Open game navigation"} aria-controls="games-primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="games-primary-nav" aria-label="Games portfolio navigation" className={open ? 'nav-links show' : 'nav-links'}>
        {[['/games', 'Home'], ['/games/projects', 'Projects'], ['/games/about', 'About'], ['/games/contact', 'Contact']].map(([href, label]) => <NavLink key={href} end={href === '/games'} onClick={() => setOpen(false)} to={href}>
          {label}
        </NavLink>)}
      </nav>
      <Link className="nav-contact" to="/games/contact">Get in touch <ArrowUpRight size={15} />
      </Link>
    </div>
  </header>;
}
// Reusable game project cards and status displays.
function Status({ value }: {
  value: Project['status'];
}) {
  return <span className={'status ' + (value === 'Completed' ? 'complete' : value === 'On Hold' ? 'hold' : 'development')}>
    <i />
    {value}
  </span>;
}
function Image({ project, large = false, videoRef, isPlaying = false }: {
  project: Project;
  large?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  isPlaying?: boolean;
}) {
  const kind = project.smallImage ? 'archive-preview' : project.slug === 'twisted-guardians' ? 'square-brand' : '';
  return <div className={'project-image ' + (large ? 'large ' : '') + kind}>
    {project.image ? <img
      src={project.image}
      alt={project.title + ' project preview'}
      loading="lazy"
      onError={e => {
        const fallback = project.fallbackImage || (project.slug === 'bound-in-time' ? '/images/bound-in-time.png' : undefined);
        if (fallback && !e.currentTarget.src.endsWith(fallback))
          e.currentTarget.src = fallback;
      }} /> : <div className="missing">
      <Gamepad2 size={42} />
      <span>Project imagery coming soon</span>
    </div>}
    {videoRef && project.videoFile && <video
      ref={videoRef}
      className={'project-preview-video' + (isPlaying ? ' is-playing' : '')}
      src={project.videoFile.src}
      poster={project.videoFile.poster || project.image}
      aria-hidden="true"
      muted loop playsInline preload="none" />}
    {project.smallImage && <span className="archive-preview-label">Technical demo · Original screenshot</span>}
    {!large && <span className="project-media-context">{project.videoFile ? 'HOVER OR FOCUS FOR GAMEPLAY' : project.tech.slice(0,2).join(' / ')}</span>}
    <div className="image-sheen" />
  </div>;
}
function ProjectCard({ project }: {
  project: Project;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const startPreview = () => {
    if (!project.videoFile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const video = videoRef.current;
    if (video) void video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  };
  const stopPreview = () => {
    const video = videoRef.current;
    if (video) { video.pause(); video.currentTime = 0; }
    setIsPlaying(false);
  };
  return <Link data-ambient-surface className="project-card" to={'/games/projects/' + project.slug}
    onMouseEnter={startPreview} onMouseLeave={stopPreview}
    onFocus={startPreview} onBlur={stopPreview}>
    <Image project={project} videoRef={videoRef} isPlaying={isPlaying} />
    <div className="project-card-body">
      <div className="card-top">
        <span className="eyebrow">{project.category}</span>
        <ArrowUpRight size={18} aria-hidden="true"/>
      </div>
      {project.workType === 'Client' && <span className="project-kind-label">FREELANCE / CLIENT WORK</span>}
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <div className="project-card__tech" aria-label="Technologies used">
        {project.tech.slice(0,3).map(item => <span key={item}>{item}</span>)}
      </div>
      <div className="card-bottom">
        <Status value={project.status} />
        <span className="view-label">Explore project <ArrowRight size={15} aria-hidden="true"/></span>
      </div>
    </div>
  </Link>;
}
function Heading({ eyebrow, title, sub }: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return <div className="section-heading">
    <div>
      <span className="eyebrow red-label">
        {eyebrow}
      </span>
      <h2>
        {title}
      </h2>
      {sub && <p>
        {sub}
      </p>}
    </div>
  </div>;
}
// Game homepage: introduction, featured projects and recent work.
function Home() {
  const [slide, setSlide] = useState(0);
  const current = featured[slide];
  const previous = () => setSlide(v => (v + featured.length - 1) % featured.length);
  const next = () => setSlide(v => (v + 1) % featured.length);
  return <>
    <section className="hero shell df-has-ambient">
      <AmbientScene variant="cinematic" theme="games" />
      <div className="hero-copy">
        <span className="eyebrow red-label">WELCOME TO MY PORTFOLIO</span>
        <h1>Hi, I'm <em>Dylan!</em>
        </h1>
        <h2 className="hero-subtitle">Games Programmer</h2>
        <p>I'm a recent graduate with a BSc in Computer Games Programming from the University of Gloucestershire. I enjoy developing gameplay systems, artificial intelligence and tools that help bring games to life behind the scenes.</p>
        <p>This portfolio showcases the projects I've worked on, the programming challenges I've tackled and what I've learned along the way.</p>
        <div className="hero-actions">
          <Link className="btn primary" to="/games/projects">View my projects <ArrowUpRight size={17} />
          </Link>
          <Link className="btn secondary" to="/games/about">About me <ArrowRight size={17} />
          </Link>
        </div>
        <Link className="release-notice" to="/games/projects/the-last-service">
          <span className="release-notice__dot" /> NEW RELEASE · THE LAST SERVICE <ArrowUpRight size={14} />
        </Link>
        <div className="hero-tags">
          <span>UNITY / C#</span>
          <span>UNREAL / C++</span>
          <span>GAMEPLAY & AI</span>
        </div>
      </div>
      <div className="hero-aside">
        <div className="hero-feature" data-ambient-surface>
          <div className="hero-feature-top">
            <span className="eyebrow red-label">FEATURED PROJECT</span>
            <span className="hero-counter">
              {String(slide + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
            </span>
          </div>
          <Link
            to={'/games/projects/' + current.slug}
            className={'hero-feature-media ' + (current.slug === 'twisted-guardians' ? 'brand-art-media ' : '') + (current.smallImage ? 'archive-preview' : '')}>
            {current.image ? <img src={current.image} alt={current.title} /> : <div className="hero-feature-placeholder">
              <Gamepad2 size={48} />
              <span>Screenshot coming soon</span>
            </div>}
            <span className="hero-feature-media-tag">{current.tech.slice(0,2).join(' / ')}</span>
          </Link>
          <div className="hero-feature-content">
            <span className="hero-feature-role">{current.role || 'Games programming project'}</span>
            <span className="eyebrow">
              {current.category}
            </span>
            <h3>
              {current.title}
            </h3>
            <p>
              {current.summary}
            </p>
            <div className="hero-feature-footer">
              <Link to={'/games/projects/' + current.slug} className="hero-feature-link">Explore this project <ArrowUpRight size={16} />
              </Link>
              <div className="hero-feature-arrows">
                <button type="button" onClick={previous} aria-label="Previous featured project">
                  <ChevronLeft size={19} />
                </button>
                <button type="button" onClick={next} aria-label="Next featured project">
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>
          </div>
          <div className="hero-dots">
            {featured.map((p, i) => <button
              key={p.slug}
              type="button"
              aria-label={'Show ' + p.title}
              aria-pressed={i === slide}
              className={i === slide ? 'active' : ''}
              onClick={() => setSlide(i)} />)}
          </div>
        </div>
      </div>
    </section>
    <section className="shell section games-feature-scene df-has-ambient">
      <AmbientScene variant="signal" theme="games" />
      <div className="heading-line">
        <Heading
          eyebrow="01 / SELECTED WORK"
          title="Featured projects"
          sub="Selected projects that showcase my games, simulations and programming work." />
      </div>
      <div className="featured-grid">
        <div className="featured-main">
          <ProjectCard project={featured[0]} />
        </div>
        <div className="featured-side">
          {featured.slice(1, 3).map(p => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </div>
      <div className="section-link">
        <Link to="/games/projects">View all {publishedProjects.length} projects <ArrowRight size={17} />
        </Link>
      </div>
    </section>
    <CurrentProjects />
    <section className="shell section">
      <Heading eyebrow="03 / WHAT I DO" title="Skills & specialisms" />
      <div className="skills-grid">
        {[
          {
            icon: <Gamepad2 />,
            name: 'Gameplay programming',
            text: 'Interactive systems, combat mechanics and data-driven behaviours.'
          },
          { icon: <Cpu />, name: 'AI & simulation', text: 'Autonomous agents, boss AI, navigation and emergent systems.' },
          {
            icon: <Layers />,
            name: 'Tools & workflows',
            text: 'Unity editor extensions, procedural generation and reusable pipelines.'
          }
        ].map(s => <div className="skill-card" key={s.name}>
          <div className="skill-icon">
            {s.icon}
          </div>
          <h3>
            {s.name}
          </h3>
          <p>
            {s.text}
          </p>
        </div>)}
      </div>
    </section>
    <section className="shell cta-section games-cta-scene df-has-ambient">
      <AmbientScene variant="horizon" theme="games" />
      <div>
        <span className="eyebrow red-label">GET IN TOUCH</span>
        <h2>Interested in my work?</h2>
        <p>Feel free to contact me about programming opportunities or any of the projects shown here.</p>
      </div>
      <Link className="btn primary" to="/games/contact">Contact me <ArrowUpRight size={17} />
      </Link>
    </section>
  </>;
}
// Game projects listing and search/status filters.
function Projects() {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('All');
  const [workType, setWorkType] = useState<'All' | 'Personal' | 'Client'>('All');
  const shown = publishedProjects.filter(p =>
    (filter === 'All' || p.status === filter) &&
    (workType === 'All' || (p.workType ?? 'Personal') === workType) &&
    `${p.title} ${p.summary} ${p.tech.join(' ')}`.toLowerCase().includes(q.toLowerCase())
  );
  return <main className="shell page games-page-scene df-has-ambient">
    <AmbientScene variant="signal" theme="games" />
    <span className="eyebrow red-label">
      {filter === 'All' ? 'ALL WORK' : filter.toUpperCase()} / {shown.length ? `001—${String(shown.length).padStart(3, '0')}` : '000'}
    </span>
    <h1 className="page-title">PROJECT <em>ARCHIVE.</em>
    </h1>
    <p className="page-intro">A collection of games, prototypes, programming experiments and tools — from AI systems to procedural generation.</p>
    <div className="filterbar">
      <div className="filter-pills">
        {['All', 'Completed', 'In Development', 'On Hold'].map(f => <button type="button" aria-pressed={filter === f} className={filter === f ? 'active' : ''} key={f} onClick={() => setFilter(f)}>
          {f}
        </button>)}
      </div>
      <input
        aria-label="Search projects"
        placeholder="Search projects or technologies..."
        value={q}
        onChange={e => setQ(e.target.value)} />
    </div>
    <div className="project-work-tabs" role="group" aria-label="Project origin">
      {([['All', 'All work'], ['Personal', 'Personal projects'], ['Client', 'Freelance / client work']] as const).map(([value, label]) => (
        <button
          key={value}
          type="button"
          className={workType === value ? 'active' : ''}
          aria-pressed={workType === value}
          onClick={() => setWorkType(value)}
        >
          {label}
        </button>
      ))}
    </div>
    <div className="projects-grid">
      {shown.map(p => <ProjectCard project={p} key={p.slug} />)}
    </div>
    {shown.length === 0 && (
      <p className="empty">
        {workType === 'Client' && !publishedProjects.some(p => p.workType === 'Client')
          ? 'No client projects published yet. Completed work will appear here when I have permission to showcase it.'
          : 'No projects match your filters.'}
      </p>
    )}
  </main>;
}
// Individual game project case studies.
/**
 * Embedded third-party YouTube UI is loaded only after a deliberate click.
 * This avoids unnecessary network requests and inaccessible external controls
 * before the visitor chooses to watch the demonstration.
 */
function YouTubePreview({ id, label, projectTitle, poster }: {
  id: string;
  label: string;
  projectTitle: string;
  poster?: string;
}) {
  const [activated, setActivated] = useState(false);
  return activated ? (
    <iframe
      src={'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1'}
      title={projectTitle + ' — ' + label}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen />
  ) : (
    <button className="game-video-activate" type="button" onClick={() => setActivated(true)}
      aria-label={'Play video: ' + label + ' for ' + projectTitle}>
      {poster && <img src={poster} alt="" loading="lazy" decoding="async" />}
      <span><Play size={21} fill="currentColor" aria-hidden="true" /> Play video</span>
    </button>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const p = publishedProjects.find(p => p.slug === slug);
  if (!p)
    return <main className="shell page">
      <h1>Project not found</h1>
      <Link to="/games/projects">Back to projects</Link>
    </main>;
  const index = publishedProjects.indexOf(p);
  const next = publishedProjects[(index + 1) % publishedProjects.length];
  return <main className="shell detail-page games-page-scene df-has-ambient">
    <AmbientScene variant="cinematic" theme="games" />
    <Link className="back-link" to="/games/projects">
      <ChevronLeft size={16} /> All projects</Link>
    <div className="detail-header">
      <div>
        <span className="eyebrow red-label">PROJECT / {String(index + 1).padStart(2, '0')}
        </span>
        <h1>
          {p.title}
        </h1>
        <p>
          {p.summary}
        </p>
      </div>
      <Status value={p.status} />
    </div>
    <div data-ambient-surface className={'detail-cover ' + (p.slug === 'easyfoliage' ? 'cover-art ' : '') + (p.smallImage ? 'compact-cover ' : '')}>
      <Image project={p} large />
    </div>
    <div className="detail-columns">
      <article className="overview-copy">
        <span className="eyebrow red-label">THE BREAKDOWN</span>
        <h2>Behind the project</h2>
        <p>
          {p.details[0]}
        </p>
      </article>
      <aside>
        <h3>Project details</h3>
        <div className="aside-line">
          <span>Category</span>
          <strong>
            {p.category}
          </strong>
        </div>
        <div className="aside-line">
          <span>Project type</span>
          <strong>{p.workType === 'Client' ? 'Freelance / Client Work' : 'Personal Project'}</strong>
        </div>
        <div className="aside-line">
          <span>Status</span>
          <Status value={p.status} />
        </div>
        <div className="aside-tech">
          {p.tech.map(t => <span key={t}>
            {t}
          </span>)}
        </div>
        {p.links?.map(l => <a
          key={l.url}
          className="btn secondary aside-btn"
          href={l.url}
          target="_blank"
          rel="noopener noreferrer">
          {l.label} <ExternalLink size={16} />
        </a>)}
      </aside>
    </div>
    <section className="story-section">
      <Heading
        eyebrow="PROJECT WALKTHROUGH"
        title="How it works"
        sub="Screenshots and explanations together, showing the systems behind the project." />
      <div className="story-list">
        {p.sections?.map((section, i) => <section
          className={'story-row ' + (!section.image ? 'text-only' : '') + (i % 2 === 1 ? ' reverse' : '')}
          key={section.heading}>
          <div className="story-copy">
            <span className="story-index">
              {String(i + 1).padStart(2, '0')} / {String(p.sections?.length ?? 0).padStart(2, '0')}
            </span>
            <h3>
              {section.heading}
            </h3>
            <p>
              {section.text}
            </p>
          </div>
          {section.image && <figure className={"story-media " + (section.smallMedia ? "small-media" : "")}>
            <a
              href={section.image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={'Open screenshot: ' + (section.caption || section.heading)}>
              <img
                src={section.image}
                alt={section.caption || section.heading}
                loading="lazy"
                onError={e => {
                  if (p.fallbackImage && section.image === p.image && !e.currentTarget.src.endsWith(p.fallbackImage))
                    e.currentTarget.src = p.fallbackImage;
                }} />
            </a>
            {section.caption && <figcaption>
              {section.caption}
            </figcaption>}
          </figure>}
        </section>)}
      </div>
    </section>
    {p.slug === 'easyfoliage' && <p className="store-media-note">More official product images are available on the <a
      href="https://assetstore.unity.com/packages/tools/terrain/easyfoliage-321747"
      target="_blank"
      rel="noopener noreferrer">Unity Asset Store <ExternalLink size={13} />
    </a>. The demonstration video is due to be updated.</p>}
    {(p.videos?.length || p.videoFile || p.steamTrailerUrl) && <section className="video-section">
      <Heading eyebrow="WATCH / DEMONSTRATIONS" title="See it in action" />
      <div className="video-grid">
        {p.videos?.map(v => <div key={v.id} className="video-item">
          <div className="video-frame">
            <YouTubePreview id={v.id} label={v.label} projectTitle={p.title} poster={p.image} />
          </div>
          <h3>
            {v.label}
          </h3>
        </div>)}
        {p.videoFile && <div className="video-item">
          <div className="video-frame">
            <video controls playsInline preload="metadata" poster={p.videoFile.poster}>
              <source src={p.videoFile.src} type="video/mp4" />Your browser does not support the video.</video>
          </div>
          <h3>
            {p.videoFile.label}
          </h3>
        </div>}
        {p.steamTrailerUrl && <a
          className="video-item steam-video-item"
          href={p.steamTrailerUrl}
          target="_blank"
          rel="noopener noreferrer">
          <div className="video-frame steam-video-frame">
            <img src={p.image} alt="Official Bound in Time artwork" />
            <span>
              <Gamepad2 size={21} /> Watch gameplay trailer on Steam <ArrowUpRight size={18} />
            </span>
          </div>
          <h3>Official Steam gameplay trailer <ExternalLink size={16} />
          </h3>
        </a>}
      </div>
    </section>}
    <Link className="next-project" to={'/games/projects/' + next.slug}>
      <span>
        <span className="eyebrow">UP NEXT</span>
        <strong>
          {next.title}
        </strong>
      </span>
      <ArrowUpRight size={28} />
    </Link>
  </main>;
}
// About page: skills, experience, and education.
// About page: skills, experience, and education.
function About() {
  const skillGroups = [
    {
      title: 'Languages & Engines',
      icon: <Code2 />,
      items: ['C#', 'C++', 'Unity', 'Unreal Engine 5', 'Unreal Blueprints']
    },
    {
      title: 'Gameplay & AI',
      icon: <BrainCircuit />,
      items: [
        'Gameplay Systems',
        'Combat AI',
        'Behaviour Logic',
        'State Machines',
        'Pathfinding',
        'Autonomous Agents',
        'Simulation Systems'
      ]
    },
    {
      title: 'Tools & Workflows',
      icon: <Wrench />,
      items: [
        'Git',
        'GitHub',
        'Visual Studio',
        'Unity Editor Scripting',
        'Prefab Workflows',
        'Procedural Generation',
        'Data-Driven Systems'
      ]
    },
    {
      title: 'Engineering Practices',
      icon: <Blocks />,
      items: [
        'Object-Oriented Programming',
        'Modular Architecture',
        'Debugging',
        'Profiling',
        'Optimisation',
        'Reusable Systems',
        'Cross-Discipline Collaboration'
      ]
    }
  ];
  return <main className="shell page about-page games-page-scene df-has-ambient">
    <AmbientScene variant="signal" theme="games" />
    <span className="eyebrow red-label">A LITTLE ABOUT ME</span>
    <h1 className="page-title">Hello, I'm <em>Dylan!</em>
    </h1>
    <div className="about-layout">
      <div className="about-copy">
        <p className="about-lead">Graduate Games Programmer with practical experience building gameplay, AI and editor tools in Unity/C# and Unreal Engine 5/C++. Published a Unity Asset Store tool and developed reusable combat AI, procedural generation systems and autonomous simulation agents. Strong in debugging, modular system design and multidisciplinary teamwork.</p>
        <a className="btn primary" href="/Dylan_Fliski_Games_Programmer_CV.pdf" download>Download my CV <Download size={17} />
        </a>
      </div>
      <aside data-ambient-surface className="about-logo-panel">
        <img src="/images/dylan-full-logo.png" alt="Dylan Fliski — Games Programmer logo" />
      </aside>
    </div>
    <section className="section about-section">
      <Heading eyebrow="TOOLKIT" title="Technologies & Skills" />
      <div className="skill-group-grid">
        {skillGroups.map(group => <section data-ambient-surface className="skill-group" key={group.title}>
          <div className="skill-group-heading">
            <span className="skill-group-icon">
              {group.icon}
            </span>
            <h3>
              {group.title}
            </h3>
          </div>
          <div className="skill-chips">
            {group.items.map(t => <span key={t}>
              {t}
            </span>)}
          </div>
        </section>)}
      </div>
    </section>
    <section className="section about-section">
      <Heading eyebrow="EXPERIENCE" title="Experience & Leadership" />
      <div className="experience-list">
        <div>
          <span>May 2024 – May 2026</span>
          <h3>Gaming & Esports Society President</h3>
          <p className="experience-org">University of Gloucestershire</p>
          <p>Oversaw the running of the society, including taking responsibility for its administration, leading the committee, managing communication with the Student Union, sourcing sponsorships and liaising with companies and other universities regarding events and game tournaments.</p>
        </div>
        <div>
          <span>Oct 2023 – Jan 2026</span>
          <h3>BSc Computer Games Programming Student Representative</h3>
          <p className="experience-org">University of Gloucestershire</p>
          <p>Represented the cohort by collating and sharing peer feedback in meetings surrounding funding, management and opportunities for our course, and provided peers with support for personal and academic queries.</p>
        </div>
        <div>
          <span>Sep 2024 – Sep 2025</span>
          <h3>Jam Coding — Assistant Code Coach</h3>
          <p className="experience-org">Cheltenham schools</p>
          <p>Supported programming and game-development sessions for classes of up to 24 primary-aged children, explaining technical concepts and troubleshooting student projects to encourage their interest in games development and develop their relevant skills.</p>
        </div>
      </div>
    </section>
    <section className="section about-section education-section">
      <Heading eyebrow="EDUCATION" title="Education" />
      <div className="education-list">
        <article>
          <GraduationCap />
          <div>
            <span>2023 – 2026</span>
            <h3>BSc (Hons) Computer Games Programming</h3>
            <p>University of Gloucestershire</p>
            <strong>Second Class Honours (2:2)</strong>
          </div>
        </article>
        <article>
          <GraduationCap />
          <div>
            <span>2020 – 2022</span>
            <h3>BTEC Level 3 Extended Diploma in Computing</h3>
            <p>New College Swindon</p>
            <strong>Merit, Pass, Pass</strong>
          </div>
        </article>
      </div>
    </section>
  </main>;
}
// Contact page and copy-email action.
// Contact page and copy-email action.
function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const handleCopy = async () => {
    const ok = await copyBusinessEmail();
    setCopied(ok);
    setCopyFailed(!ok);
  };
  return <main className="shell page contact-page">
    <span className="eyebrow red-label">CONTACT</span>
    <h1 className="page-title contact-title">Get in <em>Touch.</em>
    </h1>
    <div className="freelance-available">
      <span className="pulse" /> Open to freelance work</div>
    <p className="page-intro">Feel free to contact me about programming opportunities, collaborations or any of the projects featured on my portfolio. I'm also always open to freelance work, whether that's helping with gameplay systems, AI, development tools or other programming projects.</p>
    <div className="contact-grid">
      <div className="contact-card email-card">
        <Mail />
        <span>EMAIL</span>
        <strong>
          {EMAIL}
        </strong>
        <div className="email-card-actions">
          <button className="email-copy-btn" type="button" onClick={handleCopy}>
            {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Address copied' : copyFailed ? 'Copy failed — select the address' : 'Copy address'}
          </button>
          <a href={'mailto:' + EMAIL} className="email-open-btn">Open email app <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <a
        className="contact-card"
        href="https://www.linkedin.com/in/dylan-fliski"
        target="_blank"
        rel="noopener noreferrer">
        <Linkedin />
        <span>LINKEDIN</span>
        <strong>Connect with me</strong>
        <ArrowUpRight className="contact-arrow" />
      </a>
      <a
        className="contact-card"
        href="https://github.com/Dylsonator"
        target="_blank"
        rel="noopener noreferrer">
        <Github />
        <span>GITHUB</span>
        <strong>View my repositories</strong>
        <ArrowUpRight className="contact-arrow" />
      </a>
      <a
        className="contact-card"
        href="https://dylsonator.itch.io/"
        target="_blank"
        rel="noopener noreferrer">
        <Gamepad2 />
        <span>ITCH.IO</span>
        <strong>Play my games &amp; prototypes</strong>
        <ArrowUpRight className="contact-arrow" />
      </a>
    </div>
    <p className="location-note">
      <MapPin size={16} /> Based in Cheltenham, United Kingdom</p>
  </main>;
}
// Game footer and navigation helpers.
function Footer() {
  const [copied, setCopied] = useState(false);
  return <footer className="footer">
    <div className="shell footer-inner">
      <div>
        <strong>DYLAN<span> FLISKI.</span>
        </strong>
        <small>GAMES PROGRAMMER · CHELTENHAM, UK</small>
        <div className="footer-other-portfolio">
          <span>ALSO BY DYLAN</span>
          <Link to="/web" className="footer-other-portfolio__link">
            Web development <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="footer-social">
        <a
          aria-label="LinkedIn"
          title="LinkedIn"
          href="https://www.linkedin.com/in/dylan-fliski"
          target="_blank"
          rel="noopener noreferrer">
          <Linkedin />
        </a>
        <a
          aria-label="GitHub"
          title="GitHub"
          href="https://github.com/Dylsonator"
          target="_blank"
          rel="noopener noreferrer">
          <Github />
        </a>
        <button
          type="button"
          aria-label={copied ? 'Email address copied' : 'Copy business email'}
          title={copied ? 'Email copied' : 'Copy business email'}
          onClick={async () => setCopied(await copyBusinessEmail())}>
          {copied ? <Check /> : <Mail />}
        </button>
        <a
          aria-label="Itch.io"
          title="Itch.io"
          href="https://dylsonator.itch.io/"
          target="_blank"
          rel="noopener noreferrer">
          <Gamepad2 />
        </a>
      </div>
      <span className="copyright">© {new Date().getFullYear()} Dylan Fliski</span>
    </div>
  </footer>;
}
// Standalone Games Programming portfolio, with a discreet footer link to web development.
function GamePortfolioLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/' || pathname === '/games';
  return (
    <div className="games-site">
      <a className="df-skip-link" href="#games-main-content">Skip to games content</a>
      <Header />
      <div key={pathname} className="route" id="games-main-content" tabIndex={-1} role={isHome ? 'main' : undefined}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

function LegacyProjectRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/games/projects/${slug ?? ''}`} replace />;
}

function NotFound() {
  return (
    <main className="dual-not-found">
      <span className="dual-kicker">404 / NOT FOUND</span>
      <h1>Wrong turn?</h1>
      <p>That page doesn't exist. Head back to my games portfolio.</p>
      <div className="dual-not-found__links">
        <Link to="/games">Back to Games Programming</Link>
      </div>
    </main>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (hash) {
      // Malformed URL fragments should never crash the portfolio.
      let id = hash.substring(1);
      try { id = decodeURIComponent(id); } catch { return; }
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'auto' }));
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SeoManager />
      <Routes>
        {/* The original domain homepage remains the Games Programming portfolio. */}
        <Route path="/" element={<GamePortfolioLayout />}>
          <Route index element={<Home />} />
        </Route>

        <Route path="/games" element={<GamePortfolioLayout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        <Route path="/web" element={<WebLayout />}>
          <Route index element={<WebHome />} />
          <Route path="services" element={<WebServices />} />
          <Route path="services/:slug" element={<ExtraServiceDetail />} />
          <Route path="demos" element={<WebDemos />} />
          <Route path="maintenance" element={<WebMaintenance />} />
          <Route path="projects" element={<WebProjects />} />
          <Route path="projects/:slug" element={<WebProjectDetail />} />
          <Route path="about" element={<WebAbout />} />
          <Route path="contact" element={<WebContact />} />
          <Route path="privacy" element={<WebPrivacy />} />
          <Route path="*" element={<WebNotFound />} />
        </Route>

        {/* Client-side fallbacks in addition to the host redirects. */}
        <Route path="/projects" element={<Navigate to="/games/projects" replace />} />
        <Route path="/projects/:slug" element={<LegacyProjectRedirect />} />
        <Route path="/about" element={<Navigate to="/games/about" replace />} />
        <Route path="/contact" element={<Navigate to="/games/contact" replace />} />
        <Route path="/services" element={<Navigate to="/web/services" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// The service detail and privacy pages use the React shell. Leave it
// with a document navigation when a link goes to the main portfolio.
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return;
  if (routePaths.has(link.pathname.replace(/\/$/, '') || '/')) {
    event.preventDefault();
    location.assign(link.href);
  }
}, true);

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>
);
