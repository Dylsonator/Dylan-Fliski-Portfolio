import { useState } from 'react';
import { Link } from 'react-router-dom';
import { demoCatalog } from './demoCatalog';

/**
 * The demo sites are fictional examples, not real client commissions.
 * A scrollable viewport preserves the selected iframe width even on small screens.
 */
export function WebDemos() {
  const [preview, setPreview] = useState('');
  const [width, setWidth] = useState(390);
  const togglePreview = (slug: string) => {
    setPreview(current => current === slug ? '' : slug);
    setWidth(390);
  };

  return (
    <main className="web-container web-demo-page">
      <header>
        <span className="web-eyebrow">INTERACTIVE EXAMPLES / FICTIONAL BUSINESSES</span>
        <h1>Explore working website concepts.</h1>
        <p>Six fictional businesses, from a roofing company to a retail catalogue. Try the customer journey inside each one. These are demonstrations, not commissioned client websites.</p>
      </header>
      <div className="web-demo-grid">
        {demoCatalog.map(demo => {
          const home = '/web/examples/' + demo.slug + '/';
          const isOpen = preview === demo.slug;
          const panelId = 'demo-preview-' + demo.slug;
          return (
            <article key={demo.slug} id={demo.slug}>
              <a href={home} aria-label={'Explore ' + demo.title}>
                <img src={'/web/examples/media/' + demo.slug + '-preview.webp'} alt={demo.title + ' website homepage preview'} width={720} height={450} loading="lazy" decoding="async" />
              </a>
              <small>{demo.sector} · Fictional demonstration</small>
              <h2>{demo.title}</h2>
              <p>{demo.task}</p>
              <details>
                <summary>Inside the demo and project scope</summary>
                <a href={home + demo.inside + '/'}>
                  <img src={'/web/examples/media/' + demo.slug + '-inside.webp'} alt={demo.detail + ' interface preview'} width={720} height={450} loading="lazy" decoding="async" />
                  {demo.detail}
                </a>
                <p>{demo.scope} <Link to="/web/services">View package prices</Link></p>
              </details>
              <div className="web-actions">
                <a href={home}>View demonstration</a>
                <Link to={'/web/contact?demo=' + demo.slug + '&service=new-website'}>Discuss a {demo.sector.toLowerCase()} website</Link>
              </div>
              <button type="button" aria-expanded={isOpen} aria-controls={isOpen ? panelId : undefined} onClick={() => togglePreview(demo.slug)}>
                {isOpen ? 'Close responsive preview' : 'Preview at different widths'}
              </button>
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
                    <p>When the selected preview is wider than your screen, scroll inside the frame area to inspect it.</p>
                  </div>
                  <div className="web-demo-preview__scroll" tabIndex={0} role="region" aria-label="Scrollable website viewport">
                    <iframe title={demo.title + ' at ' + width + ' pixels'} src={home} style={{ width: width + 'px' }} loading="lazy" />
                  </div>
                  <a href={home}>Open the full demonstration</a>
                </section>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}
