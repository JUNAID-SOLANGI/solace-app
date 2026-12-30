import json,time,sys
from playwright.sync_api import sync_playwright
html=open(sys.argv[1]).read(); tag=sys.argv[2]
A='Exploratory data analysis of the customer segmentation clustering assignment'
B='Exploratory_data_analysis_of_customer_segmentation_clustering_final_v2.ipynb'
now=int(time.time()*1000)
S=[{'id':'a','start':now-4e6,'end':now-2e6,'seconds':1800,'intent':A,'note':'cleaned the data','mood':2},{'id':'b','start':now-9e6,'end':now-7e6,'seconds':1800,'intent':B,'note':'','mood':2}]
seed={'sessions':S,'profileAsked':1,'userName':'Sara','modelV':3,'reviewed':['a','b'],'quiet':True,'recapped':1e15,'chat':[{'role':'assistant','content':'This connects with '+B,'src':['a','b']}]}
# anything visible that sticks out sideways, or that hides part of the topic
CHECK="""()=>{const bad=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height||!e.checkVisibility({opacityProperty:true,visibilityProperty:true}))return;
const t=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('');if(!/xploratory/.test(t))return;const g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect(),p=e.parentElement.getBoundingClientRect();
if(q.right>innerWidth+1||r.right>p.right+1||(e.scrollWidth>e.clientWidth+1&&e.clientWidth))bad.push(e.tagName+'#'+e.id+'.'+e.className+' in '+e.parentElement.id+'.'+e.parentElement.className)});return bad}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    g=b.new_context(viewport={'width':360,'height':780},has_touch=True,is_mobile=True).new_page()
    g.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.url=='https://solace.test/' else r.abort())
    g.add_init_script("if(!sessionStorage.s){sessionStorage.s=1;localStorage.setItem('orbit.v1',%s);localStorage.setItem('solace.consent','1')}"%json.dumps(json.dumps(seed)))
    g.goto('https://solace.test/'); g.wait_for_timeout(9000)
    g.add_style_tag(content='#rc,#nmov,#consent{display:none!important}')
    for v in g.evaluate("[...document.querySelectorAll('nav button')].map(b=>b.dataset.v)"):
        g.evaluate("v=>document.querySelector('nav button[data-v='+v+']').click()",v); g.wait_for_timeout(1500)
        print(v,g.evaluate(CHECK)); g.screenshot(path=f'/tmp/{tag}-{v}.png')
    g.evaluate("a=>{document.querySelector('nav button').click();db.timer={start:Date.now(),endAt:Date.now()+1500000,total:1500,intent:a,paused:false};persist()}",B); g.reload(); g.wait_for_timeout(6000); g.add_style_tag(content='#rc,#nmov,#consent{display:none!important}')
    print('timer',g.evaluate(CHECK)); g.screenshot(path=f'/tmp/{tag}-timer.png')
