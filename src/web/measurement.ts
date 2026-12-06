// Local integration hook only. No storage, outbound requests or enquiry values.
export function measure(action: 'page'|'quote-click'|'form-start'|'submission-accepted', service?: string) {
  const path = location.pathname;
  if (!path.startsWith('/web')) return;
  const detail = {
    action, path,
    service: service && /^[a-z-]{1,40}$/.test(service) ? service : undefined,
    tagged: new URLSearchParams(location.search).has('utm_source'),
    device: innerWidth < 700 ? 'phone' : innerWidth < 1000 ? 'tablet' : 'desktop',
    source: document.referrer ? (new URL(document.referrer).origin === location.origin ? 'internal' : 'referral') : 'direct',
  };
  window.dispatchEvent(new CustomEvent('web-portfolio-event', {detail}));
}
