import re
s=open('/home/claude/app/public/index.html').read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a);assert n==cnt,(n,a[:70]);s=s.replace(a,b)
head=s[s.index('<head>')+6:s.index('</head>')]
body=s[s.index('<body>')+6:s.index('</body>')]
fonts=''.join(re.findall(r'<link[^>]*fonts\.googleapis[^>]*>\n?',head))
style=re.search(r'<style>.*?</style>',head,flags=re.S).group(0)
s=body
rep('<script type="module" src="/js/fb.js"></script>\n','')
rep('<script src="/js/vendor/jspdf.umd.min.js" defer></script>','<script src="vendor/jspdf.umd.min.js" defer></script>')
s=re.sub(r'<script>if\("serviceWorker" in navigator\).*?</script>\n?','',s,flags=re.S)
m=re.search(r"'[^']*xlsx\.full\.min\.js'|\"[^\"]*xlsx\.full\.min\.js\"",s);assert m;s=s.replace(m.group(0),"'vendor/xlsx.full.min.js'")
rep("for(let i=0;i<200;i++){","for(let i=0;i<10;i++){")
rep("function boot(){","window.__seed=seed;window.__extras=extras;\nfunction boot(){")
a="return Promise.resolve()}};\n{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;"
rep(a,"""return Promise.resolve()}};
if(window.claude&&claude.use){claude.use('downloads').then(d=>{if(d)DL={save:r=>d.save(r)}}).catch(()=>{});
  claude.use('dictation').then(d=>{if(!d)return;let el=null,base='',acc='';const put=t=>{if(el){el.value=base+acc+t;el.dispatchEvent(new Event('input',{bubbles:true}))}};
    d.onPartial(({text})=>put(text));d.onFinal(({text})=>{acc+=text+' ';put('')});d.onState(({state})=>{if(state==='idle'){micT=null;micUI(false);el=null}else micUI(true)});
    DICT={start(){el=micT&&document.getElementById(micT);base=el&&el.value?el.value.replace(/\\s*$/,' '):'';acc='';return d.start()},stop(){return d.stop()}};try{if(SESS)render()}catch(e){}}).catch(()=>{})}
{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;""")
rep("showAuth('login');\n}\n</script>","showAuth('login');\n}\n</script>\n<script>\n"+open('/home/claude/demo/demo_mock.js').read()+"</script>")
bar='''<div class="demobar" data-notr><a href="/" style="color:inherit;font-weight:700;text-decoration:none">← covercircle.in</a><b>Demo</b><span>Sample data, 10 advisors. Resets on reload.</span><label for="demowho">View as</label><select id="demowho" aria-label="View the demo as"></select></div>\n'''
css='''<style>
.demobar{position:relative;z-index:60;display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;background:#ffe9a8;color:#23324a;font:14px/1.4 Inter,system-ui,sans-serif;padding:8px max(3vw,16px,env(safe-area-inset-right,0px)) 8px max(3vw,16px,env(safe-area-inset-left,0px));border-bottom:1px solid #e9cf7e}
.demobar b{background:#23324a;color:#ffe9a8;border-radius:6px;padding:1px 8px;font-size:12px;letter-spacing:.03em}
.demobar span{flex:1 1 150px}
.demobar label{font-weight:600}
.demobar select{flex:0 1 300px;max-width:100%;min-height:40px;border:1px solid #cdb25a;border-radius:9px;background:#fff;color:#23324a;font:600 14px Inter,system-ui,sans-serif;padding:6px 10px}
.auth{padding-top:max(14vh,112px)}
</style>\n'''
out='<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>CoverCircle live demo</title>\n<meta name="description" content="Try CoverCircle with sample data: one Development Officer and 10 advisors. Nothing to install and no login.">\n<meta name="theme-color" content="#23324a">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="canonical" href="https://covercircle.in/demo/">\n'+fonts+style+'\n'+css+'</head>\n<body>\n'+bar+s.lstrip('\n')+'\n</body>\n</html>\n'
open('/home/claude/website/demo/index.html','w').write(out);print(len(out))
