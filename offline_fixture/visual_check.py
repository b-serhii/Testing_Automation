"""Local HTML fixture only: not Swag Labs, not Docker, not toHaveScreenshot."""
from pathlib import Path
import json
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1]; E=R/'evidence'; E.mkdir(exist_ok=True)
html='''<!doctype html><html><head><meta charset=utf-8><style>body{font:20px Arial;background:white;color:#151515;margin:32px}h1{font-size:28px}main{display:flex;gap:24px}.card{border:2px solid #777;width:280px;padding:20px}.image{width:280px;height:175px;background:#dedede;display:flex;align-items:center;justify-content:center}.product{width:110px;height:115px;background:#444;border-radius:24px}.light{width:160px;height:65px;background:#777;border-radius:18px}.bad{width:170px;height:130px;background:#555;transform:rotate(12deg)}input{font:20px Arial;width:360px;padding:12px;margin:8px}button{font:18px Arial;padding:8px}</style></head><body><small>LOCAL TRAINING FIXTURE — NOT SWAG LABS</small><h1>Products</h1><main><article class=card><div class=image><div class=product></div></div><h2>Backpack</h2><p>$29.99</p><button>Add to cart</button></article><article class=card><div class=image><div class=light></div></div><h2>Bike Light</h2><p>$9.99</p><button>Add to cart</button></article></main><p>Customer name: <input id=dynamic value="Example One"></p></body></html>'''
form='''<html><body><h1>LOCAL form model — not Swag Labs</h1><form><input id=last><button>Continue</button></form><div id=result></div><script>document.querySelector('form').onsubmit=e=>{e.preventDefault();let v=document.querySelector('#last').value;document.querySelector('#result').textContent=v===''?'Last Name is required':'Checkout: Overview'}</script></body></html>'''
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':900,'height':650},device_scale_factor=1)
 def shot(name,mask=False): page.screenshot(path=str(E/name),animations='disabled',mask=[page.locator('#dynamic')] if mask else [],mask_color='#808080')
 page.set_content(html);shot('local-expected.png',True);shot('local-repeat.png',True)
 page.locator('#dynamic').fill('Different customer');shot('local-masked.png',True)
 page.locator('.product').evaluate("e=>e.className='bad'");shot('local-mutant.png',True)
 def diff(a,b,save=None):
  x=Image.open(E/a).convert('RGB');y=Image.open(E/b).convert('RGB');d=ImageChops.difference(x,y);count=sum(1 for px in d.getdata() if any(px));ratio=count/(x.width*x.height)
  if save: d.point(lambda v:255 if v else 0).save(E/save)
  return {'different_pixels':count,'total_pixels':x.width*x.height,'ratio':ratio}
 rows={'repeat':diff('local-expected.png','local-repeat.png'),'masked':diff('local-expected.png','local-masked.png'),'image_mutation':diff('local-expected.png','local-mutant.png','local-diff.png')}
 cases=json.loads((R/'tests/data/tricky-last-names.json').read_text());results=[]
 for c in cases:
  page.set_content(form);page.locator('#last').fill(c['value']);page.get_by_role('button').click();text=page.locator('#result').inner_text();expected='Last Name is required' if c['value']=='' else 'Checkout: Overview';assert text==expected;results.append({'reason':c['reason'],'result':text,'passed':True})
 b.close()
 (E/'local-visual-results.json').write_text(json.dumps(rows,indent=2));(E/'local-names-results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2));print(rows);print('Local form model:',len(results),'passed')
