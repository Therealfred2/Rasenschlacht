"""Gestaltete Fundstuecke: Bescheide, Briefe, Zeitung. Aufruf: python3 papiere.py zielordner
Schriften werden in Umrisse umgewandelt, dafuer braucht man fontTools und die unten genannten Schriften."""
import sys,os,math,random
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import karten as K, stars as S, stadien, stadtplan, trainer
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
def bescheid(w,h,amt,az,datum,an,betreff,text,fuss,seed=1,ton="#efe3c4",extra="",unter=1):
    o=papier(w,h,ton,seed)+krone(w/2,46,.95)+tx(w/2,96,amt,23,"titel",INK,"m",sp_=1.5)+tx(w/2,119,"Hauptstadt Königsdruck · Schalter 313",14,"buchk",TI_,"m")+L(f'M50,134 H{w-50}',3)+L(f'M50,140 H{w-50}',1)
    o+=''.join(R(50+i*(w-100)/3,154,(w-100)/3,46,"none",0)+f'<rect x="{50+i*(w-100)/3}" y="154" width="{(w-100)/3}" height="46" fill="none" stroke="{INK}" stroke-width="1.6"/>'+tx(58+i*(w-100)/3,168,a,10.5,"buch",TI_)+tx(58+i*(w-100)/3,190,b,16.5,"typ",INK,zit=.02,seed=i+seed) for i,(a,b) in enumerate((("Aktenzeichen",az),("Datum",datum),("Zuständig","niemand"))))
    a,y=absatz(50,238,w-100,an,18,"typ",zit=.018,seed=seed);o+=a;o+=tx(50,y+18,"Betr.: "+betreff,18,"typf",zit=.015)+L(f'M50,{y+26} H{50+sch("typf").b("Betr.: "+betreff,18):.0f}',1.8)
    a,y=absatz(50,y+66,w-100,text,20,"typ",ab=1.5,zit=.02,seed=seed+3);o+=a
    if unter:o+=tx(50,y+34,"Im Auftrag des Königs",16,"buchk",TI_)+automat(62,y+82)
    a,_=absatz(50,h-44,w-100,fuss,12.5,"buchk",TI_);return o+L(f'M50,{h-64} H{w-50}',1)+a+extra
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
    w,h=760,1060;o=papier(w,h,"#f1e6c8",8)+f'<rect x="26" y="26" width="{w-52}" height="{h-52}" fill="none" stroke="{INK}" stroke-width="7"/><rect x="40" y="40" width="{w-80}" height="{h-80}" fill="none" stroke="{INK}" stroke-width="2"/>'
    o+=krone(w/2,86,1.1)+tx(w/2,146,"BEKANNTMACHUNG",50,"titel",INK,"m",sp_=2)+tx(w/2,180,"An alle Haushalte in Eisenwall",23,"buchk",INK,"m")+L(f'M70,200 H{w-70}',4)
    o+=tx(w/2,262,"Das Wasser ist heute",36,"buchf",INK,"m")+tx(w/2,346,"VIOLETT",92,"titel","#6b2a96","m",sp_=4)
    o+=tx(w/2,402,"Es besteht kein Anlass zur Sorge.",30,"buchf",INK,"m")+tx(w/2,446,"Bitte kochen Sie es ab, bis es blau ist.",27,"buch",INK,"m")
    fa=[("Violett","#7b35b0","heute"),("Grün","#8fae2c","2 Minuten"),("Orange","#d0703a","5 Minuten"),("Braun","#8a5a34","umrühren"),("Blau","#5f9ec0","trinkbar")]
    for i,(n,f,t) in enumerate(fa):
        x=84+i*122;o+=Y(f'M{x},500 H{x+92} L{x+80},632 Q{x+46},646 {x+12},632Z',"#fbf5e2",[(f'{x-8},530 {x+100},530 {x+100},660 {x-8},660',f)],w=4)+L(f'M{x+92},520 q30,4 24,40 q-4,34 -34,40',5)+tx(x+46,676,n,21,"buchf",INK,"m")+tx(x+46,700,t,17,"buchk",TI_,"m")
        if i<4:o+=L(f'M{x+101},664 h14 m-6,-6 l6,6 l-6,6',3)
    a,y=absatz(84,752,w-168,"Kinder, Kranke und Haustiere trinken bitte zuletzt. Bleibt das Wasser violett, liegt es am Topf. Neue Töpfe sind zu beantragen.",22,"buch",ab=1.4,block=1);o+=a
    o+=tx(84,y+30,"Das Amt für Wasser",22,"buchf")+automat(w-280,y+34)
    o+=''.join(f'<rect x="{44+i*84}" y="{h-150}" width="84" height="{110 if i not in(1,4) else 24}" fill="#f1e6c8" stroke="{INK}" stroke-width="2" stroke-dasharray="7 5"/>'+(("" if i in(1,4) else f'<g transform="translate({94+i*84},{h-52}) rotate(-90)">'+tx(0,-12,"Beschwerden:",13,"buch")+tx(0,8,"Schalter 313",15,"buchf")+'</g>')) for i in range(8))
    nz=tx(196,488,"und wenn es grün bleibt??",22,"grob","#22386e",d=-3,zit=.05)
    return 900,1180,lege(o+nz+C(w/2,18,7,"#5d6163")+C(30,h-24,6,"#5d6163"),70,56,-1.2)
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
def spalte(o,x,y,w,titel,text,g=17,tg=26,unter=None):
    for i,t in enumerate(titel):o+=tx(x+w/2,y+i*tg*1.1,t,tg*1.22,"frak",INK,"m")
    y+=len(titel)*tg*1.1-tg*.25
    if unter:o+=tx(x+w/2,y+6,unter,g-1,"zeitk",INK,"m");y+=g+5
    a,y=absatz(x,y+10,w,text,g,"zeit",ab=1.26,block=1,ein=g);return o+a,y
def anzeiger():
    w,h=1200,1640;o=papier(w,h,"#efe8d4",51)
    strich=lambda x1,y1,x2,y2,b=1.6:L(f'M{x1},{y1} L{x2},{y2}',b)
    o+=tx(50,50,"Preis: 3 Pfennig",16,"zeit")+tx(1150,50,"Jahr 119 · Nr. 313",16,"zeit",an="r")+tx(600,50,"Geprüft und für wahr befunden",16,"zeitk",INK,"m")+strich(50,62,1150,62,2)
    o+=tx(600,147,"Königsdrucker Anzeiger",107,"frak",INK,"m")+krone(600,176,.7)+strich(50,196,566,196,2)+strich(634,196,1150,196,2)+strich(50,206,1150,206,5)
    o+=tx(600,268,"Rammböcke versuchen Pass",82,"frak",INK,"m")+tx(600,298,"Drei Verteidiger müssen sich setzen",26,"zeitk",INK,"m")+strich(50,316,1150,316)
    # Stich der Giesshalle
    bild=stadtplan.druck(stadien.giesshalle()).replace("url(#sgb)","url(#t2)").replace(stadtplan.MUSTER,"")
    o+=f'<svg x="330" y="334" width="820" height="460" viewBox="22 40 856 470" preserveAspectRatio="xMidYMid slice"><rect width="900" height="540" fill="#fff"/>{bild}</svg><rect x="330" y="334" width="820" height="460" fill="none" stroke="{INK}" stroke-width="4"/>'+tx(740,816,"Die Alte Gießhalle vor dem ersten Pass seit Jahren. Stich: Anzeiger",15.5,"zeitk",INK,"m")
    o,y=spalte(o,50,352,256,["Sport"],"Die Rammböcke liefen gestern einundvierzig Mal durch die Mitte. Beim zweiundvierzigsten Mal warfen sie. Der Ball wurde nicht gefangen, aber drei Verteidiger mussten sich setzen.",18.5,30)
    o,y=spalte(o,50,y+30,256,["Trainerin gelassen"],"Mutter Grobe sprach nach der Partie von einem Versehen. „Seite eins“, sagte sie, „und beim nächsten Mal wieder Seite eins.“ Eine Wiederholung des Passes sei nicht geplant.",16.5,22)
    o+=strich(318,334,318,812)+strich(50,834,1150,834,4)
    y0=868;o+=''.join(strich(x,848,x,1290) for x in(324,602,880))
    o,y=spalte(o,50,y0,262,["Sonne gesichtet"],"Gestern um 12:07 war im Hohenanker vier Minuten lang die Sonne zu sehen. Siebzehn Personen meldeten sie als Brand.",18,27,"Lokales")
    so=f'<g transform="translate(181,{y+76})">'+C(0,0,30,"#fff",1).replace('stroke-width="7"','stroke-width="4"')+''.join(L(f'M{40*math.cos(a):.0f},{40*math.sin(a):.0f} L{(62 if i%2 else 52)*math.cos(a):.0f},{(62 if i%2 else 52)*math.sin(a):.0f}',3.5) for i,a in enumerate(j*math.pi/8 for j in range(16)))+L('M-9,-5 v5 M9,-5 v5 M-11,10 q11,9 22,0',3)+'</g>';o+=so+tx(181,y+166,"So sah sie ungefähr aus.",15,"zeitk",INK,"m")
    a,_=absatz(50,y+198,262,"Die Feuerwehr rückte aus, traf jedoch zu spät ein.",16,"zeit",ab=1.26,block=1,ein=16);o+=a
    o,y=spalte(o,336,y0,254,["Berichtigung"],"In unserer gestrigen Ausgabe schrieben wir, der König sei wohlauf. Richtig muss es heißen: Es liegen keine gegenteiligen Unterlagen vor.",18,27)
    o+=f'<rect x="336" y="{y+14}" width="254" height="186" fill="none" stroke="{INK}" stroke-width="4"/>'+tx(463,y+46,"Der Fluss heute",29,"frak",INK,"m")+''.join(tx(352,y+76+i*27,p,16.5,"zeit")+tx(574,y+76+i*27,q,16.5,"zeitf",an="r") for i,(p,q) in enumerate((("Morgens","braun"),("Mittags","violett"),("Abends","offen"),("Blau","entfällt"))))
    o,y=spalte(o,614,y0,254,["Wetter"],"Heute Asche, später nachlassende Asche. Am Nachmittag aus Süden gelber Nebel, bitte nicht einatmen oder nur auf eigene Rechnung.",17,27)
    o+=f'<svg x="634" y="{y+8}" width="214" height="196" viewBox="80 158 440 403"><rect width="600" height="800" fill="#fff"/>{stadtplan.druck(trainer.grobe(S.TEAM["rammer"])[0])}</svg><rect x="634" y="{y+8}" width="214" height="196" fill="none" stroke="{INK}" stroke-width="3"/>'.replace(stadtplan.MUSTER,"")+tx(741,y+226,"Mutter Grobe (Seite eins)",15.5,"zeitk",INK,"m")
    o,y=spalte(o,892,y0,258,["Am Samstag"],"Die Mauer empfängt die Sturmvögel. Die Seite mit der Uhr ist ausverkauft. Gäste werden beim Einlass und beim Auslass gezählt.",17,27,"Vorschau")
    o,y=spalte(o,892,y+30,258,["Neues vom Amt"],"Schalter 313 bleibt auch in dieser Woche zuständig. Wartende werden gebeten, das Warten im Sitzen den Älteren zu überlassen.",17,24)
    o+=strich(50,1306,1150,1306,5)+tx(600,1339,"Kleinanzeigen",36,"frak",INK,"m")+strich(50,1350,1150,1350)
    kl=[(50,262,"Gesucht","Suche Sessel, dunkelgrün, linke Lehne mit Brandfleck, Initialen A. K. eingeritzt. Zahle jeden Preis. R. Kummer, Pfandwinkel","Tausche","Klavier gegen Brennholz. Oder umgekehrt, je nach Winter."),(336,254,"Stelle frei","Ventilwärter gesucht. Gutes Gehör, ruhige Hand, dickes Fell. Eigene Unglücksliste von Vorteil.","Gefunden","Stadtplan. Kann abgeholt werden. Ich weiß nur nicht, wo ich bin."),(614,254,"Verloren","Ein Wald, etwa vierzig Morgen, viel Silberlinde. Hinweise bitte montags in der Registratur. I. S.","Danksagung","Der unbekannten Leserin meiner Briefe: Danke für die Kommas.")]
    for x,b,t,s,t2,s2 in kl:o+=tx(x,1383,t,26,"frak");a,y=absatz(x,1406,b,s,16.5,"zeit",ab=1.26,block=1);o+=a+tx(x,1515,t2,26,"frak");a,_=absatz(x,1538,b,s2,16.5,"zeit",ab=1.26,block=1);o+=a
    o+=''.join(strich(x,1360,x,1600) for x in(324,602,880))
    o+=f'<rect x="894" y="1364" width="254" height="232" fill="{INK}"/><rect x="902" y="1372" width="238" height="216" fill="none" stroke="#efe8d4" stroke-width="2"/>'+tx(1021,1416,"Quills",54,"frak","#efe8d4","m")+tx(1021,1446,"Hustenpastillen",31,"frak","#efe8d4","m")+tx(1021,1474,"Jetzt mit Geschmack",17,"zeitk","#efe8d4","m")+tx(1021,1512,"In jeder Dose",16,"zeit","#efe8d4","m")+tx(1021,1537,"ein Kurierbild!",22,"zeitf","#efe8d4","m")+tx(1021,1572,"Bei Husten nicht anwenden",13.5,"zeitk","#efe8d4","m")
    o+=strich(50,1610,1150,1610,2)+tx(600,1629,"Der Anzeiger erscheint täglich, außer es ist etwas geschehen.",14,"zeitk",INK,"m")
    return 1260,1710,'<defs>'+stadtplan.MUSTER.replace("<defs>","").replace("</defs>","")+'</defs>'+lege(o+L(f'M0,820 H{w}',2,"#8a6532",.35),28,28)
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
    w,h=1100,640;o=papier(w,h,"#f1e6c8",71)+f'<rect x="20" y="20" width="{w-40}" height="{h-40}" fill="none" stroke="{INK}" stroke-width="4"/>'
    o+=tx(w/2,70,"DREI GESÄNGE FÜR DEN STADIONBESUCH",31,"titel",INK,"m",sp_=1)+tx(w/2,98,"zugelassen vom Amt für Lautstärke, Klasse B",17,"buchk",TI_,"m")+L(f'M40,116 H{w-40}',3)+L('M382,130 V600 M728,130 V600',1.8)
    def n(x,y,f):return ''.join(E(x+a,y+b,8,6,f,-20)+L(f'M{x+a+7},{y+b-2} V{y+b-32}',3,f) for a,b in((0,0),(28,-8)))+L(f'M{x+7},{y-34} L{x+35},{y-42}',6,f)
    for x,ti,na,re,ze in((210,"rammer","Gesang der Rammböcke","Im Marschschritt, mit Löffel",["Einmal durch die Mitte,","zweimal durch die Mitte,","dreimal, und wir bitten sehr:","Räumt uns jetzt die Mitte leer!"]),(555,"amt","Gesang der Amtsschimmel","Sitzend, gemurmelt",["Form-blatt sie-ben.","Form-blatt acht.","Ha-ben wir euch","mit-ge-bracht."]),(900,"mauer","Gesang der Mauer","Draußen beginnen, drinnen antworten",["Wie hoch ist die Mauer?","– Zu hoch!","Wie lang ist die Dauer?","– Zu lang!","Und wer kommt vorbei?","– Keiner!"])):
        o+=S.wappen(ti,x,188,.92)+tx(x,288,na,23,"buchf",INK,"m")+tx(x,312,re,15.5,"buchk",TI_,"m")
        for i,z in enumerate(ze):o+=tx(x,360+i*(38 if len(ze)<5 else 33),z,22,"buchf" if z.startswith("–") else "buch","#a3281c" if z.startswith("–") else INK,"m")
        if len(ze)<5:o+=n(x-20,566,INK)
    o+=tx(w/2,h-30,"Mitsingen auf eigene Gefahr. Wer den Text kennt, hat ihn nicht von uns.",14,"buchk",TI_,"m")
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
