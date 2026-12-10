/**
 * Toolkit-inspired browser QA against a local Vite production preview.
 * Browser dependencies are installed in CI as optional test-only packages.
 * No customer records, analytics or production backend are involved.
 */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4173';
const routes = [
  '/', '/games/projects', '/games/projects/the-last-service', '/games/projects/twisted-guardians',
  '/web', '/web/services', '/web/projects', '/web/projects/games-programming-portfolio',
  '/web/projects/web-development-portfolio', '/web/demos', '/web/contact'
];
const widths = [320, 375, 768, 1440];
const issues = [];

async function waitForPreview() {
  for (let attempt=0; attempt<40; attempt++) {
    try {
      const response=await fetch(base);
      if (response.ok) return;
    } catch { /* Vite preview not ready yet */ }
    await new Promise(resolve=>setTimeout(resolve,500));
  }
  throw new Error('No local preview server at ' + base);
}

await waitForPreview();
const browser = await chromium.launch({headless:true,args:['--no-sandbox']});
try {
  for (const width of widths) {
    const context = await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
    const page = await context.newPage();
    const runtimeErrors=[];
    page.on('pageerror',error=>runtimeErrors.push(error.message));
    for (const route of routes) {
      const response=await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:30000});
      assert(response?.ok(), 'Non-success HTTP status on ' + route + ' at ' + width + 'px');
      await page.locator('h1').first().waitFor({state:'visible',timeout:10000});
      await page.evaluate(()=>document.fonts.ready);
      const overflow=await page.evaluate(()=>Math.max(
        document.documentElement.scrollWidth-document.documentElement.clientWidth,
        document.body.scrollWidth-document.body.clientWidth
      ));
      if (overflow>2) issues.push(route+' at '+width+'px: '+overflow+'px horizontal page overflow');
      if (width===375 || width===1440) {
        const report = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
        const severe=report.violations.filter(v=>v.impact==='critical'||v.impact==='serious');
        if (severe.length) {
          issues.push(route+' at '+width+'px: '+severe.map(v=>v.id+' ('+v.impact+')').join(', '));
          for (const violation of severe) {
            console.error('axe detail '+route+' @'+width+' '+violation.id+': '+violation.nodes.slice(0,12).map(node=>JSON.stringify({target:node.target,summary:node.failureSummary?.slice(0,280),html:node.html?.slice(0,180)})).join(' | '));
          }
        }
        console.log('axe '+route+' @'+width+': '+report.violations.length+' total findings, '+severe.length+' serious/critical');
      }
      console.log('Checked '+route+' @'+width+'px');
    }
    if (runtimeErrors.length) issues.push(width+'px: browser runtime errors: '+[...new Set(runtimeErrors)].join('; '));
    await context.close();
  }

  const interactionContext=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
  const page=await interactionContext.newPage();
  await page.goto(base+'/web',{waitUntil:'domcontentloaded'});
  const initialSite=await page.locator('.web-showcase__details strong').textContent();
  await page.getByRole('button',{name:'Next website concept'}).click();
  const nextSite=await page.locator('.web-showcase__details strong').textContent();
  assert.notEqual(initialSite,nextSite,'The homepage gallery should change its real preview');
  assert.equal(await page.locator('.web-work-showcase__projects > a').count(),2,'Homepage should show both authentic self-built case studies');
  console.log('Verified six-concept hero carousel and two real project features');

  await page.goto(base+'/web/demos',{waitUntil:'domcontentloaded'});
  await page.getByRole('button',{name:'Creative',exact:true}).click();
  assert.equal(await page.locator('.web-demo-tile').count(),1,'Creative filter should show the one matching example');
  await page.getByRole('button',{name:'All six concepts'}).click();
  assert.equal(await page.locator('.web-demo-tile').count(),6,'All filter should restore six demos');
  console.log('Verified meaningful demo gallery filters');
  await page.getByRole('button',{name:'Preview at different widths'}).first().click();
  const region=page.getByRole('region',{name:/responsive website preview/}).first();
  await region.locator('select').selectOption('1024');
  const frame=region.locator('iframe');
  assert.equal(await frame.evaluate(el=>el.getBoundingClientRect().width),1024,'Demo should keep selected 1024px viewport');
  const scroll=region.locator('.web-demo-preview__scroll');
  assert(await scroll.evaluate(el=>el.scrollWidth>el.clientWidth),'Narrow screen should provide an internal horizontal scroll');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)<=2,'Demo preview must not overflow the page');
  console.log('Verified demo 1024px internal viewport at phone width');

  await page.goto(base+'/web/projects',{waitUntil:'domcontentloaded'});
  const projectImageLink=page.locator('.web-project-card__image-link').first();
  assert.equal(await page.locator('.web-project-card__image-link').count(),2,'Both real Web project images must be clickable');
  await projectImageLink.click();
  await page.waitForURL('**/web/projects/games-programming-portfolio');
  console.log('Verified project gallery image opens its real case study');

  await page.getByRole('button',{name:/Enlarge screenshot/}).first().click();
  const dialog=page.getByRole('dialog',{name:'Enlarged website screenshot'});
  await dialog.waitFor({state:'visible'});
  assert.equal(await dialog.locator('img').count(),1,'Enlarged screenshot must contain the selected real image');
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  console.log('Verified screenshot lightbox opens and closes using Escape');

  const caseStudyImage=page.locator('.web-case-study__active-feature img');
  const firstImage=await caseStudyImage.getAttribute('src');
  const screenshotChoices=page.locator('.web-case-study__feature-tabs button');
  assert.equal(await screenshotChoices.count(),3,'Each case study should offer three real screenshot choices');
  await screenshotChoices.nth(1).click();
  assert.notEqual(await caseStudyImage.getAttribute('src'),firstImage,'Feature selection should change the corresponding screenshot');
  assert.equal(await screenshotChoices.nth(1).getAttribute('aria-pressed'),'true','Selected feature should be announced');
  console.log('Verified interactive real website case-study explorer');

  const desktopContext=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
  const desktopPage=await desktopContext.newPage();
  await desktopPage.goto(base+'/web/services',{waitUntil:'domcontentloaded'});
  const pricingColumns=await desktopPage.locator('.web-pricing-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.trim().split(/\\s+/).length);
  assert.equal(pricingColumns,4,'Website packages must return to the original four-column desktop layout');
  assert.equal(await desktopPage.locator('.web-extra-card').count(),6,'All six additional service cards should be present');
  const extraCard=desktopPage.locator('.web-extra-card').first();
  const before=await extraCard.evaluate(el => getComputedStyle(el).transform);
  await extraCard.hover();
  await desktopPage.waitForTimeout(320);
  const after=await extraCard.evaluate(el => getComputedStyle(el).transform);
  assert.notEqual(after,before,'Additional service cards should animate when hovered');
  await desktopContext.close();
  console.log('Verified compact desktop pricing and additional-service hover feedback');

  await page.goto(base+'/games/projects',{waitUntil:'domcontentloaded'});
  assert((await page.locator('.project-card video.project-preview-video').count())>0,'Game cards should use an existing real gameplay video');
  console.log('Verified genuine gameplay preview video assets are wired into project cards');

  await page.goto(base+'/games/projects/twisted-guardians',{waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('iframe[src*="youtube-nocookie.com"]').count(),0,'Third-party video should not load before a deliberate click');
  await page.getByRole('button',{name:/Play video:/}).first().click();
  assert.equal(await page.locator('iframe[src*="youtube-nocookie.com"]').count(),1,'Third-party video should load only on user activation');
  console.log('Verified explicit YouTube opt-in before external iframe loads');

  await page.goto(base+'/',{waitUntil:'domcontentloaded'});
  assert(await page.locator('.hero-aside').isVisible(),'Featured game should be visible on mobile');
  console.log('Verified mobile Games homepage featured project remains visible');

  await page.goto(base+'/web/contact?service=starter',{waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('form.web-contact-form select[name="service"]').inputValue(),'starter','Service URL preselection should work');
  await page.locator('form.web-contact-form input[name="name"]').fill('Browser Test');
  await page.locator('form.web-contact-form input[name="email"]').fill('example@example.invalid');
  await page.locator('form.web-contact-form textarea[name="description"]').fill('Fictional browser test enquiry; no message should be sent.');
  await page.locator('form.web-contact-form input[name="consent"]').check();
  await page.getByRole('button',{name:/Prepare Email Enquiry/i}).click();
  await page.getByRole('region',{name:'Prepared email enquiry'}).waitFor({state:'visible'});
  assert(await page.getByText('Your enquiry is ready to send').isVisible(),'Fallback should prepare an email without claiming delivery');
  console.log('Verified offline mailto enquiry path (no message sent)');

  await page.close();
  for (const [route,hash] of [['/','#games-main-content'],['/web','#web-main-content']]) {
    // Isolate keyboard checks from prior third-party video focus and iframes.
    const skipContext=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
    const skipPage=await skipContext.newPage();
    await skipPage.goto(base+route,{waitUntil:'domcontentloaded'});
    await skipPage.bringToFront();
    await skipPage.evaluate(() => {
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });
    await skipPage.keyboard.press('Tab');
    const link=skipPage.locator('a.df-skip-link');
    assert(await link.evaluate(el=>el===document.activeElement),'Skip link must be first keyboard target on '+route);
    await skipPage.keyboard.press('Enter');
    assert.equal(new URL(skipPage.url()).hash,hash,'Skip link should navigate to route content');
    console.log('Verified keyboard skip link on '+route);
    await skipContext.close();
  }
  await interactionContext.close();
} finally {
  await browser.close();
}
if (issues.length) {
  for (const issue of issues) console.error('QA FAILURE: '+issue);
  process.exitCode=1;
} else {
  console.log('Portfolio QA passed: '+routes.length+' routes, 4 widths, accessible interactive galleries, real case studies, games, contact and skip navigation');
}
