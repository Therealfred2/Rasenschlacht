"""Gestaltete Fundstuecke: Bescheide, Briefe, Zeitung. Aufruf: python3 papiere.py zielordner
Schriften werden in Umrisse umgewandelt, dafuer braucht man fontTools und die unten genannten Schriften."""
import sys,os,math,random
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import karten as K, stars as S, stadtplan, trainer, stiche
from portraet import *
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
TX='/usr/share/texmf/fonts/opentype/public/';GF='/usr/share/fonts/truetype/google-fonts/'
DATEI=dict(typ=TX+'lm/lmmono10-regular.otf',typf=TX+'tex-gyre/texgyrecursor-bold.otf',buch=TX+'tex-gyre/texgyreschola-regular.otf',buchf=TX+'tex-gyre/texgyreschola-bold.otf',buchk=TX+'tex-gyre/texgyreschola-italic.otf',hand=TX+'tex-gyre/texgyrechorus-mediumitalic.otf',grob=GF+'ofl/comicrelief/ComicRelief-Regular.ttf',titel=TX+'tex-gyre/texgyrebonum-bold.otf',
 frak='/usr/share/fonts/truetype/freefont/FreeSerif.ttf',zeit=TX+'lm/lmroman10-regular.otf',zeitf=TX+'lm/lmroman10-bold.otf',zeitk=TX+'lm/lmroman10-italic.otf')
class Schrift:
    alle={};glyphen={}
    def __init__(s,k):
        f=TTFont(DATEI[k]);s.k=k;s.gs=f.getGlyphSet();s.cm=f.getBestCmap();s.u=f['head'].unitsPerEm
        if k=='frak':   # fette Fraktur aus dem mathematischen Zeichenvorrat; Umlautpunkte werden selbst gesetzt
            s.cm={**s.cm,**{65+i:s.cm[0x1D56C+i] for i in range(26)},**{97+i:s.cm[0x1D586+i] for i in range(26)}};s.cm.update({ord(a):s.cm[ord(b)] for a,b in zip('äöüÄÖÜ','aouAOU')})
    def b(s,t,g):return sum(s.gs[s.cm.get(ord(c),'.notdef')].width for c in t)*g/s.u
def sch(k):
    if k not in Schrift.alle:Schrift.alle[k]=Schrift(k)
    return Schrift.alle[k]
def tx(x,y,t,g,k="buch",f=INK,an="l",zit=0,sp_=0,d=0,seed=1):
    """Eine Zeile Text als Umrisse. zit = Zittern (Handschrift, Schreibmaschine), sp_ = Sperrung"""
    s=sch(k);r=random.Random(seed*7919+len(t));w=s.b(t,g)+sp_*(len(t)-1);x0=x-(w if an=="r" else w/2 if an=="m" else 0);o="";q=g/s.u
    for c in t:
        n=s.cm.get(ord(c),'.notdef')
        if c!=" ":
            i=f'{k}_{ord(c)}'
            if i not in Schrift.glyphen:
                p=SVGPathPen(s.gs,ntos=lambda v:f'{v:.0f}');s.gs[n].draw(TransformPen(p,(1,0,0,-1,0,0)));Schrift.glyphen[i]=p.getCommands()
            benutzt.add(i);dy=r.uniform(-zit,zit)*g;dr=r.uniform(-zit,zit)*60
            o+=f'<use href="#{i}" transform="translate({x0:.1f},{y+dy:.1f})'+(f' rotate({dr:.1f})' if zit else '')+f' scale({q:.5f})"/>'
        if k=='frak' and c in 'äöüÄÖÜ':
            m=x0+s.gs[n].width*q/2;h=y-g*(.60 if c.islower() else .80);e=g*.052
            o+=''.join(f'<path d="M{m+a*g*.095:.1f},{h-e:.1f} l{e:.1f},{e:.1f} l{-e:.1f},{e:.1f} l{-e:.1f},{-e:.1f}Z"/>' for a in(-1,1))
        x0+=s.gs[n].width*q+sp_
    return f'<g fill="{f}"'+(f' stroke="{f}" stroke-width="{.018*s.u:.0f}"' if k.startswith('zeit') else '')+(f' transform="rotate({d},{x},{y})"' if d else '')+f'>{o}</g>'
benutzt=set()
def absatz(x,y,w,t,g,k="buch",f=INK,ab=1.3,block=0,zit=0,seed=1,ein=0):
    s=sch(k);z=[[]];l=ein
    for wo in t.split():
        if z[-1] and l+s.b(" ".join(z[-1]+[wo]),g)>w:z.append([]);l=0
        z[-1].append(wo)
    o=""
    for i,a in enumerate(z):
        if block and i<len(z)-1 and len(a)>1 and (w-(ein if i==0 else 0)-s.b(' '.join(a),g))/(len(a)-1)<g*.55:
            e=ein if i==0 else 0;lu=(w-e-sum(s.b(b,g) for b in a))/(len(a)-1);xx=x+e
            for b in a:o+=tx(xx,y+i*g*ab,b,g,k,f,zit=zit,seed=seed+i);xx+=s.b(b,g)+lu
        else:o+=tx(x+(ein if i==0 else 0),y+i*g*ab," ".join(a),g,k,f,zit=zit,seed=seed+i)
    return o,y+len(z)*g*ab
_p=[0]
def papier(w,h,ton="#efe3c4",seed=1,rau=1.6,loch=()):
    """Papierbogen mit leicht unruhigem Rand und Alterung"""
    r=random.Random(seed);p=[];_p[0]+=1;i=_p[0]
    for ax,ay,bx,by in((0,0,w,0),(w,0,w,h),(w,h,0,h),(0,h,0,0)):
        n=int(math.dist((ax,ay),(bx,by))/26)
        p+=[(ax+(bx-ax)*t/n+r.uniform(-rau,rau),ay+(by-ay)*t/n+r.uniform(-rau,rau)) for t in range(n)]
    d="M"+" L".join(f"{a:.1f},{b:.1f}" for a,b in p)+"Z"
    return f'<clipPath id="pp{i}"><path d="{d}"/></clipPath><path d="{d}" fill="{ton}"/><g clip-path="url(#pp{i})"><rect width="{w}" height="{h}" filter="url(#alt)" opacity=".3"/><path d="{d}" fill="none" stroke="#8a6532" stroke-width="16" opacity=".16"/></g><path d="{d}" fill="none" stroke="#6b4a24" stroke-width="1.6" opacity=".6"/>'
FILTER='<filter id="alt" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".011 .015" numOctaves="4" seed="5"/><feColorMatrix type="matrix" values="0 0 0 0 .52 0 0 0 0 .35 0 0 0 0 .13 0 1.5 0 0 -.62"/></filter><filter id="wurf" x="-10%" y="-10%" width="125%" height="125%"><feDropShadow dx="4" dy="7" stdDeviation="6" flood-color="#000" flood-opacity=".42"/></filter><filter id="stf" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -4 2.9" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>'
def lege(o,x,y,d=0,s=1):return f'<g transform="translate({x},{y}) rotate({d}) scale({s})" filter="url(#wurf)">{o}</g>'
def stempel(x,y,t,u="",f="#a3281c",d=-12,g=34):
    w=sch("typf").b(t,g)+44;h=g*1.5+(18 if u else 0);return f'<g transform="translate({x},{y}) rotate({d})" filter="url(#stf)"><rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" rx="6" fill="none" stroke="{f}" stroke-width="5"/><rect x="{-w/2+8}" y="{-h/2+8}" width="{w-16}" height="{h-16}" rx="3" fill="none" stroke="{f}" stroke-width="1.8"/>'+tx(0,g*.34-(9 if u else 0),t,g,"typf",f,"m")+(tx(0,h/2-16,u,13,"typf",f,"m") if u else "")+'</g>'
def krone(x,y,s=1,f=INK):return f'<g transform="translate({x},{y}) scale({s})"><path d="M-24,14 L-30,-16 L-13,-2 L0,-24 L13,-2 L30,-16 L24,14Z M-24,19 H24 V25 H-24Z" fill="{f}"/></g>'
def automat(x,y):return L(f'M{x},{y} q9,-30 21,-6 t19,-5 t20,2 q12,-24 19,0 t25,-7 q17,12 36,-2',3.2,"#22386e")+tx(x+62,y+24,"(Unterschriftsautomat)",12,"buchk",TI_,"m")
TI_="#4a3524"
def druckfilter(i,w,h,verz=1.2,korn=4.15,matt=.0,saat=11):
    """Ungleichmaessige Druckerschwaerze: verz = ausgefranste Kanten, korn kleiner = mehr Fehlstellen, matt kleiner = mehr blasse Zonen"""
    b=f'x="0" y="0" width="{w}" height="{h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"'
    return f'<filter id="{i}" {b}><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="{saat}" result="u"/><feDisplacementMap in="SourceGraphic" in2="u" scale="{verz}" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="{saat+1}" result="k"/><feColorMatrix in="k" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5 {korn}" result="l"/><feComposite in="d" in2="l" operator="in" result="e"/><feTurbulence type="fractalNoise" baseFrequency=".007 .012" numOctaves="3" seed="{saat+2}" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.4 0 0 {matt}" result="m"/><feComposite in="e" in2="m" operator="in" result="f"/><feColorMatrix in="e" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .7 0" result="z"/><feMerge><feMergeNode in="z"/><feMergeNode in="f"/></feMerge></filter>'
def bogen_alt(tinte,w,h,ton,seed,verz=1.2,korn=4.15,matt=.0,quer=(),hoch=(),rand=1,flecken=70,dazu="",rau=1.6):
    """Bedrucktes Blatt mit Altersspuren: Falten, Wasserraender, dunkler Rand, Stockflecken"""
    o=papier(w,h,ton,seed,rau);i=_p[0];r=random.Random(seed)
    o+='<defs>'+druckfilter(f"dr{i}",w,h,verz,korn,matt,seed)+f'<filter id="nr{i}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="{seed}"/><feDisplacementMap in="SourceGraphic" scale="34"/><feGaussianBlur stdDeviation="1.1"/></filter></defs><g clip-path="url(#pp{i})"><g filter="url(#dr{i})">{tinte}</g>'
    if rand:
        for d in(f'M{w*.72:.0f},-20 Q{w*.8:.0f},{h*.12:.0f} {w+20},{h*.16:.0f} V-20Z',f'M-20,{h*.8:.0f} Q{w*.12:.0f},{h*.83:.0f} {w*.2:.0f},{h+20} H-20Z'):o+=f'<path d="{d}" fill="#8a6230" fill-opacity=".15" stroke="#7a5526" stroke-width="6" stroke-opacity=".26" filter="url(#nr{i})"/>'
    fa=[(f'M0,{h*q:.0f} Q{w*.4:.0f},{h*q-3:.0f} {w},{h*q+1:.0f}',0,2.5) for q in quer]+[(f'M{w*q:.0f},0 Q{w*q+3:.0f},{h*.4:.0f} {w*q-1:.0f},{h}',2.5,0) for q in hoch]
    o+=''.join(f'<path d="{d}" stroke="#fff4d6" stroke-width="2.6" fill="none" opacity=".55"/><path d="{d}" stroke="#4a3214" stroke-width="1.8" fill="none" opacity=".34" transform="translate({a},{b})"/>' for d,a,b in fa)
    o+=''.join(C(r.uniform(6,w-6),r.uniform(6,h-6),r.uniform(.6,2.4),"#4a3018").replace("/>",f' opacity="{r.uniform(.18,.5):.2f}"/>') for _ in range(flecken))
    return o+dazu+'</g>'
def bescheid(w,h,amt,az,datum,an,betreff,text,fuss,seed=1,ton="#efe3c4",extra="",unter=1):
    o=krone(w/2,46,.95)+tx(w/2,96,amt,23,"titel",INK,"m",sp_=1.5)+tx(w/2,119,"Hauptstadt Königsdruck · Schalter 313",14,"buchk",TI_,"m")+L(f'M50,134 H{w-50}',3)+L(f'M50,140 H{w-50}',1)
    o+=''.join(R(50+i*(w-100)/3,154,(w-100)/3,46,"none",0)+f'<rect x="{50+i*(w-100)/3}" y="154" width="{(w-100)/3}" height="46" fill="none" stroke="{INK}" stroke-width="1.6"/>'+tx(58+i*(w-100)/3,168,a,10.5,"buch",TI_)+tx(58+i*(w-100)/3,190,b,16.5,"typ",INK,zit=.02,seed=i+seed) for i,(a,b) in enumerate((("Aktenzeichen",az),("Datum",datum),("Zuständig","niemand"))))
    a,y=absatz(50,238,w-100,an,18,"typ",zit=.018,seed=seed);o+=a;o+=tx(50,y+18,"Betr.: "+betreff,18,"typf",zit=.015)+L(f'M50,{y+26} H{50+sch("typf").b("Betr.: "+betreff,18):.0f}',1.8)
    a,y=absatz(50,y+66,w-100,text,20,"typ",ab=1.5,zit=.02,seed=seed+3);o+=a
    if unter:o+=tx(50,y+34,"Im Auftrag des Königs",16,"buchk",TI_)+automat(62,y+82)
    a,_=absatz(50,h-44,w-100,fuss,12.5,"buchk",TI_);o+=L(f'M50,{h-64} H{w-50}',1)+a;return bogen_alt(o,w,h,ton,seed,.9,4.3,.12,quer=(1/3,2/3),flecken=34,rand=seed%2)+extra
def lochung(h):return ''.join(f'<circle cx="22" cy="{y}" r="8" fill="#2a211b" opacity=".75"/>' for y in(h*.4,h*.6))

# ---------- Dokumente ----------
def waisenhaus():
    a=bescheid(640,720,"AMT FÜR ZUTEILUNG","Z 40/118","Jahr 118","An das Waisenhaus, Hammerfeld","Antrag auf Kohle","Ihr Antrag auf Kohle wurde abgelehnt. Der Verbrauch des Vorjahres betrug null. Ein Bedarf ist somit nicht erkennbar.","Dieses Schreiben wurde maschinell erstellt und ist auch ohne Anteilnahme gültig.",3,extra=stempel(470,560,"ABGELEHNT","GEPRÜFT · KEIN BEDARF"))
    b=bescheid(640,720,"AMT FÜR ZUTEILUNG","Z 40/119","Jahr 119","An das Waisenhaus, Hammerfeld","Verheizte Stühle","Uns liegt eine Meldung vor, wonach in Ihrem Haus Stühle verheizt wurden. Der Heizwert von vierzehn Stühlen wird auf Ihre Zuteilung angerechnet.","Dieses Schreiben wurde maschinell erstellt und ist auch ohne Anteilnahme gültig.",9,"#f3e9cf",extra=stempel(474,570,"ANGERECHNET","14 STÜHLE","#22386e",-7,28))
    st=''.join(f'<g transform="translate({x},{y}) scale(.62)">'+L('M0,0 V-52 H30 M0,-24 H30 V0 M0,-52 V-60 M30,-24 V-52',5,"#3b3a55")+(L('M-8,6 L40,-66 M40,6 L-8,-66',4,"#a3281c") if i<9 else "")+'</g>' for i,(x,y) in enumerate([(70+j%7*50,60+j//7*62) for j in range(14)]))
    c=papier(430,170,"#e9dcb6",14)+st+tx(20,158,"noch fünf",17,"grob","#3b3a55",zit=.05)
    return 1400,1040,lege(a,50,70,-3)+lege(b,720,110,2.5)+lege(c,470,820,-4)
def okafor():
    a=bescheid(660,760,"AMT FÜR VERBLEIB","V 57318/100","Jahr 101","An den Schüler E. Okafor, Hammerfeld","Rückkehr der Mutter","Ihre Frage, wann Ihre Mutter nach Hause kommt, wurde an die zuständige Stelle weitergeleitet. Der Status lautet unverändert: Zustellung verspätet. Bitte sehen Sie von weiteren Zeichnungen ab.","Rückfragen beschleunigen die Bearbeitung nicht.",4,extra=stempel(396,474,"UNVERÄNDERT","STATUS","#22386e",-8,26))
    w=lambda d,b,c:f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{b}" stroke-linecap="round" stroke-linejoin="round" opacity=".82" filter="url(#stf)"/>'
    z=papier(500,430,"#f7f1de",21)
    z+=w('M16,372 Q120,356 250,366 T486,362',9,"#5f8a3a")+w('M20,384 q60,-14 120,0 t120,0 t120,-2 t100,0',8,"#6b9f45")
    z+=w('M420,66 m-32,0 a32,32 0 1 0 64,0 a32,32 0 1 0 -64,0 M420,18 V4 M468,66 H484 M372,66 H356 M454,32 l14,-14 M386,32 l-14,-14 M454,100 l12,12',7,"#e0a020")
    z+=w('M40,368 V250 H150 V368 M30,254 L95,190 L160,254 M80,368 V316 H112 V368 M54,274 h22 v22 h-22Z',7,"#b23c1c")+w('M130,206 V176 h16 v44 M140,164 q14,-14 4,-28 t10,-26',6,"#6b6b68")
    z+=w('M290,190 m-24,0 a24,25 0 1 0 48,0 a24,25 0 1 0 -48,0 M268,176 q22,-24 46,0 M262,190 q-8,24 2,38 M318,190 q8,24 -2,38',7,"#3a2618")+w('M281,186 v3 M299,186 v3 M279,200 q11,12 22,0',5,"#3a2618")
    z+=w('M290,216 V300 M290,222 L262,300 H318Z M276,300 L264,364 M304,300 L322,362 M290,240 L246,262 M290,240 L332,254',8,"#a3281c")+w('M326,252 h54 v36 h-54Z M326,252 l27,18 l27,-18 M300,226 L340,252',7,"#8b4a22")
    z+=w('M186,320 m-13,0 a13,14 0 1 0 26,0 a13,14 0 1 0 -26,0 M186,334 V356 M186,340 L214,322 M186,340 L168,350 M186,356 l-9,12 M186,356 l9,12',6,"#22386e")
    z+=tx(262,150,"MAMA",30,"grob","#a3281c",zit=.07)+tx(156,300,"ich",22,"grob","#22386e",zit=.07)+tx(22,418,"bitte nicht mehr verspätet",22,"grob","#3a2618",zit=.05)
    z+=stempel(118,60,"ZU DEN AKTEN","",d=-9,g=20)
    kl=f'<g transform="translate(560,470) rotate(8)">'+L('M0,60 V8 q0,-16 14,-16 t14,16 V74 q0,10 -9,10 t-9,-10 V20',7,"#5d6163")+L('M0,60 V8 q0,-16 14,-16 t14,16 V74 q0,10 -9,10 t-9,-10 V20',3,"#cfd4d6")+'</g>'
    return 1100,1060,lege(a,60,50,-3)+lege(z,540,560,5)+kl
def klamm():
    a=bescheid(620,640,"AMT FÜR ROHRE","R 7/11","Jahr 110","An Frau H. Klamm, Ventilwärterin","Ihre elfte Meldung","Ihre elfte Meldung zum Riss an Rohr 7 ist eingegangen. Wir weisen darauf hin, dass ab der zwölften Meldung eine Gebühr anfällt.","Meldungen werden gesammelt und nach Dringlichkeit gestapelt.",5,extra=stempel(456,526,"EINGEGANGEN","","#22386e",-9,24)+tx(38,30,"11.",30,"hand","#a3281c",d=-8))
    x=[("1 Rohr Nr. 7, gebraucht","211,–"),("1 Arbeitsplatz, entfallen","84,–"),("1 zwölfte Meldung, nicht erfolgt","5,–"),("1 Gebühr für diese Rechnung","2,–")]
    r="".join(tx(56,448+i*34,p,17,"typ",zit=.018,seed=i)+tx(584,448+i*34,q,17,"typ",an="r",zit=.018,seed=i)+L(f'M50,{456+i*34} H590',1,INK,.5) for i,(p,q) in enumerate(x))+L('M50,592 H590',3)+tx(56,622,"Zu zahlen",19,"typf")+tx(584,622,"302,–",19,"typf",an="r")
    b=bescheid(640,760,"AMT FÜR ROHRE","R 7/12","vier Wochen später","An Frau H. Klamm","Schaden durch Explosion","Durch die Explosion an Rohr 7 ist Ihr Arbeitsplatz entfallen. Für die nicht erfolgte zwölfte Meldung wird Ihnen der Schaden in Rechnung gestellt.","Zahlbar sofort. Einspruch ist mit der zwölften Meldung einzureichen.",12,"#eadbb2",unter=0,extra=r+stempel(330,676,"OFFEN","",d=-6,g=30))
    br=""
    q=random.Random(6)
    for cx,cy,rr in((640,0,120),(0,760,96),(640,430,40)):
        for f,k,op in(("#5a3414",1.32,.35),("#2c1808",1.12,.75),("#120a05",1.0,1)):
            pt=" ".join(f"{cx+rr*k*(1+q.uniform(-.10,.10))*math.cos(i*math.pi/11):.0f},{cy+rr*k*(1+q.uniform(-.10,.10))*math.sin(i*math.pi/11):.0f}" for i in range(22));br+=f'<polygon points="{pt}" fill="{f}" opacity="{op}"/>'
    b=b+f'<clipPath id="kb"><rect width="640" height="760"/></clipPath><g clip-path="url(#kb)">{br}</g>'
    return 1400,920,lege(a,50,80,-3.5)+lege(b,710,60,2.5)
def wasser():
    w,h=760,1060;o=f'<rect x="26" y="26" width="{w-52}" height="{h-52}" fill="none" stroke="{INK}" stroke-width="7"/><rect x="40" y="40" width="{w-80}" height="{h-80}" fill="none" stroke="{INK}" stroke-width="2"/>'
    o+=krone(w/2,86,1.1)+tx(w/2,146,"BEKANNTMACHUNG",50,"titel",INK,"m",sp_=2)+tx(w/2,180,"An alle Haushalte in Eisenwall",23,"buchk",INK,"m")+L(f'M70,200 H{w-70}',4)
    o+=tx(w/2,262,"Das Wasser ist heute",36,"buchf",INK,"m")+tx(w/2,346,"VIOLETT",92,"titel","#6b2a96","m",sp_=4)
    o+=tx(w/2,402,"Es besteht kein Anlass zur Sorge.",30,"buchf",INK,"m")+tx(w/2,446,"Bitte kochen Sie es ab, bis es blau ist.",27,"buch",INK,"m")
    fa=[("Violett","#7b35b0","heute"),("Grün","#8fae2c","2 Minuten"),("Orange","#d0703a","5 Minuten"),("Braun","#8a5a34","umrühren"),("Blau","#5f9ec0","trinkbar")]
    for i,(n,f,t) in enumerate(fa):
        x=84+i*122;o+=Y(f'M{x},500 H{x+92} L{x+80},632 Q{x+46},646 {x+12},632Z',"#fbf5e2",[(f'{x-8},530 {x+100},530 {x+100},660 {x-8},660',f)],w=4)+L(f'M{x+92},520 q30,4 24,40 q-4,34 -34,40',5)+tx(x+46,676,n,21,"buchf",INK,"m")+tx(x+46,700,t,17,"buchk",TI_,"m")
        if i<4:o+=L(f'M{x+101},664 h14 m-6,-6 l6,6 l-6,6',3)
    a,y=absatz(84,752,w-168,"Kinder, Kranke und Haustiere trinken bitte zuletzt. Bleibt das Wasser violett, liegt es am Topf. Neue Töpfe sind zu beantragen.",22,"buch",ab=1.4,block=1);o+=a
    o+=tx(84,y+30,"Das Amt für Wasser",22,"buchf")+automat(w-280,y+34)
    o+=''.join(f'<rect x="{44+i*84}" y="{h-150}" width="84" height="{110 if i not in(1,4) else 24}" fill="none" stroke="{INK}" stroke-width="2" stroke-dasharray="7 5"/>'+(("" if i in(1,4) else f'<g transform="translate({94+i*84},{h-52}) rotate(-90)">'+tx(0,-12,"Beschwerden:",13,"buch")+tx(0,8,"Schalter 313",15,"buchf")+'</g>')) for i in range(8))
    nz=tx(196,488,"und wenn es grün bleibt??",22,"grob","#22386e",d=-3,zit=.05)
    r=random.Random(21)
    # Regen: das Violett laeuft aus, Rost laeuft vom Nagel, Russ von oben
    lauf=''.join(f'<path d="M{x:.0f},{y0} q{r.uniform(-3,3):.1f},{n*.5:.0f} {r.uniform(-4,4):.1f},{n:.0f}" stroke="#6b2a96" stroke-width="{b:.1f}" stroke-linecap="round" fill="none" opacity="{q:.2f}" filter="url(#lf)"/>' for x,y0,n,b,q in((r.uniform(178,584),r.randint(334,346),r.uniform(30,330)*r.random()+26,r.uniform(2,6.5),r.uniform(.22,.55)) for _ in range(44)))
    lauf+=''.join(f'<path d="M{x+a},{y} q3,{n/2} {b},{n}" stroke="#8a4a1c" stroke-width="{q}" stroke-linecap="round" fill="none" opacity=".34" filter="url(#lf)"/>' for x,y in((w/2,20),(30,h-22)) for a,b,n,q in((-3,-2,120,6),(3,3,74,4)))
    lauf+=''.join(f'<path d="M{r.uniform(0,w):.0f},-6 v{r.uniform(120,h):.0f}" stroke="#3b3026" stroke-width="{r.uniform(4,20):.0f}" opacity="{r.uniform(.03,.085):.3f}" filter="url(#lf)"/>' for _ in range(26))+f'<rect width="{w}" height="{h}" fill="url(#bl)"/>'
    blatt=bogen_alt(o+nz,w,h,"#e6d7b0",8,1.9,3.95,-.12,quer=(.5,),hoch=(.5,),flecken=150,dazu=lauf,rau=3.2)
    zahn=lambda p:"M"+" L".join(f"{x:.0f},{y:.0f}" for x,y in p)+"Z"
    # Mauer dahinter; Abrisszettel und eine Ecke fehlen, dort sieht man die Ziegel
    zi=lambda x0,y0,b,hh:''.join(f'<rect x="{x}" y="{y}" width="86" height="34" rx="3" fill="{r.choice(["#6a3b2c","#74432f","#5d3427","#6f3f30","#573026"])}"/>' for j,y in enumerate(range(y0,y0+hh,40)) for x in range(x0-(j%2)*46,x0+b,92))
    grund=f'<rect width="900" height="1180" fill="#3a2a22"/>'+zi(0,3,900,1180)+f'<rect width="900" height="1180" filter="url(#alt)" opacity=".8"/>'
    rest=''.join(f'<path d="M{x},{y} l{a},{b} l{c_},{d} l{e},{f}Z" fill="#cdbb8e" opacity=".8"/>' for x,y,a,b,c_,d,e,f in((20,60,60,-14,14,70,-50,18),(836,300,44,10,-6,90,-34,-20),(20,900,40,20,-10,60,-36,4)))
    loch=''.join(zahn([(44+i*84+r.uniform(-1,1),h-148+22),(86+i*84,h-148+27),(126+i*84,h-148+21),(127+i*84,h+9),(44+i*84,h+9)]) for i in(1,4))+zahn([(w-88,h+9),(w-74,h-40),(w-52,h-62),(w-40,h-96),(w-14,h-118),(w+9,h-150),(w+9,h+9)])
    ra=''.join(f'<path d="{d}" fill="none" stroke="#fbf1d6" stroke-width="5"/>' for d in(loch,))
    maske=f'<mask id="ab" maskUnits="userSpaceOnUse" x="-20" y="-20" width="{w+40}" height="{h+40}"><rect x="-20" y="-20" width="{w+40}" height="{h+40}" fill="#fff"/><path d="{loch}" fill="#000"/></mask>'
    df=f'<defs>{maske}<clipPath id="in"><rect x="0" y="0" width="{w-1}" height="{h-1}"/></clipPath><filter id="lf" x="-200%" y="-10%" width="500%" height="120%"><feGaussianBlur stdDeviation="1.4"/></filter><linearGradient id="bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6dc" stop-opacity=".34"/><stop offset=".45" stop-color="#fff6dc" stop-opacity="0"/><stop offset="1" stop-color="#4a3214" stop-opacity=".22"/></linearGradient></defs>'
    return 900,1180,df+grund+rest+lege(f'<g mask="url(#ab)">{blatt}<g clip-path="url(#in)">{ra}</g></g>'+C(w/2,18,8,"#4a4038",1)+C(30,h-24,7,"#4a4038",1),70,56,-1.2)
def rohrpost():
    b=papier(620,640,"#efe6cf",31)
    b+=''.join(L(f'M40,{96+i*46} H580',1,"#8fa7c0",.55) for i in range(12))
    z=["Liebe Ann,","am Samstag spielen wir gegen die Vögel. Setz dich mit dem Kleinen auf die Seite mit der Uhr. Ich werde nach dem ersten Tackle so tun, als müsste ich mir den Schuh binden.","Dann schaue ich zu euch."];y=90
    for i,t in enumerate(z):a,y2=absatz(56,y,510,t,31,"hand","#2a2a4a",ab=46/31,zit=.012,seed=i+2);b+=a;y=y2
    b+=tx(400,y+40,"dein W.",34,"hand","#2a2a4a",zit=.012)+L('M0,214 H620 M0,428 H620',2,"#8a6532",.35)+stempel(150,588,"GELESEN","","#a3281c",-6,18)
    k=papier(600,340,"#e6d5a8",33)+L('M8,8 L300,196 L592,8',3,"#8a6532",.8)
    k+=tx(206,236,"An Frau Ann Weber",30,"hand","#2a2a4a",zit=.012)+tx(206,272,"vor der Mauer, dritte Tür",26,"hand","#2a2a4a",zit=.012)
    k+=Y('M300,150 m-34,0 q0,-36 36,-34 q38,-2 34,36 q2,34 -36,34 q-36,0 -34,-36Z',"#9e2b20",[('304,100 360,100 360,200 304,200',"#7a1f16")],w=3)+''.join(L(f'M{300+a},150 l{b1},{c1}',2.4,"#5f1710") for a,b1,c1 in((-30,18,-6),(-12,8,9),(-4,14,-12),(10,18,8)))
    k+=f'<g fill="#8b4a22" opacity=".28"><path d="M250,120 q50,-34 104,6 q26,40 -10,70 q-60,30 -100,-8 q-26,-40 6,-68Z"/></g>'
    a,_=absatz(28,44,180,"Seite mit der Uhr ist ausverkauft. Zwei Karten liegen bei.",17,"buchk","#1b5a4a",ab=1.25);k+=a+tx(28,322,"Kommafehler korrigiert.",16,"buchk","#1b5a4a")
    def karte(n,d):return X('0,0 250,0 250,112 0,112',"#e3b85c",r=3,w=3)+f'<path d="M190,0 V112" stroke="{INK}" stroke-width="2" stroke-dasharray="5 5"/>'+tx(95,30,"GEFÄNGNISHOF",17,"titel",INK,"m")+tx(95,54,"Die Mauer – Sturmvögel",13.5,"buch",INK,"m")+tx(95,76,"Seite mit der Uhr",14.5,"buchf",INK,"m")+tx(95,98,"Dienstliche Veranstaltung",10.5,"buchk",INK,"m")+tx(220,48,"Platz",12,"buch",INK,"m")+tx(220,78,n,28,"titel","#a3281c","m")
    r='<g transform="translate(792,120) rotate(18)">'+X('-60,-30 60,-30 60,330 -60,330',"#c9ced1",[('10,-40 80,-40 80,340 10,340',"#969c9f")],12,w=5)+X('-70,-54 70,-54 70,-8 -70,-8',BR,[('10,-60 90,-60 90,0 10,0',BRD)],8,w=5)+X('-70,306 70,306 70,352 -70,352',BR,[('10,300 90,300 90,360 10,360',BRD)],8,w=5)+L('M-36,10 V290',9,"#fff",.55)+R(-30,110,66,84,"#f3ead2",0,4)+tx(3,148,"EISEN-",12,"typf",INK,"m")+tx(3,164,"WALL",12,"typf",INK,"m")+tx(3,184,"→ 3",15,"typf","#a3281c","m")+'</g>'
    return 1100,1080,r+lege(b,50,50,-3)+lege(karte("84",0),720,560,-14)+lege(karte("85",0),760,630,6)+lege(k,430,700,3)
def kueche():
    kopf=lambda:tx(30,44,"SCHLOSSKÜCHE",20,"titel",sp_=2)+tx(470,44,"an: Einkauf",17,"buchk",TI_,"r")+L('M30,56 H470',2)
    a=papier(500,440,"#f3ead0",41)+kopf();t,y=absatz(34,104,432,"Bitte wieder Kirschen, falls es irgendwo noch welche gibt. Der Teller kam gestern zurück wie immer, aber ich hatte das Gefühl, er stand ein wenig anders.",27,"hand","#3a2618",ab=1.4,zit=.01);a+=t+tx(340,y+22,"Pankraz",34,"hand","#3a2618",d=-4)
    ki=lambda x,y:C(x,y,13,"#a3182a",1).replace('stroke-width="7"','stroke-width="3"')+L(f'M{x},{y-12} q6,-30 26,-44',3,"#4f6b2c")+L(f'M{x-5},{y-5} q3,-4 7,-4',3,"#fff",.8)
    a+=ki(70,400)+ki(96,410)+E(420,150,30,24,"#a3182a").replace("/>",' opacity=".16"/>')+E(452,176,8,7,"#a3182a").replace("/>",' opacity=".22"/>')
    b=papier(500,280,"#efe4c4",47)+kopf()+tx(34,116,"Kirschen nicht mehr nötig.",30,"hand","#3a2618",zit=.01)+tx(34,160,"Es war die Katze.",30,"hand","#3a2618",zit=.01)
    pf=lambda x,y,d,o=.55:f'<g transform="translate({x},{y}) rotate({d})" fill="#4a3524" opacity="{o}"><path d="M0,4 q-15,0 -15,12 q2,10 15,7 q13,3 15,-7 q0,-12 -15,-12Z"/><ellipse cx="-15" cy="-3" rx="5" ry="7"/><ellipse cx="-5" cy="-10" rx="5" ry="7.5"/><ellipse cx="6" cy="-10" rx="5" ry="7.5"/><ellipse cx="16" cy="-3" rx="5" ry="7"/></g>'
    b+=pf(300,232,70)+pf(352,206,74)+pf(404,234,68)+pf(456,204,72,.4)
    te='<g transform="translate(220,640)">'+E(0,0,186,186,"#fbf8ee",0,1)+E(0,0,132,132,"#f1ecdc",0,0)+f'<circle r="132" fill="none" stroke="{INK}" stroke-width="3"/><circle r="172" fill="none" stroke="#1f3a7a" stroke-width="6"/><circle r="162" fill="none" stroke="{BR}" stroke-width="3"/>'+krone(0,0,1.5,"#1f3a7a")+'</g>'+''.join(pf(x,y,d,.6) for x,y,d in((300,748,-150),(330,690,-160)))
    return 1100,900,lege(te,20,-190)+lege(a,510,40,3)+lege(b,470,560,-4)
# ---------- Zeitung ----------
# Im Text markiert | eine erlaubte Trennstelle
def zeilen(t,w,g,k,ein=0):
    """Bricht mit Silbentrennung um, gibt Listen von Woertern zurueck"""
    s=sch(k);z=[[]];l=ein;le=s.b(" ",g)*.8
    for wo in t.split():
        rest=wo
        while True:
            voll=rest.replace("|","");b=s.b(voll,g)
            if l+(le if z[-1] else 0)+b<=w:z[-1].append(voll);l+=(le if len(z[-1])>1 else 0)+b;break
            te=rest.split("|");ok=0
            for i in range(len(te)-1,0,-1):
                v="".join(te[:i]);v+="" if v.endswith("-") else "-"
                if l+(le if z[-1] else 0)+s.b(v,g)<=w:z[-1].append(v);rest="|".join(te[i:]);ok=1;break
            z.append([]);l=0
            if not ok and len(z)>400:raise ValueError(wo)
    return z
def fluss(x,y0,y1,w,teile,g=15.6):
    """Fuellt eine Spalte genau von y0 bis y1: erst Durchschuss, dann Abstaende"""
    def hoehe(ab):
        h=0
        for a in teile:
            if a[0]=="kopf":h+=len(a[1])*a[2]*1.0+4
            elif a[0]=="unter":h+=g+3
            elif a[0]=="text":h+=len(zeilen(a[1],w,a[2] if len(a)>2 else g,"zeit",g))*(a[2] if len(a)>2 else g)*ab
            elif a[0]=="bild":h+=a[1]
            elif a[0]=="linie":h+=15
        return h
    ab=1.08
    while ab<1.30 and hoehe(ab+.005)<y1-y0:ab+=.005
    rest=y1-y0-hoehe(ab);n=max(1,sum(a[0] in("bild","linie") for a in teile)*2);lu=rest/n;o="";y=y0
    if rest<-2 or lu>16:print("  Spalte bei",x,"Rest",round(rest),"je Luecke",round(lu,1))
    for a in teile:
        if a[0]=="kopf":
            for t in a[1]:o+=tx(x+w/2,y+a[2]*.80,t,a[2],"frak",INK,"m");y+=a[2]
            y+=4
        elif a[0]=="unter":o+=tx(x+w/2,y+g*.8,a[1],g,"zeitk",INK,"m");y+=g+3
        elif a[0]=="text":
            q=a[2] if len(a)>2 else g;z=zeilen(a[1],w,q,"zeit",q);s=sch("zeit")
            for i,l in enumerate(z):
                e=q if i==0 else 0;yy=y+q*.82
                if i<len(z)-1 and len(l)>1:
                    f=(w-e-sum(s.b(b,q) for b in l))/(len(l)-1);xx=x+e
                    for b in l:o+=tx(xx,yy,b,q,"zeit",zit=.006,seed=int(y)+i);xx+=s.b(b,q)+f
                else:o+=tx(x+e,yy," ".join(l),q,"zeit",zit=.006,seed=int(y)+i)
                y+=q*ab
        elif a[0]=="bild":y+=lu;o+=f'<g transform="translate({x},{y:.1f})">{a[2]}</g>';y+=a[1]+lu
        elif a[0]=="linie":y+=lu;o+=L(f'M{x+w*.3},{y+6:.1f} H{x+w*.7}',1.8)+f'<path d="M{x+w/2-6},{y+6:.1f} l6,-5 l6,5 l-6,5Z" fill="{INK}"/>';y+=15+lu
    return o
PRESSE='''<filter id="presse" x="0" y="0" width="1200" height="1640" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="11" result="welle"/><feDisplacementMap in="SourceGraphic" in2="welle" scale="1.5" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="7" result="k"/><feColorMatrix in="k" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5 4.05" result="korn"/><feComposite in="d" in2="korn" operator="in" result="e"/>
<feTurbulence type="fractalNoise" baseFrequency=".0065 .011" numOctaves="3" seed="23" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.4 0 0 -.16" result="matt"/><feComposite in="e" in2="matt" operator="in" result="f1"/>
<feColorMatrix in="e" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .68 0" result="grund"/><feMerge><feMergeNode in="grund"/><feMergeNode in="f1"/></feMerge></filter>
<filter id="durch" x="0" y="0" width="1200" height="1640" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="1.5"/></filter>
<filter id="nass" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="34"/><feGaussianBlur stdDeviation="1.1"/></filter>'''
def anzeiger():
    w,h=1200,1640;blatt=papier(w,h,"#dfcb9c",51,2.6);o=""
    strich=lambda x1,y1,x2,y2,b=1.6:L(f'M{x1},{y1} L{x2},{y2}',b)
    ohne=lambda t:stadtplan.druck(t).replace(stadtplan.MUSTER,"")
    o+=tx(46,48,"Preis: 3 Pfennig",16,"zeit")+tx(1154,48,"Jahr 119 · Nr. 313",16,"zeit",an="r")+tx(600,48,"Geprüft und für wahr befunden",16,"zeitk",INK,"m")+strich(46,60,1154,60,2)
    o+=tx(600,145,"Königsdrucker Anzeiger",108,"frak",INK,"m")+krone(600,174,.7)+strich(46,194,566,194,2)+strich(634,194,1154,194,2)+strich(46,204,1154,204,5)
    o+=tx(600,268,"Rammböcke versuchen Pass",82,"frak",INK,"m")+tx(600,300,"Drei Verteidiger müssen sich setzen · Feldprüfer messen nach · Werk stand elf Sekunden still",21,"zeitk",INK,"m")+strich(46,314,1154,314)
    o+=f'<svg x="330" y="330" width="824" height="452" viewBox="0 0 824 452">{stiche.giesshalle()}</svg><rect x="330" y="330" width="824" height="452" fill="none" stroke="{INK}" stroke-width="4"/>'+tx(742,417.5,"HAMMERKESSEL",12,"typf",INK,"m")+tx(742,803,"Die Alte Gießhalle beim ersten Pass seit Jahren. Stich: Anzeiger",15.5,"zeitk",INK,"m")
    o+=fluss(46,330,808,264,[("kopf",["Sport"],37),("text","Die Rammböcke liefen gestern ein|und|vierzig Mal durch die Mitte. Beim zwei|und|vierzig|sten Mal warfen sie. Der Ball wurde nicht gefan|gen, aber drei Ver|tei|diger mussten sich setzen."),("text","Quarter|back Zimmer|mann erklärte, er habe den Ball los|wer|den wollen und wie üblich laut ge|warnt. Das Pub|li|kum legte die Löffel nieder, um besser sehen zu können. Die Feld|prüfer maßen die Flug|bahn nach. Sie war in Ord|nung."),("linie",),("kopf",["Trainerin gelassen"],28),("text","Mutter Grobe sprach nach der Partie von einem Ver|sehen. „Seite eins“, sagte sie, „und beim nächs|ten Mal wieder Seite eins.“ Eine Wieder|holung des Passes sei nicht ge|plant. Den Ball hat das Werks|museum ange|for|dert.")])
    o+=strich(320,330,320,808)+strich(46,820,1154,820,4)
    X4=[(46,262),(332,260),(616,260),(900,254)];o+=''.join(strich(x,832,x,1352) for x in(320,604,888))
    sonne=stiche.sonne(262)+tx(131,148,"So sah sie ungefähr aus.",14.5,"zeitk",INK,"m")
    o+=fluss(46,836,1352,262,[("kopf",["Sonne gesichtet"],33),("unter","Lokales"),("text","Gestern um 12:07 war im Hohen|anker vier Minu|ten lang die Sonne zu sehen. Sieb|zehn Per|so|nen melde|ten sie als Brand."),("bild",154,sonne),("text","Die Feuer|wehr rückte aus, traf jedoch zu spät ein. An|woh|ner berich|ten von Wärme im Ge|sicht. Der Vor|fall sei bedauer|lich, teilt das zu|stän|dige Amt mit, und werde sich nicht wieder|holen. Wer eben|falls betrof|fen ist, melde sich an Schal|ter 313 und bringe einen Zeugen mit. Rück|wir|kende Freude kann nicht aner|kannt werden."),("text","Ein Kind fragte, ob man das öfter machen könne. Der An|trag läuft und liegt dem König vor.")])
    kasten=f'<rect x="2" y="2" width="256" height="134" fill="none" stroke="{INK}" stroke-width="3.5"/>'+tx(130,31,"Der Fluss heute",28,"frak",INK,"m")+''.join(tx(18,57+i*22,p,15.6,"zeit")+tx(242,57+i*22,q,15.6,"zeitf",an="r") for i,(p,q) in enumerate((("Morgens","braun"),("Mittags","violett"),("Abends","offen"),("Blau","entfällt"))))
    o+=fluss(332,836,1352,260,[("kopf",["Berichtigung"],33),("text","In unserer gest|rigen Aus|gabe schrie|ben wir, der König sei wohl|auf. Richtig muss es heißen: Es liegen keine gegen|tei|ligen Unter|lagen vor."),("linie",),("kopf",["Hofbericht"],28),("text","Der König hat auch gestern gespeist. Der Teller kam unbe|rührt zurück. Die Küche ver|sucht es heute mit Suppe."),("bild",138,kasten),("kopf",["Aus dem Werk"],28),("text","Tage seit dem letzten Unfall: null. In der Vor|woche: null. Die Werks|leitung spricht von Bestän|dig|keit.")])
    szene=R(0,0,600,800,"#8d2f18",0)+strahlen("#ffffff")+skyline("rammer","#1b1512")+trainer.grobe(S.TEAM["rammer"])[0]
    bild=f'<svg x="8" y="4" width="244" height="208" viewBox="44 150 512 436" preserveAspectRatio="xMidYMid slice">{ohne(szene)}</svg><rect x="8" y="4" width="244" height="208" fill="none" stroke="{INK}" stroke-width="3.5"/>'+tx(130,230,"Mutter Grobe (Seite eins)",14.5,"zeitk",INK,"m")
    o+=fluss(616,836,1352,260,[("kopf",["Wetter"],33),("text","Heute Asche, später nach|las|sende Asche. Am Nach|mit|tag aus Süden gelber Nebel, bitte nicht ein|at|men oder nur auf eigene Rech|nung. Wind aus Westen, mit Teilen von Hammer|feld."),("bild",236,bild),("text","Die frühere Vor|schmie|din führt die Ramm|böcke mit einem Spiel|buch von vier Seiten. Drei davon zeigen den|sel|ben Lauf. Auf der vier|ten steht seit gestern: „Lieber nicht.“ Nach dem Spiel gab sie jedem der drei Ver|tei|diger einen Eintopf aus.")])
    o+=fluss(900,836,1352,254,[("kopf",["Am Samstag"],33),("unter","Vorschau"),("text","Die Mauer empfängt die Sturm|vögel. Die Seite mit der Uhr ist aus|ver|kauft. Gäste werden beim Ein|lass und beim Aus|lass gezählt."),("linie",),("kopf",["Neues vom Amt"],28),("text","Schalter 313 bleibt auch in dieser Woche zu|ständig. War|tende werden gebe|ten, das Warten im Sitzen den Älte|ren zu über|lassen."),("linie",),("kopf",["Aus den Provinzen"],28),("text","Der Land|sturm ist abge|reist und wird in drei Tagen zu Hause erwar|tet. Die Fahrt|kosten wurden nicht erstat|tet. Man komme nächs|tes Jahr wieder."),("linie",),("text","Im Kohlen|grund ist erneut ein Dorf ge|sun|ken. Die Grund|steuer wurde ange|passt.")])
    o+=strich(46,1362,1154,1362,5)+tx(600,1389,"Kleinanzeigen",32,"frak",INK,"m")+strich(46,1398,1154,1398)
    ka=[[("Gesucht","Suche Sessel, dunkel|grün, linke Lehne mit Brand|fleck, Initia|len A. K. einge|ritzt. Zahle jeden Preis. R. Kummer, Pfand|winkel"),("Tausche","Klavier gegen Brenn|holz. Oder umge|kehrt, je nach Winter.")],
        [("Stelle frei","Ventil|wärter gesucht. Ruhige Hand, dickes Fell. Eigene Unglücks|liste von Vorteil."),("Gefunden","Stadt|plan. Kann abge|holt werden. Ich weiß nur nicht, wo ich bin.")],
        [("Verloren","Ein Wald, etwa vierzig Morgen, viel Silber|linde. Hin|weise bitte montags in der Regis|tratur. I. S."),("Stühle gesucht","Zustand gleich, Holz bevor|zugt. Waisen|haus Hammer|feld."),("Dank","Der unbe|kann|ten Leserin meiner Briefe, für die Kommas.")]]
    for (x,b),k in zip(X4,ka):
        t=[]
        for i,(p,q) in enumerate(k):t+=([("linie",)] if i and len(k)<3 else [])+[("kopf",[p],23),("text",q,14.6)]
        o+=fluss(x,1406,1594,b,t,14.6)
    o+=''.join(strich(x,1404,x,1596) for x in(320,604,888))
    o+=f'<rect x="900" y="1406" width="254" height="188" fill="{INK}"/><rect x="907" y="1413" width="240" height="174" fill="none" stroke="#e6d6ad" stroke-width="2"/>'+tx(1027,1455,"Quills",50,"frak","#e6d6ad","m")+tx(1027,1483,"Hustenpastillen",30,"frak","#e6d6ad","m")+tx(1027,1508,"Jetzt mit Geschmack",16,"zeitk","#e6d6ad","m")+tx(1027,1532,"In jeder Dose",15,"zeit","#e6d6ad","m")+tx(1027,1553,"ein Kurierbild!",20,"zeitf","#e6d6ad","m")+tx(1027,1577,"Bei Husten nicht anwenden",13,"zeitk","#e6d6ad","m")
    o+=strich(46,1604,1154,1604,2)+tx(600,1622,"Der Anzeiger erscheint täglich, außer es ist etwas geschehen.",14,"zeitk",INK,"m")
    # Weiss im Stich ist in Wahrheit Papier
    o=o.replace('fill="#fff"','fill="#e9d9b0"').replace('stroke="#fff"','stroke="#e9d9b0"').replace('fill="#ffffff"','fill="#e9d9b0"')
    r=random.Random(12);rueck=''
    for sx in range(4):
        for i in range(74):rueck+=f'<rect x="{50+sx*284}" y="{330+i*17}" width="{r.uniform(120,256) if i%9==0 else 254}" height="7" rx="3"/>'
    rueck=f'<g fill="#4a3a20" opacity=".06" filter="url(#durch)">{rueck}<rect x="180" y="90" width="840" height="70"/></g>'
    alt='<g fill="none" stroke="#7a5526"><path d="M860,-30 Q1010,120 1230,170" stroke-width="7" opacity=".30" filter="url(#nass)"/><path d="M-20,1290 Q150,1330 210,1480 T330,1680" stroke-width="8" opacity=".28" filter="url(#nass)"/></g><path d="M860,-30 Q1010,120 1230,170 V-40Z M-20,1290 Q150,1330 210,1480 T330,1680 H-20Z" fill="#8a6230" opacity=".17" filter="url(#nass)"/>'
    kn=''.join(f'<path d="{d}" stroke="#fff4d6" stroke-width="3" fill="none" opacity=".5"/><path d="{d}" stroke="#4a3214" stroke-width="2" fill="none" opacity=".34" transform="translate({a},{b})"/>' for d,a,b in(('M0,822 Q400,818 760,823 T1200,820',0,3),('M600,0 Q604,500 598,900 T601,1640',3,0),('M0,410 Q500,413 1200,408',0,2),('M0,1232 Q600,1229 1200,1234',0,2)))
    wisch=''.join(F(f'M{x},{y} q{l*.5:.0f},{a} {l},{b} q-{l*.5:.0f},{c_} -{l},{-b+7}Z',INK,.10) for x,y,l,a,b,c_ in((420,250,190,-10,6,16),(640,1120,150,-6,9,14),(90,560,120,6,-4,12)))
    fing='<g transform="translate(1098,1300) rotate(24)" fill="none" stroke="#2b2118" opacity=".20" stroke-width="2.4">'+''.join(f'<ellipse rx="{6+i*5}" ry="{8+i*7}" stroke-dasharray="{14+i*4} {2+i%3}"/>' for i in range(6))+'</g>'
    dreck=''.join(C(r.uniform(10,1190),r.uniform(10,1630),r.uniform(.6,2.3),"#3a2917").replace("/>",f' opacity="{r.uniform(.2,.5):.2f}"/>') for _ in range(170))
    bg=f'<g clip-path="url(#pp{_p[0]})">'
    seite=blatt+bg+rueck+f'<g filter="url(#presse)">{o}</g>'+wisch+alt+kn+fing+dreck+'</g>'
    ris=lambda pts:f'<path d="{pts}" fill="#fbf0d2" stroke="#7a5a2c" stroke-width="1.5"/>'
    seite+=ris('M1200,812 l-34,6 l-12,-3 l-20,8 l22,3 l16,-2 l28,6Z')+ris('M596,0 l3,12 l-2,6 l4,9 l3,-10 l-1,-6 l4,-11Z')
    return 1260,1710,'<defs>'+PRESSE+stadtplan.MUSTER.replace("<defs>","").replace("</defs>","").replace('fill="#fff"','fill="#e9d9b0"')+'</defs>'+lege(seite,28,28,-.5)
def liste():
    o=X('0,0 1080,0 1080,700 0,700',"#3f2a18",r=14)+X('20,16 1060,16 1060,684 20,684',"#5a3c22",r=8,w=3)
    l=papier(510,650,"#eee0bd",61,.8);r=papier(510,650,"#e2cfa0",62,.8)
    l+=tx(255,48,"UNGLÜCKE, GEMELDETE",23,"titel",INK,"m",sp_=1)+tx(255,70,"Haus der Ventilwärter · Band 211",14,"buchk",TI_,"m")+L('M24,84 H486',3)+tx(30,104,"Nr. / gemeldet",13,"buch",TI_)+tx(168,104,"Meldung",13,"buch",TI_)+tx(480,104,"eingetroffen",13,"buch",TI_,"r")+L('M24,114 H486 M156,86 V446 M386,86 V446',1.4,INK,.7)
    e=[("40.112","am 3.","Druck in Schacht vier zu hoch.","am 9."),("40.113","am 11.","Geländer auf der Hellebrücke lose.","am 12."),("40.114","am 14.","Rohr unter der Schule Pfandwinkel.","nein")]
    for i,(n,g,t,b) in enumerate(e):
        y=150+i*112;l+=tx(32,y,n,19,"typf")+tx(32,y+32,g,25,"hand","#22386e",zit=.01)+tx(478,y,b,27,"hand","#a3281c" if b!="nein" else "#1b5a4a","r",zit=.01);a,_=absatz(166,y,212,t,24,"hand","#22386e",ab=1.2,zit=.01);l+=a+L(f'M24,{y+72} H486',1,INK,.4)
    a,_=absatz(32,504,446,"Zu 40.114: Kollege Taub hat es nachts selbst repariert. Er erhielt eine Verwarnung.",24,"hand","#22386e",ab=1.3,zit=.01);l+=a+tx(32,610,"Damit ist die Liste nicht mehr vollständig. Schön.",21,"hand","#1b5a4a",zit=.012)
    fr='M20,20 H490 V630 H20Z M34,34 H476 V616 H34Z';r+=L(fr,2,"#8a6532",.6)+tx(255,82,"auf der Innenseite des Einbands",14,"buchk",TI_,"m")
    a,y=absatz(64,150,386,"Leitung zum Arbeitszimmer des Königs: Druck gleichmäßig seit Februar 100.",30,"hand","#22386e",ab=1.35,zit=.012);r+=a;r+=tx(64,y+18,"Zu gleichmäßig.",36,"hand","#a3281c",zit=.012)+L(f'M64,{y+28} q100,10 214,-2',3.5,"#a3281c")
    a,y=absatz(64,y+72,386,"Dort dreht keiner an der Heizung.",30,"hand","#22386e",ab=1.35,zit=.012);r+=a+tx(64,y+20,"Gemeldet. Keine Antwort.",30,"hand","#22386e",zit=.012)
    r+=f'<g transform="translate(400,570)">'+C(0,0,36,"#fbf5e2",1).replace('stroke-width="7"','stroke-width="4"')+''.join(L(f'M{30*math.cos(a):.0f},{30*math.sin(a):.0f} L{24*math.cos(a):.0f},{24*math.sin(a):.0f}',2) for a in[math.radians(g) for g in range(-225,50,27)])+L('M0,0 V-24',4,"#a3281c")+C(0,0,4,INK)+'</g>'
    return 1180,800,lege(o+f'<g transform="translate(30,25)">{l}</g><g transform="translate(540,25)">{r}</g>'+F('M520,20 H562 V680 H520Z',"#000",.16)+L('M541,22 V678',2,INK,.5)+Y('M960,18 V120 L974,104 L988,120 V18Z',"#a3281c",w=3),50,46,-1)
def gesaenge():
    w,h=1100,640;o=f'<rect x="20" y="20" width="{w-40}" height="{h-40}" fill="none" stroke="{INK}" stroke-width="4"/>'
    o+=tx(w/2,70,"DREI GESÄNGE FÜR DEN STADIONBESUCH",31,"titel",INK,"m",sp_=1)+tx(w/2,98,"zugelassen vom Amt für Lautstärke, Klasse B",17,"buchk",TI_,"m")+L(f'M40,116 H{w-40}',3)+L('M382,130 V600 M728,130 V600',1.8)
    def n(x,y,f):return ''.join(E(x+a,y+b,8,6,f,-20)+L(f'M{x+a+7},{y+b-2} V{y+b-32}',3,f) for a,b in((0,0),(28,-8)))+L(f'M{x+7},{y-34} L{x+35},{y-42}',6,f)
    for x,ti,na,re,ze in((210,"rammer","Gesang der Rammböcke","Im Marschschritt, mit Löffel",["Einmal durch die Mitte,","zweimal durch die Mitte,","dreimal, und wir bitten sehr:","Räumt uns jetzt die Mitte leer!"]),(555,"amt","Gesang der Amtsschimmel","Sitzend, gemurmelt",["Form-blatt sie-ben.","Form-blatt acht.","Ha-ben wir euch","mit-ge-bracht."]),(900,"mauer","Gesang der Mauer","Draußen beginnen, drinnen antworten",["Wie hoch ist die Mauer?","– Zu hoch!","Wie lang ist die Dauer?","– Zu lang!","Und wer kommt vorbei?","– Keiner!"])):
        o+=S.wappen(ti,x,188,.92)+tx(x,288,na,23,"buchf",INK,"m")+tx(x,312,re,15.5,"buchk",TI_,"m")
        for i,z in enumerate(ze):o+=tx(x,360+i*(38 if len(ze)<5 else 33),z,22,"buchf" if z.startswith("–") else "buch","#a3281c" if z.startswith("–") else INK,"m")
        if len(ze)<5:o+=n(x-20,566,INK)
    o+=tx(w/2,h-30,"Mitsingen auf eigene Gefahr. Wer den Text kennt, hat ihn nicht von uns.",14,"buchk",TI_,"m")
    ring=f'<g fill="none" stroke="#7a4a1c" filter="url(#stf)"><ellipse cx="812" cy="520" rx="66" ry="64" stroke-width="9" opacity=".34"/><ellipse cx="814" cy="522" rx="60" ry="58" stroke-width="3" opacity=".3"/></g>'+''.join(F(f'M{x},{y} q{a},-{a} {a*1.6:.0f},2 q{a*.3:.0f},{a} -{a},{a*.9:.0f} q-{a},0 -{a*.6:.0f},-{a*1.1:.0f}Z',"#a8641f",.30) for x,y,a in((902,596,13),(700,586,8),(330,410,9),(60,560,11)))
    dau='<g transform="translate(52,330) rotate(-14)" fill="none" stroke="#2b2118" opacity=".22" stroke-width="2.4">'+''.join(f'<ellipse rx="{5+i*5}" ry="{7+i*7}" stroke-dasharray="{14+i*4} {2+i%3}"/>' for i in range(6))+'</g>'
    o=bogen_alt(o,w,h,"#ebdcb4",71,1.4,4.1,-.04,quer=(.5,),hoch=(1/3,2/3),flecken=90,dazu=ring+dau,rau=2.4)
    o+='<path d="M1100,0 L1034,0 L1100,58Z" fill="#2a211b"/><path d="M1034,0 L1100,58 L1046,50Z" fill="#d3c08f" stroke="#6b4a24" stroke-width="2" stroke-linejoin="round"/>'
    return 1180,730,lege(o,38,40,.8)
def depesche():
    ta='<g transform="translate(330,360) rotate(-7)">'+L('M-230,-70 C-300,-250 260,-300 240,-60',30)+L('M-230,-70 C-300,-250 260,-300 240,-60',17,"#5d3a1f")+Y('M-250,-90 Q0,-130 250,-90 L262,150 Q240,210 0,214 Q-240,210 -262,150Z',"#7a4a28",[('30,-140 300,-140 300,240 60,240',"#5c3519")])+Y('M-254,-96 Q0,-136 254,-96 L240,60 Q0,130 -240,60Z',"#8f5a33",[('20,-150 300,-150 300,130 40,130',"#6b4022")])+R(-20,60,40,86,LED,1,5)+R(-27,86,54,42,BR,1,5)+f'<path d="M-236,-80 Q0,-118 236,-80 L224,50 Q0,116 -224,50Z" fill="none" stroke="#e0c48e" stroke-width="3" stroke-dasharray="9 8" opacity=".8"/>'+krone(0,-20,1.6,"#4a2c14")+''.join(F(f'M{x},{y} q{a},-22 {a*2},2 q{a*.6},24 -{a},26 q-{a*1.4},2 -{a},-28Z',"#4a3a22",.6) for x,y,a in((-230,120,34),(120,150,40),(-60,176,26),(190,-40,18)))+'</g>'
    a=papier(520,360,"#d9c391",81,3.5)+tx(260,46,"DEPESCHE · Ausfertigung 3 von 4",17,"typf",INK,"m")+L('M36,60 H484',2);t,y=absatz(44,108,440,"An die dritte Kompanie: Heute Abend gibt es Suppe. Bitte alle mitbringen.",31,"hand","#2c2416",ab=1.42,zit=.012);a+=t
    a+=''.join(F(d,"#5a4220",o) for d,o in(('M0,270 Q90,230 150,300 Q170,350 120,360 H0Z',.5),('M400,0 Q430,60 520,54 V0Z',.42),('M330,300 q50,-30 90,6 q10,40 -50,40 q-54,-6 -40,-46Z',.3)))+L('M260,0 V360 M0,180 H520',2,"#6b4a24",.45)+stempel(410,318,"DRINGEND","","#a3281c",-7,20)
    b=papier(470,330,"#f5efdc",85)+''.join(L(f'M0,{58+i*44} H470',1,"#8fa7c0",.6) for i in range(7));t,_=absatz(34,50,410,"Habe die Adresse gesucht. Von der dritten Kompanie leben noch zwei. Bin hingefahren.",26,"grob","#2f3b2a",ab=44/26,zit=.03);b+=t+tx(34,270,"Es gab Suppe.",32,"grob","#2f3b2a",zit=.03)
    t='<g transform="translate(180,820)">'+E(0,0,140,140,"#d8d2c0",0,1)+E(0,0,108,108,"#c98a3a",0,1)+''.join(C(x,y,q,f) for x,y,q,f in((-40,-20,14,"#e0632a"),(30,-44,12,"#e0632a"),(20,30,15,"#e8d29a"),(-20,44,11,"#6d9a4c"),(58,6,9,"#6d9a4c"),(-62,22,12,"#e8d29a"),(-6,-8,10,"#e0632a")))+L('M120,-150 L30,-20',22)+L('M120,-150 L30,-20',12,"#8b8f92")+'</g>'
    return 1100,1000,lege(ta,0,0)+lege(a,520,110,5)+lege(t,0,0)+lege(b,470,600,-3)
DOK=[("waisenhaus",waisenhaus),("okafor",okafor),("klamm",klamm),("wasser",wasser),("rohrpost",rohrpost),("kueche",kueche),("anzeiger",anzeiger),("liste",liste),("gesaenge",gesaenge),("depesche",depesche)]
def baue(f):
    benutzt.clear();w,h,o=f();g=''.join(f'<path id="{i}" d="{Schrift.glyphen[i]}"/>' for i in sorted(benutzt))
    return w,h,K.svg(w,h,f'<defs>{FILTER}{g}</defs>'+o)
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True)
    for n,f in DOK:
        w,h,o=baue(f);open(f'{OUT}/{n}.svg',"w").write(o);print(n,w,h,len(o)//1024,"KB")
