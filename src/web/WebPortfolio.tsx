import { demoCatalog } from './demoCatalog';
import { WebShowcase } from './Showcase';
import { AmbientScene } from '../components/AmbientScene';
import './design-pass.css';
import './review-refinements.css';
import './overhaul.css';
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
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        typeof IntersectionObserver === 'undefined') return;
    const elements = document.querySelectorAll(
      '.web-site main .web-section, .web-site main .web-home-offerings, .web-site main .web-home-care, .web-site main .web-steps > article, .web-site main .web-extra-card'
    );
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('web-is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, {threshold: 0.08});
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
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
      <section className="web-hero df-has-ambient">
        <AmbientScene variant="contour" theme="web" />
        <div className="web-container web-hero__layout">
          <div className="web-hero__copy">
            <span className="web-eyebrow">CHELTENHAM-BASED · AVAILABLE ACROSS THE UK</span>
            <h1>Small Business Websites.<br /><em>Clear Prices.</em><br />Built Around You.</h1>
            <p>Individual website designs and improvements for UK businesses, built around your customers and made to work across desktop and mobile.</p>
            <div className="web-actions">
              <Link className="web-button web-button--primary" to="/web/contact">Get a Free Quote <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link className="web-button web-button--outline" to="/web/services">Services & Pricing <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <WebShowcase />
        </div>
      </section>
      <section className="web-section web-container web-home-offerings df-has-ambient df-has-ambient--interaction-only" aria-labelledby="web-home-offerings-title">
        <AmbientScene variant="contour" theme="web" interactionOnly />
        <div className="web-home-offerings__lead">
          <span className="web-eyebrow">WHAT I CAN HELP WITH</span>
          <h2 id="web-home-offerings-title">Websites built around <em>your business.</em></h2>
        </div>
        <div className="web-home-offerings__grid">
          <Link to="/web/services" data-ambient-surface className="web-home-offerings__item"><span>NEW WEBSITES</span><h3>From £149</h3><p>One-page, three-page and five-page websites.</p><strong>Compare packages <ArrowUpRight size={16} aria-hidden="true"/></strong></Link>
          <Link to="/web/services#repairs" data-ambient-surface className="web-home-offerings__item"><span>IMPROVEMENTS</span><h3>Refresh from £79</h3><p>Improve an existing page or request targeted fixes.</p><strong>Explore services <ArrowUpRight size={16} aria-hidden="true"/></strong></Link>
          <Link to="/web/demos" data-ambient-surface className="web-home-offerings__item"><span>INTERACTIVE EXAMPLES</span><h3>Explore six demos</h3><p>Try fictional business websites I've designed and built.</p><strong>Browse demos <ArrowUpRight size={16} aria-hidden="true"/></strong></Link>
        </div>
      </section>
      <section className="web-home-care df-has-ambient" aria-labelledby="web-home-care-title">
        <AmbientScene variant="lattice" theme="web" />
        <div className="web-container web-home-care__layout">
          <div className="web-home-care__intro">
            <span className="web-eyebrow">OPTIONAL MONTHLY WEBSITE CARE</span>
            <h2 id="web-home-care-title">Support after <em>launch.</em></h2>
            <p>Regular checks and optional editing time, without an ongoing commitment being required for your website build.</p>
            <Link to="/web/maintenance">Compare care plans <ArrowRight size={16} aria-hidden="true"/></Link>
          </div>
          <div className="web-home-care__plans">
            {carePlans.map(plan=>(
              <Link to="/web/maintenance" key={plan.id} data-ambient-surface className="web-home-care__plan">
                <span>{plan.name}</span>
                <strong>£{plan.monthlyGBP}<small>/month</small></strong>
                <ArrowUpRight size={19} aria-hidden="true"/>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

function CallToAction() {
  return <section className="web-section web-cta df-has-ambient"><AmbientScene variant="wave" theme="web" /><div className="web-container web-cta__inner"><div><h2>Ready to discuss your website?</h2><p>Share your idea and get a personalised, no-obligation quote.</p></div><Link className="web-button web-button--light" to="/web/contact">Get a Free Quote <ArrowUpRight size={19} aria-hidden="true" /></Link></div></section>;
}

export function WebServices() {
  const [expandedPackage, setExpandedPackage] = useState<string | null>(null);
  return (
    <main>
      <section className="web-page-lead web-container">
        <span className="web-eyebrow">SERVICES / SIMPLE PRICING</span>
        <h1>Websites without<br /><em>the agency price tag.</em></h1>
        <p>Choose a fixed-scope website package, targeted improvements for an existing site or optional monthly care. All prices are introductory and clearly scoped.</p>
      </section>
      <section className="web-section web-container web-pricing-section df-has-ambient df-has-ambient--interaction-only" aria-label="Website packages">
        <AmbientScene variant="lattice" theme="web" interactionOnly />
        <div className="web-pricing-grid">
          {websitePackages.map(pkg => (
            <article data-ambient-surface id={pkg.id} className={`web-package${pkg.featured ? ' web-package--featured' : ''}${expandedPackage===pkg.id?' is-expanded':''}`} key={pkg.id}>
              {pkg.featured && <div className="web-package__tag">POPULAR STARTING POINT</div>}
              <div className="web-package__label">INTRODUCTORY RATE</div>
              <h2>{pkg.name}</h2>
              <p>{pkg.description}</p>
              <div className="web-package__price">£{pkg.priceGBP}<span> / project</span></div>
              <ul className="web-package__short-list">{pkg.deliverables.slice(0,2).map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
              <div className="web-package__revisions"><CheckCircle2 size={17} aria-hidden="true" /> {pkg.revisions}</div>
              <button className="web-package__expand-trigger" type="button" aria-expanded={expandedPackage===pkg.id}
                aria-controls={'package-details-'+pkg.id}
                onClick={()=>setExpandedPackage(previous=>previous===pkg.id?null:pkg.id)}>
                What's included <ChevronRight size={17} aria-hidden="true"/>
              </button>
              <Link className={`web-button ${pkg.featured?'web-button--primary':'web-button--outline'} web-package__front-cta`} to={quotePath(pkg.id)}>Ask About This Package <ArrowUpRight size={17} aria-hidden="true"/></Link>
              <div data-ambient-expansion id={'package-details-'+pkg.id} className="web-package__reveal">
                <span className="web-eyebrow">PACKAGE BREAKDOWN</span>
                <h3>{pkg.name}</h3>
                <strong className="web-package__reveal-price">£{pkg.priceGBP} <small>one-off</small></strong>
                <ul>{pkg.deliverables.map(item=><li key={item}><Check size={16} aria-hidden="true"/>{item}</li>)}</ul>
                <p><strong>{pkg.revisions}</strong> · Indicative build time: {({refresh:2,starter:4,'small-business':7,complete:14} as Record<string,number>)[pkg.id]} days after the agreed start.</p>
                <p>Hosting, domain fees and extra functionality are separate. Work begins after your agreed scope and the initial 50% payment; final 50% follows preview approval, before handover.</p>
                <Link to={'/web/demos#'+({refresh:'trades',starter:'hospitality','small-business':'consultancy',complete:'retail'} as Record<string,string>)[pkg.id]}>See a fictional website example <ArrowUpRight size={15} aria-hidden="true"/></Link>
                <div className="web-package__reveal-actions">
                  <button type="button" onClick={()=>setExpandedPackage(null)}>Close details</button>
                  <Link to={quotePath(pkg.id)}>Enquire <ArrowUpRight size={16} aria-hidden="true"/></Link>
                </div>
              </div>
            </article>
          ))}        </div>
        <details className="web-reference"><summary>What will my first year cost?</summary><p>Your one-time build fee covers the agreed package. You own the domain name and hosting account and pay those providers separately. Add any booking subscriptions, paid tools and optional monthly care you choose. Extra functionality is quoted before work begins.</p></details>
        <div className="web-pricing-fine-print"><ShieldCheck size={23} aria-hidden="true" /><div><strong>What's included — and what's not</strong><p>These are limited introductory rates. Hosting, domain registration, premium plugins, ecommerce, advanced booking systems and third-party subscription costs are not included. Scope and any extra costs will be agreed before work starts. Basic SEO means on-page setup, not a promise of search rankings or customers.</p></div></div>
      </section>
      <AdditionalWebsiteServices />
      <CarePlanTeaser />
      <section className="web-section web-section--tinted web-process-scene df-has-ambient" aria-labelledby="web-process-heading">
        <AmbientScene variant="lattice" theme="web" />
        <div className="web-container">
          <SectionIntro id="web-process-heading" eyebrow="HOW IT WORKS" title="Your website, from first idea to launch." description="You help shape the design. We agree on the scope and costs before work begins." />
          <div className="web-steps">
            <article data-ambient-surface data-ambient-native-reveal><span>01</span><h3>Tell me about your business</h3><p>Complete a requirements questionnaire and, if useful, arrange a discovery call.</p></article>
            <article data-ambient-surface data-ambient-native-reveal><span>02</span><h3>Shape your design</h3><p>Bring example sites, colours, branding, images or layout ideas. No design in mind? I'll help you explore options.</p></article>
            <article data-ambient-surface data-ambient-native-reveal><span>03</span><h3>Agree the proposal</h3><p>We agree on pages, features, timeline, revisions and price in writing. After signing, the initial 50% is due before work starts.</p></article>
            <article data-ambient-surface data-ambient-native-reveal><span>04</span><h3>Design and development</h3><p>I build your agreed design with usability, accessibility, performance and responsive layouts in mind.</p></article>
            <article data-ambient-surface data-ambient-native-reveal><span>05</span><h3>Preview and refine</h3><p>Review a working preview and request included revisions within the agreed 21-day period. The final 50% is due after approval, before handover.</p></article>
            <article data-ambient-surface data-ambient-native-reveal><span>06</span><h3>Launch and ongoing care</h3><p>Receive the agreed files and launch help, with a 90-day bug-fix period and optional monthly care. Your domain and hosting remain yours.</p></article>
          </div>
          <div className="web-process-faq" aria-label="Common project questions">
            <details data-ambient-surface><summary>When could my site launch?</summary><p>The package durations are estimates from an agreed start. Availability, content, feedback, integrations and complexity affect timing. We agree the schedule in your proposal.</p></details>
            <details data-ambient-surface><summary>Can I update the site myself?</summary><p>We agree editing access and handover instructions for your platform. With an editor you can usually update text and images. A custom-coded page may need developer help. Optional care covers small changes within your plan.</p></details>
            <details data-ambient-surface><summary>Can I display products or take payments?</summary><p>A catalogue can present product information and enquiries. Checkout, payment processing and stock management require separate scoping. Tell me about future shop plans before we choose a platform.</p></details>
            <details data-ambient-surface><summary>What does basic SEO cover?</summary><p>Page titles, descriptions, meaningful headings, indexable pages and appropriate image descriptions. Local SEO Setup also looks at service areas and local business information. Google Business Profile assistance is a separate option.</p></details>
            <details data-ambient-surface><summary>What if I don't have a logo or a finished design?</summary><p>That's fine. Share any examples or ideas you have and I can suggest a direction. You provide your preferred imagery and branding where available; we can agree on simple alternatives if needed.</p></details>
            <details data-ambient-surface><summary>When are payments and revisions due?</summary><p>The initial 50% is paid after approving the quote and contract, before development begins. You review a preview and request the revisions included in your package. The remaining 50% is due after preview approval and before delivery.</p></details>
            <details data-ambient-surface><summary>Who owns hosting and what happens after launch?</summary><p>You own your domain and hosting. The 90-day bug-fix period starts at launch, or 30 days after handover if the site has yet to launch, with optional monthly maintenance for ongoing changes. Third-party subscriptions are priced separately.</p></details>
          </div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

export function WebProjects() {
  const [expanded,setExpanded] = useState<string|null>(null);
  return (
    <main>
      <section className="web-page-lead web-container web-projects-lead df-has-ambient">
        <AmbientScene variant="wave" theme="web" />
        <span className="web-eyebrow">PERSONAL PORTFOLIO PROJECTS</span>
        <h1>Websites I've <em>built.</em></h1>
        <p>Two distinct portfolios within one codebase. Explore the designs, the decisions behind them, and the working websites.</p>
      </section>
      <section className="web-section web-container web-projects-section df-has-ambient df-has-ambient--interaction-only" aria-label="Website projects">
        <AmbientScene variant="wave" theme="web" interactionOnly />
        <div className="web-project-grid web-project-grid--interactive">
          {publishedWebProjects.map(project=>(
            <article data-ambient-surface key={project.slug} className={`web-project-card${expanded===project.slug?' is-expanded':''}`}>
              {project.coverImage && <Link className="web-project-card__image-link" viewTransition style={{viewTransitionName: `web-project-${project.slug}`}} to={`/web/projects/${project.slug}`}>
                <img src={project.coverImage} alt={`${project.title} real website screenshot`} width={1365} height={900} loading="lazy" decoding="async"/>
                <span className="web-project-card__image-action">Explore case study <ArrowUpRight size={18} aria-hidden="true"/></span>
              </Link>}
              <span>PERSONAL PORTFOLIO</span>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <div className="web-project-card__actions">
                <Link to={`/web/projects/${project.slug}`}>Read case study <ArrowUpRight size={17} aria-hidden="true"/></Link>
                {project.publishedUrl && <a href={project.publishedUrl} target="_blank" rel="noopener noreferrer">Visit live website <ExternalLink size={16} aria-hidden="true"/></a>}
                <button type="button" className="web-project-card__preview-toggle"
                  aria-pressed={expanded===project.slug}
                  onClick={()=>setExpanded(old=>old===project.slug?null:project.slug)}>
                  {expanded===project.slug?'Reduce preview':'Expand preview'} <ChevronRight size={17} aria-hidden="true"/>
                </button>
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
      <Link className="web-back-link" viewTransition to="/web/projects"><ArrowLeft size={17} aria-hidden="true" /> Back to web projects</Link>
      <span className="web-eyebrow">{project.sector} · {project.type === 'Client' ? 'CLIENT PROJECT' : 'PERSONAL PROJECT'}</span>
      <h1>{project.title}</h1>
      <p className="web-case-study__lead">{project.summary}</p>
      {project.coverImage && (
        <button type="button" className="web-case-study__image-button web-case-study__cover-button"
          style={{viewTransitionName: `web-project-${project.slug}`}}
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
  return <main>
    <section className="web-page-lead web-container web-about-lead df-has-ambient">
      <AmbientScene variant="contour" theme="web" />
      <span className="web-eyebrow">ABOUT / INDEPENDENT WEB DEVELOPER</span>
      <h1>A developer, not<br/><em>an agency.</em></h1>
      <p>I'm Dylan, a freelance developer based in Cheltenham. I enjoy gaming, programming and figuring out how things work, especially when I can build something from scratch.</p>
    </section>
    <section className="web-section web-container web-about">
      <div>
        <span className="web-eyebrow">A LITTLE ABOUT ME</span>
        <h2>From ideas to something <em>real.</em></h2>
        <p>What I enjoy most about development is taking an idea, experimenting with different approaches and working through challenges until everything comes together. I like creating things that work well and feel satisfying to use.</p>
        <p>My background is primarily in game development, having graduated from the University of Gloucestershire with a Games Programming degree. I've worked with Unreal Engine, Unity and C++, building interactive systems and solving technical problems.</p>
        <p>I'm now applying that experience to web development, combining programming with modern design to create attractive, practical websites that are easy to use.</p>
        <Link className="web-button web-button--primary" to="/web/contact">Talk About Your Website <ArrowRight size={17} aria-hidden="true"/></Link>
      </div>
      <aside>
        <span className="web-eyebrow">WHAT I WORK WITH</span>
        <h3>Tools & skills</h3>
        <div className="web-about__skills">
          {['React','TypeScript','JavaScript','HTML & CSS','Responsive Design','Git / GitHub'].map(skill=><span key={skill}>{skill}</span>)}
        </div>
        <div className="web-about__location"><MapPin size={18} aria-hidden="true"/> Cheltenham · UK-wide website projects</div>
      </aside>
    </section>
  </main>;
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
        <aside className="web-contact-side" aria-label="Contact information">
          <span><Mail size={19} aria-hidden="true"/> Prefer email? <a href={`mailto:${EMAIL}`}>{EMAIL}</a></span>
          <span><MapPin size={18} aria-hidden="true"/> Based in Cheltenham · working across the UK</span>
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
                  <label><span className="web-field-caption">Full name <strong>*</strong></span><input name="name" type="text" autoComplete="name" maxLength={120} required placeholder="Your name"/></label>
                  <label><span className="web-field-caption">Business name <small>(optional)</small></span><input name="business" type="text" autoComplete="organization" maxLength={120} placeholder="Business name"/></label>
                </div>
                <div className="web-form-two">
                  <label><span className="web-field-caption">Email address <strong>*</strong></span><input name="email" type="email" autoComplete="email" maxLength={160} required placeholder="you@business.co.uk"/></label>
                  <label><span className="web-field-caption">Phone number <small>(optional)</small></span><input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Your phone number"/></label>
                </div>
                <label><span className="web-field-caption">What do you need? <strong>*</strong></span>
                  <select name="service" value={selectedService} onChange={event=>setSelectedService(event.target.value)} required>
                    {serviceChoices.map(choice=><option value={choice.value} key={choice.value}>{choice.name}</option>)}
                  </select>
                </label>
                <label><span className="web-field-caption">Tell me about your project <strong>*</strong></span>
                  <textarea name="description" rows={5} minLength={15} maxLength={3000} required placeholder="What does your business do? What would you like the website to look like or do?"/>
                </label>
                <details className="web-reference web-contact-optional">
                  <summary>More project details (optional)</summary>
                  <div className="web-contact-optional__fields">
                    <label><span className="web-field-caption">Existing website <small>(optional)</small></span>
                      <input name="website" type="url" maxLength={260} placeholder="https://…" inputMode="url"/>
                    </label>
                    <div className="web-form-two">
                      <label><span className="web-field-caption">Approximate budget <small>(optional)</small></span>
                        <select name="budget" defaultValue=""><option value="">Prefer not to say</option><option value="under-79">Under £79</option><option value="79-149">£79–£149</option><option value="150-249">£150–£249</option><option value="250-349">£250–£349</option><option value="over-349">Over £349</option><option value="unsure">Unsure / need advice</option></select>
                      </label>
                      <label><span className="web-field-caption">Preferred deadline <small>(optional)</small></span><input name="deadline" type="date"/></label>
                    </div>
                    <label><span className="web-field-caption">Preferred contact method <small>(optional)</small></span>
                      <select name="contact-method" defaultValue="email"><option value="email">Email</option><option value="phone">Phone (if provided)</option><option value="either">Either</option></select>
                    </label>
                    <label><span className="web-field-caption">Design reference <small>(optional)</small></span>
                      <input key={demo?.slug || 'manual'} defaultValue={demo ? 'https://dylanfliski.com/web/examples/'+demo.slug+'/' : ''} name="inspiration" type="url" maxLength={260} placeholder="A website you like"/>
                    </label>
                    <label><span className="web-field-caption">What do you like about it? <small>(optional)</small></span><textarea name="reference-notes" rows={2} maxLength={500}/></label>
                  </div>
                </details>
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
