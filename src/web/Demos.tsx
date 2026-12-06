import { useState } from 'react';
import { Link } from 'react-router-dom';

const concepts = [
  ['trades','Trades','Ridge & Fell Roofing','Explore slate repairs, roof renewals and rainwater work. Build a brief around your property.','refresh'],
  ['hospitality','Hospitality','Apricot Table','Filter the café menu and preview a table request.','starter'],
  ['consultancy','Professional services','Column House Advisory','Explore service choices and build a consultation agenda.','small-business'],
  ['photography','Creative portfolio','Field Index','Filter the image collections and open full-frame studies of light and form.','galleries'],
  ['studio','Appointments','Mallow Room','Choose a treatment, stylist and fictional appointment slot.','booking-systems'],
  ['retail','Retail catalogue','Shelf & Fold','Search objects by name, filter by material and inspect product details.','complete'],
];
export function WebDemos() {
  const [preview, setPreview] = useState('');
  const [width, setWidth] = useState(1024);
  return <main className="web-container web-demo-page"><header><h1>Explore working website concepts.</h1><p>Explore six multi-page concept sites, from browsing a café menu to planning a roof repair. Every booking and quote is a local simulation.</p></header><div className="web-demo-grid">{concepts.map(([slug,sector,title,summary,service])=><article key={slug} id={slug}>
    <a href={'/web/examples/'+slug+'/'} aria-label={'Explore '+title}><img src={'/web/examples/media/'+slug+'-preview.webp'} alt={title+' demonstration homepage'} width={720} height={450} loading="lazy"/></a>
    <small>{sector}</small><h2>{title}</h2><p>{summary}</p><div className="web-actions"><a href={'/web/examples/'+slug+'/'}>View demonstration</a><Link to={'/web/contact?service='+service}>Request a similar website</Link></div>
    <button type="button" aria-expanded={preview===slug} onClick={()=>setPreview(preview===slug?'':slug)}>{preview===slug?'Close preview':'Preview at different widths'}</button>
    {preview===slug && <div className="web-demo-preview"><label>Preview size <select value={width} onChange={event=>setWidth(Number(event.target.value))}><option value={390}>Phone · 390px</option><option value={768}>Tablet · 768px</option><option value={1024}>Desktop · 1024px</option></select></label><iframe title={title+' interactive preview'} src={'/web/examples/'+slug+'/'} style={{width}} /></div>}
  </article>)}</div></main>;
}
