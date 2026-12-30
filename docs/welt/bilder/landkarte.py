"""Amtliche Landkarte der Kesselmark (1600 x 1200). Aufruf: python3 landkarte.py ziel.svg [druck]"""
import sys,math,random
import karten as K, stadtplan as P
from portraet import *
from stadtplan import W_,G_,notiz,schild,baum,haus,kessel,in_,PAP,TI
SW="druck" in sys.argv;P.SW=int(SW)
PV=dict(silber=("Silberwalde","50,196 300,184 520,206 630,280 650,420 560,506 300,526 50,496","#4f8a5a"),
 grenz=("Der Grenzstreifen","548,190 720,156 950,146 1200,160 1352,214 1330,330 1090,396 940,400 800,384 684,408 640,270","#9a8f6a"),
 weizen=("Die Weizenbörde","50,576 300,606 540,580 640,690 636,850 580,936 300,946 50,940","#d9b64a"),
 kohle=("Der Kohlengrund","664,846 800,872 980,838 1074,936 1070,1160 640,1160 634,960","#5a5450"),
 salz=("Die Salzküste","1106,414 1340,346 1400,440 1424,590 1412,660 1392,780 1330,936 1120,930 1000,800 984,716 1030,640 1010,520","#4c9ac8"))
KU='M1346,24 Q1352,130 1374,232 Q1400,330 1404,420 T1428,590 L1452,622 L1420,668 Q1402,760 1384,830 T1356,960 T1336,1158';KUESTE=KU+' L1600,1158 V24Z'
HA='M-20,548 C120,524 260,578 420,548 C540,526 600,560 690,596';HB='M930,612 C1040,650 1130,588 1240,618 C1330,642 1380,606 1444,623'
BAHN=[("silber",'M700,520 C610,470 500,420 360,392'),("grenz",'M826,500 C840,410 880,330 904,268'),("salz",'M930,586 C1040,545 1150,520 1266,512'),("kohle",'M822,700 C830,820 850,920 838,1000'),("weizen",'M700,670 C620,740 520,776 420,784')]
def punkt(d,t):
    import re
    z=list(map(float,re.findall(r'-?\d+',d)));p=[(z[i],z[i+1]) for i in range(0,8,2)];u=1-t
    f=lambda t:tuple(((1-t)**3)*p[0][k]+3*(1-t)**2*t*p[1][k]+3*(1-t)*t*t*p[2][k]+t**3*p[3][k] for k in(0,1))
    a,b=f(t),f(t+.01);return a[0],a[1],math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))
def foerder(x,y,s=1):return G_(x,y,W_(L('M-26,20 L-4,-60 M26,20 L4,-60 M-19,-6 H19 M-13,-30 H13 M4,-60 L46,20',10)+L('M-26,20 L-4,-60 M26,20 L4,-60 M-19,-6 H19 M-13,-30 H13 M4,-60 L46,20',4.5,"#8b9094")+C(0,-64,15,"#8f2f25",1)+C(0,-64,5,INK)+L('M-14,-64 H14 M0,-78 V-50',2.5)+X('-34,24 -34,4 -8,4 -8,24',"#a5674a",r=1),3),s)
def halde(x,y,s=1):return G_(x,y,W_(X('-54,12 -20,-26 0,-36 22,-22 54,12',"#3a3532",[('4,-50 70,-50 70,20 10,20',"#25211f")],6),3)+L('M-30,-4 l10,6 M4,-20 l12,8 M20,0 l10,4',2.5,"#8b8680"),s)
def dorf(x,y,tief,r,f="#c99a5a",n=3):
    """Haeuser; tief = wie weit sie im Boden stecken"""
    o=''.join(haus(x+(i-(n-1)/2)*27,y+(i%2)*5+tief*(1+.5*(i%2)),1.12,f,"#8f4a32",r) for i in range(n))
    if not tief:return o
    k=f'M{x-n*17},{y+6} Q{x},{y-4} {x+n*17},{y+6}';return f'<clipPath id="dk{x}"><path d="{k} V{y-60} H{x-n*17}Z"/></clipPath><g clip-path="url(#dk{x})">{o}</g>'+L(k,2.6)+L(f'M{x-n*10},{y+13} h12 M{x+6},{y+12} h14',2)
def muehle(x,y,s=1):return G_(x,y,W_(X('-16,24 -10,-26 10,-26 16,24',"#efe6cf",[('2,-40 30,-40 30,30 4,30',"#cfc4a6")],2)+X('-13,-24 0,-40 13,-24',"#8f4a32",r=2)+R(-4,8,8,16,LED,0),3)+''.join(f'<g transform="rotate({a},0,-26)">'+L('M0,-26 V-66',3.5)+W_(X('2,-34 13,-34 13,-64 2,-64',"#f7efd8",r=1),2.5)+'</g>' for a in(20,110,200,290))+C(0,-26,4,INK),s)
def turm(x,y,s=1):return G_(x,y,W_(X('-14,24 -9,-46 9,-46 14,24',"#f3ead2",r=2)+X('-12,4 12,4 13,14 -13,14',"#b23c1c",r=1)+X('-10,-28 10,-28 11,-16 -11,-16',"#b23c1c",r=1)+X('-11,-46 11,-46 11,-62 -11,-62',"#ffe9a6",r=2)+X('-14,-62 0,-76 14,-62',"#2f3a35",r=2),3)+L('M20,-56 l26,-8 M20,-50 l28,4 M-20,-56 l-26,-8 M-20,-50 l-28,4',3,"#d0a53a"),s)
def kutter(x,y,s=1,f="#8f4a32"):return G_(x,y,W_(X('-30,0 30,0 20,16 -20,16',f,r=3)+L('M0,0 V-42',5)+X('3,-40 26,-8 3,-8',"#f7efd8",r=2)+X('-4,-34 -20,-8 -4,-8',"#efe0b8",r=2),3)+L('M-38,22 q9,-6 18,0 t18,0 t18,0 t18,0',2.5,"#fff",.7),s)
def schaf(x,y,q=1,s=1):return f'<g transform="translate({x},{y}) scale({q*s},{s})">'+L('M-8,6 V15 M7,6 V15',3.5)+''.join(C(a,b,8,"#f7f4ea").replace('/>',f' stroke="{INK}" stroke-width="2.4"/>') for a,b in((-9,0),(0,-5),(9,0),(0,3)))+C(0,0,8,"#f7f4ea")+E(17,-4,6,5,INK,20)+'</g>'
def posten(x,y,q,f):return f'<g transform="translate({x},{y}) scale({q},1)">'+W_(X('-15,26 -15,-22 0,-34 15,-22 15,26',f,r=2)+X('-7,26 -7,-10 7,-10 7,26',"#2b2622",r=3),3)+C(24,-2,6,"#d9a67e").replace('/>',f' stroke="{INK}" stroke-width="2.4"/>')+L('M24,5 V20 M24,20 l-5,8 M24,20 l5,8 M24,9 L34,0 L30,-10 M24,9 l-7,6',4)+'</g>'
def zug(x,y,d,s=1):
    o=''.join(X(f'{-108+i*38},-16 {-76+i*38},-16 {-76+i*38},6 {-108+i*38},6',f,r=2)+C(-101+i*38,9,4.5,INK)+C(-83+i*38,9,4.5,INK) for i,f in enumerate(("#8b7a55","#8b7a55")))+X('-28,-20 -12,-20 -12,-8 20,-8 24,6 -28,6',"#2f3a35",r=2)+X('8,-8 8,-20 15,-20 15,-8',INK,r=1)+C(-18,9,6,"#b23c1c",1)+C(0,9,4.5,INK)+C(13,9,4.5,INK)
    return G_(x,y,W_(o,2.8)+''.join(C(12-i*13,-28-i*7,5+i*3,"#6b6b68").replace("/>",f' opacity="{.55-i*.13:.2f}"/>') for i in range(4)),s,d)
def kiste(x,y,d):return G_(x,y,W_(X('-9,-8 9,-8 9,8 -9,8',"#b98a4a",r=1),2.4)+L('M-9,-8 L9,8 M9,-8 L-9,8',1.8),1,d)
def brief(x,y,d):return G_(x,y,W_(X('-9,-6 9,-6 9,6 -9,6',"#fbf5e2",r=1),2.2)+L('M-9,-6 L0,2 L9,-6',1.8),1,d)
def ort(x,y,n,an="middle",dy=20,dx=0):return C(x,y,5.5,"#fbf5e2").replace('/>',f' stroke="{INK}" stroke-width="2.6"/>')+f'<text x="{x+dx}" y="{y+dy}" font-size="14.5" fill="{TI}" text-anchor="{an}" font-family="Georgia,\'DejaVu Serif\',serif" font-weight="700" stroke="{"#ffffff" if SW else PAP}" stroke-width="4" paint-order="stroke" stroke-linejoin="round">{n}</text>'
blei=lambda x,y,t,sz=19,d=0:f'<text x="{x}" y="{y}" font-size="{sz}" fill="#3b4a78" text-anchor="middle" font-family="\'Comic Relief\',\'Comic Sans MS\',cursive" transform="rotate({d},{x},{y})" opacity=".9">{t}</text>'
def karte():
    r=random.Random(41);o='''<defs><filter id="pk" x="0" y="0" width="1600" height="1200" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".011 .015" numOctaves="4" seed="15"/><feColorMatrix type="matrix" values="0 0 0 0 .48 0 0 0 0 .33 0 0 0 0 .14 0 1.5 0 0 -.62"/></filter><filter id="wk" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>
<linearGradient id="fa" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="690" y2="0"><stop offset="0" stop-color="#7fb8cc"/><stop offset="1" stop-color="#8fb0b4"/></linearGradient><linearGradient id="fb" gradientUnits="userSpaceOnUse" x1="930" y1="0" x2="1460" y2="0"><stop offset="0" stop-color="#9a4fb0"/><stop offset=".3" stop-color="#b9cf3c"/><stop offset=".6" stop-color="#d0703a"/><stop offset="1" stop-color="#7b5a86"/></linearGradient>
<radialGradient id="qu"><stop offset="0" stop-color="#4a443e" stop-opacity=".75"/><stop offset=".55" stop-color="#5c554c" stop-opacity=".42"/><stop offset="1" stop-color="#6b6358" stop-opacity="0"/></radialGradient><clipPath id="see"><path d="'''+KUESTE+'''"/></clipPath></defs>'''
    o+=R(0,0,1600,1200,"#ffffff" if SW else PAP,0)+('' if SW else '<rect width="1600" height="1200" filter="url(#pk)" opacity=".3"/>')
    # Varn
    o+=(''.join(L(f'M{x},30 l-64,128',2,INK if SW else "#8f2f25",.28) for x in range(600,1580,17)) if not SW else ''.join(L(f'M{x},30 l-60,118',1.2) for x in range(600,1580,30)))
    o+=W_(X('760,50 1130,50 1130,116 760,116',"#f7efd8",r=5),3)+T(945,86,"V A R N",30,"#8f2f25")+notiz(945,107,"Feind, unverändert",15)
    # Meer
    o+=f'<path d="{KUESTE}" fill="{"#ffffff" if SW else "#9cc4cf"}"/>'
    if not SW:o+='<g clip-path="url(#see)">'+''.join(f'<ellipse cx="{1452+a}" cy="{624+b}" rx="{q}" ry="{q*.62}" fill="{f}" opacity=".5" filter="url(#wk)"/>' for a,b,q,f in((60,10,130,"#7b5a86"),(30,-20,70,"#d0703a"),(50,40,66,"#b9cf3c"),(10,0,50,"#9a4fb0")))+'</g>'
    o+=L(KU,5)+''.join(L(f'M{x},{y} q11,-7 22,0 t22,0 t22,0',2.6,INK if SW else "#fff",.8) for x,y in((1470,300),(1520,360),(1440,410),(1500,470),(1520,540),(1490,740),(1460,800),(1520,850),(1420,890),(1500,930)))
    # Provinzen
    pat=dict(silber="#ffffff",grenz="#ffffff",weizen="#ffffff",kohle="url(#bz_rammer)",salz="#ffffff")
    for i,(n,p,f) in PV.items():o+=(f'<path d="{weich(p,30)}" fill="{pat[i]}"/>' if SW else f'<path d="{weich(p,30)}" fill="{f}" opacity=".3"/>')+f'<path d="{weich(p,30)}" fill="none" stroke="{INK if SW else f}" stroke-width="4.5" stroke-dasharray="16 7" opacity=".9"/>'
    # Weizenboerde: Felder in geraden Reihen
    fe=[("80,620 232,628 232,716 80,712",0),("250,630 420,622 420,706 250,714",90),("80,730 200,734 200,836 80,836",90),("452,832 596,824 588,914 452,922",0),("90,856 250,856 250,926 90,922",0),("276,852 430,846 430,926 276,930",90)]
    for j,(q,a) in enumerate(fe):
        xy=[tuple(map(float,c.split(","))) for c in q.split()];x0,x1=min(c[0] for c in xy),max(c[0] for c in xy);y0,y1=min(c[1] for c in xy),max(c[1] for c in xy)
        o+=f'<clipPath id="fe{j}"><path d="{weich(q,8)}"/></clipPath><path d="{weich(q,8)}" fill="{"#ffffff" if SW else "#e2bf55"}" opacity="{1 if SW else .75}"/><g clip-path="url(#fe{j})">'+''.join(L(f'M{x0},{y} H{x1}' if a==0 else f'M{y},{y0} V{y1}',2.4,"#8a6a1c",.75).replace('stroke-linecap="round"','stroke-dasharray="7 4"') for y in range(int(y0 if a==0 else x0)+6,int(y1 if a==0 else x1),9))+f'</g><path d="{weich(q,8)}" fill="none" stroke="{TI}" stroke-width="2.6"/>'
    # Helle
    for w,c in((30,INK),(22,None)):
        for d,g in((HA,"url(#fa)"),(HB,"url(#fb)")):o+=f'<path d="{d}" fill="none" stroke="{c or ("#ffffff" if SW else g)}" stroke-width="{w}"/>'
    # Bahnen, alle zur Hauptstadt
    for i,d in BAHN:o+=f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="9"/><path d="{d}" fill="none" stroke="#f3ead2" stroke-width="4.6" stroke-dasharray="11 8"/>'
    if not SW:o+='<ellipse cx="810" cy="596" rx="350" ry="272" fill="url(#qu)"/>'
    # Silberwalde: vollzaehliger Wald
    gr=[tuple(map(float,a.split(","))) for a in PV["silber"][1].split()];l=[]
    for y in range(240,510,21):
        for x in range(76,640,25):
            a,b=x+r.uniform(-7,7)+(y//21%2)*12,y+r.uniform(-5,5)
            if in_(PV["silber"][1],a-12,b-14) and in_(PV["silber"][1],a+12,b+12) and not(abs(a-330)<178 and abs(b-332)<46) and not(abs(a-335)<66 and abs(b-398)<28) and not any(abs(a-u)<w and abs(b-v)<24 for u,v,w in((150,440,66),(520,300,66),(500,470,60))) and min(math.dist((a,b),punkt(BAHN[0][1],t/20)[:2]) for t in range(20))>24:l.append((b,a))
    o+=''.join(baum(a,b,r.uniform(1.0,1.25)) for b,a in sorted(l))
    o+=notiz(330,362,"Bestand: vollzählig (Berichtigung folgt)",15)
    # Grenzstreifen: Graeben, Draht, Schafe, Posten
    for y,c in((206,0),(246,7)):
        d="M"+" L".join(f"{x+(c)},{y+(16 if i%2 else 0)-26*math.sin((x-640)/700*math.pi)*.6:.0f}" for i,x in enumerate(range(680,1320,32)));o+=L(d,12,INK)+L(d,6.5,"#c9b48e" if not SW else "#ffffff")
    for x in range(700,1300,46):o+=L(f'M{x},{222-26*math.sin((x-640)/700*math.pi)*.6:.0f} l9,12 m0,-12 l-9,12',2.6)
    o+=posten(1184,140,1,"#8f8a6c")+posten(1292,140,-1,"#8f2f25")+''.join(schaf(x,y,q,1.05) for x,y,q in((800,300,1),(842,322,-1),(1010,300,1),(1112,322,-1),(1170,296,1),(1226,330,-1)))
    # Kohlengrund
    o+=halde(690,1022)+halde(1020,1016,.8)+foerder(764,1010,1.0)+foerder(948,1004,.9)+dorf(706,1106,9,r)+dorf(870,1092,13,r)+dorf(1010,1110,18,r)
    o+=''.join(notiz(x,y,f'<tspan text-decoration="line-through">{a}</tspan> {b}',14) for x,y,a,b in((706,1074,"212 m","208 m"),(872,1058,"196 m","191 m"),(1010,1072,"184 m","unten")))
    # Weizenboerde, Salzkueste
    o+=muehle(230,806,.92)+dorf(520,664,0,r,"#d6ab6c")+dorf(330,816,0,r,"#d6ab6c",2)
    o+=turm(1378,560,1.0)+dorf(1290,672,0,r,"#cfe0e6")+dorf(1240,840,0,r,"#cfe0e6")+dorf(1130,500,0,r,"#cfe0e6",2)+kutter(1500,420,1.0)+kutter(1466,860,.9,"#2f6f9c")+kutter(1548,690,.8,"#5f7a4a")
    o+=''.join(X(f'{x-14},{y+8} {x},{y-12} {x+14},{y+8}',"#fbf8ee",r=2,w=3) for x,y in((1176,744),(1202,750),(1188,728)))+notiz(1190,776,"Salz",14)
    # Hauptstadt, uebergross
    o+=E(810,600,150,112,"#d9c79a" if not SW else "#ffffff",0,1).replace('stroke-width="7"','stroke-width="5"')+f'<ellipse cx="810" cy="600" rx="136" ry="100" fill="none" stroke="{INK}" stroke-width="2.4" stroke-dasharray="10 6"/>'
    ks=sorted([(600+72*math.sin(a),810+104*math.cos(a),f) for a,f in((i*math.pi/4+.39,f) for i,f in enumerate(("#7d8287","#7b35b0","#d08a1c","#b23c1c","#d08a1c","#4c9ac8","#22406b","#1b1a22")))])
    for y,x,f in ks:
        o+=kessel(round(x),round(y+12),f,.5)
    o+=schild(810,604,"Königsdruck","#8f2f25",25)
    # Verkehr
    for (i,d),wa in zip(BAHN,((.42,.62),(.46,.72),(.40,.60),(.50,.70),(.26,.60))):
        x,y,g=punkt(d,wa[1]);
        if i!="weizen":o+=kiste(x,y,g)
        x,y,g=punkt(d,wa[0]);o+=brief(x,y,g if abs(g)<90 else g+180)
    x,y,g=punkt(BAHN[4][1],.70);o+=zug(x,y-4,g+180,.92)+notiz(590,793,"Landsturm, 3 Tage",14,-22)
    # Schilder und Orte
    o+=schild(330,322,"Silberwalde","#35633f")+schild(960,362,"Grenzstreifen","#6e6545",21)+schild(300,744,"Weizenbörde","#94700f",21)+schild(852,902,"Kohlengrund","#3a3532",21)+schild(1196,452,"Salzküste","#2f6f9c",21)
    for a in((150,440,"Tausendlinden"),(520,300,"Schattenweiler"),(500,470,"Lindenruh"),(720,300,"Pfostenwerda"),(1284,290,"Grußposten"),(556,690,"Garbenau"),(376,816,"Leerscheuer","start",5,12),(150,846,"Sackhausen"),(700,1140,"Tiefenbach"),(870,1140,"Hohlau"),(1010,1140,"Untersenken"),(1290,700,"Hellemünde"),(1240,868,"Pökelfurt"),(1176,492,"Trockenhude","start",5,12),(1350,790,"Knopfstrand")):o+=ort(*a)
    o+=notiz(250,560,"Die Helle",22,3,"#23404c")+notiz(1150,617,"Die Helle",18,-9,"#23404c" if SW else "#2a2118")+notiz(1512,606,"Farbe: siehe Tafel" if not SW else "Farbe: n. bew.",14,0,"#23404c")+notiz(1512,232,"Das Meer",24,0,"#23404c")+notiz(1512,254,"(nicht zuständig)",14,0,"#23404c")
    # Bleistift: Rand des Qualms
    if not SW:
        q=[(810+(340+10*math.sin(a*5)+7*math.cos(a*3))*math.cos(a),596+(258+9*math.sin(a*4))*math.sin(a)) for a in[i*math.pi/40 for i in range(81)]]
        o+='<path d="M'+' L'.join(f'{x:.0f},{y:.0f}' for x,y in q)+'" fill="none" stroke="#3b4a78" stroke-width="2.6" stroke-dasharray="13 6" opacity=".85"/>'+blei(1084,784,"Rand, Jahr 119",18,-38)+blei(1012,752,"Jahr 118",15,-44)
        o+='<path d="M'+' L'.join(f'{810+(x-810)*.9:.0f},{596+(y-596)*.9:.0f}' for x,y in q[4:16])+'" fill="none" stroke="#3b4a78" stroke-width="2" stroke-dasharray="4 7" opacity=".7"/>'+blei(1212,986,"Er wächst. Nicht zeigen! L. W.",17,-3)
    # Kartusche
    o+=G_(268,96,W_(X('-216,-54 216,-54 228,0 216,60 -216,60 -228,0',"#f7efd8",r=10),4)+T(0,-24,"AMTLICHE KARTE DES KÖNIGREICHS",14,TI)+T(0,18,"KESSELMARK",41,"#8f2f25",x2='font-weight="700" letter-spacing="4"')+T(0,44,"Druckfassung · Stand: Jahr 119 · 2 Pfennig" if SW else "vormals Lindenmark · Stand: Jahr 119",13,TI,x2='font-style="italic"'))
    o+=G_(1500,118,W_(C(0,0,56,"#f7efd8",1)+C(0,0,44,"#ecdcb4")+X('0,-48 12,0 0,48 -12,0',"#fbf5e2",r=1)+X('0,-48 12,0 -12,0',"#8f2f25",r=1),3.5)+T(0,-62,"N",24,TI))+notiz(1500,193,"Norden beantragt",14.5)
    # Zeichenerklaerung
    o+=W_(X('40,966 604,966 604,1166 40,1166',"#f7efd8",r=8),4)+T(322,990,"ZEICHENERKLÄRUNG",15,"#8f2f25",x2='font-weight="700" letter-spacing="2"')
    le=[(baum(0,8,1.0),"Wald, eingetragen"),(kiste(0,0,0),"Lieferung (zur Hauptstadt)"),(brief(0,0,0),"Vorschrift (von der Hauptstadt)"),(L('M-14,0 H14',9)+f'<path d="M-14,0 H14" stroke="#f3ead2" stroke-width="4.6" stroke-dasharray="8 6"/>',"Bahn, ohne Querverbindung"),
        (L('M-13,5 l8,-10 l9,10 l9,-10',7)+L('M-13,5 l8,-10 l9,10 l9,-10',3,"#c9b48e" if not SW else "#ffffff"),"Graben, in Betrieb"),(schaf(-3,-2,1,.85),"Schaf, ortskundig"),(G_(0,8,haus(0,0,.95,"#c99a5a","#8f4a32",random.Random(2))),"Dorf"),(G_(0,4,haus(0,8,.95,"#c99a5a","#8f4a32",random.Random(2))+f'<rect x="-16" y="2" width="32" height="12" fill="#f7efd8"/>'+L('M-16,2 H16',2.6)),"Dorf, im Sinken")]
    for i,(s,t) in enumerate(le):x,y=66+(i//4)*290,1020+(i%4)*36;o+=G_(x+6,y,s)+f'<text x="{x+36}" y="{y+5}" font-size="14.5" fill="{TI}" font-family="Georgia,\'DejaVu Serif\',serif">{t}</text>'
    o+=W_(X('1096,976 1560,976 1560,1166 1096,1166',"#f7efd8",r=8),4)+T(1328,1000,"AMTLICHE HINWEISE",15,"#8f2f25",x2='font-weight="700" letter-spacing="2"') if SW else W_(X('1096,1036 1560,1036 1560,1170 1096,1170',"#f7efd8",r=8),4)
    t_=["Entfernungen gelten nur in Richtung Hauptstadt.","Die Provinzen grenzen nicht aneinander.","Höhen im Kohlengrund ohne Gewähr.","Wer außerhalb wohnt, hat das zu melden."]
    y0=1024 if SW else 1060
    o+=''.join(f'<text x="1116" y="{y0+i*21}" font-size="13.4" fill="{TI}" font-family="Georgia,\'DejaVu Serif\',serif">§ {i+1}  {t}</text>' for i,t in enumerate(t_))
    y1=y0+94;o+=notiz(1116,y1,"i. A. des Königs:",14,0,TI,"start")+L(f'M1232,{y1} q8,-26 18,-6 t16,-4 t18,2 q10,-20 16,0 t22,-6 q14,10 30,-2',3,"#22386e")
    o+=G_(1500,y0+62,f'<g opacity=".82"><circle r="50" fill="none" stroke="#b23c1c" stroke-width="5"/><circle r="41" fill="none" stroke="#b23c1c" stroke-width="2"/>'+T(0,-12,"AMT FÜR",11,"#b23c1c")+T(0,5,"KARTEN",14,"#b23c1c")+T(0,20,"im Rückstand",9.5,"#b23c1c",x2='font-style="italic"')+'</g>',.9,-14)
    o+=notiz(1222,966 if SW else 1026,"Maßstab: nach Bedeutung",15)
    if not SW:o+=''.join(f'<path d="M{x},0 V1200" stroke="#fff" stroke-width="3" opacity=".28"/><path d="M{x+3},0 V1200" stroke="#5a3a18" stroke-width="3" opacity=".16"/>' for x in(533,1066))+'<path d="M0,600 H1600" stroke="#fff" stroke-width="3" opacity=".28"/><path d="M0,603 H1600" stroke="#5a3a18" stroke-width="3" opacity=".16"/>'
    return o+f'<rect x="12" y="12" width="1576" height="1176" fill="none" stroke="{TI}" stroke-width="7"/><rect x="23" y="23" width="1554" height="1154" fill="none" stroke="{TI}" stroke-width="2.5"/>'
if __name__=="__main__":
    p=karte();open(sys.argv[1],"w").write(K.svg(1600,1200,P.druck(p) if SW else p))
