# Baut aus index.html, style.css und js/ die eine Datei, die veröffentlicht wird.
# Aufruf: python3 build.py [Zieldatei]
import re,sys,pathlib
root=pathlib.Path(__file__).parent
read=lambda p:(root/p).read_text(encoding='utf-8')
html=read('index.html')
html=html.replace('<link rel="stylesheet" href="style.css">\n','<style>\n'+read('style.css')+'</style>\n')
tags=re.findall(r'<script src="(js/[^"]+)"></script>\n',html)
code=''.join(read(t) for t in tags)
html=re.sub(r'(<script src="js/[^"]+"></script>\n)+',lambda m:'<script>\n'+code+'</script>\n',html)
# vollständiges Dokument, damit die Seite ohne weitere Hülle veröffentlicht werden kann
html=('<!DOCTYPE html>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
 '<style>:root{color-scheme:light}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>\n')+html
out=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else root/'dist.html')
out.write_text(html,encoding='utf-8');print(out,len(html))
