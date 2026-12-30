import re,sys
t=open('src/index.html').read()
js=lambda f:open(('src/' if f.endswith('.css') else 'src/js/')+f).read()
def make(kind):
    h=re.sub(r'/\*@@(.+?)@@\*/',lambda m:'' if (kind=='lite' and m.group(1).startswith('02-')) else js(m.group(1)),t)
    if kind!='ios':
        i=h.rindex('</body>'); h=h[:i]+'<script>'+js('android.js')+'</script>'+h[i:]
    if kind=='lite': h=h.replace('<html lang="en">','<html class="lite" lang="en">')
    open('out/index-%s.html'%kind,'w').write(h)
for k in ('ios','android','lite'): make(k)
