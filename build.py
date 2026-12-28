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
out=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else root/'dist.html')
out.write_text(html,encoding='utf-8');print(out,len(html))
