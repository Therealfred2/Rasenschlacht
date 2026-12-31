"""Der Landsturm: Uniform von vorn und hinten, sieben Koepfe (Reihe E). Aufruf: python3 landsturm.py zielordner"""
import sys,os,math,random
import karten as K, stars as S
from portraet import *
from portraet import _n
from trainer import wange,tafel
from bewohner import an,blattp,PA,WS
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
SACK="#c9ab78";HOLZ="#9a6c3c";ZINN="#a3abb0";RAND="#7d6238"
def ps(x,y,t,sz,f="#5a3a22",o=.85,d=0):
    """Schablonenschrift auf dem Sack"""
    return f'<text x="{x}" y="{y}" font-size="{sz}" fill="{f}" opacity="{o}" text-anchor="middle" font-weight="700" letter-spacing="1" font-family="\'DejaVu Sans Mono\',monospace" transform="rotate({d},{x},{y})">{t}</text>'
gewebe=lambda x0,x1,y0,y1:L(''.join(f'M{x},{y0} V{y1} ' for x in range(x0,x1,13)),1.3,"#7d6238",.35)+L(''.join(f'M{x0},{y} H{x1} ' for y in range(y0,y1,13)),1.3,"#7d6238",.35)
def aehre(x,y,d=0,s=1,c="#e0b53a"):return an(L('M0,40 V-10',8)+L('M0,40 V-10',3.5,"#b98a2c")+''.join(Y(f'M0,{-6-i*12} q{q*15},-4 {q*13},-19 q{-q*13},3 {-q*13},19Z',c,w=3.5) for i in range(4) for q in(-1,1))+Y('M0,-52 q-8,-12 0,-24 q8,12 0,24Z',c,w=3.5),x,y,d,s)
# ---------- ganze Figur ----------
def k_topf(c,y,k):
    o=K.P(f'M{c-k*1.08},{y-k*.1} L{c-k*1.0},{y-k*1.12} Q{c},{y-k*1.3} {c+k*1.0},{y-k*1.12} L{c+k*1.08},{y-k*.1} Q{c},{y-k*.36} {c-k*1.08},{y-k*.1}Z',ZINN)
    o+=f'<path d="M{c+k*.3},{y-k*1.2} L{c+k*1.0},{y-k*1.12} L{c+k*1.08},{y-k*.1} L{c+k*.42},{y-k*.24}Z" fill="#000" opacity=".2"/>'+K.L(f'M{c-k*.8},{y-k*.4} L{c-k*.74},{y-k*.96}',"#fff",6,'opacity=".6"')+K.P(f'M{c-k*1.2},{y+2} Q{c},{y-k*.42} {c+k*1.2},{y+2} L{c+k*1.16},{y-k*.2} Q{c},{y-k*.6} {c-k*1.16},{y-k*.2}Z',"#868f95")
    return o+''.join(K.L(f'M{c+q*k*1.02},{y-k*.82} q{q*k*.42},{-k*.02} {q*k*.4},{k*.2} q{-q*k*.02},{k*.18} {-q*k*.36},{k*.14}',INK,13)+K.L(f'M{c+q*k*1.02},{y-k*.82} q{q*k*.42},{-k*.02} {q*k*.4},{k*.2} q{-q*k*.02},{k*.18} {-q*k*.36},{k*.14}',"#868f95",5.5) for q in(-1,1))
def web(b):x,y=b["sh"],b["top"];return ''.join(K.L(f'M{300-x},{y+i*11} H{300+x}',"#7d6238",1.2,'opacity=".4"') for i in range(20))
def dauben(b):
    """Fassdauben ueber den Schulterplatten"""
    t,s=b["top"],b["sh"];o=""
    for q in(-1,1):
        x=lambda v:300+q*v
        o+=''.join(K.L(f'M{x(s*(.62+i*.17))},{t-8-i*3+(i>2)*8} L{x(s*(.66+i*.19))},{t+38+i*4}',"#5a3a1c",2.6,'opacity=".75"') for i in range(4))+K.L(f'M{x(s*.5)},{t+30} Q{x(s*.95)},{t+18} {x(s+36)},{t+44}',"#5d6163",6)
    return o+K.L(f'M{300-b["hi"]-8},{b["wa"]+2} Q300,{b["wa"]+20} {300+b["hi"]+8},{b["wa"]+2}',"#e0c48e",11)+K.L(f'M{300-b["hi"]-8},{b["wa"]+2} Q300,{b["wa"]+20} {300+b["hi"]+8},{b["wa"]+2}',"#a8854e",3,'stroke-dasharray="6 6"')+K.L(f'M292,{b["wa"]+12} q-16,30 -10,54 M306,{b["wa"]+12} q18,26 14,48',INK,10)+K.L(f'M292,{b["wa"]+12} q-16,30 -10,54 M306,{b["wa"]+12} q18,26 14,48',"#e0c48e",5)
def flicken(b):
    y=b["wa"]+70;return K.R(244,y,30,30,"#5b7f9b",1,2,f'transform="rotate(-8,259,{y+15})"')+K.R(330,y+18,28,26,"#8f4a32",1,2,f'transform="rotate(9,344,{y+31})"')
def bg_feld():
    r=random.Random(2);o=K.C(470,170,58,"#fff3c4",0)+''.join(f'<path d="M-20,{560+i*34} Q300,{540+i*30} 620,{560+i*34} V760 H-20Z" fill="{c}"/>' for i,c in enumerate(("#c9a23c","#d6b24c","#e2c25c","#d6b24c")))
    o+=''.join(K.L(f'M{x},{y} l{r.uniform(-3,3):.0f},-18',"#a37c22",2.5) for x,y in((r.randint(0,600),r.randint(580,735)) for _ in range(150)))
    o+='<g transform="translate(92,520)">'+K.P('M-26,60 L-15,-26 H15 L26,60Z',"#8a7a5c")+K.P('M-19,-24 L0,-48 L19,-24Z',"#6b4a32")+''.join(f'<g transform="rotate({a},0,-24)">'+K.L('M0,-24 V-104',INK,5)+K.P('M3,-40 H20 V-102 H3Z',"#e6d6ad")+'</g>' for a in(25,115,205,295))+'</g>'
    return o+f'<path d="M-20,390 H620 V330 Q300,300 -20,330Z" fill="#8a8a86" opacity=".28"/>'
def w_sturm():return K.P('M-26,-14 Q-34,20 -24,40 Q0,50 24,40 Q34,20 26,-14 Q0,-4 -26,-14Z',"#d9bd88")+K.P('M-24,-14 Q-30,-32 -14,-30 Q0,-40 14,-30 Q30,-32 24,-14 Q0,-6 -24,-14Z',"#c9ab78")+K.L('M-25,-14 Q0,-5 25,-14',"#8f2f25",5)+K.T(0,26,"50",24,"#5a3a22")
def brust(rueck):
    def f(b):
        o=web(b)+f'<g transform="translate(300,0)">'
        if rueck:o+=ps(-6,358,"WEIZEN-",25)+ps(-6,384,"BÖRDE",25)+ps(-10,440,"50 kg",36,"#8f2f25",.9)+ps(-10,464,"trocken lagern",11)
        else:o+=ps(-6,350,"GEPRÜFT",19,"#5a3a22",.7,-4)
        return o+'</g>'
    return f
def hinterkopf(c,y,k):return K.P(f'M{c-k*.92},{y-k*.1} L{c-k*.9},{y+k*.55} Q{c-k*.6},{y+k*1.02} {c},{y+k*1.04} Q{c+k*.6},{y+k*1.02} {c+k*.9},{y+k*.55} L{c+k*.92},{y-k*.1}Z',"#6b4a2c")+K.L(f'M{c-k*.4},{y+k*.1} V{y+k*.8} M{c},{y+k*.1} V{y+k*.9} M{c+k*.4},{y+k*.1} V{y+k*.8}',"#4a3018",3)
basis=dict(bau="mensch",haupt=SACK,zweit="#8f2f25",hose="#6d6250",strumpf="#a3453a",ringel="#e6d6ad",platte=HOLZ,pgr=1.0,buegel=0,helm="#6b4a2c",kopf=k_topf,vorn=lambda b:dauben(b)+flicken(b),bg=bg_feld,himmel=("#8fb4c9","#efe3bd"),w=w_sturm)
vorn=dict(basis,id="lsv",name="LANDSTURM",ort="Die fünf Provinzen · von vorn",nr="7",nrfarbe="#8f2f25",brust=brust(0),bart=("walross","#6b4a2c"))
rueck=dict(basis,id="lsh",name="LANDSTURM",ort="Die fünf Provinzen · von hinten",nr=None,brust=brust(1),gesicht=hinterkopf)
def uniform(t,n):return K.karte(t,n)+wappen(98,102,1)
# ---------- Koepfe ----------
def sack(b=1.0,z1="",z2="",z3="",c=SACK):
    _n[0]+=1;n=_n[0];p='40,860 60,640 190,590 410,590 540,640 560,860';o=X(p,c,[('310,560 640,560 640,900 390,900',dkl(c,.2))],26)+f'<clipPath id="ls{n}"><path d="{weich(p,26)}"/></clipPath><g clip-path="url(#ls{n})">'+gewebe(30,580,580,870)+ps(300,712,z1,34)+ps(300,746,z2,30)+ps(300,770,z3,18,"#8f2f25")+'</g>'
    o+=Y('M206,586 Q300,662 394,586 L410,604 Q300,694 190,604Z',"#a8854e",w=6)+L('M214,606 Q300,676 386,606',3,"#e6d6ad").replace('/>',' stroke-dasharray="7 7"/>')
    for q,f in BEIDE:
        o+=X(f('190,566 92,548 14,622 6,716 98,676 192,664'),HOLZ,[(f('190,640 90,650 0,700 0,730 200,730'),dkl(HOLZ,.25))],14)+''.join(L(f'M{300+q*(300-x)},{y0} L{300+q*(300-x2)},{y1}',4,"#5a3a1c",.8) for x,y0,x2,y1 in((160,562,162,664),(126,556,130,668),(92,552,92,676),(60,580,54,692)))+L(f'M{300+q*108},620 Q{300+q*200},600 {300+q*284},676',15)+L(f'M{300+q*108},620 Q{300+q*200},600 {300+q*284},676',7,"#7d8286")
    return f'<g transform="translate({300-300*b},0) scale({b},1)">{o}</g>'
def topf(c=ZINN,h=0):
    o=''.join(L(f'M{300+q*108},178 q{q*48},-4 {q*48},24 q0,24 {-q*42},20',21)+L(f'M{300+q*108},178 q{q*48},-4 {q*48},24 q0,24 {-q*42},20',9,dkl(c,.2)) for q in(-1,1))
    o+=X(f'186,290 194,{136+h} 300,{122+h} 406,{136+h} 414,290 300,262',c,[(f'330,{90+h} 460,{90+h} 460,320 344,320',dkl(c,.26))],16)+L(f'M214,{160+h} L208,248',11,"#fff",.6)
    return o+X('168,276 300,244 432,276 430,302 300,272 170,302',dkl(c,.14),r=6)
def senk(t):
    h="#b98a6c";z="#3b302a";o=sack(1.14,"KOHLEN-","GRUND","50 kg")
    k=ohren("mensch",h,8)+kopf('204,262 396,262 412,380 436,454 414,560 354,606 246,606 186,560 164,454 188,380',h,38,(300,580,50,18))
    k+=''.join(F(d,INK,.32) for d in('M196,420 q30,-18 50,6 q-10,34 -44,30Z','M360,500 q34,-10 44,14 q-16,26 -44,14Z','M330,310 q30,-10 44,8 q-20,16 -42,8Z'))
    for x,q in((246,-1),(354,1)):k+=auge(x,388,h,28,26,0,-4,11,.24,.05,q=q)
    k+=brauen('204,350 270,336 286,350 272,362 210,364',z)+bart("zwirbel",z,20,1.06)+L('M264,558 Q300,576 338,554',7)
    k+=X('278,392 322,392 348,448 354,482 332,506 268,506 246,482 252,448',h,[('308,360 390,360 390,520 304,520',dkl(h,.2))],22)+topf()
    k+=F('M300,200 L70,-40 L560,-40Z',"#ffe9a6",.22)+C(300,196,36,BR,1)+C(300,196,23,"#fff3c4",1)
    o+=G(k,0,42,.98)
    # Wasserwaage: das Haus haengt schief, er nicht
    m_=an(X('-58,46 -58,-14 58,-14 58,46',"#c99a5a",r=2)+X('-74,-10 0,-66 74,-10',"#8f4a32",r=3)+R(-34,6,24,24,"#ffe9a6",0)+R(12,8,26,40,LED,0),482,470,11)+Y('M392,520 Q480,486 600,512 V560 H392Z',"#5a5450",w=6)
    return o+an(X('24,744 188,744 188,790 24,790',BR,r=4)+Y('M62,752 H124 V780 H62Z',"#b9d86a",w=5)+E(93,766,11,8,"#f4fbd8")+L('M80,754 V778 M106,754 V778',3)+faust(LE,170,764,1.0,0,1),14,-50),m_
def krume(t):
    h="#e8bd9c";g="#c9853c";o=X('250,500 350,500 366,620 234,620',dkl(h,.2),r=18)+sack(1.0,"WEIZEN-","BÖRDE","50 kg")
    o+=''.join(E(300+q*(118+i*3),430+i*34,24-i,21,g if i%2 else hell(g,.15),0,1) for q in(-1,1) for i in range(5))
    o+=ohren("mensch",h,4)+kopf('206,262 394,262 406,380 412,462 378,548 328,578 272,578 222,548 188,462 194,380',h,38,(300,554,34,14))+wange(224,470,o=.5)+wange(376,470,o=.5)
    for x,q in((248,-1),(352,1)):o+=auge(x,392,h,29,28,4,-3,12,.1,.1,wimp=1,q=q,iris="#7a5a3a")
    o+=brauen('208,350 246,328 284,340 280,352 246,342 216,362',"#8f5a24",r=6)+nase(410,46,24,h,.45,12)+lachen(486,54,42)
    o+=''.join(E(x,y,a,b,"#fff",d).replace("/>",' opacity=".75"/>') for x,y,a,b,d in((214,428,18,10,-20),(338,446,12,7,10),(262,318,16,8,0)))
    # Gugelhupfform als Helm
    c="#b8683a";o+=X('186,296 176,220 204,160 250,132 350,132 396,160 424,220 414,296 300,262',c,[('330,110 450,110 450,320 350,320',dkl(c,.28))],22)+L('M214,166 Q198,220 208,280 M252,140 Q236,200 246,264 M300,136 V258 M348,140 Q364,200 354,264 M386,166 Q402,220 392,280',6,INK,.6)+X('270,136 278,98 322,98 330,136',dkl(c,.15),r=6)+X('166,284 300,248 434,284 432,310 300,276 168,310',hell(c,.12),r=6)
    b=an(Y('M-96,0 Q-90,-54 0,-58 Q90,-54 96,0 Q88,46 0,48 Q-88,46 -96,0Z',"#c98a3c",[('-120,8 120,8 120,80 -120,80',"#a86a28")])+L('M-52,-40 l20,30 M-14,-48 l20,34 M26,-48 l20,32',9,"#f0d49a")+F('M-60,-34 Q-20,-52 20,-50 Q-20,-40 -50,-20Z',"#fff",.35),492,560,-24)
    o+=b+faust("#e8bd9c",470,622,1.05,-20)+''.join(L(f'M{x},{y} q-10,-16 0,-30 t0,-30',6,"#fff",.7) for x,y in((450,470),(500,452),(548,436)))
    return G(o,-26,8),aehre(90,190,-14,1.5)+aehre(140,170,8,1.3)
def tiden(t):
    h="#8f98a0";g="#d9d4c8";o=X('160,470 440,470 500,640 100,640',dkl(h,.22),r=34)+sack(1.12,"SALZ-","KÜSTE","50 kg")
    k=ohren("ork",h)+kopf('212,252 388,252 402,362 438,446 442,552 396,612 204,612 158,552 162,446 198,362',h,36,(300,590,62,18))
    k+=L('M206,424 l-16,8 M210,434 l-12,14 M394,424 l16,8 M390,434 l12,14',4,INK,.5)
    for x,q in((250,-1),(350,1)):k+=auge(x,380,h,26,22,-9,-2,11,.24,.14,q=q,iris="#7fc4d6")
    k+=brauen('206,344 250,322 286,338 282,350 248,340 214,358',g)+nase(398,64,34,h,.55)+hauer(92,570,56,13)+bart("kaiser",g,6,1.0)+L('M262,560 Q302,578 340,556',7)
    # Nudelsieb als Helm
    c="#c3cbd0";k+=''.join(L(f'M{300+q*112},226 h{q*34} v26 h{-q*34}',19)+L(f'M{300+q*112},226 h{q*34} v26 h{-q*34}',8,"#8f979c") for q in(-1,1))+Y('M182,280 Q180,128 300,124 Q420,128 418,280 Q300,240 182,280Z',c,[('330,100 450,100 450,300 350,300',dkl(c,.24))])+''.join(C(x,y,6.5,INK) for x,y in((300,150),(262,162),(338,162),(228,190),(276,190),(324,190),(372,190),(208,226),(252,222),(300,218),(348,222),(392,226)))+X('168,274 300,236 432,274 430,298 300,262 170,298',"#8f979c",r=6)
    o+=G(k,0,36,.92,0,300,560)
    fl=lambda x,y,d,c:an(X('-17,-34 -9,-44 -9,-70 9,-70 9,-44 17,-34 17,46 -17,46',"#dfeef0",[('-40,-4 40,-4 40,60 -40,60',c)],7,w=6)+X('-11,-84 11,-84 11,-68 -11,-68',"#a8743f",r=3,w=5),x,y,d)
    v=fl(68,664,-12,"#7b35b0")+fl(118,650,2,"#c6e03a")+fl(168,666,13,"#e0632a")+faust(LE,118,732,1.15,0,1)
    v+=fl(498,612,8,"#bfe6f7")+faust(LE,498,676,1.1,8)+L('M446,560 l-20,-10 M452,524 l-14,-18 M548,548 l20,-8',6,"#fff",.9)
    return o+v,''.join(L(f'M{x},{y} q26,-16 52,0 t52,0 t52,0 t52,0 t52,0 t52,0',7,"#fff",.45) for x,y in((-20,120),(300,170),(-60,230),(380,280)))+an(L('M-34,20 Q0,-20 34,20 M-34,20 q-10,-18 -22,-14',6,"#fff"),110,170)
def jahrring(t):
    h="#e6d3ba";g="#8f7a4c";o=ohren("elf",h,4)+X('256,500 344,500 358,620 242,620',dkl(h,.2),r=16)+sack(.92,"SILBER-","WALDE","leer")
    o+=X('196,320 180,430 196,540 250,560 350,560 404,540 420,430 404,320',g,[('330,300 450,300 450,580 350,580',dkl(g,.22))],34)
    o+=kopf('218,262 382,262 390,380 382,464 340,552 300,574 260,552 218,464 210,380',h,30,(300,556,22,11))+wange(234,470,o=.3)+wange(366,470,o=.3)
    for x,q in((250,-1),(350,1)):o+=auge(x,392,h,28,27,5,2,12,.18,wimp=1,q=q,iris="#6d9a4c")+f'<circle cx="{x}" cy="394" r="40" fill="#fff" fill-opacity=".12" stroke="{INK}" stroke-width="12"/><circle cx="{x}" cy="394" r="40" fill="none" stroke="{BR}" stroke-width="4.5"/>'
    o+=L('M290,390 q10,-8 20,0',8)+brauen('214,344 250,328 284,338 282,348 250,340 220,354',"#6b5a34",r=5)+nase(418,50,15,h,.5,8)+L('M266,514 Q302,532 336,510',7)
    # halber Schulglobus als Helm
    _n[0]+=1;c="#6fa8bf";d='M178,290 Q176,126 300,122 Q424,126 422,290 Q300,250 178,290Z'
    o+=Y(d,c)+f'<clipPath id="q{_n[0]}"><path d="{d}"/></clipPath><g clip-path="url(#q{_n[0]})">'+''.join(F(weich(p,12),"#8aa05a") for p in('200,200 236,150 290,160 280,206 250,240 214,250','320,140 372,150 410,210 380,246 340,220 326,180','286,232 330,240 326,280 280,276'))+F('M330,90 H450 V310 H350Z',INK,.2)+L('M300,120 V270 M238,130 Q206,200 210,290 M362,130 Q394,200 390,290 M186,214 Q300,170 414,214',3,"#fff",.6)+'</g>'+L(d,7)+X('168,280 300,242 432,280 430,304 300,268 170,304',BR,r=6)+X('290,120 294,96 306,96 310,120',BR,r=3)
    # Baumscheibe
    s_=an(C(0,0,88,"#6b4a2c",1)+C(0,0,74,"#e0c08a",1)+''.join(f'<ellipse cx="{i*1.2}" cy="{-i*.8}" rx="{10+i*9.5}" ry="{9+i*9.2}" fill="none" stroke="#a8743f" stroke-width="3.4"/>' for i in range(7))+C(0,0,4,"#6b4a2c")+T(0,-96,"",10,INK),462,650)
    ze=L('M560,470 L478,628',19)+L('M560,470 L478,628',8,"#b98a4a")
    ta=an(X('-84,-62 84,-62 84,62 -84,62',"#2f4a3d",[('20,-80 110,-80 110,80 34,80',dkl("#2f4a3d",.25))],5)+T(0,-20,"Das ist",21,WS,x2='font-style="italic"')+T(0,8,"eine Buche.",21,WS,x2='font-style="italic"')+T(0,38,"(war)",18,"#d9c79a",x2='font-style="italic"'),108,664,-6)
    st=''.join(an(E(0,14,30,9,INK).replace("/>",' opacity=".25"/>')+X('-24,12 -20,-14 20,-14 24,12',"#6b4a2c",r=4,w=5)+E(0,-14,20,8,"#e0c08a",0,1),x,y,0,s) for x,y,s in((70,470,.8),(150,430,.6),(520,440,.7),(556,500,1.0),(34,540,1.1)))
    return o+s_+ze+faust(h,552,506,.95,24)+faust(h,404,728,.95,20,1)+ta+faust(h,48,744,.9,0,1),st
def acker(t):
    h="#a59a8c";g="#4a3a2c";o=X('170,470 430,470 490,640 110,640',dkl(h,.22),r=34)+sack(1.12,"GRENZ-","STREIFEN","Schrott")
    k=ohren("ork",h)+kopf('210,252 390,252 404,362 434,446 436,552 390,612 210,612 164,552 166,446 196,362',h,34,(300,590,58,18))
    for x,q in((250,-1),(350,1)):k+=auge(x,384,h,26,24,6,6,12,.26,ring=1,q=q)
    k+=brauen('206,344 252,326 286,342 280,354 250,344 214,360',g)+nase(398,66,36,h,.5)+hauer(96,574,70,15)+bart("walross",g,2,.96)+L("M300,470 V514",15,g)+mund(574,20,-6)
    # ausgegrabener Helm mit Beule und Loch
    c="#6f7263";k+=Y('M180,290 Q172,150 246,128 Q276,146 306,122 Q424,128 420,290 Q300,250 180,290Z',c,[('330,100 450,100 450,310 350,310',dkl(c,.26))])+F('M196,230 q26,-10 34,10 q-6,26 -34,20Z M352,150 q34,4 38,34 q-28,10 -40,-10Z M262,232 q20,-8 30,4 q-10,14 -28,10Z',"#8f4a22",.65)+C(346,212,12,INK)+L('M330,196 l-10,-12 M362,200 l12,-12 M360,228 l12,10',5)+Y('M156,300 Q300,232 444,300 Q452,324 428,320 Q300,272 172,320 Q148,324 156,300Z',dkl(c,.14))+Y('M206,262 q-10,-40 14,-62 q20,26 2,64Z',"#6d9a4c",w=5)
    o+=G(k,-26,38,.92,0,300,560)
    ta=an(L('M-84,-70 Q-110,-190 0,-190 Q110,-190 84,-70',19)+L('M-84,-70 Q-110,-190 0,-190 Q110,-190 84,-70',9,"#5d3a1f")+Y('M-100,-66 Q0,-88 100,-66 L104,56 Q0,86 -104,56Z',"#7a4a28",[('10,-100 130,-100 130,100 24,100',"#5c3519")])+Y('M-100,-66 Q0,-88 100,-66 L92,4 Q0,40 -92,4Z',"#8f5a33",[('10,-100 130,-100 130,60 20,60',"#6b4022")])+R(-10,6,20,30,BR,1,3)+F('M-90,40 q20,-20 40,2 q-10,20 -40,14Z M40,-50 q26,-10 40,8 q-20,16 -44,6Z',"#4a3a22",.7)+T(0,-28,"dringend",19,"#e0c48e",x2='font-style="italic"'),456,692,-6,1.0)
    sf=an(C(0,0,46,"#f3eee0",1)+C(-44,18,36,"#f3eee0",1)+C(42,16,38,"#f3eee0",1)+C(0,30,44,"#f3eee0")+E(0,-14,34,42,"#3a3532",0,1)+C(-13,-24,9,"#fff")+C(13,-24,9,"#fff")+C(-11,-22,4.5,INK)+C(15,-22,4.5,INK)+L('M-9,8 q9,8 18,0',4,"#cfc8b6")+Y('M-34,-34 q-26,-6 -30,12 q18,12 34,2Z',"#3a3532",w=5)+Y('M34,-34 q26,-6 30,12 q-18,12 -34,2Z',"#3a3532",w=5)+C(0,-52,24,"#f3eee0",1),104,690,-4,1.15)
    return o+ta+faust(LE,364,752,1.05,20,1)+faust(LE,552,752,1.05,-20)+sf,''.join(L(f'M{x},{y} l26,34 m0,-34 l-26,34',7,c) for x,y,c in((40,470,"#5a5344"),(120,440,"#5a5344"),(470,430,"#5a5344"),(540,470,"#5a5344")))+L('M0,486 Q150,430 300,470 T600,480',4,"#5a5344")+''.join(F(weich(f'{x-30},{y} {x-8},{y-30} {x+20},{y-26} {x+40},{y}',10),"#6e6545",.8) for x,y in((90,560),(520,556)))
def eimer(c="#8b9094"):
    o=X('206,284 178,128 422,128 394,284 300,262',c,[('330,100 450,100 450,310 344,310',dkl(c,.28))],8)+L('M186,166 Q300,196 414,166 M194,212 Q300,242 406,212',6,INK,.55)+L('M210,146 L222,252',11,"#fff",.5)
    return o+X('168,140 172,110 428,110 432,140',dkl(c,.16),r=7)
def dorfschulze(t):
    h="#c98f6c";z="#8a7358";o=sack(1.14,"KOHLEN-","GRUND","50 kg")
    k=ohren("mensch",h,8)+kopf('204,262 396,262 412,380 436,454 414,560 354,606 246,606 186,560 164,454 188,380',h,38,(300,580,50,18))+wange(212,478,o=.45)+wange(388,478,o=.45)
    for x,q in((246,-1),(354,1)):k+=auge(x,390,h,28,25,0,3,12,.2,.08,q=q,iris="#5a6b4a")
    k+=brauen('200,342 226,316 288,338 282,356 240,344 210,362',z)+bart("walross",z,18,1.08)+L('M276,572 Q300,582 324,572',7)
    k+=X('278,394 322,394 348,448 354,480 332,504 268,504 246,480 252,448',h,[('308,360 390,360 390,520 304,520',dkl(h,.2))],22)+eimer()
    k+=DL('M196,280 Q176,430 190,560 M404,280 Q424,430 410,560',"#6b6f72",4)
    o+=G(k,0,40,.98)
    # Amtskette
    o+=''.join(C(300+math.cos(a)*166,640+math.sin(a)*104,12,BR,1) for a in(math.pi*(.06+i*.88/12) for i in range(13)))+C(300,762,34,BR,1)+C(300,762,24,"#f3e6c4",1).replace('stroke-width="7"','stroke-width="4"')+X('284,772 284,756 300,744 316,756 316,772',"#8f4a32",r=2,w=4)
    sl=an(L('M0,40 V-108 M0,-104 H40 M0,-76 H30',25)+L('M0,40 V-108 M0,-104 H40 M0,-76 H30',11,"#8a8f92")+f'<circle cy="70" r="34" fill="none" stroke="{INK}" stroke-width="25"/><circle cy="70" r="34" fill="none" stroke="#8a8f92" stroke-width="11"/>',506,600,14)
    # das Rathaus: vom Turm schaut noch die Uhr heraus
    ra=an(X('-46,120 -46,-20 46,-20 46,120',"#c9b48e",r=2)+X('-60,-14 0,-92 60,-14',"#8f4a32",r=3)+C(0,28,26,"#fbf5e2",1)+L('M0,28 V12 M0,28 L12,34',5)+L('M0,-92 V-128 M-16,-116 H16',6),92,430,-9)+Y('M-20,528 Q90,478 210,524 V580 H-20Z',"#5a5450",w=6)
    return o+sl+faust(LE,502,716,1.1,10),ra
def kraehe(x,y,s=1,q=1):return f'<g transform="translate({x},{y}) scale({s*q},{s})">'+L('M-8,30 V52 M10,30 V52 M-16,52 H0 M2,52 H18',6)+Y('M-70,20 L-34,-6 Q-20,-34 12,-30 Q22,-60 48,-56 Q72,-52 70,-30 Q60,10 20,30 Q-20,42 -44,26Z',"#33333d",[('-90,14 90,14 90,60 -90,60',"#22222a")])+Y('M66,-44 L104,-34 L68,-26Z',"#c98a2c",w=5)+C(50,-38,7,"#fff",0)+C(52,-38,3.6,INK)+L('M-20,-2 Q6,10 30,-4',5,INK,.8)+'</g>'
def stroh(x,y,d,n=9,s=1):return an(''.join(L(f'M{-22+i*5.5},0 L{-34+i*8.5+(i%3-1)*5},{40+(i%2)*14}',9)+L(f'M{-22+i*5.5},0 L{-34+i*8.5+(i%3-1)*5},{40+(i%2)*14}',4.5,("#e6c25a","#cfa53c")[i%2]) for i in range(n)),x,y,d,s)
def vogelscheuch(t):
    h="#e3b592";g="#d8b04a"
    # Arme auf der Stange, ausgebreitet
    o=L('M-20,636 H620',30)+L('M-20,636 H620',16,"#8a5a34")+X('250,500 350,500 366,620 234,620',dkl(h,.2),r=18)+sack(.92,"WEIZEN-","BÖRDE","50 kg")
    o+=X('-30,596 150,584 176,668 -30,684',SACK,[('-40,648 200,648 200,700 -40,700',dkl(SACK,.2))],14)+X('630,596 450,584 424,668 630,684',dkl(SACK,.12),[('640,648 400,648 400,700 640,700',dkl(SACK,.3))],14)+L('M40,600 l22,18 m0,-18 l-22,18 M96,640 l16,14 m0,-14 l-16,14 M520,606 l20,18 m0,-18 l-20,18',4,"#5a3a1c")
    o+=''.join(L(f'M{300+q*(96+i*9)},{300+i*6} Q{300+q*(130+i*12)},{380+i*14} {300+q*(118+i*15)},{470+i*20}',10)+L(f'M{300+q*(96+i*9)},{300+i*6} Q{300+q*(130+i*12)},{380+i*14} {300+q*(118+i*15)},{470+i*20}',5,g if i%2 else "#eccb6e") for q in(-1,1) for i in range(5))
    o+=ohren("mensch",h,4)+kopf('210,262 390,262 400,380 404,462 370,548 324,580 276,580 230,548 196,462 200,380',h,34,(300,556,30,13))+wange(228,478,o=.45)+wange(372,478,o=.45)
    o+=''.join(C(x,y,4,"#b5794e") for x,y in((226,448),(244,456),(238,438),(356,448),(374,456),(364,438),(290,470),(312,468)))
    for x,q in((248,-1),(352,1)):o+=auge(x,392,h,33,34,0,0,10,.0,wimp=1,q=q,iris="#7a8f4a")
    o+=brauen('212,336 250,320 284,332 280,344 250,334 220,350',"#a8812c",r=5)+nase(414,48,18,h,.5,10)+L('M262,522 H338',7)
    # Milchkanne als Helm
    c="#b3bab0";o+=X('188,292 184,214 226,176 226,150 374,150 374,176 416,214 412,292 300,264',c,[('330,120 450,120 450,320 348,320',dkl(c,.26))],14)+X('206,152 214,122 386,122 394,152',dkl(c,.14),r=7)+L('M204,226 L202,268',10,"#fff",.6)+X('170,286 300,254 430,286 428,310 300,280 172,310',dkl(c,.16),r=6)
    o+=kraehe(302,84,.95)+kraehe(74,554,.78)+kraehe(536,558,.7,-1)+stroh(204,300,64,7,.7)+stroh(396,300,-64,7,.7)
    return o,aehre(96,350,-10,1.3)+aehre(140,380,6,1.1)+aehre(500,360,10,1.3)+aehre(456,388,-6,1.1)
LK=[("senk","Wenzel Senk",senk,"C","Bergmann","Zwerg","Kohlengrund",("#4a4642","#c2b79a","#3a3532"),
 "Bergmann in Untersenken, wo die Haustür inzwischen ins Dachgeschoss führt. Hält die Mitte der Linie. Seine Grundsteuer beträgt noch vier Pfennig.","„Wir sind nicht klein. Wir sind gesunken.“"),
("krume","Berta Krume",krume,"QB","Bäckerin","Mensch","Weizenbörde",("#c79a3a","#f3e3ae","#a37c22"),
 "Bäckerin in Garbenau. Hat das Werfen am Brotwagen gelernt. Im Jahr 111 führte ihre Mutter den Landsturm zur Halbzeit. Das Brot danach heißt noch heute so.","„Vorsicht, frisch!“"),
("tiden","Ole Tiden",tiden,"WR","Fischer","Ork","Salzküste",("#3f8fa9","#d6e6df","#7fa5ad"),
 "Fischer in Hellemünde. Sammelt das Wasser in Flaschen, eine für jeden Tag. Eine einzige ist klar. Sie ist aus dem Februar des Jahres 100.","„Einen Tag lang war sie sauber. Ich habe meine Füße gesehen.“"),
("jahrring","Almut Jahrring",jahrring,"FS","Lehrerin","Elfe","Silberwalde",("#6d8a6a","#e6e4c4","#8fa283"),
 "Dorfschullehrerin in Tausendlinden. Bringt den Kindern die Bäume an den Stümpfen bei. Den Schatten müssen sie sich dazu denken.","„Nicht drauftreten. Das ist eine Linde.“"),
("acker","Bruno Acker",acker,"RB","Schäfer und Zusteller","Ork","Grenzstreifen",("#7d765c","#ded4ae","#8a8268"),
 "Pflügt Depeschentaschen aus dem Boden und bringt sie selbst zur Adresse. Hat noch nie einen Ball fallen lassen. Sein Schaf heißt Vorsicht.","„Die Adresse stimmt noch. Meistens nur die.“"),
("dorfschulze","Eckart Dorfschulze",dorfschulze,"MIKE","Bürgermeister","Zwerg","Kohlengrund",("#55504a","#c9bb98","#3f3a35"),
 "Bürgermeister von Tiefenbach. Entscheidet schnell, denn das Rathaus sinkt, und lange Sitzungen kosten eine Stufe. Den Schlüssel zum Dorf trägt er immer bei sich.","„Das Schloss dazu haben wir. Man muss nur graben.“"),
("vogelscheuch","Rike Vogelscheuch",vogelscheuch,"WILL","Vogelscheuche","Mensch","Weizenbörde",("#7fb0c9","#f3e3ae","#c79a3a"),
 "Stand drei Sommer lang als Vogelscheuche im Feld, weil Stroh abgabepflichtig ist und sie nicht. Bewegt hat sie sich dabei nie. Läufer merken es zu spät.","„ “")]
def karte(i,x):
    sid,n,f,po,be,vo,pr,(a,z,c),_,_=x;fig,mo=f(None)
    o=f'<defs><linearGradient id="lg{sid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{z}"/></linearGradient><clipPath id="lc{sid}"><rect x="30" y="30" width="540" height="740" rx="10"/></clipPath></defs>'+R(0,0,600,900,"#ecdfbf",0,18)
    o+=f'<g clip-path="url(#lc{sid})">'+R(0,0,600,800,f"url(#lg{sid})",0)+strahlen("#fff")+F('M-20,520 Q300,440 620,520 V820 H-20Z',c,.75)+F('M-20,610 Q300,550 620,610 V820 H-20Z',dkl(c,.12),.8)+mo+fig+'</g>'
    return o+f'<rect x="30" y="30" width="540" height="740" rx="10" fill="none" stroke="{INK}" stroke-width="5"/><rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{RAND}" stroke-width="6"/>'+wappen(70,822,.56)+T(534,836,f"E{i+1}",26,INK)+T(302,824,n.upper(),33 if len(n)<14 else 28 if len(n)<17 else 25,INK)+T(302,860,f'{po} · {be} · {pr}',20 if len(be)<14 else 17,"#6b4a2a",x2='font-style="italic"')
def wappen(x,y,s):return an(f'<path d="M-50,-50 H50 V14 Q50,46 0,62 Q-50,46 -50,14Z" fill="#5f7a4a" {K.S}/>'+w_sturm(),x,y,0,s)
def hinten(i,x):
    sid,n,f,po,be,vo,pr,_,tx,zi=x;fb=RAND
    o=R(0,0,600,900,"#ecdfbf",0,18)+f'<rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{fb}" stroke-width="6"/><rect x="26" y="26" width="548" height="848" rx="8" fill="none" stroke="{fb}" stroke-width="2"/>'+T(300,66,"KÖNIGSDRUCKER KURIERBILDER",23,fb,x2='font-weight="700" letter-spacing="2"')+T(300,92,f"Reihe E · Bild {i+1} von 7",18,"#6b4a2a",x2='font-style="italic"')+L('M60,110 H540',2,fb)
    o+=wappen(300,196,1.1)+T(300,322,n,33,INK)+T(300,356,f'{be} · {vo}',21,"#6b4a2a",x2='font-style="italic"');zz=S.umbruch(tx,41)
    for j,l in enumerate(zz):o+=T(300,416+j*32,l,21,INK,x2="")
    y=416+len(zz)*32+30;o+=L(f'M200,{y-20} H400',2,fb)
    for j,l in enumerate(S.umbruch(zi,34)):o+=T(300,y+26+j*32,l,22,"#8f2f25",x2='font-style="italic" font-weight="700"')
    return o+L('M60,772 H540',2,fb)+T(300,803,"Beilage zu Quills Hustenpastillen",20,fb)+T(300,828,"Bei Husten nicht anwenden.",16,"#6b4a2a",x2='font-style="italic"')+T(300,856,"In den Provinzen nicht erhältlich.",16,"#6b4a2a",x2='font-style="italic"')
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True);VO=[karte(i,x) for i,x in enumerate(LK)];HN=[hinten(i,x) for i,x in enumerate(LK)];U=[uniform(vorn,9),uniform(rueck,9)]
    for x,v,h in zip(LK,VO,HN):open(f'{OUT}/{x[0]}.svg',"w").write(K.svg(600,900,v));open(f'{OUT}/{x[0]}_hinten.svg',"w").write(K.svg(600,900,h))
    open(f"{OUT}/uniform.svg","w").write(tafel(U,2));open(f"{OUT}/tafel.svg","w").write(tafel(VO,4));open(f"{OUT}/tafel_hinten.svg","w").write(tafel(HN,4))
