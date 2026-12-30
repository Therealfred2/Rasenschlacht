"""Alte Fotografien aus den farbigen Portraets.
Aufruf: python3 foto.py star art ziel.svg   (art: karton, buetten oder tisch), z. B. python3 foto.py brandt buetten brandt.svg"""
import sys,random,math
import karten as K, portraet as Po, stars as S
from karten import T,svg
D="#2a1c12"
DEFS='''<defs>
<filter id="sepia" x="0" y="0" width="600" height="900" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feGaussianBlur stdDeviation=".35"/>
<feColorMatrix type="matrix" values=".34 .5 .16 0 0 .34 .5 .16 0 0 .34 .5 .16 0 0 0 0 0 1 0"/>
<feComponentTransfer><feFuncR type="table" tableValues=".09 .33 .63 .86 .97"/><feFuncG type="table" tableValues=".055 .24 .51 .75 .90"/><feFuncB type="table" tableValues=".03 .15 .36 .58 .75"/></feComponentTransfer></filter>
<filter id="tief" x="-60" y="-60" width="720" height="1020" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="korn" x="0" y="0" width="600" height="900" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .12 0 0 0 0 .08 0 0 0 0 .04 1.5 0 0 0 -.62"/></filter>
<filter id="fleck" x="0" y="0" width="600" height="900" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".009" numOctaves="3" seed="21"/><feColorMatrix type="matrix" values="0 0 0 0 .95 0 0 0 0 .85 0 0 0 0 .66 0 2.6 0 0 -1.25"/></filter>
<radialGradient id="vig" cx=".5" cy=".46" r=".74"><stop offset=".5" stop-color="#1c110a" stop-opacity="0"/><stop offset="1" stop-color="#1c110a" stop-opacity=".78"/></radialGradient>
<radialGradient id="licht" cx=".36" cy=".34" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="seite" x1="0" x2="1" y1="0" y2="0"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
<clipPath id="fo"><rect x="42" y="42" width="516" height="708" rx="5"/></clipPath><clipPath id="ka"><rect width="600" height="900" rx="20"/></clipPath><filter id="sch" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="7" dy="11" stdDeviation="9" flood-color="#000" flood-opacity=".6"/></filter></defs>'''
def bild(sid,riss=0):
    s=next(x for x in S.S if x["id"]==sid);r=random.Random(sid);hg,fig=Po.szene(sid,S.TEAM[s["t"]])
    o='<g clip-path="url(#fo)"><g filter="url(#sepia)"><rect width="600" height="800" fill="#8fa0c0"/><g filter="url(#tief)" opacity=".62">'+hg+'</g><g transform="translate(300,790) scale(.95) translate(-300,-790)">'+fig+'</g><rect width="600" height="800" fill="url(#licht)"/><rect width="600" height="800" fill="url(#seite)"/></g>'
    o+='<rect width="600" height="800" fill="url(#vig)"/><rect width="600" height="800" filter="url(#fleck)" opacity=".17"/><rect width="600" height="800" filter="url(#korn)" opacity=".42"/>'
    for _ in range(34):o+=f'<circle cx="{r.uniform(45,555):.0f}" cy="{r.uniform(45,745):.0f}" r="{r.uniform(.6,2.1):.1f}" fill="#f3e6c6" opacity="{r.uniform(.4,.85):.2f}"/>'
    for _ in range(9):
        x,y,l=r.uniform(60,540),r.uniform(50,600),r.uniform(30,150);o+=f'<path d="M{x:.0f},{y:.0f} q{r.uniform(-5,5):.1f},{l/2:.0f} {r.uniform(-4,4):.1f},{l:.0f}" stroke="#f3e6c6" stroke-width="{r.uniform(.6,1.4):.1f}" fill="none" opacity=".5"/>'
    if riss:o+='<path d="M452,42 L476,68 L470,92 L512,126 L520,158 L558,180" fill="none" stroke="#f0e2c0" stroke-width="2.4" opacity=".85"/><path d="M453,43 L478,69 L472,93 L514,127 L522,159" fill="none" stroke="#1c110a" stroke-width="1" opacity=".5"/>'
    return o+'</g>'
def karton(sid):
    """Atelieraufnahme auf Fotokarton"""
    s=next(x for x in S.S if x["id"]==sid);t=S.TEAM[s["t"]];geheim=s["t"]=="schatten"
    o='<g clip-path="url(#ka)"><rect width="600" height="900" fill="#d9c49a"/><rect x="12" y="12" width="576" height="876" rx="13" fill="none" stroke="#a98d5c" stroke-width="2.5"/><rect x="18" y="18" width="564" height="864" rx="10" fill="none" stroke="#a98d5c" stroke-width="1"/>'+bild(sid,1)
    o+='<rect x="42" y="42" width="516" height="708" rx="5" fill="none" stroke="#4b3520" stroke-width="2"/>'+T(262,797,s["n"],35,D,x2='font-style="italic" font-weight="400"')+T(262,825,s["pos"]+", "+("ohne Eintrag" if geheim else t["name"].title()),16.5,"#5f4527",x2="")
    o+='<path d="M172,840 H352" stroke="#8a6c3e" stroke-width="1.5"/>'+T(262,862,"LICHTBILD-ATELIER BLENDE · KÖNIGSDRUCK",13,"#7a5c33",x2='letter-spacing="2"')
    o+='<g transform="translate(520,818) rotate(-14)" opacity=".5" fill="none" stroke="#5f3a24"><circle r="39" stroke-width="3.5"/><circle r="31" stroke-width="1.5"/></g><g transform="translate(520,818) rotate(-14)" opacity=".6">'+T(0,-7,"GEPRÜFT",9.5,"#5f3a24")+T(0,9,"Jahr 119",9.5,"#5f3a24",x2="")+'</g>'
    return svg(600,900,DEFS+o+'<path d="M0,846 L52,900 H0Z" fill="#c4ad7f"/><path d="M0,846 L52,900" stroke="#9b7f50" stroke-width="1.5"/><rect width="600" height="900" filter="url(#korn)" opacity=".22"/></g>')
def rand(x0,y0,x1,y1,sd=5):
    """Buettenrand: unregelmaessige Wellen, wie mit der Buettenschere geschnitten"""
    r=random.Random(sd);p=[]
    def seite(ax,ay,bx,by,nx,ny):
        l=math.dist((ax,ay),(bx,by));t=0;ph=0
        while t<l-7:
            s=r.uniform(8,15);tief=r.uniform(2.5,6.5)*(1 if ph%2 else -1);u=(t+s/2)/l
            p.append((ax+(bx-ax)*u+nx*tief,ay+(by-ay)*u+ny*tief));t+=s;ph+=1
    seite(x0,y0,x1,y0,0,-1);seite(x1,y0,x1,y1,1,0);seite(x1,y1,x0,y1,0,1);seite(x0,y1,x0,y0,-1,0)
    n=len(p);m=lambda a,b:((a[0]+b[0])/2,(a[1]+b[1])/2);s=m(p[-1],p[0]);d=f"M{s[0]:.1f},{s[1]:.1f}"
    for i in range(n):e=m(p[i],p[(i+1)%n]);d+=f" Q{p[i][0]:.1f},{p[i][1]:.1f} {e[0]:.1f},{e[1]:.1f}"
    return d+"Z"
def blatt(sid):
    k=rand(16,16,584,776);o=f'<path d="{k}" fill="#efe2c2"/><clipPath id="bl"><path d="{k}"/></clipPath><g clip-path="url(#bl)"><rect width="600" height="900" filter="url(#fleck)" opacity=".35"/>'+bild(sid)
    o+='<rect x="42" y="42" width="516" height="708" fill="none" stroke="#6b5232" stroke-width="1.2" opacity=".7"/><path d="M600,96 L500,10 H600Z" fill="#fff" opacity=".10"/><path d="M596,92 L504,14" stroke="#fbf1d8" stroke-width="2.6" opacity=".85"/><path d="M598,95 L506,17" stroke="#3a2617" stroke-width="1.1" opacity=".5"/>'
    return o+f'<path d="{k}" fill="none" stroke="#a88a56" stroke-width="13" opacity=".22"/><path d="{k}" fill="none" stroke="#7d6238" stroke-width="3" opacity=".35"/><rect width="600" height="900" filter="url(#korn)" opacity=".2"/></g>'
def buetten(sid):
    """Abzug mit Buettenrand, Hintergrund durchsichtig"""
    return svg(600,792,DEFS+blatt(sid))
def tisch(sid):
    """Derselbe Abzug auf einem Holztisch"""
    r=random.Random(8);holz='<rect width="760" height="960" fill="#3a2516"/>'
    for x in range(0,760,190):
        holz+=f'<rect x="{x}" width="188" height="960" fill="{r.choice(["#3f2918","#372314","#432c1a"])}"/><path d="M{x},0 V960" stroke="#1c110a" stroke-width="4"/>'
        for _ in range(15):a=x+r.uniform(8,180);holz+=f'<path d="M{a:.0f},0 q{r.uniform(-12,12):.0f},480 {r.uniform(-6,6):.0f},960" stroke="#24160c" stroke-width="{r.uniform(.8,2.4):.1f}" fill="none" opacity=".55"/>'
    return svg(760,960,DEFS+holz+'<g transform="translate(380,480) rotate(-3.5) translate(-300,-396)" filter="url(#sch)">'+blatt(sid)+'</g><rect width="760" height="960" fill="url(#vig)" opacity=".55"/>')
if __name__=="__main__":
    sid,art,ziel=sys.argv[1:4];open(ziel,"w").write(dict(karton=karton,buetten=buetten,tisch=tisch)[art](sid))
