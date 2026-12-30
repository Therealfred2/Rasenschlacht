"""Amtlicher Stadtplan von Koenigsdruck (1600 x 1200). Aufruf: python3 stadtplan.py ziel.svg"""
import sys,math,random
import karten as K, stars as S
from portraet import *
PAP="#ecdcb4";TI="#4a3524"
FB={i:t["haupt"] for i,t in S.TEAM.items()};FB.update(amt="#22406b",sturm="#4c9ac8",mauer="#7d8287",schatten="#1b1a22")
BZ=dict(
 rammer=("Hammerfeld","56,372 236,330 404,352 424,560 414,742 428,884 250,930 70,890"),
 jaeger=("Pfandwinkel","424,352 612,360 640,470 628,566 640,716 616,878 446,888 432,742 442,560"),
 sturm=("Hohenanker","470,150 640,108 900,96 1060,140 1080,330 860,350 628,344 474,334"),
 amt=("Registratur","634,362 860,368 1066,350 1074,470 1060,556 900,524 770,520 650,556 656,470"),
 gold=("Südufer","662,744 790,770 960,770 1078,738 1106,900 1066,1044 860,1072 650,1050 630,890"),
 mauer=("Eisenwall","1092,346 1300,322 1500,356 1532,560 1520,800 1478,908 1270,940 1122,896 1094,740 1078,560"))
FLUSS='M-20,640 C160,600 300,690 440,640 C540,604 590,600 650,630'
FLUSS2='M960,634 C1050,600 1120,650 1240,650 C1380,650 1460,720 1620,690'
RING='M330,470 C330,300 560,250 800,246 C1080,240 1300,300 1330,480 C1360,660 1330,820 1200,880 C1040,950 860,930 760,930 C560,930 420,860 372,780 C336,700 330,600 330,470Z'
def in_(p,x,y):
    q=[tuple(map(float,a.split(","))) for a in p.split()];c=False;j=len(q)-1
    for i in range(len(q)):
        if (q[i][1]>y)!=(q[j][1]>y) and x<(q[j][0]-q[i][0])*(y-q[i][1])/(q[j][1]-q[i][1])+q[i][0]:c=not c
        j=i
    return c
def haus(x,y,s,f,d,r):
    h=r.uniform(12,20);return f'<g transform="translate({x:.0f},{y:.0f}) scale({s:.2f})"><rect x="-9" y="{-h:.0f}" width="18" height="{h:.0f}" fill="{f}" stroke="{INK}" stroke-width="2.4"/><path d="M-12,{-h:.0f} L0,{-h-11:.0f} L12,{-h:.0f}Z" fill="{d}" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/><rect x="-3" y="{-h+5:.0f}" width="6" height="6" fill="#ffe9a6"/></g>'
def W_(o,w=4):return o.replace('stroke-width="7"',f'stroke-width="{w}"').replace('stroke-width="6"',f'stroke-width="{w}"').replace('stroke-width="5"',f'stroke-width="{max(2.5,w-1)}"')
def kessel(x,y,f,s=1):
    """Kesselhaus: genieteter Blechkessel auf Mauersockel, mit Feuertuer, Druckanzeige, Rohr und Schlot"""
    d=dkl(f,.32);h=hell(f,.18);o=''.join(C(a,b,q,"#6b6b68").replace("/>",f' opacity="{p}"/>') for a,b,q,p in((40,-124,10,.45),(52,-145,14,.32),(70,-168,19,.2)))
    o+=X('20,-50 23,-108 41,-108 44,-50',d,r=1)+X('18,-116 46,-116 46,-105 18,-105',BR,r=1)+X('21,-82 43,-82 43,-76 21,-76',BR,r=1)          # Schlot mit Ringen
    o+=X('-52,-6 -52,-54 -40,-70 40,-70 52,-54 52,-6',f,[('16,-90 80,-90 80,20 16,20',d),('-60,-54 -40,-74 14,-74 14,-60 -60,-46',h)],2)     # Kesselkoerper
    o+=L('M-52,-54 H52 M-26,-70 V-6 M28,-70 V-6',2.6,INK,.6)+''.join(C(a,b,1.9,BR) for b in(-61,-47,-12) for a in(-45,-33,-19,-7,7,21,35,45))
    o+=X('-34,-78 -10,-78 -10,-70 -34,-70',BR,r=1)+L('M-22,-78 V-88 M-29,-88 H-15',4)                                       # Sicherheitsventil
    o+=L('M52,-36 H66 V-2',11)+L('M52,-36 H66 V-2',5,"#a9aeb1")+C(66,-20,6,"#b23c1c",1)                                  # Rohr mit Handrad
    o+=X('-15,-6 -15,-32 15,-32 15,-6',"#2b2622",r=2)+R(-10,-27,20,17,"#ff9a3c",0,1)+L('M-10,-21 H10 M-10,-15 H10',2.6)            # Feuertuer
    o+=C(0,-51,12.5,"#fbf5e2",1)+''.join(L(f'M{9.5*math.cos(a):.1f},{-51+9.5*math.sin(a):.1f} L{7*math.cos(a):.1f},{-51+7*math.sin(a):.1f}',1.5) for a in[math.radians(g) for g in range(-210,40,40)])+L('M0,-51 L7,-58',3.4,"#b23c1c")
    o+=X('-60,-6 60,-6 60,12 -60,12',"#a5674a",[('16,-10 80,-10 80,20 16,20',"#7d4a33")],1)+L('M-60,3 H60 M-40,-6 V3 M-14,-6 V3 M14,-6 V3 M40,-6 V3 M-52,3 V12 M-27,3 V12 M0,3 V12 M27,3 V12 M52,3 V12',2,INK,.6)
    return f'<g transform="translate({x},{y}) scale({s})">{W_(o,3.6)}</g>'
def stadion(x,y,f,s=1,leuchtet=0):
    glanz="".join(L(f'M{74*math.cos(a):.0f},{47*math.sin(a):.0f} L{90*math.cos(a):.0f},{57*math.sin(a):.0f}',5) for a in[i*math.pi/10 for i in range(20)]) if SW else E(0,0,96,60,"#c6e03a").replace("/>",' opacity=".4"/>')
    o=(glanz if leuchtet else "")+E(0,0,66,40,f,0,1)+E(0,-3,50,28,dkl(f,.3),0,1)+E(0,-3,40,21,"#8fd13a" if leuchtet else "#6b9f57",0,1)+L('M-20,-20 V14 M0,-24 V18 M20,-20 V14',2.4,"#f3f1ea")
    return f'<g transform="translate({x},{y}) scale({s})">{W_(o)}</g>'
def schild(x,y,t,f,sz=23,d=0):
    if SW:f="#000000"
    w=len(t)*sz*.66+30;return f'<g transform="translate({x},{y}) rotate({d})">'+W_(X(f'{-w/2},{-sz*.8} {w/2},{-sz*.8} {w/2+13},0 {w/2},{sz*.62} {-w/2},{sz*.62} {-w/2-13},0',f,r=4),3.5)+T(0,sz*.26,t.upper(),sz*.86,"#fbf5e2",x2='font-weight="700" letter-spacing="1.5"')+'</g>'
def zahl(x,y,n):return C(x,y,13,"#fbf5e2")+f'<circle cx="{x}" cy="{y}" r="13" fill="none" stroke="{INK}" stroke-width="2.8"/>'+T(x,y+6,str(n),16,INK)
def notiz(x,y,t,sz=17,d=0,f=TI,an="middle"):return f'<text x="{x}" y="{y}" font-size="{sz}" fill="{f}" text-anchor="{an}" font-family="Georgia,\'DejaVu Serif\',serif" font-style="italic" transform="rotate({d},{x},{y})">{t}</text>'
def baum(x,y,s=1):return f'<g transform="translate({x:.0f},{y:.0f}) scale({s:.2f})"><path d="M0,8 V-4" stroke="{TI}" stroke-width="3.5"/><path d="M-9,-2 Q-13,-16 0,-22 Q13,-16 9,-2Z" fill="#8aa66a" stroke="{TI}" stroke-width="2.2"/></g>'
def G_(x,y,o,s=1,d=0):return f'<g transform="translate({x},{y}) rotate({d}) scale({s})">{o}</g>'

SW=0   # 1 = Druckfassung in Schwarz-Weiss
def plan():
    r=random.Random(19);o='''<defs><filter id="pk" x="0" y="0" width="1600" height="1200" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".012 .016" numOctaves="4" seed="8"/><feColorMatrix type="matrix" values="0 0 0 0 .48 0 0 0 0 .33 0 0 0 0 .14 0 1.5 0 0 -.62"/></filter>
<linearGradient id="fl" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1600" y2="0"><stop offset="0" stop-color="#8fb7c4"/><stop offset=".08" stop-color="#8fb7c4"/><stop offset=".2" stop-color="#b0714a"/><stop offset=".4" stop-color="#a5764f"/><stop offset=".55" stop-color="#9a7a5a"/><stop offset=".64" stop-color="#9a4fb0"/><stop offset=".72" stop-color="#b9cf3c"/><stop offset=".8" stop-color="#d0703a"/><stop offset="1" stop-color="#6d6250"/></linearGradient></defs>'''
    o+=R(0,0,1600,1200,"#ffffff" if SW else PAP,0)+('' if SW else '<rect width="1600" height="1200" filter="url(#pk)" opacity=".55"/>')
    # Umland: Waelder, die es nicht mehr gibt
    for cx,cy,a,b,n in((236,214,170,66,46),(1262,206,140,58,44),(1330,1040,150,60,0),(330,1030,150,70,0)):
        l=sorted([(cy+b*math.sin(t)*q,cx+a*math.cos(t)*q) for t,q in((r.uniform(0,6.28),r.uniform(0,1)**.5) for _ in range(n))])
        o+=''.join(baum(x,y,r.uniform(.85,1.15)) for y,x in l)
    o+=notiz(228,289,"Silberwald (gerodet im Jahr 14, Berichtigung folgt)",14.5)+notiz(1312,284,"Eichforst (ebenfalls)",15.5)
    # Bezirke
    for i,(n,p) in BZ.items():o+=(f'<path d="{weich(p,34)}" fill="url(#bz_{i})"/>' if SW else f'<path d="{weich(p,34)}" fill="{FB[i]}" opacity=".27"/>')+f'<path d="{weich(p,34)}" fill="none" stroke="{FB[i]}" stroke-width="5" stroke-dasharray="16 7" opacity=".85"/>'
    # Huegel Hohenanker
    o+=''.join(L(f'M{500+i*34},{332-i*30} Q{770},{250-i*62} {1050-i*34},{326-i*30}',3,"#4c7f9c",.4) for i in range(4))
    # Fluss mit Insel
    for w,c in((92,INK),(82,"#ffffff" if SW else "url(#fl)")):
        o+=''.join(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}"/>' for d in(FLUSS,FLUSS2))+f'<ellipse cx="805" cy="640" rx="{188 if c==INK else 183}" ry="{116 if c==INK else 111}" fill="{c}"/>'
    o+=''.join(L(f'M{x},{y} q14,-7 28,0 t28,0',3,"#fff",.5) for x,y in((70,628),(190,650),(500,620),(1080,626),(1230,652),(1380,668),(1500,706)))
    if SW:o+=''.join(L(f'M{x},{y} q12,-6 24,0 t24,0',2.2) for x,y in((28,664),(120,662),(200,634),(330,676),(410,622),(452,664),(560,604),(596,636),(1010,602),(1070,646),(1210,668),(1360,652),(1400,706),(1520,712),(640,694),(700,556),(880,740),(930,566),(660,592)))
    o+=E(805,640,136,68,"#d9d3b4")+f'<ellipse cx="805" cy="640" rx="136" ry="68" fill="{"#ffffff" if SW else FB["falken"]}" opacity=".25"/><ellipse cx="805" cy="640" rx="136" ry="68" fill="none" stroke="{INK}" stroke-width="4"/>'
    # Ringbahn
    o+=f'<path d="{RING}" fill="none" stroke="{INK}" stroke-width="11"/><path d="{RING}" fill="none" stroke="#f3ead2" stroke-width="6" stroke-dasharray="12 9"/>'
    # Sperrflaechen fuer Haeuser
    frei=[]
    def sp_(x,y,a,b):frei.append((x,y,a,b))
    L_=[]  # Symbole mit Tiefe
    def setz(x,y,a,b,f):sp_(x,y,a,b);L_.append((y,f))
    K_=dict(rammer=(180,500),jaeger=(530,506),sturm=(560,270),amt=(706,478),gold=(724,880),mauer=(1210,500))
    for i,(x,y) in K_.items():setz(x,y-30,74,74,kessel(x,y,FB[i],.82 if i=="amt" else 1.0))
    ST_=dict(rammer=(262,800),jaeger=(534,790),sturm=(930,210),amt=(984,436),gold=(900,960),mauer=(1392,822))
    for i,(x,y) in ST_.items():setz(x,y,84,56,stadion(x,y,FB[i],.84 if i=="amt" else 1.0,i=="gold"))
    # Wahrzeichen
    schl=''.join(X(f'{x},0 {x},{-h} {x+7},{-h} {x+18},{-h} {x+22},0',"#7a3a26",r=2)+C(x+12,-h-14,9,"#5c5650").replace("/>",' opacity=".5"/>')+C(x+22,-h-32,13,"#5c5650").replace("/>",' opacity=".32"/>') for x,h in((-60,86),(-28,112),(6,74),(38,98)))+X('-74,24 -74,-22 -46,-42 -46,-22 -14,-42 -14,-22 18,-42 18,-22 50,-42 50,-22 78,-22 78,24',"#5a2a1c",r=2)+''.join(R(-60+i*26,-6,13,16,"#ff9a3c",0,2) for i in range(5))
    setz(312,420,86,78,G_(306,440,W_(schl),.92))
    moe=X('-46,20 -46,-30 -8,-30 -8,20',"#7a4e24",r=3)+L('M-27,-28 V18',3)+X('-4,20 -4,-8 50,-8 50,20',"#3a2110",r=3)+X('-8,-2 54,-2 54,8 -8,8',"#f7efd8",r=2)+Y('M4,-10 V-34 Q4,-48 23,-48 Q42,-48 42,-34 V-10Z',"#8f2f25")
    setz(556,708,60,44,G_(556,712,W_(moe),1.0))
    sl=X('-62,18 -62,-22 62,-22 62,18',"#efe9da",[('4,-40 80,-40 80,30 4,30',"#cfc8b6")],3)+X('-68,-20 -50,-40 50,-40 68,-20',"#2b3a5c",r=2)+X('-17,18 -17,-52 0,-66 17,-52 17,18',"#efe9da",r=3)+R(-7,-48,14,17,"#f5cf6b",0,6)+''.join(X(f'{q*66-11},18 {q*66-11},-44 {q*66+11},-44 {q*66+11},18',"#f7f2e4",r=2)+X(f'{q*66-14},-44 {q*66},-70 {q*66+14},-44',"#2b3a5c",r=2) for q in(-1,1))+''.join(R(x,-10,7,11,"#f5cf6b",0,2) for x in(-46,-32,26,40))
    L_.append((650,G_(770,652,W_(sl),1.0)));L_.append((676,stadion(866,676,FB["falken"],.62)));L_.append((694,kessel(716,686,FB["falken"],.52)))
    L_.append((640,W_(X('880,640 880,616 914,616 914,640',"#d9d3c0",r=2)+X('874,616 897,600 920,616',"#8b8f92",r=2)+L('M897,622 v12 M891,628 h12',3.5,"#b23c1c"),3)))
    ar=X('-88,20 -88,-34 88,-34 88,20',"#d9c48e",[('10,-50 100,-50 100,40 10,40',"#bfa668")],3)+X('-32,20 -32,-52 32,-52 32,20',"#e8d6a4",r=2)+X('-40,-50 0,-76 40,-50',"#22406b",r=2)+''.join(R(x,-24,9,12,"#6b5433",0,1)+R(x,-4,9,12,"#6b5433",0,1) for x in(-78,-62,-46,38,54,70))+T(0,-20,"313",19,"#b23c1c")
    setz(842,450,84,50,G_(842,468,W_(ar),.78))
    L_.append((156,G_(700,176,W_(K.schiff(0,0,.62,"#5b8fb0")))));L_.append((150,G_(1010,150,K.schiff(0,0,.4,"#7fa9c2"))))
    mast=L('M-15,40 L0,-60 L15,40 M-11,12 H11 M-7,-14 H7',10)+L('M-15,40 L0,-60 L15,40 M-11,12 H11 M-7,-14 H7',5,"#7a5236");setz(790,230,34,60,G_(792,232,W_(mast)))
    tu=''.join(X(f'{x-12},16 {x-8},{-h} {x+8},{-h} {x+12},16',"#4b2170",r=2)+Y(f'M{x-12},{-h} Q{x},{-h-22} {x+12},{-h}Z',"#c6e03a" if j%2 else "#7b35b0")+R(x-3,-h+12,6,8,"#c6e03a",0,2) for j,(x,h) in enumerate(((-66,54),(-34,78),(0,58),(34,86),(64,50))))
    setz(1000,836,86,72,G_(1000,870,W_(tu),.95))
    ma=X('-116,60 -116,-30 116,-30 116,60',"#8b9094",r=3)+X('-96,46 -96,-14 96,-14 96,46',"#a9aeb1",r=3)+X('-58,34 -58,-34 58,-34 58,34',"#6a6e72",r=3)+''.join(R(-48+i*20,-22+j*24,10,14,"#22262a",0,2) for i in range(5) for j in range(2))+''.join(X(f'{q*112-15},64 {q*112-15},-46 {q*112+15},-46 {q*112+15},64',"#585d61",r=2)+X(f'{q*112-20},-44 {q*112},-66 {q*112+20},-44',"#7a4a3a",r=2)+C(q*112,-30,5,"#fff3c4") for q in(-1,1))
    setz(1370,540,132,72,G_(1372,532,W_(ma),1.0))
    bf=X('-80,18 -80,-18 80,-18 80,18',"#b9855a",r=3)+Y('M-60,-16 Q-60,-52 0,-52 Q60,-52 60,-16Z',"#d9c9a0")+L('M-40,-16 V-40 M-20,-16 V-49 M0,-16 V-52 M20,-16 V-49 M40,-16 V-40',3)+C(0,-32,11,"#fbf5e2",1)+L('M0,-32 V-39 M0,-32 l5,3',3)+''.join(L(f'M{-70+i*10},20 V56',3.2) for i in range(12))+L('M66,20 V56',4.5,"#b23c1c")
    setz(1176,824,90,60,G_(1190,812,W_(bf),.88))
    vh=X('-32,18 -32,-20 32,-20 32,18',"#c98f6c",r=3)+X('-40,-18 0,-46 40,-18',"#8f2f25",r=3)+C(0,-2,11,BR,1)+L('M-11,-2 H11 M0,-13 V9',3)
    setz(478,920,46,40,G_(478,930,W_(vh),.95))
    # Bruecken
    def br(x,y,d,l,f="#c9b48e"):return G_(x,y,W_(X(f'{-13},{-l} {13},{-l} {13},{l} {-13},{l}',f,r=2))+''.join(L(f'M-13,{t} H13',2.5) for t in range(-l+12,l,14)),1,d)
    for a in(br(300,650,2,58),br(488,628,-6,56),br(1300,656,0,58)):L_.append((600,a))
    L_.append((560,br(800,556,0,40)));L_.append((720,br(800,730,0,42)))
    # Haeuser
    fa=dict(rammer=["#b9694a","#a55a3e","#c27a58"],jaeger=["#c99a5a","#b98a4a","#d6ab6c"],sturm=["#e4e0d2","#cfe0e6","#f0e6c8"],amt=["#dcc890","#cdb67a","#e6d6a6"],gold=["#c9a6d6","#b48cc6","#d6c0a0"],mauer=["#b6b9ba","#a3a7a9","#c4b8a6"])
    for i,(n,p) in BZ.items():
        q=[tuple(map(float,a.split(","))) for a in p.split()];xs=[a[0] for a in q];ys=[a[1] for a in q];k=[]
        for _ in range(2600):
            x,y=r.uniform(min(xs)+20,max(xs)-20),r.uniform(min(ys)+34,max(ys)-12)
            if not(in_(p,x-14,y) and in_(p,x+14,y) and in_(p,x,y-24)):continue
            if any(abs(x-a)<c and abs(y-8-b)<d for a,b,c,d in frei+TX):continue
            fy=640+(18*math.sin(x/95) if x<650 or x>960 else 0)
            if abs(y-10-fy)<(66 if x<650 or x>975 else 132) or any(abs(x-a)<27 and abs(y-b)<25 for a,b in k):continue
            if (x-1012)**2/92**2+(y-514)**2/74**2<1.1:continue
            if any((x-a)**2+(y-8-b)**2<27**2 for a,b in RP):continue
            k.append((x,y))
        L_.extend((y,haus(x,y,r.uniform(.95,1.18),r.choice(fa[i]),dkl(FB[i],.12),r)) for x,y in k)
    o+=''.join(f for _,f in sorted(L_,key=lambda a:a[0]))
    # Siegelgrund: der weisse Fleck
    pt=[];
    for i in range(26):
        a=i*2*math.pi/26;q=1+.09*math.sin(i*2.3)+.06*math.cos(i*4.1);pt.append(f'{1012+86*q*math.cos(a):.0f},{516+50*q*math.sin(a):.0f}')
    o+=f'<path d="{weich(" ".join(pt),14)}" fill="#fbf8ee" stroke="{TI}" stroke-width="2.6" stroke-dasharray="3 7" stroke-linecap="round"/>'+notiz(1012,512,"Hier ist nichts.",17)+notiz(1012,533,"(geprüft)",13)
    # Beschriftung
    o+=schild(172,350,"Hammerfeld",dkl(FB["rammer"],.1))+schild(530,382,"Pfandwinkel","#94600f",20)+schild(760,122,"Hohenanker","#2f6f9c")+schild(842,376,"Registratur",FB["amt"],20)+schild(806,588,"Schlossinsel",FB["falken"],17)+schild(860,1040,"Südufer",FB["gold"])+schild(1310,372,"Eisenwall","#5d6064")
    o+=notiz(120,636,"Die Helle",25,-5,"#23404c")+notiz(1470,692,"Die Helle",25,4,"#23404c" if SW else "#fbf5e2")+notiz(1140,672 if not SW else 638,"Farbe: nicht bewilligt" if SW else "heute: siehe Tafel",15,2,"#23404c" if SW else "#fbf5e2")
    for n,(x,y) in enumerate(((112,446),(238,842),(312,506),(462,470),(590,824),(556,750),(494,214),(988,232),(700,216),(652,440),(842,496),(1042,410),(690,656),(906,704),(926,604),(672,820),(964,990),(1078,830),(1272,440),(1444,858),(1514,520),(1278,836),(524,922),(828,716)),1):o+=zahl(x,y,n)
    # Pfeile der Ringbahn, Uhrzeigersinn
    for x,y,d in((520,266,-14),(1200,300,24),(1340,600,92),(1100,918,172),(650,924,186),(345,620,-92)):o+=G_(x,y,W_(X('-14,-13 16,0 -14,13 -6,0',"#b23c1c",r=2),3),1,d)
    # Wasserwerk
    o+=L('M1456,708 V738',12)+L('M1456,708 V738',6,"#8b9094")+schild(1452,750,"Trinkwasser","#23404c",15)
    # Kopfkartusche
    o+=G_(268,96,W_(X('-216,-54 216,-54 228,0 216,60 -216,60 -228,0',"#f7efd8",r=10),4)+T(0,-24,"AMTLICHER PLAN DER HAUPT- UND RESIDENZSTADT",12,TI)+T(0,18,"KÖNIGSDRUCK",39,"#8f2f25",x2='font-weight="700" letter-spacing="4"')+T(0,44,"Druckfassung · Stand: Jahr 119 · 2 Pfennig" if SW else "Stand: Jahr 119 · gültig ab: wird bekannt gegeben",13,TI,x2='font-style="italic"'))
    # Kompass
    o+=G_(1500,118,W_(C(0,0,56,"#f7efd8",1)+C(0,0,44,"#ecdcb4")+X('0,-48 12,0 0,48 -12,0',"#fbf5e2",r=1)+X('0,-48 12,0 -12,0',"#8f2f25",r=1),3.5)+T(0,-62,"N",24,TI))+notiz(1500,196,"Norden vorläufig",14.5)
    # Legende
    lg=["Hammerkessel","Alte Gießhalle","Walzwerke","Münzkessel","Hof der Pfandkammer","Versteigerungsplatz","Hebekessel","Landefeld","Luftschiffhafen","Aktenkessel","Zentralarchiv, Schalter 313","Innenhof des Archivs","Schlosskessel","Exerzierplatz","Armenhospital","Retortenkessel","Der Krater","Die sieben Türme (fünf)","Pumpkessel","Gefängnishof","Zuchthaus","Zentralbahnhof","Haus der Ventilwärter","Hellebrücke"]
    o+=W_(X('40,966 610,966 610,1166 40,1166',"#f7efd8",r=8),4)+T(325,990,"ZEICHENERKLÄRUNG",15,"#8f2f25",x2='font-weight="700" letter-spacing="2"')
    for i,t in enumerate(lg):
        x=(58,232,430)[i//8];y=1012+(i%8)*19;o+=f'<text x="{x}" y="{y}" font-size="12.2" fill="{TI}" font-family="Georgia,\'DejaVu Serif\',serif"><tspan font-weight="700">{i+1}</tspan>  {t}</text>'
    # Vermerke und Stempel
    o+=W_(X('1096,966 1560,966 1560,1166 1096,1166',"#f7efd8",r=8),4)+T(1328,992,"GENEHMIGUNGSVERMERK",15,"#8f2f25",x2='font-weight="700" letter-spacing="2"')
    for i,t in enumerate(["Die Benutzung dieses Plans ist genehmigungspflichtig.","Zur Orientierung nicht geeignet.","Ringbahn nur im Uhrzeigersinn.","Verlaufen gilt als Umzug und ist anzuzeigen.","Farben sind mitzudenken (Haushaltslage)." if SW else "Fehlende Wälder sind mitzudenken."]):o+=f'<text x="1116" y="{1018+i*21}" font-size="13.4" fill="{TI}" font-family="Georgia,\'DejaVu Serif\',serif">§ {i+1}  {t}</text>'
    o+=notiz(1116,1138,"i. A. des Königs:",14,0,TI,"start")+L('M1232,1138 q8,-26 18,-6 t16,-4 t18,2 q10,-20 16,0 t22,-6 q14,10 30,-2',3,"#22386e")+notiz(1296,1157,"(Automat)",12.5)
    o+=f'<g transform="translate(1490,1098) rotate(-15) scale(.92)" opacity=".82"><circle r="62" fill="none" stroke="#b23c1c" stroke-width="6"/><circle r="51" fill="none" stroke="#b23c1c" stroke-width="2.5"/>'+T(0,-20,"VORGANG 313",12,"#b23c1c")+T(0,6,"GENEHMIGT",15.5,"#b23c1c")+T(0,26,"ohne Farbe" if SW else "unter Vorbehalt",11,"#b23c1c",x2='font-style="italic"')+'</g>'
    o+=notiz(1328,952,"Maßstab 1 : ungefähr",15)
    # Rahmen, Falten, Fleck
    if not SW:o+=''.join(f'<path d="M{x},0 V1200" stroke="#fff" stroke-width="3" opacity=".28"/><path d="M{x+3},0 V1200" stroke="#5a3a18" stroke-width="3" opacity=".16"/>' for x in(533,1066))+'<path d="M0,600 H1600" stroke="#fff" stroke-width="3" opacity=".28"/><path d="M0,603 H1600" stroke="#5a3a18" stroke-width="3" opacity=".16"/>'
    if not SW:o+=f'<g opacity=".28" fill="none" stroke="#6b3f1c"><ellipse cx="700" cy="1118" rx="50" ry="47" stroke-width="7"/><ellipse cx="701" cy="1117" rx="44" ry="42" stroke-width="2"/></g>'
    return o+f'<rect x="12" y="12" width="1576" height="1176" fill="none" stroke="{TI}" stroke-width="7"/><rect x="23" y="23" width="1554" height="1154" fill="none" stroke="{TI}" stroke-width="2.5"/>'
# Freiraum fuer Schilder (Mitte x, y, halbe Breite, halbe Hoehe) und Ringbahnpunkte
TX=[(172,350,118,26),(530,382,112,22),(760,122,120,24),(842,376,110,22),(860,1040,96,24),(1310,372,104,24),(238,842,18,18),(590,824,18,18),(988,232,18,18),(700,176,76,36),(1010,150,52,26),(964,990,18,18),(1444,858,18,18),(1454,742,94,40),(478,922,60,40),(1278,836,18,18),(1078,830,18,18)]
def ringpunkte():
    import re
    z=list(map(float,re.findall(r'-?\d+',RING)));p=(z[0],z[1]);o=[];z=z[2:]
    for i in range(0,len(z),6):
        a,b,c=(z[i],z[i+1]),(z[i+2],z[i+3]),(z[i+4],z[i+5])
        for k in range(26):t=k/26;o.append(tuple((1-t)**3*p[j]+3*(1-t)**2*t*a[j]+3*(1-t)*t*t*b[j]+t**3*c[j] for j in(0,1)))
        p=c
    return o
RP=ringpunkte()
# ---------- Druckfassung: Schraffuren statt Farben ----------
def schraffur(n,abstand,w,winkel,kreuz=0,grund="#fff"):
    k=f'<path d="M0,0 H{abstand}" stroke="#000" stroke-width="{w}"/>' if kreuz else ""
    return f'<pattern id="{n}" patternUnits="userSpaceOnUse" width="{abstand}" height="{abstand}" patternTransform="rotate({winkel})"><rect width="{abstand}" height="{abstand}" fill="{grund}"/><path d="M0,0 V{abstand}" stroke="#000" stroke-width="{w}"/>{k}</pattern>'
def punkte(n,a,q):return f'<pattern id="{n}" patternUnits="userSpaceOnUse" width="{a}" height="{a}" patternTransform="rotate(45)"><rect width="{a}" height="{a}" fill="#fff"/><circle cx="{a/2}" cy="{a/2}" r="{q}" fill="#000"/></pattern>'
MUSTER='<defs>'+punkte("t1",5,.75)+schraffur("t2",4.2,1.15,45)+schraffur("t3",3.4,1.35,45,1)+schraffur("bz_rammer",13,1,45)+schraffur("bz_jaeger",13,1,0)+punkte("bz_sturm",12,1.1)+schraffur("bz_amt",15,.9,0,1)+schraffur("bz_gold",13,1,-45)+schraffur("bz_mauer",13,1,90)+'</defs>'
def druck(o):
    """Uebersetzt jede Farbe in Weiss, Punkte, Schraffur oder Schwarz"""
    import re
    o=o.replace('stroke="#7a5236"','stroke="#ffffff"').replace('stroke="#8b9094"','stroke="#ffffff"')
    o=re.sub(r'(<path [^>]*?fill="#(?:5b8fb0|7fa9c2)")/>',r'\1 stroke="#000" stroke-width="5"/>',o)
    def hell_(c):
        v=[int(c[i:i+2],16)/255 for i in(1,3,5)] if len(c)==7 else [int(a*2,16)/255 for a in c[1:]]
        y=sum(k*(a/12.92 if a<=.04045 else((a+.055)/1.055)**2.4) for k,a in zip((.2126,.7152,.0722),v));return 116*y**(1/3)-16 if y>.0089 else 903.3*y
    ton=lambda c:"#fff" if hell_(c)>70 else "url(#t1)" if hell_(c)>54 else "url(#t2)" if hell_(c)>36 else "url(#t3)" if hell_(c)>19 else "#000"
    sw=lambda c:"#fff" if hell_(c)>70 else "#000"
    o=re.sub(r'(<circle [^>]*?)fill="#(?:6b6b68|5c5650)"([^>]*?) opacity="[.\d]+"/>',r'\1fill="#fff" stroke="#000" stroke-width="1.8"\2/>',o)
    def tag(m):
        t=m[0]
        if t.startswith(("<pattern","<stop")):return t
        if t.startswith(("<text","<tspan")):t=re.sub(r'fill="(#[0-9a-fA-F]{3,6})"',lambda a:f'fill="{sw(a[1])}"',t)
        else:t=re.sub(r'fill="(#[0-9a-fA-F]{3,6})"',lambda a:f'fill="{ton(a[1])}"',t)
        t=re.sub(r'stroke="(#[0-9a-fA-F]{3,6})"',lambda a:f'stroke="{sw(a[1])}"',t)
        return re.sub(r' opacity="[.\d]+"','',t)
    return MUSTER+re.sub(r'<[a-z][^>]*>',tag,o)
if __name__=="__main__":
    SW=int("druck" in sys.argv);p=plan();open(sys.argv[1],"w").write(K.svg(1600,1200,druck(p) if SW else p))
