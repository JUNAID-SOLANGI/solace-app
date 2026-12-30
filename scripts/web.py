#!/usr/bin/env python3
# Builds www/index.html (the app) and site/dist (privacy, terms, account deletion pages).
import json,pathlib,subprocess,sys
R=pathlib.Path(__file__).resolve().parent.parent; cfg=json.loads((R/'app.config.json').read_text())
release='--release' in sys.argv
if release:
    missing=[k for k in ('supportEmail','siteUrl') if not cfg[k]]
    if missing: sys.exit('Fill in app.config.json before a release build: '+', '.join(missing))
legal={k:(R/f'web/legal/{k}.html').read_text().replace('{{developer}}',cfg['developer']).replace('{{email}}',cfg['supportEmail'] or '(support email not set)') for k in ('privacy','terms')}
(R/'web/out').mkdir(exist_ok=True)
subprocess.run([sys.executable,'build.py'],cwd=R/'web',check=True)
subprocess.run(['npx','esbuild','web/native/bridge.js','--bundle','--format=iife','--outfile=web/out/bridge.js','--log-level=warning'],cwd=R,check=True)
h=(R/'web/out/index-android.html').read_text()
esc=lambda s:s.replace('</','<\\/')
head='<script>window.SOLACE_CONFIG=%s;window.SOLACE_LEGAL=%s;</script><script>%s</script>'%(esc(json.dumps(cfg)),esc(json.dumps(legal)),esc((R/'web/out/bridge.js').read_text()))
i=h.index('<head>')+6; h=h[:i]+head+h[i:]
i=h.rindex('</body>'); h=h[:i]+'<script>'+(R/'web/native/store.js').read_text()+'</script>'+h[i:]
(R/'www').mkdir(exist_ok=True); (R/'www/index.html').write_text(h)
# web pages the stores link to
d=R/'site/dist'; d.mkdir(parents=True,exist_ok=True)
page=lambda title,body:'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>%s · Solace</title><style>body{font:16px/1.55 system-ui;max-width:680px;margin:0 auto;padding:24px;background:#fffaf0;color:#3d3a2c}h1,h2{color:#2f5d3a}input,button{font:inherit;padding:12px;border-radius:12px;border:2px solid #eadfc0;width:100%%;box-sizing:border-box;margin:5px 0}button{background:#e8443a;color:#fff;border:0;font-weight:800}</style>%s'%(title,body)
(d/'privacy.html').write_text(page('Privacy policy',legal['privacy'])); (d/'terms.html').write_text(page('Terms of use',legal['terms']))
(d/'delete-account.html').write_text(page('Delete account',(R/'site/delete-account.html').read_text().replace('{{url}}',cfg['supabaseUrl']).replace('{{key}}',cfg['supabaseKey']).replace('{{email}}',cfg['supportEmail'])))
(d/'index.html').write_text(page('Solace','<h1>Solace</h1><p>A focus and study companion.</p><p><a href="privacy.html">Privacy policy</a> · <a href="terms.html">Terms</a> · <a href="delete-account.html">Delete your account</a></p><p>Support: %s</p>'%cfg['supportEmail']))
print('built www/index.html and site/dist')
