import json,time,sys
from playwright.sync_api import sync_playwright
html=open(sys.argv[1]).read(); now=int(time.time()*1000)
names=['Reading','Agentic AI','App Development','Deep Learning','Exploratory data analysis of the customer segmentation clustering']
seed={'sessions':[{'id':str(i),'start':now-4e6,'end':now-2e6,'seconds':1800,'intent':n,'note':'','mood':2} for i,n in enumerate(names)],'profileAsked':1,'userName':'Sara','modelV':3,'quiet':True,'recapped':1e15,'reviewed':['0','1','2','3','4'],
 'feed':{'t':now,'day':time.strftime('%a %b %d %Y'),'counts':{n:6 for n in names},'j':{'pick':'x','sections':[{'habit':n,'note':'','items':[]} for n in names]}}}
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (320,360,428):
        g=b.new_context(viewport={'width':w,'height':780},has_touch=True,is_mobile=True).new_page()
        g.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.url=='https://solace.test/' else r.abort())
        g.add_init_script("localStorage.setItem('orbit.v1',%s);localStorage.setItem('solace.consent','1')"%json.dumps(json.dumps(seed)))
        g.goto('https://solace.test/'); g.wait_for_timeout(8000); g.add_style_tag(content='#rc,#nmov,#consent{display:none!important}')
        g.evaluate("document.querySelector('nav button[data-v=feed]').click()"); g.wait_for_timeout(1500)
        print(w,g.evaluate("""(()=>{const c=document.querySelector('.fd .chips');return[c.clientWidth,c.scrollWidth,[...c.children].map(e=>Math.round(e.getBoundingClientRect().height))]})()"""))
        g.screenshot(path=f'/tmp/chips{w}.png')
