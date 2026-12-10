import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { demoCatalog } from './demoCatalog';

/**
 * The gallery shows the existing, functioning fictional demo websites.
 * Auto-advance pauses on hover/focus and is disabled for reduced-motion users.
 * There is no cursor-following effect or invented client work.
 */
export function WebShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const selected = demoCatalog[index];
  const next = demoCatalog[(index + 1) % demoCatalog.length];
  const advance = () => setIndex(value => (value + 1) % demoCatalog.length);
  const rewind = () => setIndex(value => (value + demoCatalog.length - 1) % demoCatalog.length);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => setIndex(value => (value + 1) % demoCatalog.length), 7500);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <div className="web-showcase" aria-label="Explore six working, fictional website concepts"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}>
      <div className="web-showcase__overline">
        <span className="web-showcase__live"><span aria-hidden="true" /> WORKING DESIGN EXAMPLES</span>
        <span className="web-showcase__count">{String(index + 1).padStart(2, '0')} / {String(demoCatalog.length).padStart(2, '0')}</span>
      </div>
      <div className="web-showcase__viewport">
        <div className="web-showcase__browser" key={selected.slug}>
          <div className="web-showcase__browser-top" aria-hidden="true">
            <span className="web-showcase__traffic"><i/><i/><i/></span>
            <span>Design preview / {selected.slug}</span>
          </div>
          <a href={'/web/examples/' + selected.slug + '/'} className="web-showcase__site"
            aria-label={'Open interactive '+selected.title+' demonstration'}>
            <img src={'/web/examples/media/'+selected.slug+'-preview.webp'}
              width={720} height={450} alt={selected.title+' demonstration website preview'}
              decoding="async" fetchPriority="high" />
            <span className="web-showcase__open">Explore the demo <ArrowUpRight size={16} aria-hidden="true"/></span>
          </a>
        </div>
        <div className="web-showcase__peek" aria-hidden="true">
          <img src={'/web/examples/media/'+next.slug+'-preview.webp'} width={720} height={450} alt="" loading="lazy" decoding="async"/>
        </div>
      </div>
      <div className="web-showcase__details">
        <div>
          <span className="web-showcase__sector">{selected.sector} · Fictional concept</span>
          <strong>{selected.title}</strong>
          <p>{selected.task}</p>
        </div>
        <div className="web-showcase__arrows">
          <button type="button" onClick={rewind} aria-label="Previous website concept"><ChevronLeft size={19}/></button>
          <button type="button" onClick={advance} aria-label="Next website concept"><ChevronRight size={19}/></button>
        </div>
      </div>
      <div className="web-showcase__controls">
        <div className="web-showcase__progress" aria-label="Choose a website concept">
          {demoCatalog.map((demo, i) => (
            <button type="button" key={demo.slug} onClick={() => setIndex(i)}
              aria-label={'Show '+demo.title+' concept'} aria-pressed={i === index}
              className={i === index ? 'is-active' : ''}/>
          ))}
        </div>
        <Link to="/web/demos">See all six demos <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
