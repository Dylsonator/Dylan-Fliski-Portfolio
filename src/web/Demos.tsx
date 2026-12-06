import { useState } from 'react';
import { Link } from 'react-router-dom';
import { demoCatalog } from './demoCatalog';

export function WebDemos() {
  const [preview, setPreview] = useState('');
  const [width, setWidth] = useState(1024);
  return <main className="web-container web-demo-page">
    <header><h1>Explore working website concepts.</h1><p>Six fictional businesses, from a bakery counter to a photographic print desk. Try the customer journey inside each one.</p></header>
    <div className="web-demo-grid">{demoCatalog.map(demo => {
      const home = '/web/examples/' + demo.slug + '/';
      return <article key={demo.slug} id={demo.slug}>
        <a href={home} aria-label={'Explore '+demo.title}><img src={'/web/examples/media/'+demo.slug+'-preview.webp'} alt={demo.title+' homepage'} width={720} height={450} loading="lazy"/></a>
        <small>{demo.sector}</small><h2>{demo.title}</h2><p>{demo.task}</p>
        <details><summary>Inside the demo and project scope</summary>
          <a href={home+demo.inside+'/'}><img src={'/web/examples/media/'+demo.slug+'-inside.webp'} alt={demo.detail} width={720} height={450} loading="lazy"/>{demo.detail}</a>
          <p>{demo.scope} <Link to="/web/services">View package prices</Link></p>
        </details>
        <div className="web-actions"><a href={home}>View demonstration</a><Link to={'/web/contact?demo='+demo.slug+'&service=new-website'}>Discuss a {demo.sector.toLowerCase()} website</Link></div>
        <button type="button" aria-expanded={preview===demo.slug} onClick={()=>setPreview(preview===demo.slug?'':demo.slug)}>{preview===demo.slug?'Close preview':'Preview at different widths'}</button>
        {preview===demo.slug && <div className="web-demo-preview"><label>Preview size <select value={width} onChange={event=>setWidth(Number(event.target.value))}><option value={390}>Phone · up to 390px</option><option value={768}>Tablet · up to 768px</option><option value={1024}>Desktop · up to 1024px</option></select></label><iframe title={demo.title+' interactive preview'} src={home} style={{width}} /></div>}
      </article>;
    })}</div>
  </main>;
}
