import json,sys,time
from playwright.sync_api import sync_playwright
path=sys.argv[1] if len(sys.argv)>1 else 'www/index.html'; html=open(path).read(); fails=[]
def check(n,ok): print(('ok   ' if ok else 'FAIL ')+n); ok or fails.append(n)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    def page(data=None,w=390,h=844):
        g=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True).new_page(); g.errs=[]; g.on('pageerror',lambda e:g.errs.append(str(e)))
        g.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.url=='https://solace.test/' else r.abort())
        if data: g.add_init_script("if(!sessionStorage.s){sessionStorage.s=1;localStorage.setItem('orbit.v1',%s)}"%json.dumps(json.dumps(data)))
        g.goto('https://solace.test/'); g.wait_for_timeout(9000); return g
    shown=lambda g:g.is_visible('#tour')
    head=lambda g:g.inner_text('#tour h3')
    tab=lambda g,k:(g.evaluate("document.querySelector('nav button[data-v=%s]').click()"%k),g.wait_for_timeout(900))
    nxt=lambda g:(g.click('#tour .next'),g.wait_for_timeout(700))
    def inside(g): return g.evaluate("(()=>{const r=document.querySelector('#tour .say').getBoundingClientRect(),h=document.querySelector('#tour .hole').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.right<=innerWidth&&(r.bottom<=h.top||r.top>=h.bottom)})()")
    for w,h in [(390,844),(320,568)]:
        print('--',w,h); g=page(w=w,h=h)
        check('waits for the name screen',g.is_visible('#nmov') and not shown(g))
        g.click('#nmov .link'); g.wait_for_timeout(1500)
        check('starts after it',shown(g) and 'Start here' in head(g)); g.screenshot(path='/tmp/t1-%d.png'%w); check('bubble clear of highlight 1',inside(g))
        nxt(g); check('step 2',"Write it down" in head(g) and inside(g)); nxt(g); check('step 3','grow' in head(g) and inside(g)); nxt(g); check('then out of the way',not shown(g))
        for k in ['journal','wins','goals','shop','chat','feed','friends']:
            tab(g,k)
            if g.is_visible('#consent'): check('no tip over permission screen',not shown(g)); g.evaluate("document.getElementById('consent').style.display='none'"); g.wait_for_timeout(700)
            ok=shown(g) and inside(g); check('tip on '+k,ok)
            if k=='goals': g.screenshot(path='/tmp/t2-%d.png'%w)
            if ok: nxt(g)
        tab(g,'journal'); check('a tip shows only once',not shown(g))
        g.reload(); g.wait_for_timeout(9000); check('not again after restart',not shown(g))
        g.evaluate("document.querySelector('.gear').click()"); g.wait_for_timeout(600); g.locator('#sset .setr',has_text='Replay tutorial').click(); g.wait_for_timeout(900); check('replay works',shown(g) and 'Start here' in head(g))
        g.click('#tour .skip'); g.wait_for_timeout(700); tab(g,'shop'); check('skip ends everything',not shown(g))
        check('no page errors',not g.errs); print('     ',g.errs); g.context.close()
    g=page({'sessions':[{'id':'a','start':1,'end':2,'seconds':1500,'intent':'Maths','mood':2}],'profileAsked':1,'modelV':3,'recapped':1e15,'reviewed':['a']}); tab(g,'shop'); check('existing user is not interrupted',not shown(g)); g.context.close()
    print('FAILED:',fails)
