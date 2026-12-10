import { demoCatalog } from './demoCatalog';
import { WebShowcase } from './Showcase';
import './design-pass.css';
import { measure } from './measurement';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronRight,
  Code2, ExternalLink, Globe2, LayoutTemplate, Mail, MapPin, Menu,
  MonitorSmartphone, ShieldCheck, Wrench, X,
} from 'lucide-react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import { freelanceProfiles } from '../services';
import { publishedWebProjects, websitePackages } from './data';
import { carePlans, extraServices, quotePath } from './offerings';
import { AdditionalWebsiteServices, CarePlanTeaser } from './ServiceCatalog';

const EMAIL = 'dylsonator.b@gmail.com';

function WebHeader() {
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
  const links = [
    ['/web', 'Home'],
    ['/web/services', 'Services & Pricing'],
    ['/web/projects', 'Projects'],
    ['/web/demos', 'Demos'],
    ['/web/about', 'About'],
    ['/web/contact', 'Contact'],
  ] as const;

  return (
    <header className="web-header">
      <div className="web-container web-header__inner">
        <Link className="web-brand" to="/web" onClick={() => setOpen(false)}>
          <span className="web-brand__mark">
            <img src="/images/logo-mark.png" alt="" width={400} height={400} />
          </span>
          <span>Dylan Fliski <small>WEB DEVELOPMENT</small></span>
        </Link>
        <button
          ref={menuButton} className="web-menu-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-controls="web-primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}
        >{open ? <X size={23} /> : <Menu size={23} />}</button>
        <nav id="web-primary-nav" className={`web-navigation${open ? ' web-navigation--open' : ''}`} aria-label="Web development navigation">
          {links.map(([path, name]) => (
            <NavLink key={path} to={path} end={path === '/web'} onClick={() => setOpen(false)}>
              {name}
            </NavLink>
          ))}
        </nav>
        <Link className="web-header__quote" to="/web/contact">
          Get a Free Quote <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

function WebFooter() {
  return (
    <footer className="web-footer">
      <div className="web-container web-footer__grid">
        <div>
          <strong>Dylan Fliski<span>.</span></strong>
          <p>Independent web development based in Cheltenham, serving businesses across the UK.</p>
          <div className="web-footer__other-portfolio">
            <span>ALSO BY DYLAN</span>
            <Link className="web-footer__other-link" to="/">
              Games programming portfolio <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <span>© {new Date().getFullYear()} Dylan Fliski</span>
        </div>
        <nav aria-label="Web portfolio footer">
          <Link to="/web/services">Services & Pricing</Link>
          <Link to="/web/maintenance">Monthly Care</Link>
          <Link to="/web/projects">Projects</Link>
          <Link to="/web/about">About</Link>
          <Link to="/web/privacy">Privacy</Link>
        </nav>
        <div className="web-footer__contact">
          <span>START A WEBSITE PROJECT</span>
          <Link to="/web/contact">Get a Free Quote <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
    </footer>
  );
}

export function WebLayout() {
  const {pathname} = useLocation();
  useEffect(() => { measure('page'); }, [pathname]);
  return (
    <div className="web-site" onClick={event=>{
      const link=(event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (link?.pathname === '/web/contact') measure('quote-click',new URL(link.href).searchParams.get('service') || undefined);
    }}>
      <a className="df-skip-link" href="#web-main-content">Skip to web content</a>
      <WebHeader />
      <div key={pathname} className="web-page-outlet" id="web-main-content" tabIndex={-1}>
        <Outlet />
      </div>
      <WebFooter />
    </div>
  );
}

function SectionIntro({ eyebrow, title, description, id }: {
  eyebrow: string; title: string; description?: string; id?: string;
}) {
  return (
    <div className="web-section-heading">
      <span className="web-eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function WebHome() {
  return (
    <main>
      <section className="web-hero">
        <div className="web-container web-hero__layout">
          <div className="web-hero__copy">
            <span className="web-eyebrow"><span className="web-signal" /> CHELTENHAM-BASED · WORKING ACROSS THE UK</span>
            <h1>Small Business Websites.<br /><em>Clear Prices.</em><br />Built Around You.</h1>
            <p>Individual website designs and practical improvements for UK businesses. Clearly scoped, built around your customers, and made to work across desktop and mobile.</p>
            <div className="web-actions">
              <Link className="web-button web-button--primary" to="/web/contact">Get a Free Quote <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link className="web-button web-button--outline" to="/web/services">View Services & Pricing <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="web-hero__micro"><CheckCircle2 size={17} aria-hidden="true" /> Explore a <Link to="/web/services#starter">new website from £149</Link> or <Link to="/web/services#refresh">refresh one page from £79</Link>.</div>
          </div>
          <WebShowcase />
        </div>
      </section>

      <section className="web-section web-container web-work-showcase" aria-labelledby="web-work-showcase-title">
        <div className="web-work-showcase__heading">
          <div>
            <span className="web-eyebrow">01 / WORK YOU CAN EXPLORE</span>
            <h2 id="web-work-showcase-title">See the build.<br /><em>Understand the thinking.</em></h2>
          </div>
          <div className="web-work-showcase__intro">
            <p>Two real portfolio experiences I built, with screenshots and technical case studies. Explore how each was designed and developed.</p>
            <Link to="/web/projects">Explore the case studies <ArrowUpRight size={16} aria-hidden="true"/></Link>
          </div>
        </div>
        <div className="web-work-showcase__projects">
          {publishedWebProjects.map((project, index) => (
            <Link key={project.slug} to={'/web/projects/'+project.slug} className="web-work-showcase__project">
              <div className="web-work-showcase__media">
                {project.coverImage && <img src={project.coverImage} alt={project.title+' real website screenshot'} width={1365} height={900} loading="lazy" decoding="async"/>}
                <span className="web-work-showcase__media-label">REAL BUILD / 0{index+1}</span>
                <span className="web-work-showcase__explore">View case study <ArrowUpRight size={18} aria-hidden="true"/></span>
              </div>
              <div className="web-work-showcase__project-copy">
                <span>PERSONAL PORTFOLIO · {project.tech.slice(0,2).join(' / ')}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="web-work-showcase__concepts">
          <div className="web-work-showcase__concept-intro">
            <span className="web-eyebrow">02 / INTERACTIVE CONCEPTS</span>
            <h3>Different businesses.<br />Different design decisions.</h3>
            <p>These are fictional business demonstrations, not paid client work. Each has a working experience you can explore.</p>
            <Link to="/web/demos">See all six examples <ArrowRight size={16} aria-hidden="true"/></Link>
          </div>
          {demoCatalog.slice(0, 3).map(demo => (
            <a className="web-work-showcase__concept" key={demo.slug} href={'/web/examples/'+demo.slug+'/'}>
              <span className="web-work-showcase__concept-image">
                <img src={'/web/examples/media/'+demo.slug+'-preview.webp'} width={720} height={450} alt={demo.title+' website demo'} loading="lazy" decoding="async"/>
                <span className="web-work-showcase__concept-tag">{demo.sector}</span>
                <span className="web-work-showcase__concept-open">Explore <ArrowUpRight size={16} aria-hidden="true"/></span>
              </span>
              <strong>{demo.title}</strong>
            </a>
          ))}
        </div>
      </section>
      <section className="web-offering-rail web-section--tinted" aria-label="What I can help you build">
        <div className="web-container web-offering-rail__inner">
          <div><span>01 / NEW</span><h3>New websites</h3><p>From a first landing page to a fuller five-page business presence.</p><Link to="/web/services">Compare packages <ArrowRight size={15} aria-hidden="true"/></Link></div>
          <div><span>02 / IMPROVE</span><h3>Existing sites</h3><p>Practical layout, speed, usability and contact-flow improvements.</p><Link to="/web/services#repairs">Explore improvements <ArrowRight size={15} aria-hidden="true"/></Link></div>
          <div><span>03 / MAINTAIN</span><h3>Ongoing care</h3><p>Choose a monthly maintenance plan when your site needs regular attention.</p><Link to="/web/maintenance">View care plans <ArrowRight size={15} aria-hidden="true"/></Link></div>
        </div>
      </section>

      <section className="web-section web-section--tinted">
        <div className="web-container web-home-pricing">
          <div>
            <span className="web-eyebrow">02 / INTRODUCTORY PRICES</span>
            <h2>Start small.<br /><em>Look professional.</em></h2>
            <p>Refresh one existing page from <strong>£79</strong> or launch a new one-page website from <strong>£149</strong>.</p>
            <Link className="web-button web-button--primary" to="/web/services">Explore Packages <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="web-price-stack" aria-label="Available starting packages">
            {websitePackages.map(p => <Link to={`/web/services#${p.id}`} key={p.id}><span>{p.name}</span><strong>£{p.priceGBP}</strong><ArrowUpRight size={18} aria-hidden="true" /></Link>)}
          </div>
        </div>
      </section>

      <section className="web-section web-container web-home-local">
        <div>
          <span className="web-eyebrow">CHELTENHAM ROOTS · UK-WIDE PROJECTS</span>
          <h2>Local roots.<br /><em>Nationwide reach.</em></h2>
          <p>I work with independent businesses across the UK, helping them build a stronger online presence through custom websites and improvements. Whether you're just down the road or on the other side of the country, the process is equally straightforward.</p>
        </div>
        <div className="web-reach-panel" aria-label="Where I work">
          <div className="web-reach-panel__item"><MapPin size={26} aria-hidden="true" /><div><strong>Based in Cheltenham</strong><span>Local businesses are always welcome.</span></div></div>
          <div className="web-reach-panel__item"><Globe2 size={26} aria-hidden="true" /><div><strong>Available across the UK</strong><span>Remote discussions, a written scope, a working preview and consolidated feedback before approval and handover.</span></div></div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

function CallToAction() {
  return <section className="web-section web-cta"><div className="web-container web-cta__inner"><div><h2>Ready to discuss your website?</h2><p>Share your idea and get a personalised, no-obligation quote.</p></div><Link className="web-button web-button--light" to="/web/contact">Get a Free Quote <ArrowUpRight size={19} aria-hidden="true" /></Link></div></section>;
}

export function WebServices() {
  return (
    <main>
      <section className="web-page-lead web-container">
        <span className="web-eyebrow">SERVICES / SIMPLE PRICING</span>
        <h1>Websites without<br /><em>the agency price tag.</em></h1>
        <p>Choose a fixed-scope website package, targeted improvements for an existing site or optional monthly care. All prices are introductory and clearly scoped.</p>
      </section>
      <section className="web-section web-container web-pricing-section" aria-label="Website packages">
        <div className="web-pricing-grid">
          {websitePackages.map(pkg => (
            <article id={pkg.id} className={`web-package${pkg.featured ? ' web-package--featured' : ''}`} key={pkg.id}>
              {pkg.featured && <div className="web-package__tag">POPULAR STARTING POINT</div>}
              <div className="web-package__label">INTRODUCTORY RATE</div>
              <h2>{pkg.name}</h2>
              <p>{pkg.description}</p>
              <div className="web-package__price">£{pkg.priceGBP}<span> / project</span></div>
              <ul>{pkg.deliverables.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
              <p>Indicative build time: approximately {({refresh:2,starter:4,'small-business':7,complete:14} as Record<string,number>)[pkg.id]} days.</p>
              <Link to={'/web/demos#'+({refresh:'trades',starter:'hospitality','small-business':'consultancy',complete:'retail'} as Record<string,string>)[pkg.id]}>Explore a working example</Link>
              <div className="web-package__revisions"><CheckCircle2 size={17} aria-hidden="true" /> {pkg.revisions}</div>
              <Link className={`web-button ${pkg.featured ? 'web-button--primary' : 'web-button--outline'}`} to={quotePath(pkg.id)}>Ask About This Package <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
        <details className="web-reference"><summary>What will my first year cost?</summary><p>Your one-time build fee covers the agreed package. You own the domain name and hosting account and pay those providers separately. Add any booking subscriptions, paid tools and optional monthly care you choose. Extra functionality is quoted before work begins.</p></details>
        <div className="web-pricing-fine-print"><ShieldCheck size={23} aria-hidden="true" /><div><strong>What's included — and what's not</strong><p>These are limited introductory rates. Hosting, domain registration, premium plugins, ecommerce, advanced booking systems and third-party subscription costs are not included. Scope and any extra costs will be agreed before work starts. Basic SEO means on-page setup, not a promise of search rankings or customers.</p></div></div>
      </section>
      <section id="repairs" className="web-section web-container"><h2>Something broken on your site?</h2><p>Send the affected page URL, what went wrong, your platform if known and any deadline. For sites built elsewhere, suitability depends on the implementation and available permissions. I’ll confirm availability, feasibility, timing and cost after assessment. Keep passwords out of the enquiry.</p><Link className="web-button web-button--outline" to={quotePath('website-improvements')}>Discuss a website problem</Link></section>
      <AdditionalWebsiteServices />
      <CarePlanTeaser />
      <section className="web-section web-section--tinted" aria-labelledby="web-process-heading">
        <div className="web-container">
          <SectionIntro id="web-process-heading" eyebrow="HOW IT WORKS" title="Your website, from first idea to launch." description="You help shape the design. We agree on the scope and costs before work begins." />
          <div className="web-steps">
            <article><span>01</span><h3>Tell me about your business</h3><p>Complete a requirements questionnaire and, if useful, arrange a discovery call.</p></article>
            <article><span>02</span><h3>Shape your design</h3><p>Bring example sites, colours, branding, images or layout ideas. No design in mind? I'll help you explore options.</p></article>
            <article><span>03</span><h3>Agree the proposal</h3><p>We agree on pages, features, timeline, revisions and price in writing. After signing, the initial 50% is due before work starts.</p></article>
            <article><span>04</span><h3>Design and development</h3><p>I build your agreed design with usability, accessibility, performance and responsive layouts in mind.</p></article>
            <article><span>05</span><h3>Preview and refine</h3><p>Review a working preview and request included revisions within the agreed 21-day period. The final 50% is due after approval, before handover.</p></article>
            <article><span>06</span><h3>Launch and ongoing care</h3><p>Receive the agreed files and launch help, with a 90-day bug-fix period and optional monthly care. Your domain and hosting remain yours.</p></article>
          </div>
          <div className="web-process-faq" aria-label="Common project questions">
            <details><summary>When could my site launch?</summary><p>The package durations are estimates from an agreed start. Availability, content, feedback, integrations and complexity affect timing. We agree the schedule in your proposal.</p></details>
            <details><summary>Can I update the site myself?</summary><p>We agree editing access and handover instructions for your platform. With an editor you can usually update text and images. A custom-coded page may need developer help. Optional care covers small changes within your plan.</p></details>
            <details><summary>Can I display products or take payments?</summary><p>A catalogue can present product information and enquiries. Checkout, payment processing and stock management require separate scoping. Tell me about future shop plans before we choose a platform.</p></details>
            <details><summary>What does basic SEO cover?</summary><p>Page titles, descriptions, meaningful headings, indexable pages and appropriate image descriptions. Local SEO Setup also looks at service areas and local business information. Google Business Profile assistance is a separate option.</p></details>
            <details><summary>What if I don't have a logo or a finished design?</summary><p>That's fine. Share any examples or ideas you have and I can suggest a direction. You provide your preferred imagery and branding where available; we can agree on simple alternatives if needed.</p></details>
            <details><summary>When are payments and revisions due?</summary><p>The initial 50% is paid after approving the quote and contract, before development begins. You review a preview and request the revisions included in your package. The remaining 50% is due after preview approval and before delivery.</p></details>
            <details><summary>Who owns hosting and what happens after launch?</summary><p>You own your domain and hosting. The 90-day bug-fix period starts at launch, or 30 days after handover if the site has yet to launch, with optional monthly maintenance for ongoing changes. Third-party subscriptions are priced separately.</p></details>
          </div>
        </div>
      </section>
      <section className="web-section web-container web-platform-section"><SectionIntro eyebrow="ALSO AVAILABLE" title="Find me on freelance platforms." /><div className="web-platforms">{freelanceProfiles.filter(p => p.url).map(p => <a key={p.name} target="_blank" rel="noopener noreferrer" href={p.url!}><Globe2 size={20} aria-hidden="true" /><span><strong>{p.name}</strong><small>{p.description}</small></span><ExternalLink size={19} aria-hidden="true" /></a>)}<Link to="/web/contact"><Mail size={20} aria-hidden="true" /><span><strong>Contact directly</strong><small>Tell me about your project</small></span><ArrowRight size={19} aria-hidden="true" /></Link></div></section>
      <CallToAction />
    </main>
  );
}

export function WebProjects() {
  return (
    <main>
      <section className="web-page-lead web-container">
        <span className="web-eyebrow">WEB DEVELOPMENT / REAL WORK</span>
        <h1>Websites I've<br /><em>built.</em></h1>
        <p>Two websites you can explore right now: my Games Programming portfolio and this Web Development portfolio. They're distinct sections of the same website, built and maintained by me.</p>
      </section>
      <section className="web-section web-container web-projects-section" aria-label="Website projects">
        <SectionIntro eyebrow="SELF-INITIATED PROJECTS" title="Explore the websites." description="Two real website experiences I designed and built, each with a live demo and a detailed breakdown of the work." />
        <div className="web-project-grid">
          {publishedWebProjects.map(project => (
            <article key={project.slug} className="web-project-card">
              {project.coverImage && (
                <Link className="web-project-card__image-link" to={`/web/projects/${project.slug}`}>
                  <img src={project.coverImage} alt={`${project.title} actual website screenshot`} width={1365} height={900} loading="lazy" decoding="async" />
                  <span className="web-project-card__image-action">Explore case study <ArrowUpRight size={18} aria-hidden="true" /></span>
                </Link>
              )}
              <span>{project.sector} · {project.type === 'Client' ? 'CLIENT PROJECT' : 'PERSONAL PROJECT'}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="web-project-card__actions">
                <Link to={`/web/projects/${project.slug}`}>Read case study <ArrowUpRight size={17} aria-hidden="true" /></Link>
                {project.publishedUrl && <a href={project.publishedUrl} target="_blank" rel="noopener noreferrer">Visit live website <ExternalLink size={16} aria-hidden="true" /></a>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

export function WebProjectDetail() {
  const { slug } = useParams();
  const project = publishedWebProjects.find(p => p.slug === slug);
  const [activeFeature, setActiveFeature] = useState(0);
  const [expandedImage, setExpandedImage] = useState<{ src: string; alt: string } | null>(null);
  const imageDialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => setActiveFeature(0), [slug]);
  useEffect(() => {
    const dialog = imageDialogRef.current;
    if (!dialog) return;
    if (expandedImage && !dialog.open) dialog.showModal();
    if (!expandedImage && dialog.open) dialog.close();
  }, [expandedImage]);

  if (!project) {
    return <main className="web-section web-container web-project-notfound">
      <span className="web-eyebrow">CASE STUDY NOT FOUND</span>
      <h1>This project isn't available.</h1>
      <p>Only my own work and client projects cleared for publication are shown here.</p>
      <Link to="/web/projects" className="web-button web-button--primary"><ArrowLeft size={17} aria-hidden="true" /> All Web Projects</Link>
    </main>;
  }

  return (
    <main className="web-container web-case-study">
      <Link className="web-back-link" to="/web/projects"><ArrowLeft size={17} aria-hidden="true" /> Back to web projects</Link>
      <span className="web-eyebrow">{project.sector} · {project.type === 'Client' ? 'CLIENT PROJECT' : 'PERSONAL PROJECT'}</span>
      <h1>{project.title}</h1>
      <p className="web-case-study__lead">{project.summary}</p>
      {project.coverImage && (
        <button type="button" className="web-case-study__image-button web-case-study__cover-button"
          onClick={() => setExpandedImage({ src: project.coverImage!, alt: `Screenshot of ${project.title}` })}>
          <img className="web-case-study__cover" src={project.coverImage} alt={`Screenshot of ${project.title}`} width={1365} height={900} />
          <span className="web-case-study__zoom-label">Enlarge screenshot <ExternalLink size={16} aria-hidden="true" /></span>
        </button>
      )}
      <div className="web-case-study__columns">
        <article>
          <h2>The work</h2>
          {project.description.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        </article>
        <aside>
          <h3>Project details</h3>
          <p>{project.status}</p>
          <div className="web-case-study__tech">{project.tech.map(t => <span key={t}>{t}</span>)}</div>
          {project.publishedUrl && (
            <a href={project.publishedUrl} target="_blank" rel="noopener noreferrer" className="web-button web-button--primary">
              Visit Live Website <ExternalLink size={17} aria-hidden="true" />
            </a>
          )}
        </aside>
      </div>
      {!!project.walkthrough?.length && (
        <section className="web-section web-case-study__explorer" aria-label="Interactive website feature breakdown">
          <SectionIntro eyebrow="BEHIND THE WEBSITE" title="Explore the decisions behind the design." description="Select a real screenshot to see what I made, why it belongs on the page, and how it was built." />
          <div className="web-case-study__explorer-layout">
            <div className="web-case-study__feature-tabs" role="group" aria-label="Choose a website feature">
              {project.walkthrough.map((section, index) => (
                <button key={section.image} type="button"
                  className={index === activeFeature ? 'is-active' : ''}
                  aria-pressed={index === activeFeature}
                  aria-controls="web-active-feature"
                  onClick={() => setActiveFeature(index)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{section.title}</strong>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              ))}
              <p>Real screenshots from the same dual-portfolio codebase. These are my personal websites, not commercial client commissions.</p>
            </div>
            <div id="web-active-feature" className="web-case-study__active-feature">
              {project.walkthrough.map((section, index) => index === activeFeature && (
                <article key={section.image} aria-label={section.title+' implementation details'}>
                  <figure>
                    <button type="button" className="web-case-study__image-button"
                      onClick={() => setExpandedImage({ src: section.image, alt: section.alt })}>
                      <img src={section.image} alt={section.alt} width={1365} height={900} loading="lazy" decoding="async" />
                      <span className="web-case-study__zoom-label">Enlarge screenshot <ExternalLink size={16} aria-hidden="true" /></span>
                    </button>
                    <figcaption>Real website capture · {section.title}</figcaption>
                  </figure>
                  <div className="web-case-study__active-copy">
                    <span className="web-eyebrow">{String(index + 1).padStart(2,'0')} / {String(project.walkthrough?.length ?? 0).padStart(2,'0')}</span>
                    <h3>{section.title}</h3>
                    <dl>
                      <div><dt>What it is</dt><dd>{section.what}</dd></div>
                      <div><dt>Why it's there</dt><dd>{section.why}</dd></div>
                      <div><dt>How I built it</dt><dd>{section.how}</dd></div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      <dialog ref={imageDialogRef} className="web-case-study__image-dialog" aria-label="Enlarged website screenshot"
        onClose={() => setExpandedImage(null)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        {expandedImage && (
          <div className="web-case-study__image-dialog-content">
            <button type="button" className="web-case-study__image-close" onClick={() => imageDialogRef.current?.close()}
              aria-label="Close enlarged screenshot"><X size={20} aria-hidden="true" /></button>
            <img src={expandedImage.src} alt={expandedImage.alt} width={1365} height={900} />
          </div>
        )}
      </dialog>
      {(project.beforeImage || project.afterImage) && (
        <section className="web-section">
          <SectionIntro eyebrow="BEFORE & AFTER" title="The difference." />
          <div className="web-comparison">
            {project.beforeImage && <figure><img src={project.beforeImage} alt={`${project.title} before redesign`} /><figcaption>Before</figcaption></figure>}
            {project.afterImage && <figure><img src={project.afterImage} alt={`${project.title} after redesign`} /><figcaption>After</figcaption></figure>}
          </div>
        </section>
      )}
    </main>
  );
}

export function WebAbout() {
  return <main><section className="web-page-lead web-container"><span className="web-eyebrow">ABOUT / INDEPENDENT DEVELOPER</span><h1>A developer, not<br /><em>an agency.</em></h1><p>I'm Dylan — a Cheltenham-based freelance developer designing and building websites for businesses across the UK with React, TypeScript, JavaScript, HTML and CSS.</p></section><section className="web-section web-container web-about"><div><span className="web-eyebrow">WHY I DO THIS</span><h2>Good websites shouldn't be out of reach.</h2><p>I work with independent businesses locally and across the UK. Whether you need a first website or improvements to an existing one, I focus on clear communication, individual design and a realistic agreed scope.</p><p>My programming background gives me experience with problem-solving, interactive systems and debugging. I'm putting those skills to work in web development too, without pretending I've already got a long list of commercial website clients.</p><Link className="web-button web-button--primary" to="/web/contact">Talk About Your Website <ArrowRight size={17} /></Link></div><aside><span className="web-eyebrow">TOOLKIT</span><h3>What I work with</h3><div className="web-about__skills">{['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Responsive Design', 'Frontend Development', 'Accessibility Basics', 'Git / GitHub', 'Bug Fixing'].map(s => <span key={s}>{s}</span>)}</div><div className="web-about__location"><MapPin size={18} aria-hidden="true" /> Cheltenham-based · working across the UK</div></aside></section><CallToAction /></main>;
}

const formEnabled = import.meta.env.VITE_WEB_FORM_PROVIDER === 'verified-api';

/** Keep enquiry choices tied to the packages, add-ons and care plans already published. */
const serviceChoices = [
  { value: '', name: 'Choose what you need' },
  { value: 'new-website', name: 'New website — help me choose a package' },
  ...websitePackages.map(pkg => ({ value: pkg.id, name: `${pkg.name} — £${pkg.priceGBP}` })),
  { value: 'website-improvements', name: 'Website improvements — advice needed' },
  ...extraServices.map(item => ({ value: item.id, name: `${item.name} — £${item.minGBP}–£${item.maxGBP}` })),
  ...carePlans.map(plan => ({ value: plan.id, name: `${plan.name} — £${plan.monthlyGBP}/month` })),
  { value: 'unsure', name: 'Not sure yet — I would like advice' },
];

type FormState = 'idle' | 'ready' | 'submitting' | 'success' | 'error';
type EmailDraft = { subject: string; body: string; href: string };

/**
 * Netlify Forms is NOT activated until detection, spam checks and delivery
 * notifications are tested. Until then this form prepares a genuine email,
 * which the visitor must review and send using their own email application.
 */
export function WebContact() {
  const [state, setState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [emailDraft, setEmailDraft] = useState<EmailDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const started = useRef(false);
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const demo = demoCatalog.find(item => item.slug === query.get('demo'));
  // Keep legacy ?package= links and allowlist every preselected option.
  const candidate = query.get('service') ?? query.get('package') ?? '';
  const defaultService = serviceChoices.some(choice => choice.value === candidate) ? candidate : '';
  const [selectedService, setSelectedService] = useState(defaultService);
  useEffect(() => { setSelectedService(defaultService); setEmailDraft(null); }, [defaultService, demo]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'submitting') return;
    const element = event.currentTarget;
    const data = new FormData(element);
    if (String(data.get('bot-field') ?? '').trim()) {
      setState('error'); setErrorMessage('Please try again or contact me by email.'); return;
    }
    const selected = String(data.get('service') ?? '');
    if (!serviceChoices.some(choice => choice.value === selected && selected !== '')) {
      setState('error'); setErrorMessage('Please select a valid website service.'); return;
    }
    if (String(data.get('description') ?? '').trim().length < 15) {
      setState('error'); setErrorMessage('Please add a little more detail about the project.'); return;
    }
    setErrorMessage('');
    if (!formEnabled) {
      const field = (key: string) => String(data.get(key) ?? '').trim() || 'Not provided';
      const chosen = serviceChoices.find(choice => choice.value === selected)?.name ?? 'Website enquiry';
      const subject = 'Website enquiry: ' + chosen;
      const body = [
        'Hello Dylan,', '',
        'I would like to enquire about a website project.', '',
        'Name: ' + field('name'),
        'Business: ' + field('business'),
        'Email: ' + field('email'),
        'Phone: ' + field('phone'),
        'Existing website: ' + field('website'),
        'Design reference: ' + field('inspiration'),
        'What I like: ' + field('reference-notes'),
        'Service: ' + chosen,
        'Approximate budget: ' + field('budget'),
        'Preferred deadline: ' + field('deadline'),
        'Preferred contact: ' + field('contact-method'),
        '', 'Project details:', field('description'),
      ].join('\n');
      setEmailDraft({ subject, body, href: 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body) });
      setCopied(false);
      setState('ready');
      return;
    }
    setState('submitting');
    const body = new URLSearchParams();
    data.forEach((value, key) => { if (typeof value === 'string') body.append(key, value); });
    body.set('form-name', 'web-enquiry');
    body.set('submitted-at', new Date().toISOString());

    try {
      const response = await fetch('/api/web-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (response.status !== 202 || (await response.json()).accepted !== true) throw new Error('Submission service returned ' + response.status);
      measure('submission-accepted', selected);
      setState('success');
      element.reset();
      setEmailDraft(null);
    } catch {
      setState('error');
      setErrorMessage('Your enquiry could not be confirmed. Your details are still here. Please try again or email me directly.');
    }
  };

  const copyDraft = async () => {
    if (!emailDraft) return;
    try {
      await navigator.clipboard.writeText('Subject: ' + emailDraft.subject + '\n\n' + emailDraft.body);
      setCopied(true);
    } catch { setCopied(false); }
  };

  return (
    <main>
      <section className="web-page-lead web-page-lead--contact web-container">
        <span className="web-eyebrow">CONTACT / PERSONAL QUOTES</span>
        <h1>Let's build something<br /><em>for your business.</em></h1>
        <p>{formEnabled ? 'Send a project brief directly through this form.' : 'This form prepares an email. Review it, then send it from your email app or copy it into webmail.'} You can also email me directly.</p>
      </section>
      <section className="web-section web-container web-contact-layout">
        <aside className="web-contact-side" aria-label="Contact and next steps">
          <h2>A straightforward first conversation.</h2>
          <p>You can contact me directly, or fill in a few project details. You won't need a full design brief to get started.</p>
          <div className="web-contact-side__item"><Mail size={20} aria-hidden="true" /><div><strong>Direct email</strong><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div>
          <div className="web-contact-side__item"><Globe2 size={20} aria-hidden="true" /><div><strong>Cheltenham-based · UK-wide</strong><span>Cheltenham and remote projects across the UK.</span></div></div>
          <div className="web-contact-side__next">
            <strong>What happens after you enquire?</strong>
            <p>We’ll discuss your goals and design preferences, check feasibility and dates, and agree the package or custom scope in writing. Any work only begins after you've accepted the written proposal.</p>
          </div>
          <div className="web-contact-side__links"><Link to="/web/services">View packages and pricing <ArrowUpRight size={15} aria-hidden="true" /></Link><Link to="/web/maintenance">Monthly website care <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
          <p className="web-contact-side__note">No obligation to book. You keep ownership of your hosting and domain.</p>
        </aside>
        <div className="web-contact-form-wrap">
          {state === 'success' ? (
            <div className="web-form-feedback web-form-feedback--success" role="status">
              <CheckCircle2 size={34} aria-hidden="true" />
              <h2>Enquiry received by the form service</h2>
              <p>The form service accepted your submission. Your enquiry was accepted for email delivery to Dylan.</p>
              <button type="button" className="web-button web-button--outline" onClick={() => setState('idle')}>Send another enquiry</button>
            </div>
          ) : (
            <>
              <div className="web-contact-form__intro"><h2>Tell me about your project</h2><span>Fields marked * are required</span></div>
              <form onFocus={()=>{ if (!started.current) { started.current=true; measure('form-start'); } }} name="web-enquiry"  method="POST" data-netlify="true" data-netlify-honeypot="bot-field" className="web-contact-form" onSubmit={submit} onChange={() => { if (!formEnabled && emailDraft) { setEmailDraft(null); setState('idle'); } }}>
                <input type="hidden" name="form-name" value="web-enquiry" />
                {demo && <p><strong>Demo reference: {demo.title}</strong><br/>{demo.scope}</p>}
                <p className="web-honeypot" aria-hidden="true"><label>Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
                <div className="web-form-two">
                  <label>Full name *<input name="name" type="text" autoComplete="name" maxLength={120} required placeholder="Your name" /></label>
                  <label>Business name <span>(optional)</span><input name="business" type="text" autoComplete="organization" maxLength={120} placeholder="Business name" /></label>
                </div>
                <div className="web-form-two">
                  <label>Email address *<input name="email" type="email" autoComplete="email" maxLength={160} required placeholder="you@business.co.uk" /></label>
                  <label>Phone number <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Optional" /></label>
                </div>
                <label>Existing website <span>(optional)</span><input name="website" type="url" maxLength={260} placeholder="https://..." inputMode="url" /></label>
                <div className="web-form-two">
                  <label>What do you need? *<select name="service" value={selectedService} onChange={event => setSelectedService(event.target.value)} required>{serviceChoices.map(choice => <option value={choice.value} key={choice.value}>{choice.name}</option>)}</select></label>
                  <label>Approximate budget <span>(optional)</span><select name="budget" defaultValue=""><option value="">Prefer not to say</option><option value="under-79">Under £79</option><option value="79-149">£79–£149</option><option value="150-249">£150–£249</option><option value="250-349">£250–£349</option><option value="over-349">Over £349</option><option value="unsure">Unsure / need advice</option></select></label>
                </div>
                <div className="web-form-two">
                  <label>Preferred deadline <span>(optional)</span><input name="deadline" type="date" /></label>
                  <label>Preferred contact method <span>(optional)</span><select name="contact-method" defaultValue="email"><option value="email">Email</option><option value="phone">Phone (if provided)</option><option value="either">Either</option></select></label>
                </div>
                <details className="web-reference"><summary>Add a design reference (optional)</summary><label>Inspiration website<input key={demo?.slug || 'manual'} defaultValue={demo ? 'https://dylanfliski.com/web/examples/'+demo.slug+'/' : ''} name="inspiration" type="url" maxLength={260} placeholder="https://…" /></label><label>What do you like about it?<textarea name="reference-notes" rows={2} maxLength={500} /></label></details>
                <label>Tell me about your project *<textarea name="description" rows={5} minLength={15} maxLength={3000} required placeholder="What does your business do? What would you like the website to look like or do?" /></label>
                <label className="web-consent"><input type="checkbox" name="consent" value="yes" required /><span>I agree to be contacted about this enquiry and understand how my details are used. Read the <Link to="/web/privacy">privacy information</Link>. *</span></label>
                <button className="web-button web-button--primary web-contact-submit" type="submit" disabled={state === 'submitting'}>{state === 'submitting' ? 'Sending…' : formEnabled ? 'Send Enquiry' : 'Prepare Email Enquiry'} <ArrowUpRight size={18} aria-hidden="true" /></button>
                {!formEnabled && <p className="web-contact-form__help">Your details stay in your browser until you choose to open your email app and send the message. Nothing is submitted automatically.</p>}
                {state === 'error' && <p className="web-form-feedback--error" role="alert">{errorMessage}</p>}
                <p className="web-contact-form__disclaimer">Please don't send passwords, payment details or sensitive personal information.</p>
              </form>
              {!formEnabled && emailDraft && (
                <section className="web-contact-draft" aria-label="Prepared email enquiry" aria-live="polite">
                  <h3>Your enquiry is ready to send</h3>
                  <p>Open your email application, review the prepared message, then press Send. If no email app opens, you can copy the details instead.</p>
                  <div className="web-contact-draft__actions">
                    <a className="web-button web-button--primary" href={emailDraft.href}><Mail size={17} aria-hidden="true" /> Open Email App</a>
                    <button className="web-button web-button--outline" type="button" onClick={copyDraft}>{copied ? 'Details copied' : 'Copy Enquiry'}</button>
                  </div>
                  <details><summary>Preview your message</summary><textarea readOnly rows={7} value={'Subject: ' + emailDraft.subject + '\n\n' + emailDraft.body} aria-label="Prepared email text" /></details>
                </section>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export function WebPrivacy() {
  return <main className="web-container web-privacy"><Link className="web-back-link" to="/web/contact"><ArrowLeft size={16} /> Back to enquiries</Link><span className="web-eyebrow">PRIVACY / WEB ENQUIRIES</span><h1>Privacy information.</h1><div className="web-privacy__content"><h2>Who handles your enquiry?</h2><p>Dylan Fliski, an independent developer based in Cheltenham, United Kingdom. Contact: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p><h2>What do you send?</h2><p>The enquiry page asks for your name, email, service of interest and project description, plus optional business name, phone, existing website, budget, deadline, preferred contact method and design references. It also asks for consent to respond. Until a hosted form is verified, those details are used in your browser to prepare an email for you to review and send; they are not sent automatically.</p><h2>Why and where?</h2><p>I use enquiry details to respond to you, discuss possible work and keep relevant correspondence. If you choose to send the prepared email, your email provider and mine process that message. If direct submission is enabled, Netlify processes the request and Resend transfers the enquiry to my email provider.</p><h2>Retention and your choices</h2><p>I intend to keep enquiry details only for as long as reasonably necessary for the conversation, any agreed work and applicable record-keeping requirements. You can request access, correction or deletion of your enquiry information by emailing me. Requests will be assessed against any legal obligations to retain information.</p><h2>Before submitting</h2><p>Do not include passwords, payment information or sensitive personal details. Preparing an email does not send it: review the draft and press Send in your email app. You can contact me directly instead.</p></div></main>;
}

/** Unmatched web URLs stay in the web design without linking to the games portfolio. */
export function WebNotFound() {
  return (
    <main className="web-section web-container web-project-notfound">
      <span className="web-eyebrow">404 / PAGE NOT FOUND</span>
      <h1>That page isn't here.</h1>
      <p>Return to my web development homepage or explore the available website packages.</p>
      <div className="web-actions">
        <Link className="web-button web-button--primary" to="/web">Web Development Home</Link>
        <Link className="web-button web-button--outline" to="/web/services">Services &amp; Pricing</Link>
      </div>
    </main>
  );
}
