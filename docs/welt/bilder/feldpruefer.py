"""Karten der sechs Feldpruefer (Reihe D) und die Anzugtafel. Aufruf: python3 feldpruefer.py zielordner"""
import sys,os,math,random
import karten as K, stars as S
from portraet import *
from trainer import rock,wange,tafel
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
TU="#33343d";WS="#f3f1ea";GLAS="#b9d86a";GELB="#f0c63c";ROT="#a3281c"

def skala(p,n,f=INK,quer=0):
    """Messlatte: weisse Flaeche mit schwarzen Feldern. p = vier Ecken oben links, oben rechts, unten rechts, unten links"""
    (ax,ay),(bx,by),(cx,cy),(dx,dy)=p;l=lambda a,b,t:a+(b-a)*t;o=X(f'{ax},{ay} {bx},{by} {cx},{cy} {dx},{dy}',WS,r=3,w=6)
    for i in range(n):
        a,b=i/n,(i+1)/n;li=lambda t,u:(l(l(ax,dx,t),l(bx,cx,t),u),l(l(ay,dy,t),l(by,cy,t),u))
        u0,u1=((0,.5) if i%2 else (.5,1));q=[li(a,u0),li(a,u1),li(b,u1),li(b,u0)]
        o+=F("M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in q)+"Z",f)
    return o+L(f'M{ax},{ay} L{bx},{by} L{cx},{cy} L{dx},{dy}Z',6)
def zylinder(blase=0,h=0,c=TU):
    """Niedriger Zylinder mit Wasserwaage im Hutband; blase = Lage der Luftblase"""
    o=X(f'212,262 198,{104+h} 402,{104+h} 388,262',c,[(f'320,{60+h} 440,{60+h} 440,280 336,280',dkl(c,.3)),(f'206,{110+h} 232,{110+h} 240,262 214,262',hell(c,.16))],14)
    o+=X('207,204 393,204 389,262 211,262',BR,[('330,190 420,190 420,280 336,280',BRD)],4,w=6)+Y('M246,216 H354 Q364,232 354,248 H246 Q236,232 246,216Z',GLAS,[('230,236 370,236 370,256 230,256',"#8fb045")],w=5)
    return o+E(300+blase,230,15,9,"#f4fbd8",0,1).replace('stroke-width="7"','stroke-width="4"')+L('M280,217 V247 M320,217 V247',3.5)+Y('M146,268 Q150,248 180,252 Q300,228 420,252 Q450,248 454,268 Q456,292 424,288 Q300,250 176,288 Q144,292 146,268Z',c,[('320,220 470,220 470,300 330,300',dkl(c,.3))])
def amtsrock(b=1.0,abz="kette",schleife=1):
    o=rock(TU,WS,TU,b)
    a=skala([(196,570),(236,578),(300,800),(262,838)],9)+skala([(404,570),(364,578),(300,800),(338,838)],9)+C(300,826,10,BR,1)
    for q in(-1,1):a+=skala([(300+q*122,602),(300+q*160,596),(300+q*262,690),(300+q*226,712)],5)
    if schleife:a+=Y('M300,628 L246,598 V662Z M300,628 L354,598 V662Z',INK)+C(300,630,13,INK,1)
    a+=G(marke(abz),442,744,.62,0,0,0)
    return o+f'<g transform="translate({300-300*b},0) scale({b},1)">{a}</g>'
def marke(a):
    """Dienstabzeichen: Messingscheibe mit Zeichen"""
    o=C(0,0,42,BR,1)+C(0,0,31,WS,1)
    if a=="ober":o+=F('M-20,10 L-22,-12 L-10,-2 L0,-18 L10,-2 L22,-12 L20,10Z M-20,14 H20 V20 H-20Z',INK)
    if a=="kette":o+=''.join(f'<ellipse cx="{x}" cy="0" rx="10" ry="6.5" fill="none" stroke="{INK}" stroke-width="5"/>' for x in(-16,0,16))
    if a=="grenze":o+=L('M0,-22 V22',6)+L('M-20,8 h10 M10,-8 h10',6)
    if a=="flug":o+=L('M-21,14 Q-4,-24 13,-8',5).replace('/>',' stroke-dasharray="1 9"/>')+f'<g transform="translate(12,-4) rotate(38)">'+F('M-13,0 Q0,-14 13,0 Q0,14 -13,0Z',INK)+'</g>'
    if a=="zeit":o+=C(0,0,19,"none",0).replace('fill="none"',f'fill="none" stroke="{INK}" stroke-width="5"')+L('M0,-10 V0 L8,5',5)
    if a=="proto":o+=L('M-12,18 L14,-18 M-12,18 l10,-3 M8,-20 l8,6',5)
    return o
def glieder(pts,s=1.0,c="#8f959b",neu=None):
    """Kette entlang von Punkten; neu = Index des ersetzten Glieds"""
    o="";l=[];st=30*s
    for (ax,ay),(bx,by) in zip(pts,pts[1:]):
        n=max(1,round(math.dist((ax,ay),(bx,by))/st));l+=[(ax+(bx-ax)*(i+.5)/n,ay+(by-ay)*(i+.5)/n,math.degrees(math.atan2(by-ay,bx-ax))) for i in range(n)]
    for i,(x,y,g) in enumerate(l):
        f=BR if i==neu else c;b=(23 if i==neu else 19)*s;k=(11 if i%2==0 or i==neu else 4)*s
        o+=f'<g transform="translate({x:.1f},{y:.1f}) rotate({g:.1f})"><ellipse rx="{b}" ry="{k}" fill="none" stroke="{INK}" stroke-width="{13*s}"/><ellipse rx="{b}" ry="{k}" fill="none" stroke="{f}" stroke-width="{5.5*s}"/></g>'
    return o
bogen=lambda a,m,b,n=12:[((1-t)**2*a[0]+2*t*(1-t)*m[0]+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*m[1]+t*t*b[1]) for t in[i/n for i in range(n+1)]]
def uhr(x,y,h,m,r=44,d=0,c=BR):
    z=lambda a,l:f'M0,0 L{l*math.sin(a):.1f},{-l*math.cos(a):.1f}'
    return f'<g transform="translate({x},{y}) rotate({d})">'+C(0,-r-8,9,c,1)+C(0,0,r,c,1)+C(0,0,r*.74,WS,1)+''.join(L(f'M{r*.6*math.sin(i*math.pi/6):.1f},{-r*.6*math.cos(i*math.pi/6):.1f} L{r*.68*math.sin(i*math.pi/6):.1f},{-r*.68*math.cos(i*math.pi/6):.1f}',3) for i in range(12))+L(z((h+m/60)*math.pi/6,r*.36),6)+L(z(m*math.pi/30,r*.54),4)+C(0,0,4,INK)+'</g>'

HG=''.join(f'<polygon points="300,560 {x},900 {x+46},900" fill="#fff" opacity=".10"/>' for x in range(-500,1100,150))
def hintergrund():
    """Feld bei Dunst: Kreidelinien, Fluchtstaebe, Pfosten"""
    o=R(0,0,600,560,"url(#fg)",0)+strahlen("#fff")+''.join(F(f'M{x},{560} V{y} h{b} V560Z',"#8f8a6c",.45) for x,y,b in((10,300,26),(52,250,18),(96,350,30),(486,270,20),(520,330,34),(566,230,20)))+''.join(C(x,y,q,"#8f8a6c").replace("/>",' opacity=".28"/>') for x,y,q in((40,206,26),(70,170,34),(112,140,28),(570,180,30),(540,140,36)))
    o+=R(0,540,600,300,"#7c9a55",0)+R(0,540,600,20,"#5f7c42",0)+HG+''.join(R(0,y,600,h,"#f6f3e2",0) for y,h in((586,4),(628,7),(690,10)))
    for x,y,s in((60,560,1.0),(548,560,1.0)):o+=skala([(x-7*s,y-250*s),(x+7*s,y-250*s),(x+7*s,y+20),(x-7*s,y+20)],10)
    return o

def stich(t):
    h="#a7a19a";g="#d3cfc7"
    o=("" if t=="kopf" else X('176,470 424,470 470,640 130,640',dkl(h,.24),r=30)+amtsrock(1.08,"ober"))+ohren("ork",h)
    o+=kopf('206,254 394,254 402,362 422,440 420,548 372,606 228,606 180,548 178,440 198,362',h,28,(300,580,50,18))
    o+=F('M192,436 L236,474 L226,532Z',hell(h,.24),.7)+F('M408,436 L364,474 L374,532Z',dkl(h,.34),.6)
    for x,q in((248,-1),(352,1)):o+=auge(x,382,h,28,24,0,3,12,.36,.05,ring="#5b5560",wimp=1,q=q,iris="#8a7440")
    o+=brauen('202,340 286,336 288,350 208,356',"#8b867e",r=5)+nase(402,62,29,h,.46,10)
    o+=L('M242,528 Q300,520 358,528',8)+hauer(68,540,52,12)+X('358,496 384,496 382,512 356,512',BR,r=3,w=4)+L('M236,494 l-10,24 M364,470 l8,14',4.5,INK,.45)
    o+=L('M372,328 L388,404',7,"#8a6f6a")
    for q in(-1,1):o+=X(' '.join(f'{300+q*a},{b}' for a,b in((92,268),(118,262),(124,330),(108,364),(94,340))),g,r=12)
    for i in range(6):o+=E(436-i*2,430+i*36,24-i*1.8,21,g if i%2 else dkl(g,.12),-8,1)
    o+=X('414,634 442,632 444,652 418,654',ROT,r=4,w=5)
    o+=zylinder(0)
    if t=="kopf":return o
    ke=glieder(bogen((60,640),(236,850),(430,640)),1.15,neu=7)
    o+=ke+aermel_('-40,880 -40,760 40,716 110,750 110,880')+faust(WS,116,742,1.0,16,1)
    return G(o,0,6)
def aermel_(p):return X(p,TU,[(sp('0,0 0,900 60,900 60,500 40,300'),dkl(TU,.25))],24)
def lot(t):
    h="#c98f6c";z="#7d4a2c";o=amtsrock(1.16,"kette",0)
    k=ohren("mensch",h,6)+kopf('200,254 400,254 420,372 446,450 424,560 358,606 242,606 176,560 154,450 180,372',h,40,(300,584,54,18))
    k+=wange(212,474,o=.4)+wange(388,474,o=.4)
    k+=auge(246,386,h,27,25,10,8,12,.26,q=-1)+auge(354,386,h,27,25,10,8,12,.26,q=1)
    k+=brauen('206,338 278,344 286,358 270,364 210,356',z)
    k+=bart("zwirbel",z,20,1.06)+L('M272,562 Q300,556 330,562',7)
    k+=X('276,384 324,384 354,446 362,486 336,512 264,512 238,486 246,446',h,[('308,360 390,360 390,530 304,530',dkl(h,.2))],24)
    for q in(-1,1):
        for i in range(4):k+=E(300+q*(150+i*3),470+i*36,24-i,20,z if i%2 else hell(z,.12),q*-10,1)
    k+=zylinder(-13)
    o+=G(k,0,50,1.0,-3,300,560)
    # Egbert am anderen Ende
    e='<g transform="translate(490,478) scale(.15)">'+rock(TU,WS,TU,1.1)+kopf('200,254 400,254 420,372 446,450 424,560 358,606 242,606 176,560 154,450 180,372',h,40)+bart("zwirbel","#4a2c1c",20,1.06)+auge(246,386,h,27,25,-8,4,12,.3)+auge(354,386,h,27,25,-8,4,12,.3)+zylinder(0)+'</g>'
    v=glieder([(-30,772),(630,700)],1.25)+faust(WS,150,752,1.2,-6,1)+faust(WS,446,720,1.2,-6)
    return e+G(o,-34,10)+v+L('M250,690 l-6,-20 M300,684 v-22 M350,680 l6,-20',6,"#fff",.85)
def halm(t):
    h="#ead6bd";g="#c9b98c";o=ohren("elf",h,4)+X('252,500 348,500 360,620 240,620',dkl(h,.2),r=16)+amtsrock(.84,"grenze")
    o+=X('216,262 204,430 230,470 250,360 250,262',g,r=12)+X('384,262 396,430 370,470 350,360 350,262',dkl(g,.2),r=12)
    o+=kopf('222,262 378,262 384,372 380,452 350,548 318,598 282,598 250,548 220,452 216,372',h,24,(300,578,20,12))
    o+=F('M222,440 L252,482 L252,536Z',hell(h,.24),.8)+F('M378,440 L348,482 L348,536Z',dkl(h,.32),.6)
    o+=X('216,372 236,362 282,374 284,392 238,396 216,388',dkl(h,.14),r=8,w=6)+L('M226,384 Q252,392 278,386',7)+L('M222,370 l-14,-6 M220,382 l-16,2',4.5)
    o+=auge(350,384,h,32,34,-6,0,11,.0,iris="#6f8fa6")+f'<circle cx="350" cy="384" r="42" fill="#fff" fill-opacity=".16" stroke="{INK}" stroke-width="14"/><circle cx="350" cy="384" r="42" fill="none" stroke="{BR}" stroke-width="6"/>'+L('M386,408 Q420,520 392,640',4.5,BRD)
    o+=X('214,352 284,362 286,350 220,336',"#a8966a",r=5)+X('320,330 350,314 388,326 384,338 350,328 324,342',"#a8966a",r=5)
    o+=nase(404,82,15,h,.5,7)+L('M276,526 H322',7)+L('M322,526 l6,-5',5)+G(bart("menjou",g),0,14,.7,0,300,480)
    o+=zylinder(0,-34)
    # Finger zeigt auf die Linie, in der anderen Hand die Pfeife
    a=aermel_('-20,880 -20,720 60,660 150,700 170,880')+skala([(66,690),(140,706),(134,742),(56,726)],4)+'<g transform="rotate(-16,104,650)">'+DLf('M136,640 V520',WS)+DLf('M66,650 L44,612',WS)+faust(WS,104,650,1.05,0,1)+L('M126,530 q9,-10 20,0',4)+'</g>'
    return G(o,14,6)+a
def zenit(t):
    h="#e2b08c";g="#8a5c34"
    o=skala([(454,20),(480,20),(512,820),(482,820)],22)+skala([(570,20),(596,20),(640,820),(612,820)],22)+''.join(X(f'{470+i*4},{110+i*118} {590+i*5},{110+i*118} {592+i*5},{132+i*118} {472+i*4},{132+i*118}',"#b98a52",r=3,w=6) for i in range(6))
    k=X('250,470 350,470 366,664 234,664',dkl(h,.2),r=14)+L('M280,560 q-8,30 0,60',5,INK,.4)
    o2=k+amtsrock(.9,"flug",0)+Y('M236,610 Q300,650 364,610 L372,648 Q300,694 228,648Z',"#a34a2c")
    c=ohren("mensch",h)+X('204,262 396,262 404,360 396,410 204,410 196,360',g,r=16)+kopf('216,262 384,262 392,372 390,450 356,540 322,572 278,572 244,540 210,450 208,372',h,26,(300,552,24,12))
    c+=wange(232,456)+wange(368,456)
    c+=auge(248,374,h,30,33,4,-15,12,.0,iris="#6d9a8c")+brauen('212,322 244,298 282,308 280,320 246,312 220,334',g,'216,336 250,318 284,330 280,342 250,332 224,348',r=6)
    c+=X('286,392 314,392 330,456 336,494 312,512 288,512 264,494 270,456',h,[('306,380 370,380 370,530 304,530',dkl(h,.2))],16)+E(300,540,13,11,"#5a1f1c",0,1)
    c+=Y('M222,410 q-14,24 0,34 q14,-10 0,-34Z',"#a9d6ea",w=4.5)
    c+=zylinder(17)
    # Fernrohr am rechten Auge, nach oben gerichtet
    f=f'<g transform="translate(352,376) rotate(-34)">'+X('-22,-26 60,-30 60,30 -22,26',BR,[('-30,4 70,4 70,40 -30,40',BRD)],4)+X('60,-36 160,-42 160,42 60,36',LE,[('50,6 170,6 170,50 50,50',LED)],4)+X('160,-50 236,-56 236,56 160,50',BR,[('150,8 250,8 250,66 150,66',BRD)],4)+E(236,0,13,56,"#bfe6f7",0,1)+'</g>'
    o2+=G(c+f,0,-26,1.0,-9,300,560)
    o2+=X('400,880 412,620 420,400 494,370 536,430 520,660 540,880',TU,[('480,400 620,400 620,900 490,900',dkl(TU,.25))],24)+skala([(414,400),(494,376),(506,410),(426,436)],4)+faust(WS,434,322,1.15,-36)
    return o+G(o2,-64,18)
def unruh(t):
    h="#8a5a3e";g="#ece8de";o=X('246,500 354,500 372,620 228,620',dkl(h,.22),r=18)+amtsrock(.94,"zeit")
    o+=''.join(C(300+q*x,y,r_,g if q<0 else dkl(g,.1),1) for q in(-1,1) for x,y,r_ in((104,300,36),(126,350,38),(120,402,32)))
    o+=ohren("mensch",h,6)+kopf('214,262 386,262 396,372 404,452 376,540 330,578 270,578 224,540 196,452 204,372',h,34,(300,556,32,14))
    o+=L('M222,470 q14,20 10,44 M378,470 q-14,20 -10,44 M262,300 q38,-8 76,0',4.5,INK,.4)
    for x,q in((248,-1),(352,1)):o+=auge(x,386,h,29,27,0,8,11,.2,.04,wimp=1,q=q)+f'<circle cx="{x}" cy="388" r="43" fill="#fff" fill-opacity=".13" stroke="{INK}" stroke-width="13"/><circle cx="{x}" cy="388" r="43" fill="none" stroke="{BR}" stroke-width="5"/>'
    o+=L('M291,384 q9,-8 18,0',8)+brauen('206,336 246,320 284,334 280,346 246,334 214,350',g,r=6)+nase(414,50,26,h)+L('M262,516 Q300,532 338,512',7)+L('M338,508 l8,8',5)
    o+=zylinder(4)
    v=''
    for x,y,a,b,d in((70,690,3,7,-14),(172,742,3,12,-5),(300,756,2,58,3),(420,722,3,21,10)):v+=L(f'M{x},{y-50} Q{(x+270)/2},{y-110} 250,600',9)+L(f'M{x},{y-50} Q{(x+270)/2},{y-110} 250,600',4,BR)+uhr(x,y,a,b,54,d)
    v+=faust(WS,250,604,.95,0,1)+aermel_('470,880 480,700 546,640 620,680 640,880')+skala([(490,694),(560,668),(574,700),(502,728)],4)+hand(WS,520,600,1.0,10)
    return G(o,10,2)+v
def kladde(t):
    h="#948d86";o=X('170,460 430,460 480,640 120,640',dkl(h,.2),r=30)+amtsrock(1.2,"proto")
    k=ohren("ork",h)+kopf('212,250 388,250 404,360 444,446 444,556 398,616 202,616 156,556 156,446 196,360',h,34,(300,592,64,18))
    for x in(258,342):k+=auge(x,378,h,20,19,0,6,9,.2)+f'<circle cx="{x}" cy="380" r="30" fill="#fff" fill-opacity=".2" stroke="{INK}" stroke-width="12"/><circle cx="{x}" cy="380" r="30" fill="none" stroke="{BR}" stroke-width="5"/>'
    k+=L('M288,378 h24',8)+brauen('204,336 280,326 286,338 210,352',"#2f2a28",r=6)+nase(394,68,38,h,.5)+hauer(96,574,66,14)+bart("buerste","#2f2a28",10,.92)+mund(556,26,2)
    k+=E(236,556,15,10,"#22386e",20).replace("/>",' opacity=".75"/>')+zylinder(-3)
    o+=G(k,0,-14,.92,0,300,560)
    # Bauchladen mit Schreibmaschine und vier Durchschlaegen
    v=''.join(X(f'{190+i*9},{604-i*10} {412+i*9},{601-i*10} {418+i*9},{690} {196+i*9},{694}',c,r=3,w=5) for i,c in list(enumerate(("#f7efd8","#f2d5cf","#f3e6a2","#cfe0ea")))[::-1])
    v+=T(300,632,"PROTOKOLL",20,INK)+L('M216,644 H392',3.5,"#6b5a40")
    v+=X('150,652 450,652 466,700 134,700',"#2a2b33",[('320,640 480,640 480,710 330,710',"#1b1c22")],8)+C(140,668,15,BR,1)+C(460,668,15,BR,1)+X('128,700 472,700 500,776 100,776',"#454754",[('330,690 510,690 510,790 340,790',"#34353f")],8)
    v+=''.join(C(158+j*31+i*10,718+i*21,9.5,WS,1).replace('stroke-width="7"','stroke-width="4.5"') for i in range(3) for j in range(10 if i<2 else 9))
    v+=L('M112,700 Q70,600 150,570 M488,700 Q530,600 450,570',18)+L('M112,700 Q70,600 150,570 M488,700 Q530,600 450,570',9,LE)
    return G(o,0,0)+v+faust(WS,86,724,1.1,30,1)+faust(WS,514,724,1.1,-30)

FP=[("stich","Walburga Stich",stich,"Oberfeldprüferin","Orkfrau","ober",
 "Leitet die wichtigen Spiele. Im Krieg ging sie hinter den Trupps her und maß, wie weit sie gekommen waren. Die Kette trägt sie selbst.","„Die Kette kennt keinen Bezirk.“"),
("lot","Alma Lot",lot,"Kettenwartin","Zwergin","kette",
 "Hört am Klang, ob die Kette straff ist. Am anderen Ende steht ihr Bruder Egbert. Seit dem Krieg wechseln sie nur zwei Wörter: „Straff“ und „Stimmt“.","„Straff.“"),
("halm","Severin Halm",halm,"Grenzprüfer","Elf","grenze",
 "Stand sieben Jahre an der Grenze zu Varn. Sieht eine Fußspitze auf achtzig Schritt. Selbst hat er noch nie eine Linie betreten, auch nicht auf dem Gehweg.","„Nur der große Zeh. Aber der ganz.“"),
("zenit","Kasimir Zenit",zenit,"Flugprüfer","Mensch","flug",
 "Prüft Pässe von der Klappleiter aus. Zwölf Jahre lang hatte er nur bei den Rammböcken Dienst. Neulich flog dort einer. Im Protokoll steht: Asche im Auge.","„Da! Da oben! Haben Sie das gesehen?“"),
("unruh","Ottilie Unruh",unruh,"Zeitprüferin","Mensch","zeit",
 "Trägt vier Uhren, weil die Bezirke sich nicht einigen. Gültig ist der Durchschnitt. Eine fünfte steht seit dem Krieg. Die trägt sie innen.","„Noch drei Sekunden. Ungefähr amtlich.“"),
("kladde","Cornelius Kladde",kladde,"Protokollführer","Ork","proto",
 "Tippt jeden Spielzug vierfach mit. Das vierte Blatt geht an den König. Er tippt es sorgfältiger als die anderen und legt manchmal einen Gruß bei.","„Bitte langsamer foulen.“")]
def figur():
    """Ganze Figur mit ausgestreckten Armen, Fuesse bei 0,0, Schulterhoehe -400"""
    o=f'<ellipse cx="0" cy="4" rx="150" ry="13" fill="{INK}" opacity=".35"/>'
    o+=X('-92,-330 92,-330 138,-96 60,-80 0,-120 -60,-80 -138,-96',dkl(TU,.3),r=10)                                  # Schoesse hinten
    for q in(-1,1):
        x=lambda *p:' '.join(f'{q*a},{b}' for a,b in p)
        o+=X(x((8,-250),(76,-250),(74,-120),(20,-120)),"#e9e5d8",[(x((46,-260),(90,-260),(90,-100),(50,-100)),"#cfcabb")] if q>0 else [],8)
        o+=skala([(q*22,-124),(q*70,-124),(q*62,-40),(q*28,-40)],5)
        o+=X(x((20,-46),(66,-46),(72,-14),(96,2),(94,14),(20,14)),"#2a2521",[(x((20,2),(100,2),(100,20),(20,20)),INK)],9)+X(x((18,-54),(68,-54),(68,-42),(18,-42)),BR,r=3,w=5)
    for q in(-1,1):                                                                                                    # Arme, waagrecht
        x=lambda *p:' '.join(f'{q*a},{b}' for a,b in p)
        o+=G(hand(WS,0,0,.78,0,q<0),q*318,-392,1,q*90,0,0)
        o+=X(x((70,-436),(290,-420),(290,-364),(80,-340)),TU,[(x((60,-376),(300,-386),(300,-350),(60,-330)),dkl(TU,.3))],12)
        o+=skala([(q*96,-420),(q*96,-396),(q*286,-390),(q*286,-408)],10)+X(x((278,-424),(300,-424),(300,-360),(278,-360)),WS,r=4,w=6)
    o+=X('-104,-420 -60,-446 60,-446 104,-420 88,-236 96,-196 -96,-196 -88,-236',TU,[('24,-460 130,-460 130,-180 40,-180',dkl(TU,.25))],16)
    o+=X('-34,-446 34,-446 6,-262 -6,-262',WS,r=5)+skala([(-46,-446),(-26,-446),(4,-256),(-14,-240)],9)+skala([(46,-446),(26,-446),(-4,-256),(14,-240)],9)
    o+=''.join(C(q*36,y,6,BR,1) for q in(-1,1) for y in(-300,-264,-228))+Y('M0,-424 L-26,-438 V-408Z M0,-424 L26,-438 V-408Z',INK,w=4)
    o+=X('-94,-248 94,-248 96,-226 -96,-226',LE,r=4,w=6)+X('-15,-254 15,-254 15,-220 -15,-220',BR,r=3,w=6)
    o+=X('48,-232 84,-232 88,-176 44,-176',GELB,r=4,w=6)+L('M-60,-226 V-190',7,BR)+X('-70,-192 -50,-192 -50,-164 -70,-164',BR,r=4,w=5)
    o+=G(marke("ober"),70,-330,.42,0,0,0)
    return o+f'<g transform="translate(-129,-690) scale(.43)">{stich("kopf")}</g>'
def anzugtafel():
    """Tafel III der Dienstvorschrift 7, gealterter Druck"""
    import papiere as D
    w,h=1500,1130;tx,ab=D.tx,D.absatz;TI="#4a3524"
    def text(x,y,ti,t,b=300):
        a,_=ab(x,y+27,b,t,16.5,"zeit",INK,1.32);return tx(x,y,ti,21,"zeitf",INK)+a
    o=f'<rect x="24" y="24" width="{w-48}" height="{h-48}" fill="none" stroke="{INK}" stroke-width="5"/><rect x="34" y="34" width="{w-68}" height="{h-68}" fill="none" stroke="{INK}" stroke-width="1.5"/>'
    o+=tx(60,72,"Dienstvorschrift 7",19,"zeitk",TI)+tx(w-60,72,"Tafel III",19,"zeitk",TI,"r")+tx(w/2,100,"Der Anzug des Feldprüfers",50,"frak",INK,"m")+tx(w/2,132,"Eigentum der Kurierschule. Verlust ist vorher zu melden.",18,"zeitk",TI,"m")
    # Figur und Spannweite
    cx=w/2;fu=838
    o+=F(f'M400,{fu-6} H1100 L1140,{fu+34} H360Z',"#8fa566",.55)+L(f'M400,{fu+8} H1100',5,"#f6f0da")+L(f'M400,{fu-6} H1100',2.5)
    o+=f'<g transform="translate({cx},{fu}) scale(.95)">{figur()}</g>'
    y=fu-512
    for q in(-1,1):o+=L(f'M{cx+q*344},{y-14} V{fu-384}',2,INK).replace("/>",' stroke-dasharray="7 6"/>')+F(f'M{cx+q*344},{y} l{-q*20},-7 v14Z',INK)+L(f'M{cx+q*344},{y} H{cx+q*160}',2.5)
    o+=tx(cx-262,y-12,"1 Klafter,",18,"zeitf",INK,"m")+tx(cx+262,y-12,"jährlich geeicht",18,"zeitf",INK,"m")
    pf=lambda d:L(d,2,INK)
    # links: Hut, Pfeife, Zettel
    o+=f'<g transform="translate(70,150) scale(.56)">{zylinder(12)}</g>'+text(70,348,"A. Zylinder mit Libelle","Die Blase muss in der Mitte stehen. Wer den Kopf zu einer Seite neigt, gilt für diesen Spielzug als befangen.")
    pfe='<g transform="translate(180,520) rotate(-14)">'+X('-92,-20 70,-20 70,20 -92,20',BR,[('-100,2 80,2 80,30 -100,30',BRD)],8)+X('-128,-13 -88,-16 -88,16 -128,13',BRD,r=5,w=6)+X('-54,-22 -30,-22 -38,-4 -54,-4',"#1b1512",r=2,w=5)+X('66,-25 82,-25 82,25 66,25',BR,r=4,w=6)+C(100,0,13,"none").replace('fill="none"',f'fill="none" stroke="{INK}" stroke-width="9"')+tx(16,8,"KS 93",19,"typf","#4a3416","m")+'</g>'
    o+=pfe+text(70,592,"B. Grabenpfeife","Drei Töne: Halt, Weiter und Heimholen. Den dritten hat seit dem Krieg niemand gepfiffen. Geübt wird er trotzdem.")
    ze='<g transform="translate(150,744) rotate(8)">'+Y('M-74,-46 Q-30,-60 10,-44 Q50,-34 88,-50 L80,34 Q40,50 4,36 Q-36,24 -66,42Z',GELB,[('10,-70 110,-70 110,60 16,60',dkl(GELB,.16))],w=5)+L('M-50,-22 Q-10,-32 40,-20 M-48,-4 Q-6,-14 58,-4',3.5,"#7a5a14")+L('M80,34 L112,52',4)+Y('M104,46 L126,52 L118,82 L108,96 L98,80Z',"#7b8188",[('112,40 140,40 140,100 112,100',"#565c63")],w=5)+tx(2,24,"gelb",0,"zeit")+'</g>'
    ze=ze.replace(tx(2,24,"gelb",0,"zeit"),"")
    o+=ze+text(70,862,"C. Strafzettel","Gelbes Tuch mit eingenähtem Lot, damit es auch bei Druckwind beim Täter landet.",290)
    # rechts: Kette, Handschuh, Fluchtstab
    o+=glieder(bogen((1130,196),(1270,330),(1424,186)),1.0,neu=6)+C(1126,186,15,BR,1)+C(1430,176,15,BR,1)+text(1130,348,"D. Pfostenkette","Zehn Schritt lang, so weit wie zwei Grabenpfosten. Das helle Glied stammt aus dem fünften Winter. Dazu wird nichts gefragt.")
    o+=G(hand(WS,0,0,1.0,0),1210,532,1,0,0,0)+G(faust(WS,0,0,.95,0,1),1340,526,1,0,0,0)+text(1130,620,"E. Handschuhe","Weiß. In Königsdruck kann das niemand sauber halten. Wer es doch schafft, dem glaubt man.")
    o+=G(uhr(0,0,3,7,46),1190,778,1,-8,0,0)+G(uhr(0,0,3,12,46),1310,784,1,8,0,0)+text(1130,872,"F. Dienstuhren","Je Bezirk eine andere Zeit. Es gilt der Durchschnitt.",310)
    # Abzeichen
    o+=L(f'M60,948 H{w-60}',3)+tx(w/2,978,"Dienstabzeichen",24,"frak",INK,"m")
    for i,(a,n) in enumerate((("ober","Oberfeldprüfung"),("kette","Kettenwart"),("grenze","Grenzprüfung"),("flug","Flugprüfung"),("zeit","Zeitprüfung"),("proto","Protokoll"))):
        x=170+i*232;o+=G(marke(a),x-60,1034,.86,0,0,0)+tx(x-14,1040,n,18,"zeit",INK)
    o=D.bogen_alt(o,w,h,"#ead9b0",31,verz=1.1,korn=4.25,matt=.05,quer=(.5,),hoch=(1/3,2/3))
    return w+70,h+70,D.lege(o,30,28,.3)
def rand():return R(0,0,600,900,"#ecdfbf",0,18)
def karte(i,x):
    sid,n,f,ro,vo,ab,_,_=x
    o=f'<defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7a5c"/><stop offset="1" stop-color="#e8dfb4"/></linearGradient><clipPath id="fc{sid}"><rect x="30" y="30" width="540" height="740" rx="10"/></clipPath></defs>'+rand()
    o+=f'<g clip-path="url(#fc{sid})">'+hintergrund()+f(None)+'</g>'
    o+=f'<rect x="30" y="30" width="540" height="740" rx="10" fill="none" stroke="{INK}" stroke-width="5"/>'+leiste()
    return o+G(marke(ab),72,826,.82,0,0,0)+T(534,836,f"D{i+1}",26,INK)+T(302,824,n.upper(),33 if len(n)<16 else 25,INK)+T(302,860,f'{ro} · Feldprüfung',20,"#6b4a2a",x2='font-style="italic"')
def leiste():
    """Kartenrand als Messlatte"""
    o=f'<rect x="12" y="12" width="576" height="876" rx="12" fill="none" stroke="{INK}" stroke-width="11"/>'
    return o+f'<rect x="12" y="12" width="576" height="876" rx="12" fill="none" stroke="{WS}" stroke-width="6" stroke-dasharray="24 24"/>'
def hinten(i,x):
    sid,n,f,ro,vo,ab,tx,zi=x;fb="#3f4a35"
    o=rand()+leiste()+f'<rect x="26" y="26" width="548" height="848" rx="8" fill="none" stroke="{fb}" stroke-width="2"/>'+T(300,66,"KÖNIGSDRUCKER KURIERBILDER",23,fb,x2='font-weight="700" letter-spacing="2"')+T(300,92,f"Reihe D · Bild {i+1} von 6",18,"#6b4a2a",x2='font-style="italic"')+L('M60,110 H540',2,fb)
    o+=G(marke(ab),300,200,1.6,0,0,0)+T(300,322,n,33,INK)+T(300,356,f'{ro} · {vo}',21,"#6b4a2a",x2='font-style="italic"');zz=S.umbruch(tx,41)
    for j,l in enumerate(zz):o+=T(300,420+j*33,l,21,INK,x2="")
    y=420+len(zz)*33+34;o+=L(f'M200,{y-20} H400',2,fb)
    for j,l in enumerate(S.umbruch(zi,34)):o+=T(300,y+26+j*32,l,22,fb,x2='font-style="italic" font-weight="700"')
    return o+L('M60,772 H540',2,fb)+T(300,803,"Beilage zu Quills Hustenpastillen",20,fb)+T(300,828,"Bei Husten nicht anwenden.",16,"#6b4a2a",x2='font-style="italic"')+T(300,856,"Unvollständige Reihen sind anzuzeigen.",16,"#6b4a2a",x2='font-style="italic"')
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True);VO=[karte(i,x) for i,x in enumerate(FP)];HN=[hinten(i,x) for i,x in enumerate(FP)]
    for x,v,h in zip(FP,VO,HN):open(f'{OUT}/{x[0]}.svg',"w").write(K.svg(600,900,v));open(f'{OUT}/{x[0]}_hinten.svg',"w").write(K.svg(600,900,h))
    open(f"{OUT}/tafel.svg","w").write(tafel(VO,3));import papiere;w,h,a=papiere.baue(anzugtafel);open(f"{OUT}/anzug.svg","w").write(a);open(f"{OUT}/tafel_hinten.svg","w").write(tafel(HN,3))
