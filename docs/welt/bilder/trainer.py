"""Zeichnet die Karten der acht Trainer (Reihe B). Aufruf: python3 trainer.py zielordner"""
import sys,os,math,random
import karten as K, stars as S
from portraet import *
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
def rock(m,hemd="#f3f1ea",revers=None,breite=1.0,knopf=BR,epau=None,schatten=1):
    """Ziviler Rock statt Ruestung"""
    rv=revers or dkl(m,.25);s=(lambda *a:list(a)) if schatten else (lambda *a:[])
    o=X('30,880 62,676 190,592 410,592 538,676 570,880',m,s(('310,560 640,560 640,900 380,900',dkl(m,.22))),34)
    o+=X('214,584 386,584 316,800 284,800',hemd,s(('304,580 400,580 330,810 304,810',dkl(hemd,.14))),6)
    o+=X('196,566 236,574 300,800 240,860 176,690 206,664 172,640',rv,r=9)+X(sp('196,566 236,574 300,800 240,860 176,690 206,664 172,640'),dkl(rv,.12) if schatten else rv,r=9)
    if knopf:o+=C(300,824,9,knopf,1)
    if epau:
        for q in(-1,1):o+=Y(f'M{300+q*150},{618} Q{300+q*196},{590} {300+q*246},{656} Q{300+q*240},{690} {300+q*214},{690} Q{300+q*180},{646} {300+q*146},{648}Z',epau)+''.join(L(f'M{300+q*(214+i*8)},{686-i*4} v26',6,epau)+L(f'M{300+q*(214+i*8)},{686-i*4} v26',2) for i in range(4))
    return f'<g transform="translate({300-300*breite},0) scale({breite},1)">{o}</g>'
def buch(x,y,d,s=1):return f'<g transform="translate({x},{y}) rotate({d}) scale({s})">'+X('-96,-62 0,-50 96,-62 96,62 0,74 -96,62',"#f7efd8",[('4,-80 120,-80 120,90 4,90',"#e2d8b8")],5)+L('M0,-50 V74',5)+''.join(L(f'M{a},{-34+i*19} l60,6',3.5,"#6b5a40") for a in(-80,) for i in range(5))+''.join(L(f'M{20},{-28+i*19} l60,-6',3.5,"#6b5a40") for i in range(5))+'</g>'
wange=lambda x,y,c="#c4584a",o=.34:E(x,y,24,15,c).replace("/>",f' opacity="{o}"/>')

def trott(t):
    h="#e0b492";g="#c9c4ba";o=X('244,500 356,500 376,620 224,620',dkl(h,.2),r=18)+rock(t["haupt"],"#f3f1ea","#f3f1ea",epau=BR)+ohren("mensch",h)
    o+=kopf('214,262 386,262 398,372 404,452 372,536 330,580 270,580 228,536 196,452 202,372',h,26,(300,556,30,15))
    o+=F('M208,430 L240,470 L232,512Z',hell(h,.24),.8)+F('M392,430 L360,470 L368,512Z',dkl(h,.32),.6)
    for x,q in((248,-1),(352,1)):o+=auge(x,380,h,26,21,0,2,11,.3,ring=1,wimp=1,q=q)
    o+=brauen('208,330 282,344 284,356 262,354 212,344',"#8f897e",r=6)+X('290,398 312,398 322,456 314,476 284,476 274,456',h,[('304,380 360,380 360,490 302,490',dkl(h,.2))],9)
    o+=L('M268,524 Q300,516 332,524',8,"#8a3f3a")+L('M256,498 l-8,22 M344,498 l8,22',4.5,INK,.5)
    o+=X('192,372 184,250 224,166 300,142 376,166 416,250 408,372 386,300 344,262 256,262 214,300',g,[('316,120 440,120 440,390 390,390 360,270',dkl(g,.2))],22)+L('M300,146 V256 M250,164 Q232,208 240,262 M350,164 Q368,208 360,262',4.5,INK,.45)+C(300,128,40,g,1)
    o+=X('180,246 226,164 300,138 374,164 420,246 390,232 300,206 210,232',"#22222b",[('306,100 440,100 440,260 306,260',"#15151c")],14)+Y('M172,252 Q300,190 428,252 Q428,276 404,272 Q300,226 196,272 Q172,276 172,252Z',"#15151c")+X('276,196 270,162 288,176 300,150 312,176 330,162 324,196',BR,r=5,w=5)
    o+=''.join(X(f'{220+i*34},690 {244+i*34},690 {244+i*34},716 {220+i*34},716',c,r=3,w=5)+C(232+i*34,734,13,BR,1) for i,c in enumerate(["#b23c1c","#f2cf63"]))
    o+=buch(384,684,-6,1.02)+faust("#f3f1ea",304,744,.95,20,1)+faust("#f3f1ea",474,732,.95,-20)
    return G(o,-10,14),""
def grobe(t):
    h="#b0a598";g="#5a4438";o=X('222,480 378,480 410,650 190,650',dkl(h,.2),r=24)
    o+=X('10,880 40,690 170,606 430,606 560,690 590,880',"#c9b48e",[('310,560 640,560 640,900 380,900',dkl("#c9b48e",.2))],40)+X('196,656 404,656 430,900 170,900',LED,[('310,620 460,620 460,900 310,900',dkl(LED,.3))],10)+L('M214,668 L180,610 M386,668 L420,610',22)+L('M214,668 L180,610 M386,668 L420,610',12,LE)
    o+=X('196,330 172,420 188,520 240,560 360,560 412,520 428,420 404,330',g,[('330,300 450,300 450,580 350,580',dkl(g,.28))],34)   # Haar im Nacken
    o+=G(ohren("ork",h),0,30,.9,0,300,360)
    o+=kopf('212,262 388,262 402,366 408,452 388,528 338,578 262,578 212,528 192,452 198,366',h,34,(300,556,40,15))
    o+=wange(222,462,"#b5503f",.42)+wange(378,462,"#b5503f",.42)
    for x,q in((248,-1),(352,1)):o+=auge(x,386,h,28,26,0,2,12,.16,.05,wimp=1,q=q,iris="#8a6a3a")+L(f'M{x+q*30},{414} q{q*8},6 {q*16},4 M{x+q*30},{422} q{q*6},8 {q*13},9',3.5,INK,.45)
    o+=brauen('208,344 262,322 288,334 276,344 214,358',g,r=7)+nase(406,50,25,h,.42,12)
    o+=Y('M246,504 Q274,488 300,496 Q326,488 354,504 Q330,538 300,538 Q270,538 246,504Z',"#a8584a",[('300,480 370,480 370,550 306,550',"#8a4238")],w=6)+L('M246,504 Q300,518 354,504',5)
    for q in(-1,1):o+=Y(f'M{300+q*24},516 Q{300+q*27},496 {300+q*36},484 Q{300+q*46},498 {300+q*42},513Z',"#f3ead2",w=5)
    o+=X('192,344 184,240 226,160 300,136 374,160 416,240 408,344 384,296 300,266 216,296',"#b23c1c",[('320,100 440,100 440,380 396,380 360,270',dkl("#b23c1c",.28))],24)+''.join(C(x,y,8,"#f3ead2") for x,y in[(234,206),(278,176),(326,180),(370,208),(214,254),(300,218),(384,256),(256,242),(344,244)])
    o+=Y('M214,298 Q226,330 212,362 Q196,338 200,304Z',g,w=5)+Y('M318,270 Q346,300 384,304 Q376,284 350,272Z',g,w=5)
    o+=Y('M400,322 q44,-22 62,6 q-20,34 -58,18Z',"#b23c1c")+Y('M400,328 q40,18 44,60 q-36,-6 -50,-44Z',"#8f2f16")
    ha='<g transform="translate(496,560) rotate(14)">'+L('M0,250 V-60',34)+L('M0,250 V-60',21,"#a8743f")+X('-86,-130 86,-130 86,-44 -86,-44',"#7d8286",[('10,-150 110,-150 110,0 10,0',"#595e62")],12)+L('M-66,-114 H20',7,"#fff",.45)+'</g>'
    o+=ha+faust(h,478,662,1.25,14)
    zt='<g transform="translate(116,664) rotate(-8)">'+''.join(X(f'{-60+i*7},{-70-i*6} {60+i*7},{-70-i*6} {60+i*7},{80-i*6} {-60+i*7},{80-i*6}',"#f7efd8",r=4,w=5) for i in(2,1,0))+T(0,-32,"LAUF",28,"#9e2b20")+L('M-34,40 L-6,4 M-14,2 L-4,2 L-4,14',6)+L('M34,40 V-6 M26,4 L34,-8 L42,4',6)+'</g>'
    return G(o+zt+faust(h,128,756,1.1,0,1),0,4),""
def wolkenstein(t):
    h="#d9a67e";g="#a3481f";o=X('246,500 354,500 374,620 226,620',dkl(h,.2),r=18)+rock("#2f6f9c","#f2cf63",LE,epau=BR)+ohren("mensch",h)
    o+=X('188,330 170,420 186,540 236,580 364,580 414,540 430,420 412,330',g,[('330,300 450,300 450,600 350,600',dkl(g,.24))],36)
    o+=kopf('214,262 386,262 396,372 404,440 376,520 326,566 274,566 224,520 196,440 204,372',h,32,(300,544,30,14))+wange(228,454)+wange(372,454)
    o+=''.join(C(x,y,3.4,"#8f5236") for x,y in[(222,440),(238,450),(248,436),(362,438),(376,448),(352,450)])
    o+=auge(248,382,h,28,24,10,-7,12,.14,wimp=1,q=-1,iris="#7fb3cf")+auge(352,382,h,28,24,10,-7,12,.14,wimp=1,q=1,iris="#7fb3cf")
    o+=brauen('208,330 250,314 284,326 280,338 248,330 218,344',"#7a3413",r=6)+nase(402,56,20,h,.42,9)+L('M264,506 Q304,532 344,498',8)
    o+=X('196,330 186,236 226,160 300,136 374,160 414,236 404,330 372,268 300,248 228,268',g,r=22)
    o+=X('168,206 200,130 300,100 400,130 432,206 400,236 300,212 200,236',"#f3f1ea",[('310,80 450,80 450,250 330,250',"#cfccc2")],18)+X('186,206 300,178 414,206 414,244 300,214 186,244',"#23344a",r=8)+Y('M190,240 Q300,196 410,240 Q420,268 396,274 Q300,232 204,274 Q180,268 190,240Z',INK)+C(300,190,15,BR,1)
    kp='<g transform="translate(506,520) rotate(18)">'+X('-30,-70 30,-70 30,64 -30,64',"#b9bec1",[('4,-90 60,-90 60,90 4,90',"#8a9094")],14)+X('-34,-84 34,-84 34,-58 -34,-58',BR,r=6)+X('-34,52 34,52 34,76 -34,76',BR,r=6)+L('M-14,-40 V36',6,"#fff",.6)+'</g>'
    o+=aermel("#2f6f9c",'612,880 606,730 560,640 470,650 456,760 430,860')+kp+faust(LE,498,612,1.1,10)
    ka='<g transform="translate(110,690) rotate(-7)">'+X('-86,-78 86,-78 86,78 -86,78',"#f1e3bd",r=5,w=6)+F('M-80,-72 H10 Q-10,-20 24,10 Q0,40 20,72 H-80Z',"#8b8d8c",.8)+L('M10,-72 Q-10,-20 24,10 Q0,40 20,72',6,"#9e2b20")+L('M44,-50 q10,20 4,44 t10,60',4,"#5b8fb0")+'</g>'
    return G(o+ka+faust(LE,122,764,1.0,0,1),0,10),""
def lauterbach(t):
    h="#e3b697";g="#b8b1a4";o=X('240,490 360,490 384,620 216,620',dkl(h,.2),r=22)+rock("#4d5154","#f3f1ea","#3a3d40",knopf="#8b9094")+X('284,600 316,600 326,640 314,780 300,800 286,780 274,640',"#7a4a3a",[('302,580 340,580 340,820 302,820',"#5c372b")],8)
    o+=ohren("mensch",h,8)
    # ein durchgehender, runder Kopf ohne Einschnuerung an den Schlaefen
    kf='M300,176 Q400,176 412,300 Q424,400 416,470 Q400,580 300,586 Q200,580 184,470 Q176,400 188,300 Q200,176 300,176Z'
    o+=Y(kf,h,[('356,140 460,140 460,640 330,640 366,520 382,420 372,280',dkl(h,.2))])
    o+=F('M212,262 Q226,214 268,200 Q240,232 232,274Z',"#fff",.32)+F('M262,552 Q300,536 338,552 Q330,574 300,576 Q270,574 262,552Z',hell(h,.2))
    for q in(-1,1):o+=Y(f'M{300+q*108},{292} Q{300+q*132},{280} {300+q*134},{318} Q{300+q*142},{350} {300+q*126},{372} Q{300+q*124},{404} {300+q*108},{404} Q{300+q*102},{350} {300+q*108},{292}Z',g if q<0 else dkl(g,.16),w=6)
    o+=L('M196,262 Q250,190 372,218 M200,280 Q262,206 384,244',7,g)
    o+=wange(222,470)+wange(378,470)
    for x in(248,352):o+=auge(x,390,h,25,23,0,5,11,.2,.08,ring=1)
    o+=brauen('206,362 250,326 286,336 280,348 250,342 216,372',"#9b9488",r=7)+nase(404,56,28,h)
    for x in(248,352):o+=f'<rect x="{x-40}" y="358" width="80" height="62" rx="20" fill="#fff" fill-opacity=".14" stroke="{INK}" stroke-width="10"/>'
    o+=L('M288,382 h24',9)+L('M250,512 Q300,548 350,512',8)+L('M246,508 l-10,-8 M354,508 l10,-8',6)+G(bart("menjou","#9b9488"),0,8,.9)
    li='<g transform="translate(466,664) rotate(7)">'+X('-84,-98 84,-98 84,110 -84,110',"#f7efd8",[('20,-120 100,-120 100,130 26,130',"#ded4b4")],5)+T(0,-62,"BEDARF",25,INK)+T(0,-36,"Pumpkessel",16,"#5c4a34",x2="")+T(0,10,"+ 12",44,"#9e2b20")+L('M-54,34 H54',4)+L('M-48,72 q14,-26 26,0 t26,0 t30,-6',4.5,"#22386e")+'</g>'
    fe='<g transform="translate(352,756) rotate(-38)">'+L('M0,40 V-74',17)+L('M0,40 V-74',8,"#22222b")+X('-8,40 8,40 0,64',BR,r=2,w=5)+'</g>'
    return G(o+li+fe+faust(h,362,748,.95,30,1)+faust(h,556,744,.95,-14),-14,0),F('M470,60 h80 v110 h-80Z',"#9fb9c9")+''.join(DL(f'M{490+i*20},56 V176',"#4d5154",6) for i in range(3))+L('M466,56 H554 V176 H466Z',7)
def zink(t):
    h="#c98f6c";z="#3b2a20";o=rock("#5a3819","#f3ead2","#3a2416",1.08)
    k=ohren("mensch",h,6)+kopf('202,262 398,262 414,372 436,450 416,560 356,604 244,604 184,560 164,450 186,372',h,38,(300,576,50,18))
    for x in(246,354):k+=auge(x,374,h,24,19,0,3,11,.4,.12)
    k+=brauen('200,326 282,344 288,364 262,364 206,348',z)+bart("zwirbel",z,14,1.06)+L('M270,556 H330',7)
    k+=X('278,376 322,376 350,440 356,478 332,504 268,504 244,478 250,440',h,[('308,350 390,350 390,520 304,520',dkl(h,.2))],22)
    k+=X('190,300 196,120 300,104 404,120 410,300 300,262',"#22222b",[('316,80 440,80 440,320 330,320',"#121218")],14)+X('192,246 300,212 408,246 408,290 300,254 192,290',"#d08a1c",[('316,190 440,190 440,310 330,310',"#94600f")],6)+Y('M136,312 Q300,226 464,312 Q470,336 444,336 Q300,280 156,336 Q130,336 136,312Z',"#22222b",[('320,240 480,240 480,350 340,350',"#121218")])+C(300,254,17,"#e8c25a",1)+R(294,248,12,12,INK,0)
    k+=f'<circle cx="354" cy="376" r="40" fill="#fff" fill-opacity=".18" stroke="{INK}" stroke-width="13"/><circle cx="354" cy="376" r="40" fill="none" stroke="{BR}" stroke-width="6"/>'+L('M392,392 Q430,460 404,560',4,BR)
    o+=G(k,0,50)
    ga='<g transform="translate(500,520) rotate(12)">'+L('M0,130 V40 M-24,-80 V10 Q-24,42 0,42 Q24,42 24,10 V-80',24)+L('M0,130 V40 M-24,-80 V10 Q-24,42 0,42 Q24,42 24,10 V-80',12,"#d5dadd")+'</g>'+L('M446,430 q-14,18 0,36 M430,418 q-22,30 0,60 M566,462 q14,18 0,36',6,"#fff",.85)
    o+=aermel("#5a3819",'620,880 612,740 560,650 480,660 460,770 440,870')+ga+faust(h,482,634,1.05,12)
    ge=''.join(C(x,y,24,"#e8c25a",1)+R(x-7,y-7,14,14,INK,0,2) for x,y in[(70,742),(120,752),(96,716),(150,730),(112,684)])
    kl='<g transform="translate(24,452)">'+X('0,0 128,0 128,130 0,130',"#4a2c14",[('70,-10 140,-10 140,140 80,140',"#351e0d")],6)+X('-6,62 134,62 134,94 -6,94',"#f7efd8",r=3,w=5)+''.join(R(6+i*17,64,9,18,INK,0) for i in range(7))+'</g>'
    return o+ge,kl
def leer(t):
    """Der Trainer der Schatten: Hut und Mantel, dazwischen nichts"""
    o=rock("#26252f","#121118","#34333f",knopf="#4a4959")+F('M214,584 H386 L316,800 H284Z',"#0c0b12")
    o+=X('150,650 170,480 206,480 300,570 300,680',"#34333f",r=14)+X(sp('150,650 170,480 206,480 300,570 300,680'),"#24232d",r=14)+F('M206,484 Q300,452 394,484 L300,566Z',"#0c0b12")+L('M206,484 Q300,452 394,484',6)
    o+=G(hut(),0,-8)+f'<ellipse cx="300" cy="376" rx="96" ry="122" fill="none" stroke="#8b8aa0" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" opacity=".85"/>'+T(300,420,"?",120,"#8b8aa0",x2='font-weight="700" opacity=".55"')
    zt='<g transform="translate(452,664) rotate(6)">'+X('-86,-96 86,-96 86,96 -86,96',"#f7efd8",r=5,w=6)+T(0,-58,"BERICHT 11",21,INK)+''.join(R(-64,-36+i*24,[118,96,124,70][i],14,INK,0,2) for i in range(4))+T(0,82,"gez. der Trainer",16,"#5c4a34",x2='font-style="italic"')+'</g>'
    return o+zt+faust("#26252f",548,744,1.0,-20),"".join(E(x,y,18,11,"#e9d68c")+C(x,y,6,INK) for x,y in[(110,130),(500,120),(90,430)])
def quill(t):
    """Hat keinen Schatten: alle Flaechen bleiben ohne Schattierung"""
    h="#ecdcc6";g="#f3f1ea";N=[]
    o=Y('M196,340 Q90,360 96,270 Q40,220 110,180 Q96,96 190,120 Q220,50 300,86 Q380,50 410,120 Q504,96 490,180 Q560,220 504,270 Q510,360 404,340Z',g)+L('M130,250 Q160,240 176,260 M150,170 Q180,170 192,196 M250,104 Q262,130 252,156 M360,108 Q344,130 352,156 M456,180 Q424,176 410,198 M474,258 Q440,244 424,262',5,"#b9b4a8")
    for q,f in BEIDE:
        x=lambda a:300+q*a;o+=Y(f'M{x(96)},{336} Q{x(150)},{296} {x(262)},{262} Q{x(226)},{344} {x(150)},{398} Q{x(118)},{418} {x(94)},{402}Z',h)+L(f'M{x(116)},{368} Q{x(166)},{336} {x(216)},{294}',5,INK,.6)
    o+=X('250,500 350,500 366,620 234,620',h,r=18)+rock("#f3f1ea","#7b35b0","#e6e2d6",.94,schatten=0)
    o+=''.join(Y(f'M{x},{y} q12,-20 32,-8 q26,-2 18,20 q-2,24 -28,16 q-26,0 -22,-28Z',c,w=5) for x,y,c in[(120,720,"#c6e03a"),(436,744,"#e0632a"),(456,664,"#7b35b0")])
    o+=X('216,262 384,262 392,372 388,440 340,532 300,556 260,532 212,440 208,372',h,r=30)
    for x in(246,354):o+=C(x,384,46,BR,1)+C(x,384,33,"#fff",1)+C(x+4,386,19,"#c6e03a")+C(x+4,386,9,INK)+C(x,380,4,"#fff")
    o+=L('M292,380 H308',12)+L('M200,374 L176,360 M400,374 L424,360',11)
    o+=X('204,322 244,300 284,322 280,332 244,316 212,334',"#b9b4a8",r=6,w=6)+X('396,310 356,290 318,316 322,326 356,304 390,322',"#b9b4a8",r=6,w=6)
    o+=X('293,420 307,420 316,462 308,474 292,474 284,462',h,r=7)+L('M262,506 Q300,530 340,496 M340,496 l8,8',8)
    o+=X('210,276 226,236 262,262 300,226 338,262 374,236 390,276 346,284 300,268 254,284',g,r=12)
    do='<g transform="translate(478,650) rotate(6)">'+X('-88,-62 88,-62 88,62 -88,62',"#b23c1c",r=16)+X('-72,-46 72,-46 72,46 -72,46',"#f7efd8",r=8,w=4)+T(0,-14,"QUILLS",27,"#b23c1c")+T(0,8,"Hustenpastillen",15,INK)+T(0,32,"Nr. 312",16,"#5c4a34",x2='font-style="italic"')+'</g>'
    return o+do+faust("#4f8a80",404,728,1.0,40,1)+faust("#4f8a80",552,736,1.0,-30),k_glas(84,640,1.0)
def k_glas(x,y,s):return f'<g transform="translate({x},{y}) scale({s})">'+''.join(C(-6+i*16,-116-i*34,10+i*5,"#c6e03a").replace("/>",f' opacity="{.8-i*.2:.1f}"/>') for i in range(3))+Y('M-16,-86 H16 V-26 L62,58 Q66,78 48,78 H-48 Q-66,78 -62,58 L-16,-26Z',"#e9f3ea",[('-90,10 90,10 90,90 -90,90',"#c6e03a")])+'</g>'
def zapf(t):
    h="#e0b594";g="#8d7a5c";o=X('256,490 344,490 360,620 240,620',dkl(h,.2),r=18)+rock("#22406b","#fbf5e2","#1a3152",.9)+Y('M300,628 L250,600 V660Z M300,628 L350,600 V660Z',"#8f2f25")+C(300,630,13,"#a63a2e",1)+ohren("mensch",h,4)
    o+=glatze(h,140)+kopf('214,300 386,300 390,392 384,470 352,548 326,574 274,574 248,548 216,470 210,392',h,10,(300,554,26,13))+stirn(h,82)
    o+=''.join(X(f'{300+q*84},340 {300+q*110},306 {300+q*122},372 {300+q*104},424 {300+q*90},404',g,r=10) for q in(-1,1))
    for x in(254,346):o+=auge(x,392,h,24,22,-5,7,10,.32,.04,ring=1)
    o+=brauen('214,366 252,336 284,342 280,354 254,348 224,376',g,r=6)+X('288,402 312,402 322,470 314,492 286,492 278,470',h,[('304,390 360,390 360,500 302,500',dkl(h,.2))],10)
    for x in(254,346):o+=f'<ellipse cx="{x}" cy="410" rx="34" ry="24" fill="#fff" fill-opacity=".15" stroke="{INK}" stroke-width="10"/><ellipse cx="{x}" cy="410" rx="34" ry="24" fill="none" stroke="{BR}" stroke-width="4"/>'
    o+=L('M288,406 h24',8)+G(bart("buerste",g),0,24,.74)+L('M278,538 Q300,530 322,538',7)
    an='<g transform="translate(300,696) rotate(-2)">'+X('-150,-72 150,-72 150,110 -150,110',"#f7efd8",[('60,-90 170,-90 170,120 80,120',"#ded4b4")],5)+T(-24,-40,"ANTRAG AUF ENTSCHÄDIGUNG",13,INK)+T(-10,-12,"betr. einen Wald · Jahr 15",15,"#5c4a34",x2='font-style="italic"')+L('M-126,8 H100 M-126,24 H112 M-126,40 H70',3.5,"#6b5a40")+f'<circle cx="86" cy="40" r="20" fill="none" stroke="#9e2b20" stroke-width="5"/>'+P_blatt(124,-22)+'</g>'
    return o+an+faust(h,138,768,.95,20,1)+faust(h,462,764,.95,-20),""
P_blatt=lambda x,y:Y(f'M{x-14},{y+18} q-14,-38 14,-54 q30,18 8,50 q-10,10 -22,4Z',"#6d9a4c",w=5)
TR=[("trott","Oberst Adelheid von Trott","falken",trott,"Trainerin","Mensch",
 "Bildete im Krieg elf Kuriertrupps aus. In ihrem Notizbuch stehen alle Namen. Vor jedem Spiel liest sie einen davon vor und erklärt nie, warum.","„Wer pünktlich wirft, muss nicht hart werfen.“"),
("grobe","Mutter Grobe","rammer",grobe,"Trainerin","Orkfrau",
 "Frühere Vorschmiedin. Ihr Spielbuch hat vier Seiten, drei davon zeigen denselben Lauf. Sie kennt jedes Unglück im Werk auswendig, mit Datum und Schuhgröße.","„Seite eins. Und dann noch mal Seite eins.“"),
("wolkenstein","Leocadie Wolkenstein","sturm",wolkenstein,"Trainerin","Mensch",
 "Coacht vom Luftschiff aus und wirft die Spielzüge in Metallkapseln ab. In eine private Karte zeichnet sie den Rand des Qualms ein. Zeigen will sie sie niemandem.","„Helme auf, ich habe eine Idee.“"),
("lauterbach","Direktor Quirin Lauterbach","mauer",lauterbach,"Trainer","Mensch",
 "Ein freundlicher Mann, der jeden Häftling mit Namen kennt. Jeden Monat unterschreibt er, wie viele Verurteilte der Pumpkessel braucht. Er rechnet oft nach.","„Lassen Sie sich Zeit. Sie haben ja welche.“"),
("zink","Balduin Zink","jaeger",zink,"Obervollstrecker","Zwerg",
 "Bezahlt pro Sack und zieht Strafen vom Lohn ab. Zu Hause steht ein Klavier, das er nicht verbrennen konnte. Er kann nicht spielen. Er stimmt es.","„Der Quarterback ist zur Zahlung fällig.“"),
("leer","Der Trainer","schatten",leer,"Trainer","keine Angabe",
 "Name, Volk und Aussehen sind Gegenstand von elf Berichten, die sich widersprechen. Alle elf stammen vom Trainer.","„                              “"),
("quill","Prof. Emerentia Quill","gold",quill,"Trainerin","Elfe",
 "Probiert jedes Mittel zuerst selbst und hat deshalb seit dem Frühjahr keinen Schatten mehr. Niederlagen notiert sie als „Ergebnis, unerwartet“.","„Interessant. Noch einmal, aber mit mehr.“"),
("zapf","Amtsrat Theophil Zapf","amt",zapf,"Trainer","Mensch",
 "Prüft montags Ilvane Silberlinds Antrag. Den Fehler darin kennt er seit Jahren. Er sagt ihn ihr nicht, denn ein fehlerfreier Antrag müsste zum König.","„Die Auszeit ist beantragt. Bitte spielen Sie weiter.“")]
def karte(i,x):
    sid,n,ti,f,rolle,volk,tx,_=x;t=S.TEAM[ti];a,z,c=HI[ti];fig,mo=f(t);rf=t["zweit"] if ti=="amt" else t["haupt"]
    o=f'<defs><linearGradient id="tg{sid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{z}"/></linearGradient><clipPath id="tc{sid}"><rect x="30" y="30" width="540" height="740" rx="10"/></clipPath></defs>'+R(0,0,600,900,"#ecdfbf",0,18)
    o+=f'<g clip-path="url(#tc{sid})">'+R(0,0,600,800,f"url(#tg{sid})",0)+strahlen("#fff")+skyline(ti,c)+mo+fig+'</g>'
    o+=f'<rect x="30" y="30" width="540" height="740" rx="10" fill="none" stroke="{INK}" stroke-width="5"/><rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{rf}" stroke-width="6"/>'
    o+=S.wappen(ti,68,824,.56)+T(536,836,f"B{i+1}",26,INK)
    return o+T(302,824,n.upper(),33 if len(n)<16 else 24 if len(n)<23 else 18.5,INK)+T(302,860,f'{rolle} · {t["name"].title() if ti!="schatten" else "– –"}',20,"#6b4a2a",x2='font-style="italic"')
def hinten(i,x):
    sid,n,ti,f,rolle,volk,tx,zi=x;t=S.TEAM[ti];fb={"amt":t["zweit"],"mauer":"#5d6064","sturm":"#2f6f9c","jaeger":"#94600f"}.get(ti,t["haupt"])
    o=R(0,0,600,900,"#ecdfbf",0,18)+f'<rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{fb}" stroke-width="6"/><rect x="26" y="26" width="548" height="848" rx="8" fill="none" stroke="{fb}" stroke-width="2"/>'
    o+=T(300,66,"KÖNIGSDRUCKER KURIERBILDER",23,fb,x2='font-weight="700" letter-spacing="2"')+T(300,92,f"Reihe B · Bild {i+1} von 8",18,"#6b4a2a",x2='font-style="italic"')+L('M60,110 H540',2,fb)
    o+=S.wappen(ti,300,196,1.1)+T(300,322,n,33 if len(n)<22 else 29,INK)+T(300,356,f'{rolle} · {volk}',21,"#6b4a2a",x2='font-style="italic"')
    zz=S.umbruch(tx,41)
    for j,l in enumerate(zz):o+=T(300,420+j*33,l,21,INK,x2="")
    y=420+len(zz)*33+34;o+=L(f'M200,{y-20} H400',2,fb)
    for j,l in enumerate(S.umbruch(zi,34) if zi.strip("„“ ") else ["(geschwärzt)"]):
        o+=(R(170,y+6,260,26,INK,0,3) if l=="(geschwärzt)" else T(300,y+26+j*32,l,22,fb,x2='font-style="italic" font-weight="700"'))
    return o+L('M60,772 H540',2,fb)+T(300,803,"Beilage zu Quills Hustenpastillen",20,fb)+T(300,828,"Bei Husten nicht anwenden.",16,"#6b4a2a",x2='font-style="italic"')+T(300,856,"Unvollständige Reihen sind anzuzeigen.",16,"#6b4a2a",x2='font-style="italic"')
def tafel(l,sp_):
    g=24;ze=-(-len(l)//sp_);w=sp_*600+(sp_+1)*g;h=ze*900+(ze+1)*g
    return K.svg(w,h,R(0,0,w,h,"#2a211b",0)+''.join(f'<g transform="translate({g+i%sp_*(600+g)},{g+i//sp_*(900+g)})">{k}</g>' for i,k in enumerate(l)))
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True);VO=[karte(i,x) for i,x in enumerate(TR)];HN=[hinten(i,x) for i,x in enumerate(TR)]
    for x,v,h in zip(TR,VO,HN):open(f'{OUT}/{x[0]}.svg',"w").write(K.svg(600,900,v));open(f'{OUT}/{x[0]}_hinten.svg',"w").write(K.svg(600,900,h))
    open(f"{OUT}/tafel.svg","w").write(tafel(VO,4));open(f"{OUT}/tafel_hinten.svg","w").write(tafel(HN,4))
    if "hoch" in sys.argv:open(f"{OUT}/hoch.svg","w").write(tafel(VO,2))
