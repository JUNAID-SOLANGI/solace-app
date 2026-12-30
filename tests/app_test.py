import json,subprocess,time,urllib.request,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['npx','-p','node@24','node','tests/mock.mjs'],stdout=subprocess.DEVNULL); time.sleep(8)
def mock(path,data=None): return json.loads(urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8787'+path,data=data.encode() if data else None,method='POST'),timeout=10).read())
html=open('www/index.html').read(); SB='https://lvpqilkecyuemhndbbzf.supabase.co'
def route(r):
    u=r.request.url
    if u=='https://solace.test/': return r.fulfill(body=html,content_type='text/html')
    if u.startswith(SB):
        if r.request.method=='OPTIONS': return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
        x=r.fetch(url='http://127.0.0.1:8787'+u[len(SB):]); return r.fulfill(response=x)
    r.abort()
now=int(time.time()*1000)
seed={'sessions':[{'id':'s%d'%i,'start':now-i*864e5-5e6,'end':now-i*864e5-36e5,'seconds':1500,'intent':['Maths','Reading'][i%2],'note':'chapter %d'%i,'mood':2} for i in range(20)],'profileAsked':1,'userName':'Sara','modelV':3}
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    g=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True).new_page(); errs=[]; g.on('pageerror',lambda e:errs.append(str(e)))
    g.route('**/*',route); g.add_init_script("if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem('orbit.v1',%s)};window.confirm=()=>true"%json.dumps(json.dumps(seed)))
    g.goto('https://solace.test/'); g.wait_for_timeout(11000)
    g.evaluate("document.querySelectorAll('#nmov').forEach(e=>e.remove());document.getElementById('rc').style.display='none';db.reviewed=db.sessions.map(s=>s.id);db.quiet=true;db.recapped=1e15;persist()")
    g.add_style_tag(content='#rc,#nmov{display:none!important}')
    ai=lambda:[x for x in mock('/_log') if 'fireworks' in x['u'] or 'serper' in x['u']]
    print('sent before consent',len(ai()))
    g.evaluate("document.querySelector('nav button[data-v=chat]').click()"); g.wait_for_timeout(900)
    print('consent shown',g.is_visible('#consent')); g.screenshot(path='/tmp/c.png')
    g.click('#consent .btn'); print('needs tick',g.is_visible('#consent')); g.check('#consent input'); g.click('#consent .btn'); g.wait_for_timeout(500); print('closed',not g.is_visible('#consent'))
    g.fill('#bar textarea','hi'); g.click('#bar button'); g.wait_for_timeout(2500)
    print('reply',g.evaluate("db.chat.at(-1).content"),'| report buttons',g.locator('#msgs .flag').count())
    x=ai(); b0=json.loads(x[-1]['body']); print('upstream',b0['model'].split('/')[-1],b0['reasoning_effort'],b0['stream'],'key on server only', x[-1]['auth']=='Bearer FW-SECRET' and 'FW-SECRET' not in html)
    g.click('#msgs .flag >> nth=0'); g.click('.why-r >> nth=0'); g.wait_for_timeout(900); print('report sent',any('submit_report' in x['u'] for x in mock('/_log')))
    mock('/_limit','0'); g.fill('#bar textarea','again'); g.click('#bar button'); g.wait_for_timeout(3000); print('limit',g.evaluate("[...document.querySelectorAll('#msgs p')].at(-1).innerText")[:80]); mock('/_limit','1000')
    g.evaluate("document.querySelector('.gear').click()"); g.wait_for_timeout(700); print('settings',g.evaluate("[...document.querySelectorAll('#sset .setr b')].map(e=>e.textContent)")); g.screenshot(path='/tmp/s.png')
    print('key fields',g.evaluate("document.querySelectorAll('#sset input[type=password]').length"))
    g.locator('#sset .setr',has_text='Privacy policy').click(); g.wait_for_timeout(300); print('privacy opens',g.is_visible('#legal')); g.click('#legal .btn')
    g.locator('#sset .setr',has_text='Permission to use').click(); g.wait_for_timeout(300); n=len(ai())
    g.evaluate("document.getElementById('sset').style.display='none';document.querySelector('nav button[data-v=feed]').click()"); g.wait_for_timeout(6000); print('after off, sent',len(ai())-n,'| feed button',g.is_visible('#fdk'))
    g.evaluate("document.querySelector('nav button[data-v=friends]').click()"); g.wait_for_timeout(1500); print('terms box',g.locator('#agree').count())
    g.evaluate("window.__n=0;document.querySelector('#friends [data-a=join]').click()"); g.wait_for_timeout(600); print('blocked without agree',g.evaluate("document.getElementById('toast').textContent")); g.screenshot(path='/tmp/f.png')
    g.evaluate("document.querySelector('.gear').click()"); g.locator('#sset .setr',has_text='Delete all my data').click(); g.wait_for_timeout(9000)
    print('after delete',g.evaluate("[db.sessions.length,localStorage.getItem('solace.consent')]"),'server delete',any('delete_account' in x['u'] for x in mock('/_log')))
    print('errors',errs)
finally: srv.kill(); subprocess.run("pkill -f tests/mock.mjs",shell=True)
