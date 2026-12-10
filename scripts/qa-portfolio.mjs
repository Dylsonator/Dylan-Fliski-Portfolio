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
  const initialProject=await page.locator('.web-showcase__details strong').textContent();
  await page.getByRole('button',{name:'Next portfolio project'}).click();
  const nextProject=await page.locator('.web-showcase__details strong').textContent();
  assert.notEqual(initialProject,nextProject,'Real homepage portfolio showcase must change');
  assert.equal(await page.locator('.web-home-care__plan').count(),3,'All three optional care plans should be visible on homepage');
  assert.equal(await page.locator('.web-hero .df-ambient[aria-hidden="true"]').count(),1,'Homepage hero should contain a decorative responsive ambient scene');
  assert.equal(await page.locator('.web-home-care .df-ambient').count(),1,'Monthly care feature should have its own ambient treatment');
  assert.equal(await page.locator('.web-hero .df-ambient').evaluate(el=>getComputedStyle(el).pointerEvents),'none','Background animation must not intercept clicks');
  assert.equal(await page.locator('.web-hero .df-ambient__organic').evaluate(el=>getComputedStyle(el).animationName),'none','Reduced-motion mode must disable organic line animations');

  assert.equal(await page.locator('.web-work-showcase__projects').count(),0,'Do not repeat the two real projects in an extra homepage gallery');
  console.log('Verified real-project carousel, simple homepage and three monthly care plans');

  await page.goto(base+'/web/demos',{waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('.web-demo-card').count(),6,'Show six clean demo cards');
  await page.getByRole('button',{name:'Creative',exact:true}).click();
  assert.equal(await page.locator('.web-demo-card').count(),1,'Creative category should show only the matching example');
  await page.getByRole('button',{name:'All six'}).click();
  assert.equal(await page.locator('.web-demo-card').count(),6,'All filter should restore six demos');
  assert.equal(await page.locator('.web-demo-tile__body').count(),0,'Demo gallery should not display long per-card detail panels');
  await page.getByText('Preview a demo at different screen sizes').click();
  const region=page.getByRole('region',{name:'Scrollable responsive website preview'});
  await page.getByLabel('Screen width').selectOption('1024');
  const frame=region.locator('iframe');
  assert.equal(await frame.evaluate(el=>el.getBoundingClientRect().width),1024,'Demo should keep selected 1024px viewport');
  assert(await frame.evaluate(el=>el.getBoundingClientRect().height >= 600),'Demo should provide a useful 600px+ vertical interactive preview');
  assert(await region.evaluate(el=>el.scrollWidth>el.clientWidth),'Narrow screen must provide an internally scrollable preview');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)<=2,'Demo preview must not overflow page');
  console.log('Verified simplified demo gallery, filters and optional internal device preview');

  await page.goto(base+'/web/services',{waitUntil:'domcontentloaded'});
  const expandButton=page.getByRole('button',{name:"What's included"}).first();
  await expandButton.click();
  assert.equal(await expandButton.getAttribute('aria-expanded'),'true','Mobile package disclosure must announce expansion');
  assert(await page.locator('.web-package.is-expanded .web-package__reveal').first().isVisible(),'Mobile pricing detail must reveal on click');
  await page.locator('.web-package.is-expanded .web-package__reveal-actions button').first().click();
  assert.equal(await page.locator('.web-package.is-expanded').count(),0,'Mobile pricing detail must close when requested');
  console.log('Verified mobile package details can open and close explicitly');

  await page.goto(base+'/web/projects',{waitUntil:'domcontentloaded'});
  const previewToggle=page.getByRole('button',{name:'Expand preview'}).first();
  await previewToggle.click();
  assert.equal(await page.locator('.web-project-card.is-expanded').count(),1,'Explicit project preview should expand the selected card');
  console.log('Verified project enlargement works without requiring hover');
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
  await desktopPage.goto(base+'/web',{waitUntil:'domcontentloaded'});
  const ambient=desktopPage.locator('.web-hero .df-ambient').first();
  await desktopPage.waitForFunction(()=>Boolean(document.querySelector('.web-hero .df-ambient')?.getAttribute('style')?.includes('--scene-morph')));
  const morphBefore=await ambient.evaluate(el=>getComputedStyle(el).getPropertyValue('--scene-morph').trim());
  await desktopPage.evaluate(()=>window.scrollTo(0,250));
  await desktopPage.waitForTimeout(130);
  const morphAfter=await ambient.evaluate(el=>getComputedStyle(el).getPropertyValue('--scene-morph').trim());
  assert.notEqual(morphBefore,morphAfter,'Ambient lines should respond to scroll position');
  console.log('Verified scroll-reactive background morphing, reduced-motion fallback and pointer transparency');
  await desktopPage.goto(base+'/web/services',{waitUntil:'domcontentloaded'});
  const pricingColumns=await desktopPage.locator('.web-pricing-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
  assert.equal(pricingColumns,4,'Website packages must return to the original four-column desktop layout');
  assert.equal(await desktopPage.locator('.web-extra-card').count(),6,'All six additional service cards should be present');
  const packageCard=desktopPage.locator('.web-package').first();
  await packageCard.hover();
  await desktopPage.waitForTimeout(300);
  assert(await packageCard.locator('.web-package__reveal').evaluate(el=>getComputedStyle(el).visibility==='visible'),'Desktop package should reveal detailed scope on hover');
  assert.equal(await desktopPage.locator('.web-care-teaser__plan').count(),3,'Services page should show all three care plan prices');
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
  assert.equal(await page.locator('.games-site .hero .df-ambient').count(),1,'Games homepage should include a cinematic ambient scene');
  console.log('Verified mobile Games homepage featured project remains visible');

  await page.goto(base+'/web/contact?service=starter',{waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('form.web-contact-form select[name="service"]').inputValue(),'starter','Service URL preselection should work');
  assert(await page.locator('.web-field-caption').count()>=5,'All contact field captions should use aligned labels');
  const caption=page.locator('.web-field-caption').filter({hasText:'Business name'}).first();
  const optional=caption.locator('small');
  assert(Math.abs((await caption.boundingBox()).y-(await optional.boundingBox()).y)<12,'Optional indicator should remain on the same label line');

  assert(await page.locator('details.web-contact-optional').count()===1,'Optional form details should be grouped');
  assert.equal(await page.locator('form.web-contact-form').count(),1,'Enquiry form must stay available');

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
