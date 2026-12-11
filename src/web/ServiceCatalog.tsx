import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, ClipboardCheck,
  Gauge, Images, MapPin, SearchCheck, ShieldCheck,
} from 'lucide-react';
import { carePlans, extraServices, introEstimateDisclaimer, quotePath, type ExtraServiceId } from './offerings';
import { AmbientScene } from '../components/AmbientScene';
import './service-catalog.css';

const serviceIcons = {
  'speed-optimisation': Gauge,
  'local-seo': SearchCheck,
  'google-business-profile': MapPin,
  'contact-forms': ClipboardCheck,
  galleries: Images,
  'booking-systems': CalendarDays,
} satisfies Record<ExtraServiceId, typeof Gauge>;

export function AdditionalWebsiteServices() {
  return (
    <section id="repairs" className="web-section web-section--tinted web-extras df-has-ambient df-has-ambient--interaction-only" aria-labelledby="web-extras-heading">
      <AmbientScene variant="contour" theme="web" interactionOnly />
      <div className="web-container">
        <div className="web-section-heading">
          <span className="web-eyebrow">02 / OPTIONAL IMPROVEMENTS</span>
          <h2 id="web-extras-heading">Additional Website Services</h2>
          <p>Targeted improvements to an existing website, from speed and SEO to contact forms and booking integrations.</p>
          <Link className="web-extras__repair-link" to={quotePath('website-improvements')}>Something broken? Discuss a website problem <ArrowRight size={15} aria-hidden="true"/></Link>
        </div>
        <div className="web-extra-grid">
          {extraServices.map(service => {
            const Icon = serviceIcons[service.id];
            return (
              <article data-ambient-surface data-ambient-native-reveal className="web-extra-card" key={service.id}>
                <div className="web-extra-card__head">
                  <span className="web-extra-card__icon"><Icon size={21} aria-hidden="true" /></span>
                  <span className="web-extra-card__price">£{service.minGBP}–£{service.maxGBP} <small>indicative</small></span>
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <ul>{service.included.slice(0, 3).map(feature => <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>)}</ul>
                <div className="web-extra-card__actions">
                  <Link to={`/web/services/${service.id}`} className="web-extra-card__detail">View Details <ArrowRight size={15} aria-hidden="true" /></Link>
                  <Link to={quotePath(service.id)} className="web-extra-card__quote">Request a Quote <ArrowUpRight size={15} aria-hidden="true" /></Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className="web-extras__disclaimer">{introEstimateDisclaimer}</p>
      </div>
    </section>
  );
}

export function CarePlanTeaser() {
  return (
    <section className="web-section web-container web-care-teaser web-care-teaser--expanded df-has-ambient df-has-ambient--interaction-only" aria-labelledby="web-care-teaser-heading">
      <AmbientScene variant="wave" theme="web" interactionOnly />
      <div className="web-care-teaser__intro">
        <span className="web-eyebrow">OPTIONAL MONTHLY CARE</span>
        <h2 id="web-care-teaser-heading">Keep your website in good shape.</h2>
        <p>Three clear options for routine checks and small updates. Maintenance is optional, not a requirement of your website package.</p>
        <Link to="/web/maintenance" className="web-care-teaser__all">Compare full plans <ArrowRight size={16} aria-hidden="true"/></Link>
      </div>
      <div className="web-care-teaser__list">
        {carePlans.map(plan=>(
          <Link to="/web/maintenance" key={plan.id} data-ambient-surface className="web-care-teaser__plan">
            <span>{plan.name}</span><strong>£{plan.monthlyGBP}<small>/month</small></strong><ArrowUpRight size={17} aria-hidden="true"/>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ExtraServiceDetail() {
  const { slug } = useParams();
  const service = extraServices.find(item => item.id === slug);
  if (!service) {
    return (
      <main className="web-section web-container web-service-detail">
        <h1>Service not found.</h1>
        <p>That service isn't listed. See the current website options instead.</p>
        <Link to="/web/services" className="web-button web-button--outline">All services</Link>
      </main>
    );
  }
  const Icon = serviceIcons[service.id];
  return (
    <main className="web-container web-service-detail">
      <Link to="/web/services" className="web-back-link"><ArrowLeft size={16} aria-hidden="true" /> All Services</Link>
      <header className="web-service-detail__lead">
        <span className="web-eyebrow">ADDITIONAL WEBSITE SERVICES</span>
        <div className="web-service-detail__title"><span className="web-extra-card__icon"><Icon size={25} aria-hidden="true" /></span><h1>{service.name}</h1></div>
        <p>{service.description}</p>
        {service.id === 'booking-systems' && <p>Tell me your provider, subscription, staff count and appointment types. I’ll check compatibility, fees and scheduling requirements before quoting.</p>}
        {(service.id === 'galleries' || service.id === 'booking-systems') && <Link to={'/web/demos#'+(service.id === 'galleries' ? 'photography' : 'studio')}>Try the interactive example</Link>}
        <div className="web-service-detail__offer"><strong>£{service.minGBP}–£{service.maxGBP}</strong><span>Indicative introductory estimate, subject to scope</span></div>
        <Link to={quotePath(service.id)} className="web-button web-button--primary">Request a Quote <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </header>
      <div className="web-service-detail__grid">
        <section className="web-service-detail__panel"><h2>What's included</h2><ul>{service.included.map(value => <li key={value}><Check size={16} aria-hidden="true" />{value}</li>)}</ul></section>
        <div className="web-service-detail__side">
          <section className="web-service-detail__panel"><h2>Typical uses</h2><ul className="web-service-detail__simple">{service.suitableFor.map(value => <li key={value}>{value}</li>)}</ul></section>
          <section className="web-service-detail__panel"><h2>Scope</h2><p>{service.scope}</p></section>
        </div>
      </div>
      <section className="web-service-detail__exclusions"><h2>Not included</h2><ul>{service.excluded.map(value => <li key={value}>{value}</li>)}</ul></section>
      {service.note && <p className="web-service-detail__note"><ShieldCheck size={19} aria-hidden="true" />{service.note}</p>}
      <p className="web-extras__disclaimer">{introEstimateDisclaimer}</p>
      <div className="web-service-detail__end"><div><h2>Not sure this covers your site?</h2><p>Describe what needs fixing and I'll confirm what's realistic before giving you a price.</p></div><Link to={quotePath(service.id)} className="web-button web-button--primary">Ask About This Service <ArrowRight size={17} aria-hidden="true" /></Link></div>
    </main>
  );
}

export function WebMaintenance() {
  return (
    <main>
      <header className="web-page-lead web-container">
        <span className="web-eyebrow">MONTHLY WEBSITE CARE</span>
        <h1>Keep your website<br /><em>in good shape.</em></h1>
        <p>Small, clearly scoped monthly plans for checking your site and making limited updates. No 24/7 promises, and no obligation to choose a plan when your site is built.</p>
      </header>
      <section className="web-section web-container web-maintenance">
        <div className="web-maintenance__grid">
          {carePlans.map(plan => (
            <article key={plan.id} className="web-maintenance__card">
              <span className="web-eyebrow">MONTHLY CARE</span><h2>{plan.name}</h2><p>{plan.description}</p>
              <div className="web-maintenance__price">£{plan.monthlyGBP}<small> / month</small></div>
              <h3>What's included</h3><ul>{plan.included.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
              <div className="web-maintenance__notes">{plan.notes.map(item => <p key={item}>{item}</p>)}</div>
              <Link to={quotePath(plan.id)} className="web-button web-button--outline">Enquire About {plan.name}<ArrowRight size={17} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
        <details className="web-reference"><summary>Can you look after a site someone else built?</summary><p>Send the site address, platform if known and changes you need. I’ll review the implementation and permissions before confirming suitability. Keep passwords out of the enquiry.</p></details>
        <details className="web-reference"><summary>What can fit into 30 or 60 minutes?</summary><p>A change to opening hours or an image may fit a short edit. Replacing a menu or adjusting its mobile layout can take longer. I’ll check the platform and scope before agreeing the work. Essential Care covers checks; editing allowances apply to Business and Priority Care.</p></details>
        <p className="web-extras__disclaimer">Hosting, domain registration, paid subscriptions and work beyond each plan's allowance are not included unless separately agreed. Plans do not include unlimited changes, guaranteed response times, immediate fixes or 24/7 support. Emergency help is best-efforts only.</p>
        <Link to="/web/services" className="web-back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to website services</Link>
      </section>
    </main>
  );
}
