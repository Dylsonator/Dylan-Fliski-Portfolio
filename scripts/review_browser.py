"""Run against a local production preview. AXE_JS optionally points to axe-core. No emails sent."""
import os,json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.environ.get('PREVIEW_URL','http://127.0.0.1:4188')
dest=Path(os.environ.get('REVIEW_OUTPUT','../verification')); (dest/'screenshots').mkdir(parents=True,exist_ok=True)
widths=[(1920,1080),(1440,900),(1280,800),(768,1024),(390,844),(360,800)]
dist=Path('dist')
routes=sorted('/'+str(p.parent.relative_to(dist)) for p in (dist/'web').rglob('index.html'))+['/games/projects']
results=[];issues=[];scans=[];actions=[]
with sync_playwright() as w:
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
    title=unescape(re.search(r'<title>(.*?)</title>',r.text())[1])
    if p.title()!=title:issues.append([path,'raw title mismatch',title,p.title()])
   if width in [1440,390] and path in ['/web','/web/services','/web/contact','/web/demos','/games/projects']:
    p.screenshot(path=str(dest/'screenshots'/f"{path.strip('/').replace('/','-')}-{width}.jpg"),type='jpeg',quality=76)
   results.append([path,width,r.status,overflow,round(p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"),1)])
   if width==390 and os.getenv('AXE_JS') and path.startswith('/web'):
    p.add_script_tag(path=os.environ['AXE_JS']);scans.append([path,p.evaluate("""async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return r.violations.map(v=>({rule:v.id,nodes:v.nodes.map(n=>[n.target,n.failureSummary])}))}""")])
 def test(name,f):
  try:f();actions.append([name,'pass'])
  except Exception as e:actions.append([name,'fail',str(e)[:350]])
 def goto(path):p.goto(base+path)
 def service():
  goto('/web/services');p.locator('#starter a[href*="contact"]').click();assert p.locator('[name=service]:visible').input_value()=='starter'
  f=p.locator('form:visible');f.locator('button[type=submit]').click();assert p.evaluate('document.activeElement.name')=='name'
  for k,v in [('name','Sample'),('email','audit@example.invalid'),('description','Test enquiry for a small business website.')]:f.locator('[name='+k+']').fill(v)
  f.locator('[name=consent]').check();f.locator('button[type=submit]').click();assert p.get_by_role('link',name='Open Email App').get_attribute('href').startswith('mailto:dylsonator.b@gmail.com');assert p.get_by_role('button',name='Copy Enquiry').is_visible()
 test('Package preselection, blank field, valid draft and copy fallback',service)
 def interact(slug):
  goto('/web/examples/'+slug+'/')
  nav=p.get_by_role('navigation',name='Primary navigation')
  links=nav.locator('a').evaluate_all("links=>links.map(a=>a.href)")
  for url in links[1:]:
   p.goto(url);assert p.locator('.mast [aria-current=page]').get_attribute('href') in p.url
   assert p.locator('h1').count()==1
  goto('/web/examples/'+slug+'/')
  if slug=='trades':
   p.get_by_role('link',name='Plan your roof work').click();assert p.url.endswith('/project-brief/')
  if slug in ['retail','hospitality','photography','studio','consultancy']:
   label={'retail':'Shop the collection','hospitality':'The menu','photography':'Collections','studio':'Treatments','consultancy':'Our approach'}[slug]
   nav.get_by_role('link',name=label,exact=True).click()
  if slug in ['retail','hospitality','photography']:
   p.locator('[data-filter]').last.click();assert p.locator('[data-category]:visible').count()==1
  if slug=='retail':
   p.locator('[data-filter]').first.click();p.locator('input[type=search]').fill('linen');assert p.locator('[data-category]:visible').count()==1;p.locator('[data-category]:visible summary').click()
   save=p.locator('.save-piece:visible');save.click();assert 'Sage linen' in p.locator('.shortlist p').inner_text();save.click();assert 'Sage linen' not in p.locator('.shortlist p').inner_text()
  if slug=='studio':
   p.get_by_role('link',name='Select · £20').click();assert p.locator('form select').first.input_value()=='Colour consultation · £20'
  if slug=='photography':
   p.locator('[data-photo]:visible').click();assert p.locator('dialog').is_visible();p.keyboard.press('Escape');assert not p.locator('dialog').is_visible()
   p.locator('[data-filter]').first.click();p.locator('[data-photo]').first.click();p.keyboard.press('ArrowRight');assert p.locator('dialog p').inner_text()=='Wind at the edge';p.keyboard.press('Escape')
  if slug=='consultancy':p.locator('summary').first.click();assert p.locator('details[open]').count()==1
  if slug in ['hospitality','photography','consultancy']:
   nav.get_by_role('link',name={'hospitality':'Find a table','photography':'Print enquiries','consultancy':'Plan a consultation'}[slug]).click()
  if p.locator('form').count():
   for s in p.locator('form select').all():s.select_option(index=1)
   p.locator('form button').click();assert 'Simulation only' in p.locator('output').inner_text()
 for slug in ['trades','hospitality','consultancy','photography','studio','retail']:test(slug,lambda:interact(slug))
 b.close()
(dest/'browser-results.json').write_text(json.dumps(dict(pages=results,issues=issues,accessibility=scans,interactions=actions),indent=2))
print(len(results),'route/viewport checks;',len(issues),'issues;',actions)
sys.exit(int(bool(issues or any(x[1]=='fail' for x in actions) or any(row[1] for row in scans))))
