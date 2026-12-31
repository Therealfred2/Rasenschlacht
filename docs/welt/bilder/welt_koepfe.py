"""Sieben Koepfe der Amateurteams aus aller Welt (Reihe G). Aufruf: python3 welt_koepfe.py zielordner"""
import sys,os,math,random
import karten as K, stars as S, welt_teams as W
from portraet import *
from portraet import _n
from trainer import wange,tafel
from bewohner import an
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
def setz(f,y,s=1.8,k=62,d=0):
    """Helm aus dem Uniformbild, gross auf den Kopf gesetzt"""
    return f'<g transform="translate(300,{y}) rotate({d}) scale({s})">{f(0,0,k)}</g>'
def leib(m,kr,pl,b=1.0,muster=""):
    _n[0]+=1;n=_n[0];p='40,860 60,640 190,590 410,590 540,640 560,860'
    o=X(p,m,[('310,560 640,560 640,900 390,900',dkl(m,.22))],26)+f'<clipPath id="wl{n}"><path d="{weich(p,26)}"/></clipPath><g clip-path="url(#wl{n})">{muster}</g>'
    o+=X('196,560 300,604 404,560 420,606 300,664 180,606',kr,[('300,580 430,540 440,620 300,690',dkl(kr,.16))],10)+L('M300,606 V658',6)
    for q,f in BEIDE:o+=X(f('8,690 0,778 84,742 186,732 190,664 92,656'),pl,[(f('0,720 0,800 200,800 200,712 92,720'),dkl(pl,.3))],18)+X(f('178,574 96,548 20,606 8,700 92,662 190,664'),pl,[(f('190,560 96,530 0,606 92,606'),hell(pl,.25))],22)
    return f'<g transform="translate({300-300*b},0) scale({b},1)">{o}</g>'
kork=lambda b=1:''.join(C(300+q*x*b,y,4.5,"#8a6534") for q in(-1,1) for x,y in((140,600),(170,640),(200,590),(232,626),(262,660),(180,612),(248,600),(214,706),(262,716),(150,700)))
welle=''.join(L(f'M20,{y} q28,-24 56,0 '+'t56,0 '*9,14,"#f4ead0") for y in(716,762))
tropf=lambda l:''.join(Y(f'M{x},{y} q-{8*s},{16*s} 0,{22*s} q{8*s},-{6*s} 0,-{22*s}Z',"#bfe6f2",w=4) for x,y,s in l)
def tau(d,b=15,a="#d9a03a",z="#a3352a"):return L(d,b+9)+L(d,b,a)+f'<path d="{d}" fill="none" stroke="{z}" stroke-width="{b}" stroke-dasharray="7 17"/>'
MM='206,262 394,262 406,380 410,462 376,550 328,580 272,580 224,550 190,462 194,380'
OM='212,252 388,252 402,362 436,448 438,552 394,610 206,610 162,552 164,448 198,362'
ZM='204,262 396,262 412,380 436,454 414,560 354,606 246,606 186,560 164,454 188,380'
EM='218,262 382,262 390,380 382,464 340,552 300,576 260,552 218,464 210,380'
def pfuetze(t):
    h="#eec3a0";g="#e0b04a";o=X('250,500 350,500 366,620 234,620',dkl(h,.2),r=18)+leib(W.BL,W.GE,"#c99a62",1,welle)+kork()
    o+=''.join(X(' '.join(f'{300+q*a},{b}' for a,b in((92,330),(124,372),(112,418),(128,448),(98,470),(84,400))),g,r=8) for q in(-1,1))+ohren("mensch",h,8)+kopf(MM,h,38,(300,556,34,14))+wange(226,478,o=.6)+wange(374,478,o=.6)
    for x,q in((248,-1),(352,1)):o+=auge(x,398,h,30,30,13,-6,12,.08,q=q,iris="#4a9ab8")
    o+=brauen('208,352 246,332 284,346 280,358 246,346 216,364',"#b0832c",r=6)+nase(414,48,22,h,.45,12)+L('M258,524 Q306,552 342,512',8)+''.join(C(x,y,3.6,"#c98a5c") for x,y in((226,450),(244,458),(362,450),(378,458),(296,478)))
    o+=X('216,318 250,300 262,332 288,298 312,334 340,298 356,330 388,304 392,262 210,262',g,r=8)+setz(W.suedwester,338)
    o+=tropf(((182,392,1),(424,400,1.2),(150,540,.9),(452,300,1)))
    b=ball(0,0,-24,1.0)
    return G(o,-20,20)+an(b,488,566)+faust(h,474,640,1.05,-10)+tropf(((560,640,1.1),(500,700,.9))),""
def tidenhub(t):
    h="#d3a283";g="#a7a39b";o=X('250,500 350,500 366,620 234,620',dkl(h,.2),r=18)+leib(W.BL,W.GE,"#c99a62",1.02,welle)+kork(1.02)
    o+=X('198,330 176,430 190,560 250,590 350,590 410,560 424,430 402,330',g,[('330,300 450,300 450,600 350,600',dkl(g,.22))],30)+kopf(MM,h,36,(300,556,34,14))+wange(226,482,o=.45)+wange(374,482,o=.45)
    for x,q in((248,-1),(352,1)):o+=auge(x,396,h,28,25,-9,7,11,.2,.05,wimp=1,q=q,iris="#4a7a8a")+L(f'M{x+q*32},{420} q{q*8},6 {q*16},4',3.5,INK,.45)
    o+=brauen('208,354 250,338 286,346 282,358 250,350 216,366',"#7d786e",r=6)+nase(414,50,22,h,.45,12)+L('M262,524 Q300,536 338,524',8)+setz(W.suedwester,336)
    u=an(L('M0,-44 V-62',12)+C(0,0,46,BR,1)+C(0,0,34,"#fbf5e2",1).replace('stroke-width="7"','stroke-width="4"')+''.join(L(f'M{27*math.sin(a):.0f},{-27*math.cos(a):.0f} L{31*math.sin(a):.0f},{-31*math.cos(a):.0f}',3) for a in(i*math.pi/6 for i in range(12)))+L('M0,0 V-22 M0,0 L16,10',5)+C(0,-66,9,BR,1)+L('M0,-74 q-30,-40 -84,-20',4,BR),118,640,-8)
    ka=an(X('-78,-88 78,-88 78,88 -78,88',"#fbf5e2",[('30,-100 100,-100 100,100 40,100',"#e6dcc0")],5,w=6)+R(-78,-88,156,34,W.BL,1,4)+T(0,-63,"FLUT",21,"#fff")+''.join(T(-34,-26+i*27,a,17,INK)+T(36,-26+i*27,b,17,"#a3352a") for i,(a,b) in enumerate((("04:12","16:31"),("04:58","17:20"),("05:47","18:11"),("jetzt","gleich")))),468,664,6)
    wa=Y('M-10,790 V742 Q30,716 70,740 T150,740 T230,740 T310,740 T390,740 T470,740 T550,740 T630,740 V790Z',"#5fa3b8")+L('M-10,764 Q30,742 70,762 T150,762 T230,762 T310,762 T390,762 T470,762 T550,762 T630,762',5,"#dff1f2")
    return G(o,0,16)+u+faust(h,118,700,.92,0,1)+ka+faust(h,552,690,.9,-10)+wa,""
def seilbrust(b=1):return ""
def geroell(t):
    h="#a69f94";g="#6b3f24";o=X('170,470 430,470 490,640 110,640',dkl(h,.22),r=34)+leib(W.LO,"#f7f4e8","#7d8288",1.12)
    k=''.join(''.join(E(300+q*(134+i*7),420+i*34,24-i,20,g if i%2 else hell(g,.14),0,1) for i in range(5))+C(300+q*166,592,11,"#a3352a",1) for q in(-1,1))+ohren("ork",h)+kopf(OM,h,36,(300,590,58,18))+wange(214,480,o=.6)+wange(386,480,o=.6)
    for x,q in((248,-1),(352,1)):k+=auge(x,384,h,31,32,0,0,12,.0,wimp=1,q=q,iris="#7a9a4a")
    k+=brauen('206,330 248,302 288,318 282,330 248,316 216,342',g,r=6)+nase(400,58,28,h,.5)+hauer(90,572,48,12)+lachen(510,66,56)
    k+=setz(W.glocke,318,1.75)
    o+=G(k,0,34,.92,-7,300,560)+tau('M96,600 Q260,760 520,800')
    o+=''.join(L(f'M{x},{y} l{a},{b}',8)+L(f'M{x},{y} l{a},{b}',4,"#e6c25a") for x,y,a,b in((150,196,-26,-16),(172,176,-14,-28),(438,150,24,-20),(452,176,30,-6),(90,560,-24,-14),(520,574,26,-16)))
    st=''.join(an(X('-26,14 -18,-16 10,-22 28,4 16,22 -12,24',c,r=6,w=6),x,y,d,s) for x,y,d,s,c in((70,430,20,1.1,"#8d9298"),(120,500,60,.7,"#7d8288"),(528,400,-30,.9,"#8d9298"),(556,480,10,.6,"#7d8288")))
    return o+an(ball(0,0,18,1.0),474,672)+faust(LE,470,738,1.1,-6)+L('M20,220 l60,34 M10,290 l44,26 M560,250 l-44,-26',8,"#fff",.7),st
def mittelstation(t):
    h="#cf9a78";z="#e4dfd2";o=leib(W.LO,"#f7f4e8","#7d8288",1.14)
    k=ohren("mensch",h,8)+kopf(ZM,h,38,(300,580,50,18))+wange(212,478,o=.55)+wange(388,478,o=.55)
    for x,q in((246,-1),(354,1)):k+=auge(x,390,h,27,24,0,-6,11,.22,.08,q=q,iris="#5a7a9a")+L(f'M{x+q*32},{414} q{q*9},5 {q*18},2 M{x+q*32},{422} q{q*8},8 {q*15},8',3.5,INK,.45)
    k+=brauen('200,350 236,328 288,342 284,358 240,346 208,368',z)+X('206,520 246,604 300,628 354,604 394,520 360,560 300,572 240,560',z,[('306,500 410,500 410,640 306,640',dkl(z,.16))],14)+bart("zwirbel",z,16,1.04)+L('M276,556 Q300,566 324,556',7)
    k+=X('278,394 322,394 348,448 354,480 332,504 268,504 246,480 252,448',h,[('308,360 390,360 390,520 304,520',dkl(h,.2))],22)+setz(W.glocke,322,1.85)
    o+=G(k,0,38,.95)
    # Knoten in der Mitte, das Seil laeuft zu beiden Seiten hinaus
    o+=tau('M-20,700 Q140,742 262,734 M338,734 Q460,742 620,700',19)+tau('M262,716 q-10,44 36,40 q50,-8 40,-46 q-14,-30 -50,-18 q-40,18 -14,44 q30,20 62,2',17)
    go=an(L('M-150,-52 L150,-112',5)+L('M0,-82 V-38',8)+X('-44,-38 44,-38 52,42 -52,42',"#a3352a",[('10,-60 80,-60 80,60 16,60',"#7f271e")],8)+R(-32,-22,28,30,"#ffe9a6",1,3)+R(6,-22,28,30,"#ffe9a6",1,3),104,300,0,.9)
    return o+faust(LE,96,722,1.1,8,1)+faust(LE,504,722,1.1,-8),go
def kurzwort(t):
    h="#c98f64";g="#2b1d18";o=X('214,300 176,420 188,560 250,590 350,590 412,560 424,420 386,300',g,[('330,280 450,280 450,600 350,600',hell(g,.08))],34)+ohren("elf",h,4)+X('256,500 344,500 358,620 242,620',dkl(h,.2),r=16)+leib(W.TE,"#efe3c4","#d9c08a",.92)
    o+=kopf(EM,h,30,(300,556,22,11))+wange(234,474,o=.35)+wange(366,474,o=.35)
    for x,q in((250,-1),(350,1)):o+=auge(x,398,h,28,25,0,2,12,.26,.04,wimp=1,q=q,iris="#c98a2c")
    o+=brauen('212,356 250,344 286,352 284,362 250,356 218,366',g,r=5)+nase(418,52,15,h,.5,8)+X('272,520 300,514 328,520 316,536 300,540 284,536',"#9a4a3a",r=5,w=5)+setz(W.haube,322,1.72)
    bl=Y('M24,92 Q24,48 74,48 H176 Q226,48 226,92 V122 Q226,166 176,166 H160 L196,214 L118,166 H74 Q24,166 24,122Z',"#fbf5e2")+T(125,122,"Ja.",44,INK)
    return G(o,10,26)+an(ball(0,0,-30,1.0),104,610)+faust(LE,120,676,1.08,14,1),bl
def immerfort(t):
    h="#e2bd96";g="#b98a4a";o=''.join(X(' '.join(f'{300+q*a},{b}' for a,b in((86,300),(130,350),(150,470),(126,540),(82,500))),g if q<0 else dkl(g,.18),r=22) for q in(-1,1))+ohren("elf",h,4)+X('256,500 344,500 358,620 242,620',dkl(h,.2),r=16)+leib(W.TE,"#efe3c4","#d9c08a",.9)
    o+=kopf(EM,h,30,(300,556,22,11))+E(300,452,26,18,"#d9563a").replace("/>",' opacity=".55"/>')+wange(234,470,"#d9563a",.6)+wange(366,470,"#d9563a",.6)
    for x,q in((250,-1),(350,1)):o+=auge(x,394,h,29,28,-14,-8,10,.12,.0,ring=1,q=q,iris="#5a8a5a")
    o+=brauen('212,346 250,322 286,338 282,350 250,334 220,358',g,r=6)+nase(414,58,16,h,.5,8)+bart("zwirbelchen",g,16)+L('M272,530 Q304,546 332,524',7)+setz(W.haube,320,1.72)
    o+=''.join(C(x,y,r_,"#ecd093") for x,y,r_ in((228,440,4),(240,500,5),(352,500,4),(372,440,5),(300,560,4),(330,470,3),(196,620,6),(420,630,7),(250,690,5),(380,700,6)))+F('M92,560 Q140,536 184,566 Q140,574 92,560Z M416,562 Q470,540 510,566 Q460,578 416,562Z',"#ecd093")
    gl=an(L('M0,-120 V-40',9,"#8a5a34")+Y('M-44,30 Q-34,16 -32,-10 Q-30,-46 0,-46 Q30,-46 32,-10 Q34,16 44,30Z',"#d9ae4a",[('6,-60 60,-60 60,50 10,50',"#b08a34")])+C(0,38,10,"#7a5a14",1)+L('M-62,-14 q-14,18 -4,40 M62,-14 q14,18 4,40',6,"#fff",.8),500,150,12)
    sp_=''.join(an(E(0,0,9,16,"#b98d4c").replace("/>",' opacity=".75"/>')+E(4,-20,6,6,"#b98d4c").replace("/>",' opacity=".75"/>'),x,y,d,s) for x,y,d,s in((470,404,-20,.4),(490,418,-24,.5),(474,440,-18,.62),(504,462,-22,.76),(484,492,-16,.94),(524,520,-20,1.12)))
    return G(o,16,26)+an(ball(0,0,16,1.0),110,664)+faust(LE,96,728,1.05,0,1)+X('150,640 176,636 182,652 154,658',"#d9c08a",r=2,w=4),sp_+gl
def halmwacht(t):
    h="#b87f58";g="#4a2c1c";o=leib(W.TE,"#efe3c4","#d9c08a",1.12)
    k=''.join(''.join(E(300+q*(136+i*4),440+i*34,25-i,20,g if i%2 else hell(g,.14),0,1) for i in range(4)) for q in(-1,1))+ohren("mensch",h,8)+kopf(ZM,h,38,(300,580,48,18))+wange(212,482,o=.5)+wange(388,482,o=.5)
    for x,q in((246,-1),(354,1)):k+=auge(x,394,h,30,30,0,12,12,.14,wimp=1,q=q,iris="#6fae3f")
    k+=brauen('204,352 246,326 286,344 282,356 246,342 214,366',g,r=7)+X('280,400 320,400 342,450 348,480 328,502 272,502 252,480 258,450',h,[('308,370 390,370 390,520 304,520',dkl(h,.2))],22)+L('M262,540 Q300,564 338,540',8)+setz(W.haube,324,1.86)
    o+=G(k,0,30,.93)
    ha=Y('M-9,0 Q-20,-74 30,-128 Q16,-62 13,0Z',"#6fae3f",[('4,-140 60,-140 60,10 8,10',"#5a9232")])
    to=X('-64,-6 64,-6 50,92 -50,92',"#b8683a",[('12,-20 90,-20 90,110 20,110',"#8f4a28")],7)+X('-74,-26 74,-26 74,4 -74,4',"#c97a4a",r=5)+E(0,-26,60,10,"#6b4a2c",0,1).replace('stroke-width="7"','stroke-width="4"')
    li=''.join(L(f'M{a},{b} l{c},{d}',5,"#fff6cf",.9) for a,b,c,d in((-46,-96,-18,-8),(-30,-134,-12,-16),(62,-130,14,-12),(66,-90,18,-4)))
    o+=an(ha,296,700,0,.84)+an(to,300,716)+an(li,296,694,0,.84)
    kn=an(Y('M-40,-34 H34 L40,44 H-46Z',"#8b9094",[('6,-50 60,-50 60,60 12,60',"#6b6f72")])+L('M34,-10 L82,-44',19)+L('M34,-10 L82,-44',8,"#8b9094")+X('72,-66 104,-48 94,-28 64,-46',"#8b9094",r=3,w=5)+L('M-40,-20 q-34,10 -8,46',17)+L('M-40,-20 q-34,10 -8,46',7,"#6b6f72"),494,610,-14,.95)
    return o+faust(LE,214,746,1.0,8,1)+faust(LE,386,746,1.0,-8)+kn,""
WK=[("pfuetze","Jelle Pfütze",pfuetze,"QB","Fährmann","Mensch",0,"Zieht mit seiner Mutter die Fähre und wirft kurze Pässe, denn weiter draußen ist Wasser. Mitten im Spiel sieht er nach dem Horizont. Auch in der Halle.","„Schnell, sie kommt!“"),
("tidenhub","Tjalda Tidenhub",tidenhub,"MIKE","Kalendermacherin","Mensch",0,"Schreibt den Gezeitenkalender und weiß auf die Minute, wie lange noch zu spielen ist. In Klippland macht sie das zur wichtigsten Spielerin. Woanders gibt es Uhren.","„Wir haben noch Zeit. Nein, jetzt nicht mehr.“"),
("geroell","Vreni Geröll",geroell,"RB","Holzfällerin","Orkfrau",1,"Bergab hält sie niemand auf, sie sich auch nicht. Zu Hause steht dafür ein Heuhaufen bereit. In Königsdruck stand dort eine Blaskapelle.","„Verzeihung! Verzeihung! Verzeihung!“"),
("mittelstation","Alois Mittelstation",mittelstation,"C","Gondelwart","Zwerg",1,"Der Knoten in der Mitte des Seils. Hat früher die Gondel bedient. Die eine Hälfte der Leute wollte hinauf, die andere hinunter. Er hat immer beiden zugehört.","„Abfahrt zur vollen Minute.“"),
("kurzwort","Sela Kurzwort",kurzwort,"QB","Glasbläserin","Elfe",2,"Sagt vor dem Snap ein einziges Wort. Es bedeutet jedes Mal etwas anderes. Ihre Mannschaft muss es raten und liegt immer öfter richtig.","„Ja.“"),
("immerfort","Tamo Immerfort",immerfort,"WR","Briefträger","Elf",2,"Lief beim ersten Training eine Go-Route und kam nach zwei Tagen zurück. Den Ball hatte er noch. Seitdem hängt an der Endzone eine Glocke.","„War das schon weit genug?“"),
("halmwacht","Mira Halmwacht",halmwacht,"MIKE","Gärtnerin","Zwergin",2,"Gießt den einzigen Grashalm des Landes und spielt mit, damit ihm nichts passiert. Von Football versteht sie wenig. Auf Reisen kommt der Halm im Topf mit.","„Nicht drauftreten.“")]
def wap(t,x,y,s):return an(f'<path d="M-50,-50 H50 V14 Q50,46 0,62 Q-50,46 -50,14Z" fill="{("#2f86a8","#5f6f45","#b9573a")[W.TEAMS.index(t)]}" {K.S}/>'+an(t["w"](),0,0,0,.82),x,y,0,s)
def karte(i,x):
    sid,n,f,po,be,vo,ti,_,_=x;t=W.TEAMS[ti];fig,mo=f(None);a,z=t["himmel"];c=t["haupt"]
    o=f'<defs><linearGradient id="gg{sid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{z}"/></linearGradient><clipPath id="gc{sid}"><rect x="30" y="30" width="540" height="740" rx="10"/></clipPath></defs>'+R(0,0,600,900,"#ecdfbf",0,18)
    o+=f'<g clip-path="url(#gc{sid})">'+R(0,0,600,800,f"url(#gg{sid})",0)+strahlen("#fff")+t["bg"]()+mo+fig+'</g>'
    return o+f'<rect x="30" y="30" width="540" height="740" rx="10" fill="none" stroke="{INK}" stroke-width="5"/><rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{c}" stroke-width="6"/>'+wap(t,70,822,.56)+T(534,836,f"G{i+1}",26,INK)+T(302,824,n.upper(),33 if len(n)<14 else 28 if len(n)<17 else 24,INK)+T(302,860,f'{po} · {be} · {t["ort"].split(" · ")[0]}',19 if len(be)<14 else 17,"#6b4a2a",x2='font-style="italic"')
def hinten(i,x):
    sid,n,f,po,be,vo,ti,tx,zi=x;t=W.TEAMS[ti];fb=dkl(t["haupt"],.15)
    o=R(0,0,600,900,"#ecdfbf",0,18)+f'<rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{fb}" stroke-width="6"/><rect x="26" y="26" width="548" height="848" rx="8" fill="none" stroke="{fb}" stroke-width="2"/>'+T(300,66,"KÖNIGSDRUCKER KURIERBILDER",23,fb,x2='font-weight="700" letter-spacing="2"')+T(300,92,f"Reihe G: Aus aller Welt · Bild {i+1} von 7",18,"#6b4a2a",x2='font-style="italic"')+L('M60,110 H540',2,fb)
    o+=wap(t,300,196,1.1)+T(300,322,n,33,INK)+T(300,356,f'{be} · {vo} · Amateur',21,"#6b4a2a",x2='font-style="italic"');zz=S.umbruch(tx,41)
    for j,l in enumerate(zz):o+=T(300,416+j*32,l,21,INK,x2="")
    y=416+len(zz)*32+30;o+=L(f'M200,{y-20} H400',2,fb)
    for j,l in enumerate(S.umbruch(zi,34)):o+=T(300,y+26+j*32,l,22,"#8f2f25",x2='font-style="italic" font-weight="700"')
    return o+L('M60,772 H540',2,fb)+T(300,803,"Beilage zu Quills Hustenpastillen",20,fb)+T(300,828,"Bei Husten nicht anwenden.",16,"#6b4a2a",x2='font-style="italic"')+T(300,856,"Jetzt weltweit nicht empfohlen.",16,"#6b4a2a",x2='font-style="italic"')
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True);VO=[karte(i,x) for i,x in enumerate(WK)];HN=[hinten(i,x) for i,x in enumerate(WK)]
    for x,v,h in zip(WK,VO,HN):open(f'{OUT}/{x[0]}.svg',"w").write(K.svg(600,900,v));open(f'{OUT}/{x[0]}_hinten.svg',"w").write(K.svg(600,900,h))
    open(f"{OUT}/koepfe.svg","w").write(tafel(VO,4));open(f"{OUT}/koepfe_hinten.svg","w").write(tafel(HN,4))
