"""Run against a local production preview. AXE_JS optionally points to axe-core. No emails sent."""
import os,json,sys
from pathlib import Path
from playwright.sync_api import expect, sync_playwright
base=os.environ.get('PREVIEW_URL','http://127.0.0.1:4188')
dest=Path(os.environ.get('REVIEW_OUTPUT','../verification')); (dest/'screenshots').mkdir(parents=True,exist_ok=True)
widths=[(1920,1080),(1440,900),(1024,800),(768,1024),(390,844),(360,800)]
dist=Path('dist')
routes=sorted('/'+str(p.parent.relative_to(dist)) for p in (dist/'web').rglob('index.html'))+['/games/projects']
results=[];issues=[];scans=[];actions=[]
with sync_playwright() as w:
 browser_name = os.getenv('REVIEW_BROWSER','chromium')
 if browser_name != 'chromium':
  b = getattr(w,browser_name).launch()
 else:
  b=w.chromium.launch(executable_path=os.getenv('CHROME_BIN'),proxy={'server':os.environ['HTTPS_PROXY'],'bypass':'localhost,127.0.0.1'} if os.getenv('HTTPS_PROXY') else None,args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(ignore_https_errors=True,reduced_motion='reduce');p.set_default_timeout(20000)
 p.set_default_navigation_timeout(90000)
 p.on('pageerror',lambda e:issues.append([p.url,'runtime',str(e)]))
 p.on('console',lambda m:issues.append([p.url,'console',m.text]) if m.type=='error' else None)
 for width,height in widths:
  p.set_viewport_size(dict(width=width,height=height))
  for path in routes:
   demo='/examples/' in path
   url=base+path+('/' if demo else '')
   r=p.goto(url);p.locator('h1').first.wait_for()
   overflow=p.evaluate('document.documentElement.scrollWidth-innerWidth')
   if overflow:issues.append([path,width,'overflow',overflow])
   if path.startswith('/web') and not demo:
    from html import unescape
    import re
    title=unescape(re.search(r'<title>(.*?)</title>',(dist/path.lstrip('/')/'index.html').read_text())[1])
    if p.title()!=title:issues.append([path,'raw title mismatch',title,p.title()])
   if width in [1440,390] and path in ['/web','/web/services','/web/contact','/web/demos','/games/projects']:
    p.screenshot(path=str(dest/'screenshots'/f"{path.strip('/').replace('/','-')}-{width}.jpg"),type='jpeg',quality=76)
   results.append([path,width,r.status,overflow,round(p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"),1)])
   if width==390 and os.getenv('AXE_JS') and path.startswith('/web'):
    p.add_script_tag(path=os.environ['AXE_JS']);scans.append([path,p.evaluate("""async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return r.violations.map(v=>({rule:v.id,nodes:v.nodes.map(n=>[n.target,n.failureSummary])}))}""")])
 def test(name,f):
  try:f();actions.append([name,'pass'])
  except Exception:
   import traceback
   actions.append([name,'fail',traceback.format_exc()[-1000:]])
 def goto(path):p.goto(base+path)
 def service():
  goto('/web/services');p.locator('#starter a[href*="contact"]').click();assert p.locator('[name=service]:visible').input_value()=='starter'
  f=p.locator('form:visible');f.locator('button[type=submit]').click();assert p.evaluate('document.activeElement.name')=='name'
  for k,v in [('name','Sample'),('email','audit@example.invalid'),('description','Test enquiry for a small business website.')]:f.locator('[name='+k+']').fill(v)
  f.locator('[name=consent]').check();f.locator('button[type=submit]').click();assert p.get_by_role('link',name='Open Email App').get_attribute('href').startswith('mailto:dylsonator.b@gmail.com');assert p.get_by_role('button',name='Copy Enquiry').is_visible()
 test('Package preselection, blank field, valid draft and copy fallback',service)
 def interact(slug):
  goto('/web/demos')
  tile = p.locator('article#' + slug)
  tile.get_by_role('link',name='View demonstration').click()
  assert p.locator('meta[name=robots]').get_attribute('content') == 'noindex,nofollow'
  for link in p.locator('.mast nav a').evaluate_all('links=>links.map(a=>a.href)'):
   p.goto(link)
   assert p.locator('.mast nav [aria-current=page]').count() == 1
  prefix = '/web/examples/' + slug + '/'
  def visit(path):
   goto(prefix + path)
  def choose(name,value):
   p.locator('select[name="'+name+'"]').select_option(value)
  def submit():
   p.locator('form button').click()
   assert 'Simulation only' in p.locator('output').inner_text()
  if slug == 'trades':
   visit('roof-services/')
   p.get_by_role('link',name='Plan this inspection').first.click()
   assert p.locator('[name=work]').input_value() == 'tile'
   choose('property','Cottage'); choose('area','Outside sample area'); submit()
   assert 'Outside this example' in p.locator('output').inner_text()
  if slug == 'hospitality':
   visit('menu/')
   p.get_by_role('button',name='Bakery',exact=True).click()
   p.locator('#diet').select_option('Plant-based')
   assert p.locator('[data-category]:visible').count() == 1
   visit('tables/');p.locator('[name=date]').fill('2027-01-04');choose('party','Two')
   assert p.locator('form button').is_disabled()
   p.locator('[name=date]').fill('2027-01-05');choose('slot','09:00');submit()
  if slug == 'consultancy':
   visit('sample-engagement/?focus=delay')
   p.locator('#delay a').click();assert p.locator('[name=focus]').input_value()=='delay'
   choose('meeting','Video');submit();assert 'approval threshold' in p.locator('output').inner_text()
   assert p.get_by_text('Print agenda',exact=True).is_visible()
  if slug == 'photography':
   visit('collections/')
   p.get_by_role('button',name='Built lines',exact=True).click()
   assert p.locator('figure:visible').count()==5
   opener=p.locator('figure:visible a').first; opener.click()
   p.keyboard.press('ArrowRight');assert 'Fold in white' in p.locator('dialog p').inner_text()
   p.keyboard.press('Escape');assert opener.evaluate('e=>e===document.activeElement')
   visit('built-lines/#plate-8');p.locator('#print-frame').click()
   expect(p.locator('[name=frame]')).to_have_value('8')
   choose('size','A2 matte');submit();assert 'Blue arcades' in p.locator('output').inner_text()
  if slug == 'studio':
   visit('stylists/');p.get_by_role('link',name='Choose Eden').click()
   assert p.locator('[name=treatment]').input_value()=='colour'
   choose('slot','Friday 16:30');submit()
   choose('stylist','rowan');assert p.locator('[name=slot]').input_value()==''
   assert not p.locator('output').inner_text()
  if slug == 'retail':
   visit('collection/');p.locator('input[type=search]').fill('unknown piece')
   assert p.locator('[data-category]:visible').count()==0
   p.get_by_role('button',name='Reset filters').click()
   p.locator('[data-save=speckle-cup]').click();visit('objects/speckle-cup/')
   assert p.locator('[data-save]').get_attribute('aria-pressed')=='true'
   choose('variant','Oat');p.get_by_role('button',name='Add to sample basket').click()
   visit('saved/');p.get_by_role('button',name='Add one Speckle cup').click()
   assert 'Subtotal £32' in p.locator('#cart-list').inner_text()
   p.reload();p.get_by_role('button',name='Preview checkout').click()
   assert '£32' in p.locator('#cart-status').inner_text()
  p.locator('footer a').click();assert p.url.endswith('/web/demos#'+slug)
  p.locator('article#'+slug+' a[href*="contact"]').click()
  assert p.locator('[name=service]:visible').input_value()=='new-website'
  assert p.locator('form:visible [name=inspiration]').input_value().endswith(prefix)
 for slug in ['trades','hospitality','consultancy','photography','studio','retail']:test(slug,lambda:interact(slug))
 b.close()
(dest/'browser-results.json').write_text(json.dumps(dict(pages=results,issues=issues,accessibility=scans,interactions=actions),indent=2))
print(len(results),'route/viewport checks;',len(issues),'issues;',actions)
sys.exit(int(bool(issues or any(x[1]=='fail' for x in actions) or any(row[1] for row in scans))))
