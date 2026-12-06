// Opt-in delivery adapter. Secrets belong in the function environment only.
const services = new Set(['new-website','website-improvements','refresh','starter','small-business','complete','speed-optimisation','local-seo','google-business-profile','contact-forms','galleries','booking-systems','essential-care','business-care','priority-care','unsure']);
const fields = new Map(Object.entries({name:120,business:120,email:160,phone:40,website:260,service:50,budget:40,deadline:10,'contact-method':12,description:3000,inspiration:260,'reference-notes':500}));
const reply = (status,accepted=false) => Response.json({accepted},{status,headers:{'Cache-Control':'no-store'}});

export default async function handle(request) {
  if (request.method !== 'POST') return reply(405);
  if (request.headers.get('origin') !== new URL(request.url).origin) return reply(403);
  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) return reply(415);
  if (Number(request.headers.get('content-length')) > 40000) return reply(413);
  const raw = await request.text();
  if (raw.length > 40000) return reply(413);
  const data = new URLSearchParams(raw);
  const get = name => (data.get(name) || '').trim();
  if (get('bot-field') || !get('name') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('email')) || !services.has(get('service')) || get('description').length < 15 || get('consent') !== 'yes') return reply(422);
  for (const [key,max] of fields) if (get(key).length > max || data.getAll(key).length > 1) return reply(422);
  for (const key of ['website','inspiration']) {
    if (get(key)) {
      try { if (!['https:','http:'].includes(new URL(get(key)).protocol)) return reply(422); }
      catch { return reply(422); }
    }
  }
  const {ENQUIRY_DELIVERY_ENABLED,ENQUIRY_API_KEY,ENQUIRY_FROM} = process.env;
  if (ENQUIRY_DELIVERY_ENABLED !== 'true' || !ENQUIRY_API_KEY || !ENQUIRY_FROM) return reply(503);
  try {
    const response = await fetch('https://api.resend.com/emails',{
      method:'POST', signal:AbortSignal.timeout(8000),
      headers:{Authorization:'Bearer '+ENQUIRY_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({from:ENQUIRY_FROM,to:['dylsonator.b@gmail.com'],reply_to:get('email'),subject:'Website enquiry · '+get('service'),text:[...fields.keys()].filter(k=>get(k)).map(k=>k+': '+get(k)).join('\n\n')})
    });
    const receipt = response.ok ? await response.json() : null;
    return typeof receipt?.id==='string' && receipt.id.length ? reply(202,true) : reply(502);
  } catch { return reply(502); }
}

export const config = {path:'/api/web-enquiry',rateLimit:{windowLimit:5,windowSize:60,aggregateBy:['ip','domain']}};
