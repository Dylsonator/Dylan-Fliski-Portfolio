import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { publishedWebProjects } from './data';

/** Show real self-built work first; fictional demo concepts live on /web/demos. */
export function WebShowcase() {
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  const [reducedMotion,setReducedMotion]=useState(false);
  const selected=publishedWebProjects[index];
  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const change=()=>setReducedMotion(preference.matches);
    change(); preference.addEventListener('change',change);
    return ()=>preference.removeEventListener('change',change);
  },[]);
  useEffect(()=>{
    if(paused||reducedMotion||publishedWebProjects.length<2)return;
    const timer=window.setInterval(()=>setIndex(i=>(i+1)%publishedWebProjects.length),8500);
    return ()=>window.clearInterval(timer);
  },[paused,reducedMotion]);
  const navigate=(direction:number)=>setIndex(i=>(i+publishedWebProjects.length+direction)%publishedWebProjects.length);
  return (
    <div data-ambient-surface className="web-showcase web-showcase--real" aria-label="Explore my two personal portfolio projects"
      onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}
      onFocusCapture={()=>setPaused(true)}
      onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setPaused(false);}}>
      <div className="web-showcase__overline">
        <span className="web-showcase__live">PERSONAL PORTFOLIO WORK</span>
        <span className="web-showcase__count">{index+1} of {publishedWebProjects.length}</span>
      </div>
      <div className="web-showcase__viewport">
        <div className="web-showcase__browser" key={selected.slug}>
          <div className="web-showcase__browser-top">
            <span>{selected.title}</span>
          </div>
          <Link className="web-showcase__site" viewTransition style={{viewTransitionName:'web-project-'+selected.slug}} to={'/web/projects/'+selected.slug}>
            <img src={selected.coverImage} alt={selected.title+' website screenshot'}
              width={1365} height={900} decoding="async" fetchPriority="high"/>
            <span className="web-showcase__open">Explore project <ArrowUpRight size={16} aria-hidden="true"/></span>
          </Link>
        </div>
      </div>
      <div className="web-showcase__details">
        <div>
          <span className="web-showcase__sector">PERSONAL PROJECT · {selected.status.toUpperCase()}</span>
          <strong>{selected.title}</strong>
          <p>{selected.summary}</p>
        </div>
        <div className="web-showcase__arrows">
          <button type="button" onClick={()=>navigate(-1)} aria-label="Previous portfolio project"><ChevronLeft size={19}/></button>
          <button type="button" onClick={()=>navigate(1)} aria-label="Next portfolio project"><ChevronRight size={19}/></button>
        </div>
      </div>
      <div className="web-showcase__controls web-showcase__controls--links">
        <Link to="/web/projects">Both real projects <ArrowRight size={15} aria-hidden="true"/></Link>
        <Link to="/web/demos">Six working business demos <ArrowUpRight size={15} aria-hidden="true"/></Link>
      </div>
    </div>
  );
}
