import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MonitorSmartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { demoCatalog } from './demoCatalog';

type Filter = 'all' | 'services' | 'food-retail' | 'creative';

const filterTabs: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All six concepts' },
  { id: 'services', label: 'Service businesses' },
  { id: 'food-retail', label: 'Food & retail' },
  { id: 'creative', label: 'Creative' },
];

const groupFor = (sector: string): Filter => {
  if (sector === 'Hospitality' || sector === 'Retail catalogue') return 'food-retail';
  if (sector === 'Creative portfolio') return 'creative';
  return 'services';
};

/** Six existing fictional demos, with real navigation and clear scope descriptions. */
export function WebDemos() {
  const [filter, setFilter] = useState<Filter>('all');
  const [preview, setPreview] = useState('');
  const [width, setWidth] = useState(390);
  const visible = demoCatalog.filter(demo => filter === 'all' || groupFor(demo.sector) === filter);
  const changeFilter = (value: Filter) => { setFilter(value); setPreview(''); setWidth(390); };
  const togglePreview = (slug: string) => {
    setPreview(current => current === slug ? '' : slug);
    setWidth(390);
  };

  return (
    <main className="web-container web-demo-page">
      <header className="web-demo-page__intro">
        <span className="web-eyebrow">DESIGN EXPLORATIONS / REAL WORKING PAGES</span>
        <h1>Six businesses.<br /><em>Six design directions.</em></h1>
        <p>Explore interactive websites for fictional small businesses, from roofing to retail. Every preview links to pages you can actually use. These are self-built demonstrations, not customer commissions.</p>
      </header>
      <div className="web-demo-filters" role="group" aria-label="Filter website concepts">
        {filterTabs.map(tab => <button key={tab.id} type="button" aria-pressed={filter === tab.id}
          className={filter === tab.id ? 'is-selected' : ''}
          onClick={() => changeFilter(tab.id)}>{tab.label}</button>)}
      </div>
      <div className="web-demo-grid">
        {visible.map((demo, index) => {
          const home = '/web/examples/' + demo.slug + '/';
          const isOpen = preview === demo.slug;
          const panelId = 'demo-preview-' + demo.slug;
          return (
            <article key={demo.slug} id={demo.slug} className="web-demo-tile">
              <a href={home} className="web-demo-tile__media" aria-label={'Explore '+demo.title+' interactive example'}>
                <img src={'/web/examples/media/' + demo.slug + '-preview.webp'}
                  alt={demo.title + ' example website homepage'} width={720} height={450} loading="lazy" decoding="async" />
                <span className="web-demo-tile__sector">{demo.sector}</span>
                <span className="web-demo-tile__open">Open the working demo <ArrowUpRight size={17} aria-hidden="true"/></span>
              </a>
              <div className="web-demo-tile__body">
                <div className="web-demo-tile__kicker">
                  <small>FICTIONAL BUSINESS / INTERACTIVE EXAMPLE</small>
                  <span>{String(demoCatalog.indexOf(demo) + 1).padStart(2, '0')} / 06</span>
                </div>
                <h2>{demo.title}</h2>
                <p>{demo.task}</p>
                <div className="web-demo-tile__actions">
                  <a href={home}>Explore site <ArrowUpRight size={17} aria-hidden="true"/></a>
                  <button type="button" aria-expanded={isOpen} aria-controls={isOpen ? panelId : undefined}
                    onClick={() => togglePreview(demo.slug)}>
                    <MonitorSmartphone size={16} aria-hidden="true"/> {isOpen ? 'Close responsive preview' : 'Preview at different widths'}
                  </button>
                </div>
                <details className="web-demo-tile__details">
                  <summary>What this demo contains and what it costs</summary>
                  <a href={home + demo.inside + '/'} className="web-demo-tile__inside">
                    <img src={'/web/examples/media/' + demo.slug + '-inside.webp'} alt={demo.detail+' interface preview'}
                      width={720} height={450} loading="lazy" decoding="async"/>
                    <span>{demo.detail} <ArrowUpRight size={14} aria-hidden="true"/></span>
                  </a>
                  <p>{demo.scope}</p>
                  <Link to="/web/services">Compare website packages <ArrowRight size={15} aria-hidden="true"/></Link>
                </details>
                <Link className="web-demo-tile__enquire" to={'/web/contact?demo=' + demo.slug + '&service=new-website'}>
                  Discuss a similar {demo.sector.toLowerCase()} website <ArrowRight size={15} aria-hidden="true"/>
                </Link>
              </div>
              {isOpen && (
                <section className="web-demo-preview" id={panelId} aria-label={demo.title + ' responsive website preview'}>
                  <div className="web-demo-preview__toolbar">
                    <label htmlFor={'demo-width-' + demo.slug}>
                      Preview viewport
                      <select id={'demo-width-' + demo.slug} value={width} onChange={event => setWidth(Number(event.target.value))}>
                        <option value={390}>Phone · 390px</option>
                        <option value={768}>Tablet · 768px</option>
                        <option value={1024}>Desktop · 1024px</option>
                      </select>
                    </label>
                    <p>For a larger preview on a small screen, scroll within the framed website area.</p>
                  </div>
                  <div className="web-demo-preview__scroll" tabIndex={0} role="region" aria-label="Scrollable website viewport">
                    <iframe title={demo.title + ' at ' + width + ' pixels'} src={home} style={{ width: width + 'px' }} loading="lazy" />
                  </div>
                  <a href={home}>Open the full demonstration <ArrowUpRight size={15} aria-hidden="true"/></a>
                </section>
              )}
            </article>
          );
        })}
      </div>
      <div className="web-demo-page__foot">
        <div>
          <strong>Want a site with an identity of its own?</strong>
          <p>Your business won't look like these demonstrations. Each real project receives a design shaped around its brand, content and agreed scope.</p>
        </div>
        <Link className="web-button web-button--primary" to="/web/contact">Discuss your website <ArrowUpRight size={17} aria-hidden="true"/></Link>
      </div>
    </main>
  );
}
