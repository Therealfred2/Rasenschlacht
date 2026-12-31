"""Varn: sechs Koepfe (Reihe F), Uniform, Ansichtskarte von Reigen und Festkalender. Aufruf: python3 varn.py zielordner"""
import sys,os,math,random
import karten as K, stars as S
from portraet import *
from portraet import _n
from trainer import wange,tafel
from bewohner import an,blattp,PA,WS
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
ROS="#d9487a";TUE="#22a39a";GEL="#f4c63d";HIM="#5aa9d6";LIL="#a06cc4";GRUE="#7cb84e";ORA="#ee8a3a";BUNT=[ROS,TUE,GEL,HIM,LIL,GRUE,ORA];RAND="#c2386b"
def wimpel(x0,y0,x1,y1,n,hang=40,s=1,sd=0):
    """Wimpelkette zwischen zwei Punkten"""
    q=lambda t:(x0+(x1-x0)*t,y0+(y1-y0)*t+hang*4*t*(1-t));o=L("M"+" L".join("{:.0f},{:.0f}".format(*q(i/20)) for i in range(21)),3.5*s)
    for i in range(n):
        x,y=q((i+.5)/n);o+=X(f'{x-10*s:.0f},{y:.0f} {x+10*s:.0f},{y:.0f} {x:.0f},{y+24*s:.0f}',BUNT[(i+sd)%7],r=1,w=3.2*s)
    return o
def konfetti(n,sd,x1=600,y1=780):
    r=random.Random(sd);return ''.join(f'<rect x="{r.randint(0,x1)}" y="{r.randint(0,y1)}" width="{r.randint(6,13)}" height="{r.randint(5,9)}" fill="{r.choice(BUNT)}" transform="rotate({r.randint(0,180)},{r.randint(0,x1)},{r.randint(0,y1)})" opacity=".9"/>' for _ in range(n))
def schleife(x,y,f,s=1,d=0):return an(Y('M0,0 L-34,-20 Q-40,0 -34,20Z M0,0 L34,-20 Q40,0 34,20Z',f,w=5)+Y('M-3,4 L-20,42 L-8,38 L0,8 L10,40 L20,36 L4,4Z',dkl(f,.12),w=5)+C(0,0,9,f,1),x,y,d,s)
def schelle(x,y,s=1):return an(C(0,0,13,GEL,1)+L('M-7,3 H7 M0,3 V11',3.5),x,y,0,s)
def glocke(s=1):return Y('M-30,22 Q-24,12 -22,-8 Q-20,-34 0,-34 Q20,-34 22,-8 Q24,12 30,22Z',GEL,[('4,-50 50,-50 50,40 6,40',dkl(GEL,.2))],w=6)+C(0,28,7,"#7a5a14",1)+C(0,-38,6,GEL,1)
def w_varn():return K.L('M0,-36 V-42',INK,5)+K.P('M-26,24 Q-19,14 -18,-6 Q-16,-32 0,-32 Q16,-32 18,-6 Q19,14 26,24Z',GEL)+K.C(0,30,6,"#7a5a14")+K.L('M-34,-34 q16,14 34,-2 q18,16 34,2',ROS,6)
def wappen(x,y,s):return an(f'<path d="M-50,-50 H50 V14 Q50,46 0,62 Q-50,46 -50,14Z" fill="{TUE}" {K.S}/>'+w_varn(),x,y,0,s)
# ---------- Trikot ----------
PET="#1d5f66";SILB="#c3ccd1";GOLD="#d9ae4a"
def trikot(b=1.0,sch=ROS,m=PET,pl=SILB,gold=GOLD):
    """Paraderock: Petrol, goldene Schnuere, eine Schaerpe in der Farbe des Fuerstentums"""
    _n[0]+=1;n=_n[0];p='40,860 60,640 190,590 410,590 540,640 560,860'
    o=X(p,m,[('310,560 640,560 640,900 390,900',dkl(m,.25))],26)+f'<clipPath id="vr{n}"><path d="{weich(p,26)}"/></clipPath><g clip-path="url(#vr{n})">'
    for y in(664,704,744,784):o+=L(f'M214,{y-10} Q300,{y+12} 386,{y-10}',13)+L(f'M214,{y-10} Q300,{y+12} 386,{y-10}',6,gold)+C(214,y-10,7,gold,1).replace('stroke-width="7"','stroke-width="4"')+C(386,y-10,7,gold,1).replace('stroke-width="7"','stroke-width="4"')+C(300,y+1,8,gold,1).replace('stroke-width="7"','stroke-width="4"')
    o+=X('436,580 500,612 236,880 160,880',sch,[('470,590 520,620 270,890 220,890',dkl(sch,.18))],4)+L('M444,592 L176,868 M488,614 L226,880',3.5,WS,.75)+'</g>'
    o+=X('206,566 300,606 394,566 408,604 300,650 192,604',m,[('304,570 420,560 420,620 304,660',dkl(m,.25))],8)+L('M204,590 L300,630 L396,590',6,gold)+L('M300,608 V646',5)
    a='178,574 96,548 20,606 8,700 92,662 190,664';u='8,690 0,778 84,742 186,732 190,664 92,656'
    for q,f in BEIDE:
        o+=X(f(u),pl,[(f('0,720 0,800 200,800 200,712 92,720'),dkl(pl,.3))],18)+X(f(a),pl,[(f('190,560 96,530 0,606 92,606'),hell(pl,.4))],22)+L(f'M{300+q*112},650 Q{300+q*206},646 {300+q*284},684',5,gold)+''.join(C(300+q*(300-x),y,5.5,gold,1).replace('stroke-width="7"','stroke-width="3.5"') for x,y in((160,632),(110,622),(56,646),(44,734),(130,712)))
    return f'<g transform="translate({300-300*b},0) scale({b},1)">{o}</g>'
def feder(x,y,d=0,s=1.0,f=WS):return an(Y('M0,0 Q-34,-50 -10,-104 Q6,-138 40,-128 Q30,-104 40,-74 Q46,-30 14,4Z',f,[('16,-150 70,-150 70,20 18,20',dkl(f,.14))],w=6)+L('M6,-6 Q-6,-60 18,-108 M4,-40 l-14,-10 M6,-64 l-14,-12 M12,-44 l14,-10 M14,-72 l12,-8',3.5,"#b9b0a0"),x,y,d,s)
def krause(y=604,b=1.0,f=WS):return ''.join(Y(f'M{300+i*34*b-24},{y-abs(i)*6} q24,{54-abs(i)*3} 48,0 Q{300+i*34*b},{y-24-abs(i)*6} {300+i*34*b-24},{y-abs(i)*6}Z',f if i%2 else dkl(f,.07),w=5) for i in(-5,5,-4,4,-3,3,-2,2,-1,1,0))
# ---------- Koepfe ----------
def amaranthe(t):
    h="#d9a07c";z="#f1e6ea";o=X('10,880 34,690 170,606 430,606 566,690 590,880',LIL,[('310,560 640,560 640,900 380,900',dkl(LIL,.22))],40)+X('214,620 386,620 356,880 244,880',GEL,[('306,600 420,600 420,900 306,900',dkl(GEL,.16))],8)+''.join(schleife(300,680+i*58,ROS,.9) for i in range(3))
    k=''
    # Peruecke, drei Stockwerke
    for x,y,r_ in((168,300,54),(432,300,54),(150,380,44),(450,380,44),(196,216,60),(404,216,60),(300,176,96),(226,120,58),(374,120,58),(300,66,64)):k+=C(x,y,r_,z if x<=300 else dkl(z,.09),1)
    k+=''.join(L(f'M{x-22},{y} q22,-24 44,0 M{x-14},{y+15} q14,-15 28,0',4.5,"#c9aeb8") for x,y in((168,296),(432,296),(196,210),(404,210),(300,120),(226,114),(374,114)))
    # kleines Schiff und Krone
    k+=an(X('-46,0 46,0 32,24 -32,24',"#8b4a22",r=6,w=6)+L('M0,0 V-52',7)+Y('M5,-50 Q40,-30 36,-6 H5Z',WS,w=5)+Y('M-5,-44 Q-32,-26 -30,-6 H-5Z',ROS,w=5),404,160,12,.9)
    k+=an(X('-74,26 -88,-34 -42,-8 0,-56 42,-8 88,-34 74,26',BR,[('8,-70 100,-70 100,50 14,50',BRD)],4)+C(0,6,10,ROS,1)+C(-42,8,8,TUE,1)+C(42,8,8,TUE,1)+C(0,-60,9,BR,1)+C(-88,-38,8,BR,1)+C(88,-38,8,BR,1),268,14,-11,1.0)
    k+=kopf('206,262 394,262 410,380 432,454 412,556 352,604 248,604 188,556 168,454 190,380',h,38,(300,578,46,16))+wange(214,480,ROS,.55)+wange(386,480,ROS,.55)
    for x,q in((246,-1),(354,1)):k+=auge(x,388,h,30,30,3,-2,13,.14,wimp=1,q=q,iris=LIL)+F(f'M{x-30},{366} Q{x},{336} {x+30},{366} Q{x},{352} {x-30},{366}Z',TUE,.7)
    k+=brauen('208,336 246,310 284,326 280,336 246,322 216,346',"#b98a9a",r=5)+bart("zwirbel",z,20,1.04)+schleife(106,470,ROS,.62,-10)+schleife(494,470,ROS,.62,10)+lachen(548,34,26,0)+C(384,446,5,INK)
    k+=X('280,394 320,394 344,448 350,480 330,504 270,504 250,480 256,448',h,[('308,360 390,360 390,520 304,520',dkl(h,.2))],22)
    o+=krause(668,1.02)+G(k,0,72,.80,0,300,600)
    g=an(L('M0,20 V70',19)+L('M0,20 V70',9,"#8b4a22")+an(glocke(),0,-10,180,1.1),506,650,18)+L('M456,600 q-14,14 -12,32 M560,602 q14,14 12,32',6,"#fff",.9)
    return o+g+faust(WS,494,720,1.0,16)+an(blattp(52,62,T(0,-24,"TANZ-",16,ROS)+T(0,-6,"KARTE",16,ROS)+''.join(L(f'M-34,{12+i*14} H34',3,"#6b5a40") for i in range(4)),"#fdeef2"),92,700,-10)+faust(WS,120,752,.95,0,1),""
def glockenfest(t):
    h="#ead3ba";g="#e9b23e";o=ohren("elf",h,6)+X('256,500 344,500 358,620 242,620',dkl(h,.2),r=16)
    o+=X('30,880 62,676 190,592 410,592 538,676 570,880',PET,[('310,560 640,560 640,900 380,900',dkl(PET,.25))],34)+X('214,584 386,584 340,880 260,880',WS,[('304,570 400,570 400,900 304,900',dkl(WS,.12))],6)
    for q,f in BEIDE:o+=X(f('196,566 236,574 262,880 176,880 150,700 172,640'),hell(PET,.14) if q<0 else PET,r=9)+L(f'M{300+q*70},584 L{300+q*42},872',6,GOLD)+''.join(C(300-q*-1*(q*q)*0+q*96,y,8,BR,1) for y in(690,736))
    o+=kopf('216,262 384,262 392,380 384,464 344,552 304,578 296,578 256,552 216,464 208,380',h,28,(300,558,22,11))+wange(232,470,ROS,.45)+wange(368,470,ROS,.45)
    for x,q in((250,-1),(350,1)):o+=auge(x,392,h,29,28,2,2,12,.24,ring=1,q=q,iris="#5f9a94")
    o+=brauen('212,350 246,318 284,334 280,346 248,332 220,358',"#b9862a",r=6)+nase(418,56,15,h,.5,8)+G(bart("kaiser",g),0,6,.82,0,300,480)+lachen(516,46,28,0)+krause(612,.78)
    for q in(-1,1):o+=''.join(E(300+q*(100+i*3),360+i*36,20,16,g if i%2 else hell(g,.2),0,1) for i in range(4))
    # Dreispitz mit Schellen
    o+=Y('M190,276 Q190,150 300,146 Q410,150 410,276Z',PET,[('320,120 430,120 430,300 340,300',dkl(PET,.25))])+Y('M96,212 Q180,262 300,196 Q420,262 504,212 Q470,330 300,280 Q130,330 96,212Z',PET,[('310,150 520,150 520,350 330,350',dkl(PET,.28))])+L('M106,224 Q184,282 300,218 Q416,282 494,224',7,GOLD)+an(Y('M0,0 Q-10,-70 40,-104 Q60,-50 14,2Z',WS,w=6)+L('M6,-6 Q14,-54 38,-88',3.5,"#c9b9a8"),318,206,8)
    ro=an(X('-92,-84 92,-84 92,84 -92,84',"#fdf3dc",[('30,-100 110,-100 110,100 40,100',"#eadcb8")],5,w=6)+X('-102,-100 102,-100 102,-78 -102,-78',"#b98a4a",r=8,w=6)+T(0,-48,"MORGEN:",20,INK)+T(0,-18,"auch ein",24,ROS)+T(0,12,"Feiertag",24,ROS)+wimpel(-80,36,80,36,7,10,.8),132,676,-6)
    # Hinter dem Ruecken: graue Umschlaege
    gr=''.join(an(X('-60,-38 60,-38 60,38 -60,38',c,r=3,w=6)+L('M-58,-36 L0,10 L58,-36',5),500+i*8,720-i*24,d,1.0) for i,(c,d) in enumerate((("#8b8f92",10),("#9a9ea1",3),("#8b8f92",-6),("#a9adb0",4))))
    return G(o,-14,24,.96)+ro+faust(WS,60,758,.95,0,1)+gr+faust(WS,470,744,1.0,-20),""
def laternentag(t):
    h="#7a4c34";c="#2a1812";o=''.join(C(x,y,r_,c if x<300 else dkl(c,.2),1) for x,y,r_ in((190,300,54),(410,300,54),(166,380,48),(434,380,48),(178,456,42),(422,456,42)))+X('250,500 350,500 372,620 228,620',dkl(h,.22),r=18)+trikot(.98,ROS)
    o+=kopf('214,262 386,262 396,376 402,456 370,546 326,576 274,576 230,546 198,456 204,376',h,32,(300,554,28,13))+wange(226,480,ROS,.35)+wange(374,480,ROS,.35)
    # Halbmaske
    o+=Y('M186,352 Q240,318 300,350 Q360,318 414,352 Q424,430 366,436 Q322,438 300,408 Q278,438 234,436 Q176,430 186,352Z',GEL,[('310,300 440,300 440,460 330,460',dkl(GEL,.2))])+L('M204,362 Q240,338 284,356 M396,362 Q360,338 316,356',4.5,WS,.8)
    for x,q in((246,-1),(354,1)):o+=auge(x,390,h,27,24,-12 if q<0 else -12,0,11,.1,wimp=1,q=q,iris="#4a8a5a")
    o+=''.join(C(x,y,5,ROS,0) for x,y in((206,398),(394,398),(300,372)))+nase(424,34,24,h,.5,10)+Y('M254,506 Q280,498 300,504 Q320,498 346,500 Q326,534 298,534 Q270,532 254,506Z',"#b2454f",w=6)+L('M256,507 Q304,514 344,501',5)
    o+=X('182,300 184,210 230,150 300,130 370,150 416,210 418,300 300,256',LE,[('330,100 440,100 440,320 350,320',LED)],30)+X('176,296 300,252 424,296 422,268 300,224 178,268',SILB,[('330,200 450,200 450,320 340,320',dkl(SILB,.2))],6)+L('M182,284 L300,240 L418,284',4.5,GOLD)+feder(352,166,12,1.0)
    # wirft nach rechts, zeigt nach links
    b=an(ball(0,0,0,.95),488,566,-32)
    o+=b+faust(LE,476,632,1.05,-14)
    z=an(DLf('M20,-10 L-86,-34',LE)+faust(LE,40,0,1.0,-80),116,676,0)
    la=''.join(an(L('M0,-60 V-34',4)+X('-24,-34 24,-34 32,0 24,34 -24,34 -32,0',c_,[('4,-50 50,-50 50,50 8,50',dkl(c_,.18))],8,w=5)+E(0,0,11,17,"#fff6c9")+X('-14,-42 14,-42 14,-32 -14,-32',BR,r=2,w=4),x,y,0,s) for x,y,c_,s in((86,150,ORA,1.2),(180,96,ROS,.85),(512,130,TUE,1.1),(440,76,GEL,.7)))
    return o+z,la
def siebentanz(t):
    h="#a8a29c";o=X('160,470 440,470 500,640 100,640',dkl(h,.22),r=34)+trikot(1.12,GEL)
    k=ohren("ork",h)+kopf('212,252 388,252 402,362 436,446 440,552 394,612 206,612 160,552 164,446 198,362',h,36,(300,590,62,18))+wange(206,478,ROS,.5)+wange(394,478,ROS,.5)
    k+=auge(248,390,h,27,20,zu=1,q=-1)+auge(352,390,h,27,20,zu=1,q=1)+brauen('206,344 250,318 286,336 282,348 250,334 214,356',"#5a4a44")+nase(400,64,34,h,.55)
    k+=hauer(96,574,66,14)+bart("kaiser","#5a4a44",8,1.0)+Y('M258,556 Q300,592 342,556 Q300,566 258,556Z',"#5a1f1c",w=5)
    k+=X('192,300 196,214 240,160 300,144 360,160 404,214 408,300 300,258',LE,[('330,120 430,120 430,320 350,320',LED)],28)
    bl=lambda x,y,f,s:an(''.join(E(17*math.cos(a),17*math.sin(a),12,12,f,0,1).replace('stroke-width="7"','stroke-width="4.5"') for a in[i*math.pi*2/5 for i in range(5)])+C(0,0,9,GEL if f!=GEL else ORA),x,y,0,s)
    k+=''.join(an(F('M0,0 q-10,-26 0,-44 q12,18 0,44Z',"#5f9a4c")+L('M0,0 q-10,-26 0,-44 q12,18 0,44Z',4),x,y,d) for x,y,d in((178,280,-60),(214,248,-30),(386,248,30),(422,280,60),(262,232,-14),(338,232,14)))+''.join(bl(x,y,f,s) for x,y,f,s in((186,274,ROS,1.0),(232,242,WS,.95),(284,226,GEL,1.05),(338,232,LIL,.95),(384,254,ROS,.95),(420,288,WS,.9)))
    o+=G(k,0,36,.92,-5,300,560)
    v=faust(LE,104,640,1.15,-10,1)+ball(494,700,-20,.92)+faust(LE,470,742,1.05,10)
    return o+v,""
def frostfest(t):
    h="#e9d8d2";o=X('10,880 30,680 170,596 430,596 570,680 590,880',"#6f8ba3",[('310,560 640,560 640,900 380,900',dkl("#6f8ba3",.22))],44)
    # drei Schals
    for y,f in((640,HIM),(606,WS),(574,"#6f8ba3")):o+=Y(f'M176,{y-26} Q300,{y+44} 424,{y-26} L434,{y+20} Q300,{y+98} 166,{y+20}Z',f,[(f'310,{y-60} 460,{y-60} 460,{y+110} 330,{y+110}',dkl(f,.16))])
    k=ohren("mensch",h,8)+kopf('206,262 394,262 402,372 414,460 392,556 340,600 260,600 208,556 186,460 198,372',h,30,(300,578,44,16))+F('M198,430 L236,470 L226,530Z',hell(h,.4),.8)+F('M402,430 L364,470 L374,530Z',dkl(h,.24),.6)+E(300,470,30,18,"#c98a8a").replace("/>",' opacity=".45"/>')
    for x,q in((248,-1),(352,1)):k+=auge(x,388,h,27,23,0,3,11,.26,ring="#7f94a8",q=q,iris="#8fb4cc")
    k+=brauen('204,342 284,344 286,358 210,358',WS,r=7)+nase(400,66,30,h,.42)+bart("walross",WS,2,.94)+L('M300,470 V512',15,WS)+mund(566,26,-4)+''.join(X(f'{x-7},{y} {x+7},{y} {x},{y+n}',"#cfeaf4",r=2,w=4) for x,y,n in((212,528,26),(246,536,20),(354,536,22),(388,526,28)))
    k+=X('178,300 178,206 230,142 300,126 370,142 422,206 422,300 300,250',"#5d7489",[('330,100 450,100 450,320 350,320',dkl("#5d7489",.24))],30)+''.join(C(x,y,24,WS if x<330 else dkl(WS,.1),1) for x,y in((172,296),(206,276),(244,262),(284,254),(326,254),(368,262),(402,278),(430,298)))
    o+=G(k,0,-8,.94,0,300,560)
    # warmer Stuhl
    st=an(L('M-44,-110 V70 M44,-110 V70',21)+L('M-44,-110 V70 M44,-110 V70',11,"#a8653a")+X('-52,-112 52,-112 52,-74 -52,-74',"#a8653a",r=6)+X('-52,-52 52,-52 52,-24 -52,-24',"#a8653a",r=6)+X('-62,14 62,14 70,38 -70,38',"#c07a48",r=6)+L('M-20,-112 V-26 M20,-112 V-26',5,INK,.35)+schleife(0,-92,ROS,.75),484,700)
    ke=an(X('-26,-20 26,-20 22,56 -22,56',"#f7efd8",r=5)+L('M0,-20 V-32',5)+Y('M0,-82 Q26,-52 0,-32 Q-26,-52 0,-82Z',"#ffb23c",w=5)+C(0,-52,64,"#ffd36b").replace("/>",' opacity=".25"/>'),104,656)
    r=random.Random(5);sn=''.join(C(r.randint(20,580),r.randint(30,560),r.randint(4,9),"#fff").replace("/>",' opacity=".9"/>') for _ in range(60))
    return o+ke+faust(LE,104,728,1.1,0,1)+st,sn
def zwischentag(t):
    h="#c08a66";z="#7a7168";o=trikot(1.12,"#a58ab0","#5f8a88","#a9adab","#b9a26a")
    k=ohren("mensch",h,8)+kopf('204,262 396,262 412,380 436,454 414,560 354,606 246,606 186,560 164,454 188,380',h,38,(300,580,50,18))+wange(214,482,o=.35)+wange(386,482,o=.35)
    for x,q in((246,-1),(354,1)):k+=auge(x,388,h,28,27,-8,0,12,.16,.1,q=q)
    k+=brauen('204,350 244,326 286,340 282,354 246,342 212,364',z)+bart("zwirbel",z,20,1.04)+L('M258,556 Q300,580 342,552',8)
    k+=X('278,392 322,392 348,448 354,482 332,506 268,506 246,482 252,448',h,[('308,360 390,360 390,520 304,520',dkl(h,.2))],22)
    k+=X('182,300 188,170 412,170 418,300 300,256',"#5f8a88",[('330,130 450,130 450,320 350,320',dkl("#5f8a88",.25))],10)+L('M188,196 H412',6,"#b9a26a")+Y('M176,300 Q300,244 424,300 Q440,330 412,328 Q300,284 188,328 Q160,330 176,300Z',"#2b2f33")+C(300,222,17,"#b9a26a",1)+feder(300,168,-4,.75,"#d9d2c0")
    o+=G(k,-14,36,.94)
    bu=an(X('-74,-60 74,-60 74,60 -74,60',"#5b6f66",[('10,-80 90,-80 90,80 20,80',dkl("#5b6f66",.25))],5)+X('-56,-40 56,-40 56,20 -56,20',"#f1e6c4",r=3,w=5)+T(0,-16,"Feind,",20,INK)+T(0,8,"gegrüßt",20,INK),118,712,-6)
    hd=X('470,880 470,700 500,600 566,600 584,700 584,880',"#5f8a88",[('530,560 620,560 620,900 540,900',dkl("#5f8a88",.24))],20)+X('480,620 574,620 574,590 480,590',"#c9b98c",r=6)+hand(LE,528,522,1.25,10)+L('M452,470 q-12,18 -8,40 M600,462 q10,20 4,40',7,"#fff",.9)
    # Schilderhaus und gegenueber das andere
    hg=X('30,20 30,780 96,780 96,20',"#8f6a78",r=2)+X('504,20 504,780 580,780 580,20',"#7da39c",r=2)+X('10,-20 300,-120 600,-20 600,70 10,70',"#8f6a78",r=4)+wimpel(30,86,576,86,11,26,.9)+an(X('-26,50 -26,-34 0,-56 26,-34 26,50',"#5d6266",r=2,w=5)+X('-12,50 -12,-14 12,-14 12,50',"#22262a",r=6,w=4)+L('M42,10 V44 M42,20 L58,-2',7)+C(42,-2,9,"#5d6266",1),128,330,0,.8)
    return o+bu+faust(LE,60,768,.95,0,1)+hd,hg
def dienstrock(b=1.0):
    """Werktagsrock des Dienstes: Petrol, ohne Schaerpe, eine Reihe Knoepfe"""
    o=X('30,880 62,676 190,592 410,592 538,676 570,880',PET,[('310,560 640,560 640,900 390,900',dkl(PET,.25))],34)+X('206,566 300,606 394,566 408,606 300,654 192,606',PET,[('304,570 420,560 420,620 304,660',dkl(PET,.25))],8)+L('M204,592 L300,634 L396,592',6,GOLD)+L('M300,650 V880',5)
    o+=''.join(C(322,y,8,GOLD,1).replace('stroke-width="7"','stroke-width="4"') for y in(690,734,778))+''.join(L(f'M{300+q*150},{612} L{300+q*232},{668}',21)+L(f'M{300+q*150},{612} L{300+q*232},{668}',10,GOLD) for q in(-1,1))
    return f'<g transform="translate({300-300*b},0) scale({b},1)">{o}</g>'
def werktag(t):
    h="#a59d95";g="#3a3436";o=X('200,470 400,470 440,650 160,650',dkl(h,.2),r=28)+dienstrock(1.06)
    k=C(300,150,50,g,1)+L('M250,132 L352,176',17)+L('M250,132 L352,176',8,"#c99a5c")+L('M352,110 L262,178',17)+L('M352,110 L262,178',8,"#2a7f88")
    k+=X('190,350 184,250 224,180 300,158 376,180 416,250 410,350',g,r=34)+ohren("ork",h)+kopf('212,256 388,256 404,370 424,456 400,556 346,604 254,604 200,556 176,456 196,370',h,32,(300,582,42,14))
    for x,q in((250,-1),(350,1)):k+=auge(x,388,h,28,24,0,6,11,.34,.05,ring="#5d5468",wimp=1,q=q,iris="#7a6a4a")+f'<circle cx="{x}" cy="392" r="41" fill="#fff" fill-opacity=".13" stroke="{INK}" stroke-width="12"/><circle cx="{x}" cy="392" r="41" fill="none" stroke="#c3ccd1" stroke-width="4.5"/>'
    k+=L('M290,388 h20',8)+brauen('206,340 284,334 286,346 210,354',g,r=5)+nase(420,50,26,h,.45,12)+L('M250,526 H350',8)+hauer(52,532,34,9)
    k+=X('198,344 194,250 230,186 300,166 370,186 406,250 402,344 374,284 300,232 226,284',g,[('316,150 430,150 430,360 390,360 356,270',dkl(g,.3))],24)
    o+=G(k,-6,14,.94,0,300,560)
    ak=''.join(X(f'{378+i*3},{560+i*34} {566+i*2},{552+i*34} {568+i*2},{584+i*34} {380+i*3},{592+i*34}',c,r=3,w=5) for i,c in list(enumerate(("#f7efd8","#f2d5cf","#dff0ee","#fbe9b4","#f7efd8","#e9dcf2")))[::-1])
    st=an(X('-34,14 34,14 34,40 -34,40',"#8b4a22",r=4,w=6)+X('-14,14 -10,-26 10,-26 14,14',"#a8653a",r=4,w=6)+C(0,-36,17,"#a8653a",1),96,626,-12)
    v=an(blattp(74,52,T(0,-16,"ERLEDIGT",20,"#1f7f78")+T(0,10,"Wochen 1–52",16,INK)+L('M-50,28 H50',3,"#6b5a40")),112,724,-6)
    return o+ak+faust(h,470,776,1.0,0)+v+st+faust(h,96,590,1.0,-12,1),""
def kehraus(t):
    h="#d9a67e";g="#6b4326";o=X('240,490 360,490 384,620 216,620',dkl(h,.2),r=20)+dienstrock(1.1)
    o+=ohren("mensch",h,6)+kopf('206,262 394,262 404,376 414,456 394,552 342,600 258,600 206,552 186,456 196,376',h,30,(300,574,46,18))+wange(222,474,o=.3)+wange(378,474,o=.3)
    r=random.Random(4);o+=''.join(L(f'M{x:.0f},{y:.0f} v6',2.6,INK,.35) for x,y in[(r.uniform(206,394),r.uniform(524,590)) for _ in range(60)])
    for x,q in((248,-1),(352,1)):o+=auge(x,390,h,27,23,7,5,12,.3,ring=1,q=q)
    o+=brauen('206,344 284,340 286,354 210,358',g)+nase(404,60,30,h)+bart("walross",g,2,.94)+L('M300,470 V512',15,g)+mund(560,22,2)
    o+=X('186,296 190,176 410,176 414,296 300,254',PET,[('330,140 450,140 450,320 350,320',dkl(PET,.25))],10)+L('M190,204 H410',6,GOLD)+Y('M178,300 Q300,244 422,300 Q440,332 412,330 Q300,286 188,330 Q160,332 178,300Z',"#23282b")+C(300,228,17,GOLD,1)
    # Konfetti, das liegen geblieben ist
    o+=''.join(f'<rect x="{x}" y="{y}" width="13" height="9" fill="{c}" stroke="{INK}" stroke-width="2.4" transform="rotate({d},{x},{y})"/>' for x,y,c,d in((214,166,ROS,-10),(262,160,GEL,14),(352,162,HIM,-20),(392,168,GRUE,10),(118,634,GEL,20),(152,612,ROS,-24),(452,622,TUE,12),(492,644,ORA,-16),(236,476,GEL,30),(348,478,ROS,-14)))
    be=L('M470,900 L523,296',27)+L('M470,900 L523,296',15,"#b98a4a")+an(X('-62,0 62,0 78,-96 -78,-96',"#c9a24c",[('10,-110 100,-110 90,20 14,20',"#a37c22")],6)+''.join(L(f'M{-50+i*20},-6 L{-62+i*25},-92',4,"#7d5a1a") for i in range(6))+X('-66,-14 66,-14 62,14 -62,14',"#8f2f25",r=4,w=6),523,300,5)
    ko=''.join(f'<rect x="{x}" y="{y}" width="14" height="10" fill="{c}" stroke="{INK}" stroke-width="2.4" transform="rotate({d},{x},{y})"/>' for x,y,c,d in[(r.randint(30,190),r.randint(716,770),r.choice(BUNT),r.randint(-40,40)) for _ in range(34)])
    return G(o,-40,8)+be+faust(WS,494,560,1.05,4)+faust(WS,480,720,1.05,4)+ko,""
def vorabend(t):
    h="#e4d2bd";g="#5a4a6a";o=ohren("elf",h,8)+X('256,500 344,500 358,620 242,620',dkl(h,.2),r=16)+dienstrock(.9)
    o+=X('192,310 178,440 196,560 250,600 270,480 330,480 350,600 404,560 422,440 408,310',g,[('330,290 450,290 450,620 340,620',dkl(g,.22))],34)
    o+=kopf('218,262 382,262 388,378 382,462 342,550 302,574 298,574 258,550 218,462 212,378',h,30,(300,556,22,11))+wange(234,470,o=.28)+wange(366,470,o=.28)
    for x,q in((250,-1),(350,1)):o+=auge(x,394,h,29,27,0,9,12,.3,wimp=1,q=q,iris="#7a8fa8",ring="#7f7890")
    o+=brauen('216,362 250,336 284,344 282,356 252,348 222,372',dkl(g,.2),r=5)+nase(416,52,15,h,.5,8)+L('M272,522 Q300,516 328,522',7)
    o+=X('190,296 194,192 406,192 410,296 300,256',PET,[('330,160 440,160 440,320 350,320',dkl(PET,.25))],10)+L('M194,216 H406',6,GOLD)+Y('M182,300 Q300,246 418,300 Q436,330 408,328 Q300,286 192,328 Q164,330 182,300Z',"#23282b")+an(X('-17,-11 17,-11 17,11 -17,11',WS,r=2,w=4)+L('M-16,-10 L0,3 L16,-10',3.5),300,238)
    ta=L('M176,600 L430,800',30)+L('M176,600 L430,800',18,"#5d6266")+an(X('-104,-70 104,-70 112,100 -112,100',"#7d8388",[('20,-90 140,-90 140,120 30,120',"#5d6266")],12)+''.join(an(X('-44,-30 44,-30 44,30 -44,30',c,r=3,w=5)+L('M-42,-28 L0,6 L42,-28',4),x,y,d) for x,y,d,c in((-50,-76,-10,"#a9adb0"),(4,-86,3,"#c3c7ca"),(56,-74,12,"#a9adb0")))+Y('M-108,-54 Q0,-20 108,-54 L104,26 Q0,60 -104,26Z',"#8f969b",[('10,-80 140,-80 140,80 20,80',"#6d7378")])+C(0,28,11,BR,1),420,712,3)
    # klopft an: Tuer mit Laeden
    tu=X('20,150 128,150 128,800 20,800',"#a8653a",r=3)+X('36,180 112,180 112,420 36,420',"#8b4a2a",r=3,w=6)+X('36,450 112,450 112,700 36,700',"#8b4a2a",r=3,w=6)
    v=aermel('' if 0 else PET,'150,880 120,760 150,650 210,640 236,720 220,880')+faust(WS,146,612,1.05,-14,1)+L('M92,566 l-20,-14 M88,600 h-24 M94,632 l-20,12',6,"#fff",.85)
    return tu+G(o,24,10)+ta+v,""
def tortenschlacht(t):
    h="#aaa49b";o=X('160,470 440,470 500,640 100,640',dkl(h,.22),r=34)+trikot(1.12,GEL)+X('206,640 394,640 420,880 180,880',WS,[('306,620 440,620 440,900 306,900',dkl(WS,.1))],14)
    k=ohren("ork",h)+kopf('212,252 388,252 402,362 434,450 436,552 392,608 208,608 164,552 166,450 198,362',h,36,(300,588,58,18))+wange(216,486,ROS,.5)+wange(384,486,ROS,.5)
    for x,q in((250,-1),(350,1)):k+=auge(x,384,h,27,26,0,5,12,.2,.06,wimp=1,q=q,iris="#7a5a3a")
    k+=brauen('208,340 252,320 286,336 280,346 250,336 216,352',"#4a3a3a",r=6)+nase(404,58,30,h,.5)+hauer(88,566,46,12)+L('M250,540 Q300,566 350,540',8)+E(232,430,20,9,"#fff",-20).replace("/>",' opacity=".85"/>')+E(372,322,15,8,"#fff",14).replace("/>",' opacity=".85"/>')
    # Kochmuetze ueber dem Helm
    k+=''.join(C(x,y,r_,WS if x<=310 else dkl(WS,.08),1) for x,y,r_ in((214,150,50),(386,150,50),(300,112,64)))+X('204,130 396,130 402,250 198,250',WS,[('320,110 420,110 420,270 330,270',dkl(WS,.1))],6)+R(212,120,176,40,WS,0)+L('M246,150 V226 M300,140 V226 M354,150 V226',4,INK,.3)+X('186,286 192,226 408,226 414,286 300,262',PET,[('330,210 440,210 440,300 340,300',dkl(PET,.25))],7)+L('M196,250 Q300,226 404,250',6,GOLD)
    o+=G(k,0,30,.94,0,300,560)
    # zwei gleich grosse Tortenstuecke und das Mass dazu
    def st(x,f,q):return an(E(0,46,92,17,"#dfe6e4",0,1)+Y('M-66,38 V-12 L62,-36 V34 Q0,50 -66,38Z',"#f0d49a",w=6)+Y('M-66,14 L62,-6 V8 L-66,28Z',f,w=4)+Y('M-70,-12 Q-60,-44 -4,-50 Q40,-60 66,-36 Q30,-22 -8,-14 Q-40,-2 -70,-12Z',WS,w=6)+C(4,-56,14,"#c8283c",1)+L('M6,-70 q4,-16 16,-20',4,"#4f6b2c"),x,668,0,.98*q)
    ma=X('132,772 468,772 468,804 132,804',"#e8c25a",r=2,w=5)+''.join(L(f'M{x},774 v{16 if i%2==0 else 10}',3) for i,x in enumerate(range(148,462,16)))
    return o+st(110,ROS,1)+st(490,ROS,1)+faust(LE,92,742,.98,0,1)+faust(LE,508,742,.98)+an(ma,0,-52),""
def stillerabend(t):
    h="#d8d3cf";z="#6b7690";o=''.join(X(' '.join(f'{300+q*a},{b}' for a,b in((86,300),(122,340),(128,470),(108,560),(76,540))),z if q<0 else dkl(z,.2),r=20) for q in(-1,1))+X('256,500 344,500 358,620 242,620',dkl(h,.2),r=16)+trikot(.9,LIL)
    o+=G(ohren("elf",h,2),0,0,1.16,0,300,360)+kopf('218,262 382,262 390,380 380,466 340,554 300,578 260,554 220,466 210,380',h,30,(300,558,22,11))+wange(234,476,ROS,.25)+wange(366,476,ROS,.25)
    for x,q in((250,-1),(350,1)):o+=auge(x,398,h,28,0,zu=1,q=q)
    o+=brauen('212,352 250,336 284,344 282,354 250,348 220,362',z,r=5)+nase(414,56,15,h,.5,8)+bart("menjou",z,14)+L('M278,524 Q300,532 322,524',7)
    c="#6b3f24";o+=X('196,316 182,214 226,148 300,124 374,148 418,214 404,316 300,280',c,[('330,100 440,100 440,330 344,330',dkl(c,.28))],28)+X('190,304 300,256 410,304 408,326 300,280 192,326',SILB,[('306,240 420,240 420,340 306,340',dkl(SILB,.2))],6)+L('M202,312 L300,270 L398,312',4,GOLD)+feder(330,140,10,.92)
    o+=X('606,850 616,600 580,500 506,500 500,640 450,760',PET,[('560,480 640,480 640,860 560,860',dkl(PET,.25))],26)+X('492,512 588,502 580,466 488,478',GOLD,r=8,w=6)+hand(LE,520,418,1.0,-34,1)
    st=''.join(L(f'M{x-s},{y} H{x+s} M{x},{y-s} V{y+s}',4,"#fff8d8",.9) for x,y,s in((70,90,8),(150,190,5),(210,70,6),(420,60,5),(330,40,4),(560,210,6),(60,260,5)))
    return o,F('M-20,400 H620 V800 H-20Z',"#1d2744",.42)+C(500,120,54,"#fff3cf")+C(478,106,50,"#46547c")+st
VK=[("amaranthe","Amaranthe von Quittenthal",amaranthe,"Wochenfürstin","Zwergin",("#5fb7c9","#fbe3b0"),
 "Regiert Varn in dieser Woche. Ihr Fürstentum hat vierzig Einwohner, neununddreißig davon sind Hofstaat. Der vierzigste ist Bäcker und sehr müde.","„Das klärt gewiss mein Nachfolger!“"),
("glockenfest","Valentin Glockenfest",glockenfest,"Zeremonienmeister","Elf",("#f0a35a","#fde8b8"),
 "Trainer der Bunten Boten. Legt die Feiertage fest. Als Einziger in Varn kennt er alle Verlustlisten aus dem Krieg. Zustellen darf er sie nur an grauen Tagen.","„Morgen? Morgen ist auch ein Feiertag.“"),
("laternentag","Mirabell Laternentag",laternentag,"Quarterback","Mensch",("#3b3a78","#f08a6a"),
 "Schaut nie dorthin, wohin sie wirft. Zweimal hat sie sich dabei selbst getäuscht. Einer der beiden Würfe wurde ein Touchdown.","„Links! Nein. Links wäre ja verraten.“"),
("siebentanz","Tjark Siebentanz",siebentanz,"Running Back","Ork",("#6cb6d8","#fdeab8"),
 "Läuft im Dreivierteltakt. Wer ihn tacklen will, muss führen können. Vor dem Spiel bittet er jeden Linebacker um den nächsten Tanz.","„Eins, zwei, drei, Schulter.“"),
("frostfest","Ottfried Frostfest",frostfest,"Middle Linebacker","Mensch",("#5b7d9c","#dbe9ee"),
 "Kam in der Nacht zur Welt, als die Kohle ausblieb. Seine Eltern verheizten für ihn alles bis auf einen Stuhl. Den nimmt er überallhin mit.","„Mir ist nicht kalt.“"),
("zwischentag","Jaromir Zwischentag",zwischentag,"Grenzposten","Zwerg",("#8fb0b8","#f1e2bd"),
 "Geboren an einem grauen Tag, was in Varn als Pech gilt. Steht seit neunzehn Jahren am Grenzstreifen und grüßt hinüber. Es wird immer zurückgegrüßt.","„Wie geht es eigentlich dem Langen?“"),
("werktag","Henrike Werktag",werktag,"Kanzleirätin","Orkfrau",("#6fa7a8","#efe6c9"),
 "Erledigt die Arbeit von zweiundfünfzig Regierungen. Den Fürsten legt sie Papiere erst vor, wenn alles getan ist. Sie unterschreiben gern.","„Das ist schon erledigt, Durchlaucht.“"),
("kehraus","Lutz Kehraus",kehraus,"Feldwebel und Center","Mensch",("#7fb0bd","#f3e6bd"),
 "Fegt nach jedem Fest die Straßen und steht bei den Bunten Boten in der Mitte der Linie. Konfetti findet er noch im August. Im übernächsten.","„Füße hoch.“"),
("vorabend","Wilma Vorabend",vorabend,"Zustellerin","Elfe",("#6f7f8f","#cfd6d3"),
 "Trägt an grauen Tagen die Briefe aus, die sonst niemand bringen darf. Danach bleibt sie auf eine Tasse Tee. So steht es in keiner Vorschrift.","„Ich habe Zeit.“"),
("tortenschlacht","Philippa Tortenschlacht",tortenschlacht,"Tackle und Köchin","Orkfrau",("#e79aa8","#fdeab8"),
 "Leitet die Feldküche des Dienstes und backt für zweiundfünfzig Fürstentümer. Den Kuchen für das Grenzspiel hat sie für beide Seiten gleich groß geschnitten.","„Ich habe nachgemessen.“"),
("stillerabend","Leonhard Stillerabend",stillerabend,"Free Safety","Elf",("#33406a","#8c86a8"),
 "Geboren an dem einen Abend im Jahr, an dem in Reigen keine Musik spielt. Er hört deshalb Dinge, die anderen entgehen. Einen Schritt zum Beispiel.","„Psst.“")]
def tuerme(c):
    r=random.Random(9);o=F('M-20,470 Q120,400 260,450 T620,420 V820 H-20Z',"#7fae62")+F('M-20,540 Q200,480 380,530 T620,510 V820 H-20Z',"#92bd6c")
    return ''.join(X(f'{x},470 {x},{y} {x+b},{y} {x+b},470',f,r=2,w=4)+X(f'{x-6},{y} {x+b/2},{y-h} {x+b+6},{y}',g,r=2,w=4)+R(x+b/2-5,y+16,10,16,"#fff6c9",0,5) for x,y,b,h,f,g in((36,330,44,70,"#f6e2c4",ROS),(92,280,34,90,"#dff0ee",TUE),(470,300,40,86,"#fbe9b4",LIL),(522,350,50,60,"#f6d2dc",HIM)))+o
def karte(i,x):
    sid,n,f,ro,vo,(a,z),_,_=x;fig,mo=f(None)
    o=f'<defs><linearGradient id="vg{sid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{z}"/></linearGradient><clipPath id="vc{sid}"><rect x="30" y="30" width="540" height="740" rx="10"/></clipPath></defs>'+R(0,0,600,900,"#fbf0d4",0,18)
    o+=f'<g clip-path="url(#vc{sid})">'+R(0,0,600,800,f"url(#vg{sid})",0)+strahlen("#fff")+(tuerme(z) if sid!="frostfest" else F('M-20,470 Q160,420 300,460 T620,430 V820 H-20Z',"#eef5f8"))+(konfetti(46,i+3) if sid not in("frostfest","zwischentag","werktag","vorabend","stillerabend") else "")+mo+(wimpel(24,40,580,40,14,34,1.0,i) if sid in("siebentanz","glockenfest") else "")+fig+'</g>'
    rn=''.join(f'<rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{c}" stroke-width="7" stroke-dasharray="40 {40*3}" stroke-dashoffset="{-40*j}"/>' for j,c in enumerate((ROS,TUE,GEL,LIL)))
    return o+f'<rect x="30" y="30" width="540" height="740" rx="10" fill="none" stroke="{INK}" stroke-width="5"/>'+rn+wappen(70,822,.56)+T(534,836,f"F{i+1}",26,INK)+T(302,824,n.upper(),27 if len(n)<19 else 24 if len(n)<21 else 21 if len(n)<24 else 19,INK)+T(302,860,f'{ro} · Varn',20,"#6b4a2a",x2='font-style="italic"')
def hinten(i,x):
    sid,n,f,ro,vo,_,tx,zi=x;fb=RAND
    o=R(0,0,600,900,"#fbf0d4",0,18)+''.join(f'<rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{c}" stroke-width="7" stroke-dasharray="40 120" stroke-dashoffset="{-40*j}"/>' for j,c in enumerate((ROS,TUE,GEL,LIL)))+T(300,66,"VARNISCHE FESTBILDER",25,fb,x2='font-weight="700" letter-spacing="2"')+T(300,92,f"Bild {i+1} von 11 · Einfuhr nicht vorgesehen",18,"#6b4a2a",x2='font-style="italic"')+wimpel(60,112,540,112,14,14,.8,i)
    o+=wappen(300,216,1.0)+T(300,330,n,33 if len(n)<22 else 30,INK)+T(300,362,f'{ro} · {vo}',21,"#6b4a2a",x2='font-style="italic"');zz=S.umbruch(tx,41)
    for j,l in enumerate(zz):o+=T(300,418+j*32,l,21,INK,x2="")
    y=418+len(zz)*32+30;o+=L(f'M200,{y-20} H400',3,TUE)
    for j,l in enumerate(S.umbruch(zi,34)):o+=T(300,y+26+j*32,l,22,fb,x2='font-style="italic" font-weight="700"')
    return o+L('M60,772 H540',2,fb)+T(300,803,"Beilage zu Fürstlich Varnischem Gebäck",19,fb)+T(300,828,"Auch bei Husten.",16,"#6b4a2a",x2='font-style="italic"')+T(300,856,"In der Kesselmark als Feindpropaganda abzugeben.",16,"#6b4a2a",x2='font-style="italic"')
# ---------- Uniform ----------
def bg_varn():
    o=K.C(130,250,0,"#fff",0)+''.join(f'<g transform="translate({x},{y})">'+K.P(f'M0,300 V0 H{b} V300Z',f)+K.P(f'M-8,0 L{b/2},{-h} L{b+8},0Z',g)+K.R(b/2-8,24,16,24,"#fff6c9",1,7)+K.L(f'M{b/2},{-h} v-26',INK,3)+K.P(f'M{b/2},{-h-26} l26,8 l-26,9Z',c)+'</g>' for x,y,b,h,f,g,c in((40,440,66,80,"#f6e2c4",ROS,GEL),(118,390,52,100,"#dff0ee",TUE,ROS),(430,410,56,96,"#fbe9b4",LIL,TUE),(500,460,70,70,"#f6d2dc",HIM,GEL)))
    return o+'<path d="M-20,600 Q200,540 380,590 T620,570 V760 H-20Z" fill="#92bd6c"/>'+wimpel(0,110,600,130,13,60,1.0)
def b_varn(b):
    t,w,h=b["top"],b["wa"],b["hi"];o=''.join(K.L(f'M{300-52+i*3},{t+34+i*30} Q300,{t+50+i*30} {352-i*3},{t+34+i*30}',INK,10)+K.L(f'M{300-52+i*3},{t+34+i*30} Q300,{t+50+i*30} {352-i*3},{t+34+i*30}',GOLD,5)+K.C(300-52+i*3,t+34+i*30,5,GOLD)+K.C(352-i*3,t+34+i*30,5,GOLD)+K.C(300,t+43+i*30,5,GOLD) for i in range(6))
    return o+K.P(f'M{300+b["sh"]-14},{t+4} L{300+b["sh"]+22},{t+34} L{300-h+22},{w+30} L{300-h-26},{w+10}Z',ROS)+K.L(f'M{300+b["sh"]-4},{t+16} L{300-h-14},{w+14} M{300+b["sh"]+14},{t+34} L{300-h+16},{w+28}',"#fff",2.5,'opacity=".7"')
def f_varn(b):
    h,w=b["hi"],b["wa"];x=300-h-4
    return K.P(f'M{x-12},{w+6} L{x+20},{w+8} L{x+14},{w+74} L{x-22},{w+68}Z',ROS)+''.join(K.L(f'M{x-20+i*9},{w+71+i} v15',GOLD,4) for i in range(5))+K.P(f'M266,{b["top"]+8} Q300,{b["top"]+26} 334,{b["top"]+8} L338,{b["top"]+26} Q300,{b["top"]+46} 262,{b["top"]+26}Z',PET)+K.L(f'M268,{b["top"]+15} Q300,{b["top"]+33} 332,{b["top"]+15}',GOLD,4)
def k_varn(c,y,k):
    return K.P(f'M{c-k*1.02},{y+2} Q{c},{y-k*.34} {c+k*1.02},{y+2} L{c+k*1.0},{y-k*.26} Q{c},{y-k*.62} {c-k*1.0},{y-k*.26}Z',SILB)+K.L(f'M{c-k*.96},{y-k*.1} Q{c},{y-k*.46} {c+k*.96},{y-k*.1}',GOLD,3.5)+K.R(c-7,y-k*1.32,14,14,GOLD,1,3)+K.P(f'M{c-4},{y-k*1.3} Q{c-k*.7},{y-k*2.0} {c-k*.1},{y-k*2.9} Q{c+k*.5},{y-k*3.0} {c+k*.7},{y-k*2.5} Q{c+k*.36},{y-k*2.1} {c+6},{y-k*1.3}Z',WS)+K.L(f'M{c},{y-k*1.4} Q{c-k*.2},{y-k*2.1} {c+k*.24},{y-k*2.66}',"#b9b0a0",3)
UNI=dict(id="varn",name="BUNTE BOTEN",ort="Auswahl der 52 Fürstentümer · Varn",bau="mensch",haupt=PET,zweit=SILB,hose=WS,strumpf="#23282b",nr=None,platte=SILB,pgr=1.0,helm="#23282b",himmel=("#5fb7d9","#fdeab8"),bg=bg_varn,brust=b_varn,vorn=f_varn,bart=("kaiser","#7a4a24"),kopf=k_varn,w=w_varn)
def uniform():
    o=K.karte(UNI,"F").replace('stroke="#c79a45" stroke-width="6"','stroke="#c79a45" stroke-width="6"');return o+wappen(98,102,1)
# ---------- Ansichtskarte ----------
def haus_v(x,y,b,h,f,g,gi,fl,r):
    o=X(f'{x},{y} {x},{y-h} {x+b},{y-h} {x+b},{y}',f,[(f'{x+b*.62},{y-h-9} {x+b+9},{y-h-9} {x+b+9},{y+9} {x+b*.62},{y+9}',dkl(f,.12))],r=2,w=4)
    if gi=="t":o+=X(f'{x-1},{y-h} {x-1},{y-h-14} {x+b*.25},{y-h-14} {x+b*.25},{y-h-28} {x+b*.5},{y-h-44} {x+b*.75},{y-h-28} {x+b*.75},{y-h-14} {x+b+1},{y-h-14} {x+b+1},{y-h}',g,r=2,w=4)
    elif gi=="z":o+=Y(f'M{x-3},{y-h} Q{x-8},{y-h-30} {x+b/2},{y-h-62} Q{x+b+8},{y-h-30} {x+b+3},{y-h}Z',g,w=4)
    else:o+=X(f'{x-6},{y-h} {x+b/2},{y-h-52} {x+b+6},{y-h}',g,r=2,w=4)
    for j in range(int((h-26)//27)):
        for i in range(max(1,int(b//19))):
            c=max(1,int(b//19));u=x+b*(i+.5)/c;o+=R(round(u-4.5,1),round(y-h+10+j*27,1),9,14,r.choice(["#fff6c9","#fff6c9","#8fb9c9"]),0,4)
    if fl:
        s=y-h-(44 if gi=="t" else 62 if gi=="z" else 52);o+=L(f'M{x+b/2},{s} v-24',3)+X(f'{x+b/2},{s-24} {x+b/2+24},{s-17} {x+b/2},{s-9}',fl,r=1,w=3)
    return o+X(f'{x+b/2-6},{y} {x+b/2-6},{y-17} {x+b/2+6},{y-17} {x+b/2+6},{y}',dkl(g,.3),r=3,w=3)
def reigen():
    r=random.Random(52);W,H=1200,800
    o='<defs><linearGradient id="vh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa9d8"/><stop offset=".7" stop-color="#bfe3ea"/><stop offset="1" stop-color="#fdeab8"/></linearGradient><linearGradient id="vf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc0d4"/><stop offset="1" stop-color="#3f97b8"/></linearGradient><filter id="vq" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter><clipPath id="vb"><rect x="34" y="34" width="1132" height="662" rx="8"/></clipPath></defs>'+R(0,0,W,H,"#fbf3df",0,14)+'<g clip-path="url(#vb)">'+R(0,0,W,540,"url(#vh)",0)
    o+=''.join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="#fff" opacity=".85"/>' for x,y,a,b in((250,130,70,17),(300,116,46,20),(820,96,80,17),(866,82,44,19),(560,190,50,11)))
    # fern im Sueden: der Qualm
    o+='<g filter="url(#vq)">'+''.join(C(x,y,q,"#4a443e").replace("/>",' opacity=".62"/>') for x,y,q in((1080,268,42),(1130,238,52),(1174,262,56),(1040,290,26),(1150,196,34)))+'</g>'
    # Huegel mit Wald
    o+=F('M0,340 Q180,250 360,310 T760,290 T1200,320 V700 H0Z',"#8fbf86")+F('M0,390 Q240,310 480,370 T900,350 T1200,380 V700 H0Z',"#79b062")
    o+=''.join(f'<path d="M{x-9},{y} Q{x-12},{y-17} {x},{y-26} Q{x+12},{y-17} {x+9},{y}Z" fill="{r.choice(["#4f8f4a","#5f9f52","#3f7f46"])}" stroke="{INK}" stroke-width="1.8"/>' for x,y in sorted([(r.randint(0,1200),r.randint(318,372)) for _ in range(170)],key=lambda a:a[1]))
    # Drachen und Ballon
    for x,y,f,g in((180,220,ROS,GEL),(590,130,TUE,ROS),(960,170,GEL,LIL)):o+=L(f'M{x},{y+26} q-30,60 10,120 t-20,90',2,INK,.6)+X(f'{x},{y-34} {x+24},{y} {x},{y+30} {x-24},{y}',f,[(f'{x},{y-44} {x+40},{y-44} {x+40},{y+44} {x},{y+44}',g)],2,w=4)+''.join(X(f'{x-7-i*4},{y+48+i*20} {x+7-i*4},{y+54+i*20} {x-7-i*4},{y+58+i*20} {x+7-i*4},{y+46+i*20}',BUNT[i],r=1,w=2) for i in range(3))
    o+=an(Y('M-52,0 Q-56,-74 0,-78 Q56,-74 52,0 Q34,34 14,50 H-14 Q-34,34 -52,0Z',GEL,w=5)+Y('M-18,46 Q-34,-20 -14,-76 H14 Q34,-20 18,46Z',ROS,w=4)+L('M-12,50 L-10,70 M12,50 L10,70',3)+X('-13,70 13,70 10,88 -10,88',"#a8743f",r=3,w=4),800,136)
    # 52 Palaeste, jeder etwas hoeher als der daneben
    farb=["#f6d2dc","#dff0ee","#fbe9b4","#d9e6f4","#e9dcf2","#e2f0d2","#fbdcc0"];pal=[]
    b0=[24,27,30,34];x=52;n=0
    for y,anz,hh in((452,20,92),(492,17,76),(536,15,60)):
        breite=[r.choice(b0)+(10 if y>480 else 4) for _ in range(anz)];lu=(1096-sum(breite))/anz;x=52+(0 if y==452 else lu/2)
        for i in range(anz):
            h=hh+abs(math.sin(i*.55+y))*66+(i%3)*9;pal.append((y,haus_v(round(x),y,breite[i],round(h),farb[(i+y)%7],BUNT[(i*3+y)%7],r.choice("tzs"),BUNT[(i+2)%7],r)));x+=breite[i]+lu;n+=1
    assert n==52,n
    o+=''.join(p for _,p in pal[:20])+wimpel(60,330,430,350,16,40,.7)+wimpel(430,350,800,330,16,44,.7,3)+wimpel(800,330,1150,350,15,40,.7,5)+''.join(p for _,p in pal[20:37])+''.join(p for _,p in pal[37:])
    # Fluss, klar
    o+=f'<path d="M0,556 Q300,536 600,552 T1200,544 V608 Q900,622 600,604 T0,616Z" fill="url(#vf)" stroke="{INK}" stroke-width="4"/>'+''.join(L(f'M{x},{y} q10,-6 20,0 t20,0',2.4,"#fff",.8) for x,y in((60,582),(210,574),(330,594),(480,570),(760,590),(900,572),(1040,592),(1120,570)))
    o+=''.join(an(X('-34,0 34,0 24,15 -24,15',f,r=4,w=4)+L('M0,0 V-32',4)+X('2,-32 24,-6 2,-6',g,r=2,w=3)+C(-13,-7,6,"#d9a67e",1).replace('stroke-width="7"','stroke-width="3"'),x,y) for x,y,f,g in((160,588,ROS,WS),(420,582,"#8b4a22",GEL),(1010,584,TUE,WS)))
    o+=Y('M600,622 V584 Q612,540 660,538 Q708,540 720,584 V622 H700 V592 Q692,562 660,560 Q628,562 620,592 V622Z',"#e6d6b8",w=4)+wimpel(600,532,722,532,6,6,.6)
    # Festwiese
    o+=F('M0,612 Q300,596 600,608 T1200,600 V720 H0Z',"#8cc45c")+L('M0,612 Q300,596 600,608 T1200,600',4)
    # Reigenbaum mit Baendern und Taenzern
    cx=330
    for i in range(12):
        a=i*2*math.pi/12;dx,dy=140*math.cos(a),26*math.sin(a);o+=L(f'M{cx},{506} Q{cx+dx*.6:.0f},{560+dy*.3:.0f} {cx+dx:.0f},{640+dy:.0f}',3.4,BUNT[i%7])
    o+=L(f'M{cx},676 V490',11)+L(f'M{cx},676 V490',5,"#fbf3df")+''.join(C(cx+x_,488+y_,9,f,1).replace('stroke-width="7"','stroke-width="3"') for x_,y_,f in((-20,4,ROS),(0,-6,GEL),(20,4,LIL),(-10,-12,TUE),(10,-12,ORA)))
    def leut(x,y,f,s=1,haut="#d9a67e",arm=1,hut=None):
        k=f'<g transform="translate({x:.0f},{y:.0f}) scale({s})">'+X('-11,0 -6,-24 6,-24 11,0',f,r=3,w=3)+L('M-4,0 V9 M4,0 V9',4)+(L('M-6,-20 L-17,-32 M6,-20 L17,-32',4) if arm else L('M-6,-20 L-14,-8 M6,-20 L14,-8',4))+C(0,-31,7.5,haut,1).replace('stroke-width="7"','stroke-width="3"')
        return k+(X('-8,-34 0,-52 8,-34',hut,r=1,w=2.6) if hut else "")+'</g>'
    hk=["#d9a67e","#a39a90","#e6cfb4","#6f4630","#c98f6c"]
    l=[(646+26*math.sin(a),cx+140*math.cos(a),i) for i,a in enumerate([j*2*math.pi/12 for j in range(12)])]
    o+=''.join(leut(x,y,BUNT[(i+3)%7],1.0,hk[i%5],1,BUNT[(i+5)%7] if i%3==0 else None) for y,x,i in sorted(l))
    # Boten beim Spiel: Ball mit Schleife
    o+=X('740,632 1130,626 1160,684 716,690',"#a5d670",r=4,w=4)+''.join(L(f'M{740+i*65-i*.5-(12 if i<3 else 0)},{632-i} L{728+i*72},{689-i}',2.6,WS) for i in range(1,6))
    o+=''.join(leut(x,y,f,.95,hk[i%5],a) for i,(x,y,f,a) in enumerate(((800,650,ROS,1),(836,668,ROS,0),(872,646,TUE,0),(906,672,ROS,1),(950,650,TUE,1),(990,674,TUE,0),(1040,648,ROS,1),(1086,668,TUE,1))))+an(ball(0,0,-20,.16)+schleife(4,-10,ROS,.32),1010,606)
    o+=''.join(leut(x,y,r.choice(BUNT),.9,r.choice(hk),r.random()<.5,r.choice([None,None]+BUNT)) for x,y in[(40+i*21+r.randint(-5,5),722+r.randint(-5,5)) for i in range(54)])
    for x,y in((214,676),(500,664),(676,650),(1010,700)):o+=leut(x,y,PET,1.0,hk[x%5],0)+L(f'M{x+14},{y-26} L{x+22},{y+6}',3.4,"#7a4e24")+X(f'{x+15},{y+4} {x+29},{y+4} {x+33},{y+13} {x+13},{y+13}',"#c9a24c",r=1,w=2.4)+X(f'{x-9},{y-36} {x-7},{y-46} {x+7},{y-46} {x+9},{y-36}',PET,r=1,w=2.6)
    o+=konfetti(90,77,1200,600)+'</g>'
    o+=f'<rect x="34" y="34" width="1132" height="662" rx="8" fill="none" stroke="{INK}" stroke-width="6"/>'
    return o
def postkarte():
    import papiere as D
    o=reigen()+f'<g transform="translate(300,104)">'+X('-210,-44 210,-44 232,0 210,44 -210,44 -232,0',"#fbf3df",r=8,w=5)+'</g>'+D.tx(300,120,"Gruß aus Reigen",46,"frak",RAND,"m")
    o+=D.tx(44,742,"Reigen, Hauptstadt der Republik Varn",25,"zeitf",INK)+D.tx(44,772,"Zweiundfünfzig Paläste, und jede Woche zieht in einem die Regierung ein.",18,"zeitk",TI)
    o+=D.tx(1156,742,"Rechts hinten: Wetter",18,"zeitk",TI,"r")
    return 1200,800,o
TI="#4a3524"
# ---------- Festkalender ----------
FT=["Quittenthal","Ober-Schellen","Unter-Schellen","Mirabellen","Fähnrode","Lautenbach","Tanzhausen","Kuchenfels","Zweieichen","Honigau","Bad Pauken","Kirmesberg","Wachtelstein",
"Rosenquast","Flötenried","Pfauenwerder","Krapfing","Samtleben","Glockenau","Seidenfurt","Drei Türme","Vier Türme","Puderitz","Löffelstein","Hutzel","Morgenrot",
"Tortenburg","Spitzenau","Lampionien","Birnstedt","Geigenhain","Perlmutt","Ballonstein","Federwiek","Trommlitz","Karfunkel","Zuckerhain","Lilienwerth","Maskow",
"Schnörkel","Prunkwitz","Winzigen","Hermelin","Kranzow","Reifrock","Pantoffel","Goldrain","Kutschitz","Nachtigall","Eulenspiel","Letzthin","Rest"]
def kalender():
    import papiere as D
    assert len(FT)==52==len(set(FT));w,h=1200,1560;tx,ab=D.tx,D.absatz;r=random.Random(11)
    alle=list(range(364));frei=[];
    for _ in range(9999):
        a=r.choice(alle)
        if all(abs(a-b)>9 for b in frei):frei.append(a)
        if len(frei)==22:break
    assert len(frei)==22
    o=f'<rect x="26" y="26" width="{w-52}" height="{h-52}" fill="none" stroke="{RAND}" stroke-width="7"/><rect x="40" y="40" width="{w-80}" height="{h-80}" fill="none" stroke="{TUE}" stroke-width="3"/>'+wimpel(44,46,600,46,17,34,1.0)+wimpel(600,46,1156,46,17,34,1.0,3)
    o+=an(w_varn().replace(str(None),""),600,132,0,1.0)+tx(600,226,"Festkalender der Republik Varn",58,"frak",RAND,"m")+tx(600,262,"gültig in allen zweiundfünfzig Fürstentümern, aus Höflichkeit",20,"zeitk",TI,"m")
    za=0
    for q in range(4):
        x0=70+q*270;o+=tx(x0+120,304,("Frühe Wochen","Helle Wochen","Volle Wochen","Kurze Wochen")[q],23,"frak",TUE if q%2 else RAND,"m")
        for k in range(13):
            i=q*13+k;y=334+k*50;o+=tx(x0,y,f"{i+1}.",13,"zeitf",TI)+tx(x0+24,y,FT[i],15.5,"zeitf",INK)
            for d in range(7):
                t=i*7+d;x=x0+4+d*34
                if t in frei:o+=X(f'{x},{y+7} {x+26},{y+7} {x+26},{y+31} {x},{y+31}',"#8f9396",r=2,w=2.6)+L(f'M{x+5},{y+12} L{x+21},{y+26}',2,INK,.5)
                else:za+=1;o+=X(f'{x},{y+7} {x+26},{y+7} {x+13},{y+32}',BUNT[(i*3+d)%7],r=1,w=2.4)
    assert za==342,za
    y=1008;o+=L(f'M60,{y} H1140',3,TUE)
    o+=X(f'70,{y+18} 100,{y+18} 85,{y+46}',ROS,r=1,w=3)+tx(114,y+40,"342 Feiertage",20,"zeitf",INK)+X(f'330,{y+18} 360,{y+18} 360,{y+46} 330,{y+46}',"#8f9396",r=2,w=3)+tx(374,y+40,"22 graue Tage: Post wird zugestellt",20,"zeitf",INK)+C(898,y+32,14,"#fbf3df",1).replace('stroke-width="7"','stroke-width="3"')+tx(922,y+40,"1 Tag ohne Fürst",20,"zeitf",INK)
    o+=L(f'M60,{y+66} H1140',3,TUE)+tx(600,y+104,"Aus den Festen",32,"frak",RAND,"m")
    fe=[("Fest des neuen Fürsten","Jede Woche, montags. Mit Umzug."),("Fest des alten Fürsten","Jede Woche, sonntags. Etwas herzlicher."),("Bänderwoche","Wer sich verheddert, gilt als verlobt."),("Fest der Arbeit","Dauert sechs Wochen und fällt mit der Ernte zusammen."),("Laternentag","Für alle, die nach Hause finden sollen."),("Großer Maskenlauf","Zwei Mannschaften. Bis zum Schluss weiß keiner, welche."),
        ("Siegesfest","Zehn Tage im Februar. Der Gegner ist jedes Jahr eingeladen."),("Frostfest","Ein Möbelstück wird verheizt, ein Stuhl bleibt stehen.")]
    for i,(a,b) in enumerate(fe):
        x=70+(i%2)*545;z=y+140+(i//2)*62;o+=C(x+9,z-6,8,BUNT[i%7] if a!="Frostfest" else "#cfe3ec",1).replace('stroke-width="7"','stroke-width="3"')+tx(x+28,z,a,20,"zeitf",INK)+tx(x+28,z+24,b,16.5,"zeitk",TI)
    o+=L(f'M60,{y+380} H1140',3,TUE)
    a,_=ab(100,y+416,1000,"An Feiertagen ist es untersagt, schlechte Nachrichten zu überbringen, zu erfragen oder zu haben. Der Tag ohne Fürst liegt zwischen der letzten und der ersten Woche. Es ist nicht bekannt, warum an ihm alles so gut läuft. Für Soldaten und Beamte gilt dieser Kalender nicht.",19,"zeit",INK,1.4);o+=a
    o+=tx(600,h-56,"Valentin Glockenfest, Zeremonienmeister",19,"zeitk",TI,"m")
    o=D.bogen_alt(o,w,h,"#fbf0d6",61,verz=.8,korn=4.5,matt=.35,quer=(.5,),hoch=(.5,),flecken=26,rand=0)
    return w+60,h+60,D.lege(o,28,26,.4)
if __name__=="__main__":
    import papiere
    os.makedirs(OUT,exist_ok=True);VO=[karte(i,x) for i,x in enumerate(VK)];HN=[hinten(i,x) for i,x in enumerate(VK)]
    for x,v,h in zip(VK,VO,HN):open(f'{OUT}/{x[0]}.svg',"w").write(K.svg(600,900,v));open(f'{OUT}/{x[0]}_hinten.svg',"w").write(K.svg(600,900,h))
    open(f"{OUT}/uniform.svg","w").write(K.svg(600,900,uniform()));open(f"{OUT}/tafel.svg","w").write(tafel(VO,4));open(f"{OUT}/tafel_hinten.svg","w").write(tafel(HN,4))
    for n,f in(("reigen",postkarte),("festkalender",kalender)):w,h,a=papiere.baue(f);open(f"{OUT}/{n}.svg","w").write(a)
