import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const base = 'http://127.0.0.1:4173';
const out = resolve('tmp/web-qa');
await mkdir(out, { recursive: true });
const errors = [];
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const assert = (cond, msg) => { if (!cond) throw new Error(msg); console.log('PASS ' + msg); };
try {
  for (const width of [320, 375, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    page.on('pageerror', e => errors.push(width + ': ' + e.message));
    for (const item of [
      {route:'/web', file:'home'},
      {route:'/web/services',file:'services'},
      {route:'/web/contact?service=starter',file:'contact'}
    ]) {
      const response = await page.goto(base + item.route, { waitUntil: 'domcontentloaded' });
      assert(response?.ok(), width+'px '+item.route+' loaded');
      await page.locator('main').first().waitFor({ state:'visible' });
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => ({ max: document.documentElement.scrollWidth, width: innerWidth }));
      assert(overflow.max <= overflow.width + 2, width+'px '+item.route+' no horizontal scroll ('+overflow.max+'/'+overflow.width+')');
      await page.screenshot({ path:resolve(out,width+'-'+item.file+'.jpg'), type:'jpeg', quality:78, animations:'disabled' });
      if (item.file==='home') {
        assert((await page.locator('h1').innerText()).includes('Built Around You.'), 'Hero communicates tailored design');
        assert((await page.locator('.web-reach-panel__item').count())===2, 'Cheltenham and UK-wide locations shown');
      }
      if (item.file==='services') {
        assert((await page.locator('.web-pricing-grid .web-package').count())===4, 'Four packages preserved');
        assert((await page.locator('.web-steps > article').count())===6, 'Six project steps rendered');
      }
      if (item.file==='contact') {
        assert((await page.locator('select[name="service"]').inputValue())==='starter', 'Quote link preselects Starter package');
        assert((await page.locator('form.web-contact-form input[name="deadline"]').count())===1, 'Optional deadline field present');
        assert((await page.locator('form.web-contact-form').count())===1, 'Enquiry form visible');
        assert((await page.locator('button[type="submit"]').innerText()).includes('Prepare Email Enquiry'), 'Hosted form remains gated');
        await page.locator('form.web-contact-form input[name="name"]').fill('Sample User');
        await page.locator('form.web-contact-form input[name="email"]').fill('sample@example.com');
        await page.locator('form.web-contact-form textarea[name="description"]').fill('I would like a site with a contact page for my small business.');
        await page.locator('form.web-contact-form input[name="consent"]').check();
        await page.locator('form.web-contact-form button[type="submit"]').click();
        await page.locator('.web-contact-draft').waitFor({ state:'visible' });
        const href=await page.locator('.web-contact-draft__actions a[href^="mailto:"]').getAttribute('href');
        assert(href?.includes('dylsonator.b@gmail.com') && href.includes('Starter%20Website'), 'Email fallback composes service-specific enquiry');
        assert((await page.locator('.web-contact-draft').innerText()).includes('review'), 'Visitor told to review and send manually');
      }
    }
    if (width===375) {
      await page.goto(base+'/web');
      const menu = page.getByRole('button',{name:'Open navigation'});
      assert(await menu.isVisible(),'Mobile navigation control visible');
      await menu.click();
      assert(await page.getByRole('navigation',{name:'Web development navigation'}).getByText('Services & Pricing').isVisible(),'Mobile menu expands');
      await page.keyboard.press('Escape');
      assert((await page.locator('.web-menu-button').getAttribute('aria-expanded'))==='false','Escape closes mobile menu');
    }
    await page.close();
  }
  assert(errors.length===0, 'No uncaught browser errors: '+errors.join(' | '));
} finally { await browser.close(); }
console.log('WEB RESPONSIVE QA PASSED');
