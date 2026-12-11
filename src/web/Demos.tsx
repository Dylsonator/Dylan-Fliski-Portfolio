import { useState } from 'react';
import { AmbientScene } from '../components/AmbientScene';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { demoCatalog } from './demoCatalog';

type Filter = 'all' | 'services' | 'food-retail' | 'creative';
const tabs: {id:Filter;label:string}[]=[
  {id:'all',label:'All six'},
  {id:'services',label:'Services'},
  {id:'food-retail',label:'Food & retail'},
  {id:'creative',label:'Creative'},
];
const groupFor=(sector:string):Filter=>{
  if(sector==='Hospitality'||sector==='Retail catalogue')return 'food-retail';
  if(sector==='Creative portfolio')return 'creative';
  return 'services';
};

/** A work-first gallery; optional device preview lives in one collapsed panel. */
export function WebDemos() {
  const [filter,setFilter]=useState<Filter>('all');
  const [selected,setSelected]=useState<string>(demoCatalog[0].slug);
  const [width,setWidth]=useState(()=>typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches ? 390 : 1024);
  const visible=demoCatalog.filter(demo=>filter==='all'||groupFor(demo.sector)===filter);
  return (
    <main className="web-container web-demo-page df-has-ambient">
      <AmbientScene variant="wave" theme="web" />
      <header className="web-demo-page__intro">
        <span className="web-eyebrow">INTERACTIVE WEBSITE EXAMPLES</span>
        <h1>Six businesses.<br/><em>Six different designs.</em></h1>
        <p>Explore six working website concepts created for fictional businesses. These are demonstrations of my work, not customer commissions.</p>
      </header>
      <div className="web-demo-filters" role="group" aria-label="Filter website examples">
        {tabs.map(tab=><button type="button" key={tab.id} className={filter===tab.id?'is-selected':''}
          aria-pressed={filter===tab.id} onClick={()=>setFilter(tab.id)}>{tab.label}</button>)}
      </div>
      <div className="web-demo-grid web-demo-grid--clean">
        {visible.map(demo=>(
          <article data-ambient-surface key={demo.slug} id={demo.slug} className="web-demo-card">
            <a href={'/web/examples/'+demo.slug+'/'} className="web-demo-card__link">
              <span className="web-demo-card__image">
                <img src={'/web/examples/media/'+demo.slug+'-preview.webp'} alt={demo.title+' demo website screenshot'}
                  width={720} height={450} loading="lazy" decoding="async"/>
                <span className="web-demo-card__action">Explore demo <ArrowUpRight size={17} aria-hidden="true"/></span>
              </span>
              <span className="web-demo-card__heading">{demo.title}<ArrowUpRight size={18} aria-hidden="true"/></span>
            </a>
          </article>
        ))}
      </div>
      <details className="web-demo-tools" id="responsive-demo-preview">
        <summary>Preview a demo at different screen sizes</summary>
        <div className="web-demo-tools__settings">
          <label>Website
            <select value={selected} onChange={e=>setSelected(e.target.value)}>
              {demoCatalog.map(demo=><option key={demo.slug} value={demo.slug}>{demo.title}</option>)}
            </select>
          </label>
          <label>Screen width
            <select value={width} onChange={e=>setWidth(Number(e.target.value))}>
              <option value={390}>Phone · 390px</option>
              <option value={768}>Tablet · 768px</option>
              <option value={1024}>Desktop · 1024px</option>
              <option value={1280}>Wide desktop · 1280px</option>
            </select>
          </label>
        </div>
        <div className="web-demo-preview__scroll" tabIndex={0} role="region" aria-label="Scrollable responsive website preview">
          <iframe key={selected} title={'Responsive preview of '+demoCatalog.find(d=>d.slug===selected)?.title}
            src={'/web/examples/'+selected+'/'} height={620} style={{width:width+'px',height:'620px'}} loading="lazy"/>
        </div>
        <a href={'/web/examples/'+selected+'/'}>Open the full demonstration <ArrowUpRight size={15} aria-hidden="true"/></a>
      </details>
      <div className="web-demo-page__foot">
        <div><strong>Want a website designed for your business?</strong>
          <p>Your own design would be tailored to your brand and agreed requirements.</p></div>
        <Link className="web-button web-button--primary" to="/web/contact">Get a Free Quote <ArrowRight size={17} aria-hidden="true"/></Link>
      </div>
    </main>
  );
}
