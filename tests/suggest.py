import json,subprocess,time,urllib.request,datetime,zoneinfo
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['npx','-p','node@24','node','tests/mock.mjs'],stdout=subprocess.DEVNULL); time.sleep(8)
def mock(path): return json.loads(urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8787'+path,method='POST'),timeout=10).read())
html=open('www/index.html').read(); SB='https://lvpqilkecyuemhndbbzf.supabase.co'; TZ='Asia/Karachi'
def route(r):
    u=r.request.url
    if u=='https://solace.test/': return r.fulfill(body=html,content_type='text/html')
    if u.startswith(SB):
        if r.request.method=='OPTIONS': return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
        return r.fulfill(response=r.fetch(url='http://127.0.0.1:8787'+u[len(SB):]))
    r.abort()
clock=datetime.datetime.now(zoneinfo.ZoneInfo(TZ)).replace(hour=14,minute=0,second=0,microsecond=0)
nine=clock.replace(hour=9); ms=lambda d:int(d.timestamp()*1000)
seed={'sessions':[{'id':'s%d'%i,'start':ms(nine-datetime.timedelta(days=i)),'end':ms(nine-datetime.timedelta(days=i))+1500000,'seconds':1500,'intent':['Calculus','Probability'][i%2],'note':'chapter %d, probability felt hard'%i,'mood':2} for i in range(1,21)],'profileAsked':1,'userName':'Sara','modelV':3,'quiet':True,'recapped':1e15,'reviewed':['s%d'%i for i in range(1,21)]}
fails=[]
def check(name,ok): print(('ok   ' if ok else 'FAIL ')+name); ok or fails.append(name)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    def page(data,width=390,consent=True):
        g=b.new_context(viewport={'width':width,'height':844},has_touch=True,is_mobile=True,timezone_id=TZ).new_page(); g.errs=[]; g.on('pageerror',lambda e:g.errs.append(str(e)))
        g.route('**/*',route); g.clock.set_fixed_time(clock)
        g.add_init_script("if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem('orbit.v1',%s);%s};window.confirm=()=>true"%(json.dumps(json.dumps(data)),"localStorage.setItem('solace.consent','1')" if consent else ''))
        g.goto('https://solace.test/'); g.wait_for_timeout(11000)
        g.add_style_tag(content='#rc,#nmov,#consent,#achov{display:none!important}')
        return g
    goals=lambda g:(g.evaluate("document.querySelector('nav button[data-v=goals]').click()"),g.wait_for_timeout(2500))
    asks=lambda:[json.loads(x['body']) for x in mock('/_log') if 'fireworks' in x['u'] and 'Suggest 1 to 3' in x['body']]
    titles=lambda g:g.evaluate("[...document.querySelectorAll('#sgc .sgi b')].map(e=>e.textContent)")
    press=lambda g,item,label:(g.locator('#sgc .sgi',has_text=item).locator('button',has_text=label).click(),g.wait_for_timeout(400))
    # no permission: nothing is sent, but the free on-phone question still shows
    g=page(seed,consent=False); goals(g); check('nothing sent without permission',not asks()); check('gap question works without AI',len(titles(g))==1); g.context.close()
    # too new: no card at all
    young=dict(seed,sessions=seed['sessions'][:5],reviewed=[]); g=page(young); goals(g); check('no card in the first two weeks',not g.is_visible('#sgc') and not asks()); g.context.close()
    g=page(seed); goals(g)
    t=titles(g); print('     ',t)
    check('one AI request',len(asks())==1); check('three ideas, ungrounded one dropped',len(t)==4 and 'Invented task' not in t)
    check('asks about afternoons',t[0].startswith('Afternoons'))
    g.screenshot(path='/tmp/sg1.png')
    n=g.evaluate("(db.brain||[]).length"); check('nothing added without a tap',n==0)
    press(g,'30 min probability','Add'); check('Add puts it on the list',g.evaluate("db.brain.map(x=>x.t)")==['30 min probability practice'] and '30 min probability practice' in g.inner_text('#brain'))
    press(g,'Finish chapter 4','Not now'); check('Not now removes it only','Finish chapter 4 notes' not in titles(g) and g.evaluate("!(db.prefs.rejected||[]).length"))
    press(g,'Review integrals','Don’t suggest'); check('rejection remembered',g.evaluate("db.prefs.rejected")==['Review integrals'])
    press(g,'Afternoons','Good time'); t=titles(g); check('good time gives a nudge','Your afternoon is open' in t); g.screenshot(path='/tmp/sg2.png')
    check('Sprout is told','Usually free: afternoons' in g.evaluate("__memory.context('hi')") and 'Review integrals' in g.evaluate("__memory.context('hi')"))
    g.evaluate("__memory.forget()"); check('forgetting memory keeps answers',g.evaluate("db.prefs.free")==['afternoon'])
    press(g,'afternoon is open','Start'); check('Start fills the timer',g.evaluate("document.getElementById('intent').value")=='30 min probability practice')
    goals(g); check('one nudge a day, no second AI request',not g.is_visible('#sgc') and len(asks())==1)
    # a week later: asks again, tells the model what was rejected, never repeats it
    g.clock.set_fixed_time(clock+datetime.timedelta(days=8)); goals(g)
    a=asks(); check('next week asks again',len(a)==2 and 'Rejected before: Review integrals' in a[-1]['messages'][1]['content'])
    check('rejected task not shown again','Review integrals' not in titles(g))
    g.evaluate("db.prefs.free=[];db.prefs.busy=['afternoon'];persist();__suggest.draw()"); check('busy now is respected',g.evaluate("__busyNow()"))
    g.evaluate("document.querySelector('.gear').click()"); g.wait_for_timeout(700); g.screenshot(path='/tmp/sg3.png')
    g.locator('#sset .setr',has_text='Suggestions').click(); g.wait_for_timeout(500); check('switch off clears ideas',g.evaluate("db.sg.off===true&&!db.sg.cards.length"))
    g.evaluate("db.prefs={};delete db.sg.asked;__suggest.draw()"); check('switch off hides questions too',not g.evaluate("!document.getElementById('sgc').hidden"))
    g.evaluate("db.prefs={busy:['afternoon'],free:[],rejected:[]}")
    g.locator('#sset .setr',has_text='Clear my answers').click(); g.wait_for_timeout(500); check('answers can be cleared',g.evaluate("!(db.prefs&&db.prefs.busy.length)"))
    check('no page errors',not g.errs); print('     ',g.errs); g.context.close()
    g=page(seed,width=320); goals(g); check('fits a narrow phone',g.evaluate("(()=>{const c=document.getElementById('sgc');return c.scrollWidth<=c.clientWidth&&[...c.querySelectorAll('button')].every(b=>b.getBoundingClientRect().right<=320)})()")); g.screenshot(path='/tmp/sg4.png')
    print('FAILED:',fails)
finally: srv.kill(); subprocess.run("pkill -f tests/mock.mjs",shell=True)
