"""Karten der zwoelf Bewohner (Reihe C). Aufruf: python3 bewohner.py zielordner"""
import sys,os,math,random
import karten as K, stars as S
from portraet import *
from trainer import rock,wange,tafel,P_blatt
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
WS="#f3f1ea";PA="#f7efd8"
def an(o,x,y,d=0,s=1):return f'<g transform="translate({x},{y}) rotate({d}) scale({s})">{o}</g>'
def blattp(w,h,o="",ton=PA):return X(f'{-w},{-h} {w},{-h} {w},{h} {-w},{h}',ton,[(f'{w*.3},{-h-20} {w+20},{-h-20} {w+20},{h+20} {w*.4},{h+20}',dkl(ton,.12))],5,w=6)+o
kante=lambda y,n,x0,x1,c="#6b5a40":''.join(L(f'M{x0},{y+i*16} H{x1-(i%3)*12}',3.5,c) for i in range(n))
def zopf(x,y,n,c,dx=0,r=24):return ''.join(E(x+i*dx,y+i*32,r-i*1.6,20,c if i%2 else hell(c,.12),0,1) for i in range(n))

def pankraz(t):
    h="#c98f6c";z="#e4dfd2";o=rock("#2b2c38",WS,"#1c1d27",1.1)
    k=ohren("mensch",h,8)+glatze(h,164)+kopf('206,300 394,300 410,380 434,454 412,556 352,602 248,602 188,556 166,454 190,380',h,14,(300,576,48,18))+stirn(h,90)+wange(214,476,o=.4)+wange(386,476,o=.4)
    k+=''.join(X(' '.join(f'{300+q*a},{b}' for a,b in((92,318),(120,296),(140,344),(130,396),(104,408))),z,r=12) for q in(-1,1))
    for x,q in((246,-1),(354,1)):k+=auge(x,388,h,27,25,-3,8,12,.2,.06,q=q)
    k+=brauen('204,354 240,330 286,342 282,356 242,346 212,366',z,r=6)+bart("zwirbel",z,18,1.05)+L('M264,556 Q300,574 336,556',7)
    k+=X('278,390 322,390 348,446 354,482 332,506 268,506 246,482 252,446',h,[('308,360 390,360 390,520 304,520',dkl(h,.2))],22)
    o+=Y('M300,628 L252,602 V658Z M300,628 L348,602 V658Z',WS)+C(300,630,11,WS,1)+G(k,-16,16,.98)
    # Teller mit Kirschen, Haube angehoben
    te=E(0,34,128,24,"#d9d4c8",0,1)+E(0,28,92,14,"#f7f4ea",0,1)+''.join(C(x,y,17,"#a3281c",1)+C(x-5,y-5,4,"#fff") for x,y in((-34,14),(0,16),(34,14),(-17,-12),(18,-12),(0,-36)))+L('M0,-52 q6,-24 24,-30 M-17,-28 q4,-34 34,-52',4,"#4f7736")
    ha=Y('M-104,40 Q-108,-70 0,-76 Q108,-70 104,40Z',"#c8ccd0",[('24,-100 130,-100 130,60 50,60',"#959ba1")])+X('-116,36 116,36 116,54 -116,54',"#dfe2e4",r=6)+C(0,-90,15,"#c8ccd0",1)+L('M-76,14 Q-72,-34 -36,-52',9,"#fff",.7)
    return o+an(te,412,700)+aermel("#2b2c38",'640,880 640,600 566,498 500,520 540,650 520,880')+an(ha,440,566,24,.9)+faust(WS,488,486,.95,24)+faust(WS,300,744,1.0,-20,1),an(L('M0,60 V0',22)+L('M0,60 V0',11,WS)+Y('M0,-44 Q22,-14 0,2 Q-22,-14 0,-44Z',"#f5cf6b",w=5)+C(0,-22,54,"#f5cf6b").replace('/>',' opacity=".25"/>'),86,250,0,1.2)
def ziffer(n,s=1,x=0,y=0,d=0,f="#26262b"):return an(X('-62,-84 62,-84 62,84 -62,84',f,[('16,-100 80,-100 80,100 26,100',dkl(f,.4))],8)+T(0,48,n,136,WS)+C(-40,-66,6,BR,1)+C(40,-66,6,BR,1),x,y,d,s)
def jost(t):
    h="#e4b592";g="#6b3f22";c="#7a6a4c";o=rock("#6d5a40","#c9b48e","#54452f",.78)+X('262,500 338,500 346,610 254,610',dkl(h,.2),r=14)+Y('M232,600 Q300,650 368,600 L374,640 Q300,686 226,640Z',"#b23c1c")
    k=ohren("mensch",h,14,)+X('196,330 192,250 408,250 404,330 394,410 380,340 220,340 206,410',g,r=16)+kopf('208,262 392,262 402,380 398,462 352,546 316,566 284,566 248,546 202,462 198,380',h,34,(300,550,24,10))
    k+=wange(226,476,o=.45)+wange(374,476,o=.45)+F('M348,470 q30,-14 44,6 q-4,26 -34,20Z',INK,.35)+F('M222,420 q-18,10 -12,30 q14,4 20,-14Z',INK,.3)
    for x,q in((246,-1),(354,1)):k+=auge(x,398,h,33,37,3,-6,15,.0,iris="#7a9a5a")
    k+=brauen('210,340 246,322 284,334 280,346 246,336 218,350',g,r=6)+nase(424,40,18,h,.5,10)+lachen(490,40,34)+R(292,496,13,12,INK,0)+''.join(C(x,y,3.4,"#a8643f") for x,y in((270,452),(258,464),(330,452),(342,464),(276,470)))
    k+=X('178,296 172,214 226,142 312,126 400,150 436,226 424,296 300,252',c,[('330,100 460,100 460,320 350,320',dkl(c,.25))],34)+L('M300,130 Q262,190 266,256 M304,130 Q352,180 352,262',5,INK,.45)+C(302,128,11,c,1)+Y('M166,300 Q300,216 436,300 Q444,334 414,330 Q300,276 188,330 Q158,334 166,300Z',dkl(c,.18))
    v=aermel("#6d5a40",'440,880 450,790 520,730 590,760 610,880')+ziffer("1",.92,484,640,8)+faust(h,424,734,.8,10)+faust(h,532,742,.8,-10)
    m_=X('24,60 210,60 210,300 24,300',"#4a3a2a",r=6)+T(117,94,"TAGE OHNE",22,"#f0c63c")+T(117,120,"UNFALL",22,"#f0c63c")+ziffer("0",.86,117,212)
    return G(o+k,-36,26,1.0)+v,m_
def fenno(t):
    h="#c98f6c";z="#b98a3c";o=rock("#5f7f94","#d9c9a4","#4a6678",1.12)
    k=ohren("mensch",h,8)+kopf('202,262 398,262 414,380 438,454 416,560 354,606 246,606 184,560 162,454 186,380',h,38,(300,580,50,18))+wange(214,484,o=.35)+wange(386,484,o=.35)
    k+=''.join(auge(x,384,h,34,38,0,14,9,.0,q=q) for x,q in((244,-1),(356,1)))+brauen('212,336 250,300 288,316 284,330 252,316 222,346',z,r=6)
    k+=bart("zwirbel",z,24,1.02)+Y('M262,560 q10,-10 19,0 t19,0 t19,0 t19,0 v14 q-10,8 -19,0 t-19,0 t-19,0 t-19,0Z',WS,w=6)
    k+=X('280,392 320,392 344,448 350,484 330,508 270,508 250,484 256,448',h,[('308,360 390,360 390,520 304,520',dkl(h,.2))],22)
    k+=X('188,316 182,226 226,158 300,136 374,158 418,226 412,316 300,262',"#a8804a",[('320,120 440,120 440,330 350,330',dkl("#a8804a",.28))],30)+L('M300,138 V262',6,INK,.5)+X('176,312 300,258 424,312 420,340 300,288 180,340',LE,r=8)
    k+=''.join(Y(f'M{x},{y} q-12,20 0,28 q12,-8 0,-28Z',"#a9d6ea",w=4.5) for x,y in((196,392),(420,350),(410,470)))
    o+=G(k,-30,36,.96)
    gu=lambda d,b=30:L(d,b+10)+L(d,b,"#a8432a")+L(d,3,"#e8c9a0").replace('/>',' stroke-dasharray="8 8"/>')
    v=gu('M-20,668 L620,800')+gu('M-20,820 L300,640 L420,570 L640,470')+C(300,734,0,BR)+X('232,694 296,707 288,756 224,743',BR,r=6)+X('246,712 280,719 276,740 242,733',LED,r=3,w=4)
    sc=an(L('M0,120 V-20',25)+L('M0,120 V-20',13,"#aeb4b8")+X('-20,-120 20,-120 24,-20 -24,-20',"#c9772c",[('4,-130 40,-130 40,-10 6,-10',dkl("#c9772c",.25))],10)+L('M-7,-104 V-40 M7,-104 V-40',4,INK,.5),124,640,196)
    # Schrank an der Kette
    s_=an(X('-74,-130 74,-130 74,130 -74,130',"#7d4f2a",[('14,-150 100,-150 100,150 24,150',dkl("#7d4f2a",.3))],8)+L('M0,-112 V112',6)+C(-14,0,7,BR,1)+C(14,0,7,BR,1)+''.join(C(x,y,8,"#aeb4b8",1) for x in(-58,58) for y in(-112,112))+L('M-90,-60 H90 M-90,60 H90',22)+L('M-90,-60 H90 M-90,60 H90',12,"#a8432a"),506,240,7)
    return o+v+sc+faust(h,106,706,1.05,14,1),s_
def marthe(t):
    h="#a89e92";g="#3a2a26";o=X('200,470 400,470 440,650 160,650',dkl(h,.2),r=28)+X('0,880 34,690 170,606 430,606 566,690 600,880',"#7f98a8",[('310,560 640,560 640,900 380,900',dkl("#7f98a8",.22))],40)+X('206,650 394,650 416,900 184,900',WS,[('306,620 460,620 460,900 320,900',dkl(WS,.14))],10)
    k=C(300,120,64,g,1)+L('M258,100 q42,28 84,0 M252,126 q48,26 96,0',5,"#7a5a50",.7)+L('M262,64 L344,170',19)+L('M262,64 L344,170',9,"#e0c48e")
    k+=X('190,350 184,240 224,164 300,140 376,164 416,240 410,350',g,r=36)+G(ohren("ork",h),0,20,.92,0,300,360)
    k+=kopf('212,256 388,256 404,370 424,460 398,558 344,602 256,602 202,558 176,460 196,370',h,36,(300,582,40,14))+wange(212,480,"#b5503f",.42)+wange(388,480,"#b5503f",.42)
    for x,q in((248,-1),(352,1)):k+=auge(x,390,h,28,25,6,8,12,.26,.04,wimp=1,q=q,iris="#7a5a3a")
    k+=brauen('208,350 250,330 286,342 280,354 250,344 216,362',g,r=7)+nase(410,54,27,h,.45,12)+L('M236,516 Q300,560 364,516',8)+hauer(48,532,38,10)
    k+=X('200,344 194,240 230,172 300,150 370,172 406,240 400,344 372,282 300,214 228,282',g,[('316,130 430,130 430,360 390,360 356,260',dkl(g,.3))],26)+L('M244,184 Q220,222 220,270 M356,184 Q380,222 380,270',4.5,"#7a5a50",.7)
    o+=G(k,0,30,.92,0,300,560)
    tr=X('60,700 240,662 400,700 470,880 40,880',"#9b9ea3",r=16)+''.join(L(f'M{84-i*10},{736+i*44} Q250,{694+i*44} {424+i*14},{736+i*44}',19,"#7a4a3a") for i in range(4))
    na=L('M430,560 L398,694',11)+L('M430,560 L398,694',5,"#dfe3e6")+L('M430,562 q70,30 40,90 t-60,74',4,"#a3281c")
    ze=an(blattp(62,36,T(0,-6,"Lena kann",18,INK,x2='font-style="italic"')+T(0,18,"laufen.",18,INK,x2='font-style="italic"')),204,726,-9)
    wl=L('M20,120 Q300,170 590,96',7)+an(X('-50,0 50,0 74,34 52,52 52,130 -52,130 -52,52 -74,34',"#9b9ea3",r=8)+''.join(R(-49,y,98,15,"#7a4a3a",0) for y in(28,62,96))+L('M-36,-14 V10 M36,-14 V10',9,"#e0c48e"),98,146,3,.95)+an(X('-50,0 50,0 74,34 52,52 52,130 -52,130 -52,52 -74,34',"#9b9ea3",r=8)+''.join(R(-49,y,98,15,"#7a4a3a",0) for y in(28,62,96))+L('M-36,-14 V10 M36,-14 V10',9,"#e0c48e"),504,130,-5,.95)
    return o+tr+ze+na+faust(h,452,622,1.0,-14)+faust(h,104,768,.95,10,1),wl
def kummer(t):
    h="#e8c8ae";g="#8a6a48";o=X('256,490 344,490 358,620 242,620',dkl(h,.2),r=16)+rock("#6b4a5c","#e9ddc4","#523646",.88)
    o+=X('198,320 184,420 206,520 250,540 350,540 394,520 416,420 402,320',g,[('330,300 440,300 440,560 350,560',dkl(g,.24))],34)
    o+=kopf('218,262 382,262 390,380 388,456 352,552 322,582 278,582 248,552 212,456 210,380',h,30,(300,564,24,11))+wange(232,474,o=.25)+wange(368,474,o=.25)
    for x,q in((250,-1),(350,1)):o+=auge(x,394,h,29,30,8,4,12,.26,ring="#8a6a7a",wimp=1,q=q,iris="#5f8a5a")
    o+=brauen('214,362 250,334 284,336 282,348 252,346 222,372',"#6e5236",r=6)+nase(418,62,17,h,.5,9)+L('M272,526 Q300,514 330,528',7)
    o+=Y('M184,300 Q180,190 300,170 Q420,190 416,300 Q300,250 184,300Z',"#d08a1c",[('320,150 440,150 440,320 340,320',dkl("#d08a1c",.26))])+Y('M150,310 Q300,232 450,310 Q458,338 428,336 Q300,280 172,336 Q142,338 150,310Z',dkl("#d08a1c",.14))+Y('M186,276 Q300,226 414,276 L417,308 Q300,258 183,308Z',"#6b4a5c")+Y('M384,262 Q440,170 486,196 Q470,240 398,282Z',"#5f7a4a",w=6)
    ka=an(blattp(82,56,T(0,-22,"ALTES PFANDHAUS",13,"#5c4a34")+T(0,6,"Platz",17,INK)+T(0,38,"4.887",30,"#9e2b20"),"#f0dca8"),128,630,-10)
    mb=L('M330,742 Q420,690 470,740 T640,700',32)+L('M330,742 Q420,690 470,740 T640,700',21,"#f0c63c")+''.join(L(f'M{x},{y} l3,11',3.5) for x,y in((352,722),(376,710),(400,704),(424,706),(448,716),(470,732),(494,744),(520,744),(546,734),(570,722)))
    se=an(R(-78,-92,156,184,BR,1,4)+R(-64,-78,128,156,"#e9ddbd",1)+X('-38,-50 38,-50 42,16 -42,16',"#3f6b45",r=14,w=6)+X('-54,-10 -32,-10 -30,46 -54,46',"#3f6b45",r=8,w=6)+X('54,-10 32,-10 30,46 54,46',"#345a3a",r=8,w=6)+X('-32,14 32,14 32,42 -32,42',"#4d7d53",r=8,w=6)+L('M-44,48 V62 M44,48 V62',8)+E(-43,-2,6,4,INK),492,210,5)
    return G(o,-10,14)+mb+ka+faust(h,150,730,.95,0,1)+faust(h,356,752,.95,-10),se
def tilde(t):
    h="#e3cdb6";g="#2a2432";o=ohren("elf",h,8)+X('256,500 344,500 358,620 242,620',dkl(h,.2),r=16)+rock("#3d3b52","#c9c4d4","#2b2a3c",.86)
    o+=X('192,300 186,430 212,476 388,476 414,430 408,300',g,r=22)+kopf('216,262 384,262 392,380 382,466 340,548 300,570 260,548 218,466 208,380',h,30,(300,552,22,11))+wange(232,466,o=.3)+wange(368,466,o=.3)
    for x,q in((250,-1),(350,1)):o+=auge(x,394,h,29,29,2,12,12,.34,wimp=1,q=q,iris="#8a7ab0")
    o+=brauen('216,346 252,330 284,340 282,350 252,342 222,356',g,r=5)+nase(412,48,15,h,.5,8)+L('M272,506 Q300,518 330,504',7)+Y('M306,510 q16,-4 20,-4 q4,22 -8,22 q-12,0 -12,-18Z',"#c4584a",w=5)
    o+=X('190,360 184,240 222,168 300,140 378,168 416,240 410,360 390,356 384,306 352,336 322,308 290,338 258,308 228,334 216,312',g,[('320,120 440,120 440,380 392,380 384,300 330,300',dkl(g,.35))],16)+L('M250,170 Q232,230 240,304 M300,146 V290 M350,170 Q368,230 358,296',4.5,"#6a6080",.7)
    um=lambda c=PA:X('-84,-54 84,-54 84,54 -84,54',c,[('20,-70 100,-70 100,70 30,70',dkl(c,.12))],5,w=6)+L('M-82,-52 L0,16 L82,-52',6)
    st=''.join(an(um(c),110+i*5,760-i*30,[-3,4,-2,3][i],.95) for i,c in enumerate((PA,"#e6d6ad","#dfe3e6",PA)))
    br=an(um("#fbf3e4")+F('M0,30 C-34,4 -22,-22 0,-6 C22,-22 34,4 0,30Z',"#a3281c"),408,704,8,1.12)
    pi=L('M560,560 L476,664',22)+L('M560,560 L476,664',11,"#a8743f")+X('470,650 492,668 466,696 450,684',"#e9dfc0",r=5,w=5)
    ki=''.join(an(blattp(26,17,L('M-24,-15 L0,4 L24,-15',4)),x,y,d) for x,y,d in((96,150,-14),(150,250,12),(506,130,10),(470,240,-10)))
    return G(o,-14,6)+st+br+pi+faust("#6a6480",550,584,.95,20)+faust(h,316,766,.95,24,1),ki
def bartel(t):
    h="#d8a582";g="#e6e2d6";c="#d9a93a";o=rock("#6a7f6a","#c9b48e","#526452",1.04)
    k=ohren("mensch",h,14)+kopf('208,262 392,262 402,380 414,460 380,560 220,560 186,460 198,380',h,34)
    k+=X('188,430 230,456 300,470 370,456 412,430 424,520 384,628 300,672 216,628 176,520',g,[('316,440 440,400 440,690 330,690',dkl(g,.18))],30)+L('M244,520 q-8,50 14,92 M300,560 v70 M356,520 q8,50 -14,92',5,"#a8a294")+wange(224,446,o=.45)+wange(376,446,o=.45)
    k+=auge(248,388,h,25,20,5,4,10,.3,.18,iris="#6f8fa6")+auge(352,388,h,25,20,5,4,10,.3,.18,iris="#6f8fa6")+L('M212,398 l-18,8 M214,406 l-14,14 M388,398 l18,8 M386,406 l14,14',4,INK,.5)
    k+=brauen('206,358 246,334 286,350 282,364 246,352 212,372',g,r=8)+bart("walross",g,4,.92)+L('M300,470 V512',15,g)+nase(398,64,30,h,.45,14)
    k+=X('200,280 208,170 300,140 392,170 400,280 300,238',c,[('320,120 430,120 430,300 340,300',dkl(c,.25))],34)+Y('M132,330 Q190,230 300,224 Q410,230 468,330 Q470,356 436,346 Q300,262 164,346 Q130,356 132,330Z',dkl(c,.12),[('330,210 480,210 480,360 350,360',dkl(c,.35))])
    k+=L('M330,528 Q372,548 396,530',17)+L('M330,528 Q372,548 396,530',8,LE)+X('384,488 428,484 426,540 392,544',LED,r=8)
    gl=an(X('-62,-80 62,-80 70,84 -70,84',"#cfe6ea",[('-90,-34 90,-34 90,100 -90,100',"#8fc0c4")],14)+L('M-48,-62 V56',8,"#fff",.7)+Y('M-36,20 Q-8,-14 26,14 L50,-6 V46 L26,26 Q-8,52 -36,20Z',"#e08a4a",[('-50,22 60,22 60,60 -50,60',dkl("#e08a4a",.22))],w=6)+C(-18,14,5,INK)+C(-40,-14,5,"#fff")+C(-46,-32,4,"#fff")+X('-68,-94 68,-94 68,-74 -68,-74',BR,r=5,w=6),470,684,5)
    an_=L('M72,800 L40,40',19)+L('M72,800 L40,40',9,"#a8743f")+L('M40,40 Q60,200 26,420',3.5)
    return G(o+k,-22,20)+an_+faust(h,74,664,1.05,-4,1)+gl+faust(h,392,756,.9,16)+faust(h,548,752,.9,-16),""
def schalter(t):
    m1="#b08d4a";o=X('60,880 96,650 210,590 390,590 504,650 540,880',"#8b6a34",[('320,560 600,560 600,900 390,900',dkl("#8b6a34",.28))],24)+C(300,726,62,"#2a2b33",1)+C(300,726,46,WS,1)+T(300,740,"313",38,"#9e2b20")+''.join(C(x,y,8,BR,1) for x,y in((120,690),(480,690),(108,760),(492,760)))
    o+=X('262,520 338,520 338,610 262,610',"#6d6f74",r=4)+L('M262,546 H338 M262,570 H338',5)
    o+=X('178,280 422,280 436,380 430,524 390,556 210,556 170,524 164,380',m1,[('330,240 460,240 460,580 350,580',dkl(m1,.25))],26)+L('M192,312 V508',9,hell(m1,.45),.7)+''.join(C(300+q*118,y,6.5,BRD,1) for q in(-1,1) for y in(320,508))
    for x in(244,356):o+=C(x,384,43,"#3a3d42",1)+C(x,384,30,"#ffe9a6",1)+C(x+2,390,12,INK)+C(x-3,384,4.5,"#fff")
    o+=X('192,336 292,336 292,354 192,354',dkl(m1,.3),r=5,w=6)+X('308,336 408,336 408,354 308,354',dkl(m1,.4),r=5,w=6)+X('276,434 324,434 330,456 270,456',dkl(m1,.2),r=5,w=6)
    o+=X('214,480 386,480 386,502 214,502',INK,r=4)+Y('M242,492 H358 V560 q-14,12 -29,0 t-29,0 t-29,0 t-29,0Z',PA,w=6)+T(300,528,"Wartenummer",14,INK,x2="")+T(300,550,"9.004",18,INK)
    for q in(-1,1):o+=X(' '.join(f'{300+q*a},{b}' for a,b in((132,360),(160,366),(160,436),(132,442))),"#6d6f74",r=6)
    ro=["#b23c1c","#f2cf63"]
    mz=X('168,300 176,214 224,152 300,132 376,152 424,214 432,300',"#b23c1c",[('330,110 450,110 450,320 350,320',dkl("#b23c1c",.25))],36)+''.join(L(f'M{186+i*2-(8 if i else 0)},{252-i*46} Q300,{216-i*46} {414-i*2+(8 if i else 0)},{252-i*46}',12,"#f2cf63") for i in range(2))+X('154,278 300,250 446,278 450,322 300,294 150,322',"#f3ead2",[('330,230 470,230 470,340 340,340',dkl("#f3ead2",.16))],12)+''.join(L(f'M{x},{288-abs(300-x)*-.12-14:.0f} v26',4,INK,.35) for x in range(176,430,25))+''.join(L(f'M300,112 l{34*math.cos(a):.0f},{34*math.sin(a):.0f}',14)+L(f'M300,112 l{34*math.cos(a):.0f},{34*math.sin(a):.0f}',7,"#f2cf63") for a in[j*math.pi/5 for j in range(10)])
    gl=F('M30,30 H250 L110,770 H30Z',"#fff",.13)+F('M320,30 H380 L240,770 H180Z',"#fff",.11)+X('20,690 580,690 580,790 20,790',"#6b4a28",[('330,680 600,680 600,800 350,800',dkl("#6b4a28",.25))],4)
    gl+=an(X('-122,-30 122,-30 122,30 -122,30',PA,r=6,w=6)+T(0,11,"Bitte warten",32,INK),300,736)+an(Y('M-34,14 Q-34,-28 0,-28 Q34,-28 34,14Z',BR,w=6)+C(0,-36,7,BR,1)+X('-42,12 42,12 42,24 -42,24',LED,r=4,w=5),500,680)
    return G(o,0,-6)+G(mz,0,-6)+gl,""
def blech(t):
    h="#d9a67e";g="#2b201c";o=X('248,490 352,490 368,620 232,620',dkl(h,.2),r=18)+rock("#7a2f2a",WS,"#5a201d",.98)+Y('M300,628 L250,600 V660Z M300,628 L350,600 V660Z',"#2b2c38")+C(300,630,12,"#2b2c38",1)+ohren("mensch",h,8)
    o+=kopf('212,262 388,262 398,380 404,456 376,544 334,586 266,586 224,544 196,456 202,380',h,26,(300,564,34,14))+F('M208,440 L242,478 L234,524Z',hell(h,.22),.7)+F('M392,440 L358,478 L366,524Z',dkl(h,.3),.6)
    for x,q in((248,-1),(352,1)):o+=auge(x,396,h,28,23,0,10,11,.42,ring=1,q=q)
    o+=brauen('208,366 248,338 286,344 284,358 250,354 216,376',g,r=7)+nase(414,56,24,h)+bart("menjou",g,12,1.05)+L('M270,526 H330',8)
    o+=X('194,350 188,244 224,176 300,148 382,172 416,244 406,350 388,300 330,262 262,300 214,300',g,[('330,130 440,130 440,370 396,370 372,280',dkl(g,.3))],24)+L('M250,170 Q270,220 338,262',5,"#8a7468",.8)+F('M218,236 Q230,196 262,180 Q240,216 236,246Z',"#fff",.3)
    ho=an(L('M0,190 V60',30)+L('M0,190 V60',17,BRD)+Y('M-26,66 L-30,20 Q-86,-10 -98,-78 H98 Q86,-10 30,20 L26,66Z',BR,[('14,-100 120,-100 120,90 20,90',BRD)])+E(0,-78,99,30,"#5a3d14",0,1)+E(0,-74,72,17,INK),120,640,14)
    sc=an(X('-70,-76 70,-76 70,76 -70,76',"#3a3d42",[('16,-90 90,-90 90,90 26,90',"#2a2c30")],10)+T(0,-44,"TON",22,WS)+L('M-34,-22 H34 V52 H-34Z',5,"#83868b")+L('M0,50 L0,0',22)+L('M0,50 L0,0',11,"#aeb4b8")+C(0,46,17,"#a3281c",1),490,700,4)
    return G(o,0,6)+ho+faust(h,142,730,1.0,14,1)+sc+faust(h,498,760,.95,-8),""
def taub(t):
    h="#b9805f";z="#8f8c86";c="#4a5a52";o=rock("#5c5346","#a8926a","#474035",1.14)
    k=ohren("mensch",h,10)+kopf('204,262 396,262 412,384 436,458 414,562 354,608 246,608 186,562 164,458 188,384',h,36,(300,584,50,16))
    k+=F('M190,430 L236,470 L222,534Z',hell(h,.2),.6)
    k+=auge(246,390,h,28,22,-9,1,11,.34,.1,ring=1)+auge(354,390,h,28,22,-9,1,11,.34,.1,ring=1)+brauen('200,348 280,350 288,366 262,372 206,366',z,r=8)
    k+=L('M250,334 H350 M262,320 H338',4,INK,.4)+bart("zwirbel",z,22,1.14)+L('M266,570 H334',7)
    k+=X('276,396 324,396 352,450 358,488 334,512 266,512 242,488 248,450',h,[('308,360 390,360 390,520 304,520',dkl(h,.2))],22)
    k+=X('190,290 184,190 230,146 370,146 416,190 410,290 300,250',c,[('330,130 440,130 440,310 350,310',dkl(c,.3))],18)+X('186,254 300,220 414,254 412,296 300,260 188,296',"#2f3a35",r=6)+Y('M178,300 Q300,240 422,300 Q440,334 410,334 Q300,284 190,334 Q160,334 178,300Z',"#22222b")+an(''.join(L(f'M0,0 L{26*math.cos(a):.0f},{26*math.sin(a):.0f}',7,BR) for a in[j*math.pi/3 for j in range(6)])+f'<circle r="25" fill="none" stroke="{INK}" stroke-width="15"/><circle r="25" fill="none" stroke="{BR}" stroke-width="7"/>'+C(0,0,8,BR,1),300,206)
    o+=G(k,-20,36,.96)
    li=an(blattp(92,118,T(0,-82,"WARNUNGEN",20,INK)+''.join(T(-22,-48+i*32,a,14.5,INK,x2="")+T(58,-48+i*32,b,15,"#9e2b20") for i,(a,b) in enumerate((("Rohr 7","3. Mai"),("Hof 2","9. Juni"),("Pumpe 1","9. Juni"),("Kessel 4","Okt."),("Schule","")))) +L('M-78,-66 H78',3)+L('M34,72 l10,12 l22,-26',6,"#3f7d5a")),136,664,-7)
    ro=L('M600,470 H520 Q470,470 470,520 V800',64)+L('M600,470 H520 Q470,470 470,520 V800',48,"#7d8286")+L('M600,456 H520 Q456,458 456,520 V800',7,"#fff",.4)+X('430,596 510,596 510,626 430,626',"#5d6266",r=5)
    return o+li+faust(h,120,782,.95,0,1)+ro+hand(h,466,700,1.1,-74),an(C(0,0,72,BR,1)+C(0,0,58,WS,1)+''.join(L(f'M{46*math.cos(a):.0f},{46*math.sin(a):.0f} L{54*math.cos(a):.0f},{54*math.sin(a):.0f}',5) for a in[math.pi*(.8+i*.2) for i in range(8)])+L('M40,-26 A47,47 0 0 1 38,30',10,"#b23c1c")+L('M0,0 L34,-22',8)+C(0,0,9,INK),500,190)
def silberlind(t):
    h="#e9dccb";g="#dcdce0";gr="#4d8a5c";o=X('190,300 150,470 130,700 180,820 420,820 470,700 450,470 410,300',g,[('330,280 500,280 500,840 360,840',dkl(g,.18))],50)+L('M176,480 Q156,620 176,780 M424,480 Q446,620 424,780',5,"#a9a9b4")
    o+=ohren("elf",h,6)+X('262,490 338,490 350,630 250,630',dkl(h,.16),r=14)+X('90,880 120,700 214,620 386,620 480,700 510,880',gr,[('316,600 560,600 560,900 380,900',dkl(gr,.25))],40)+Y('M214,620 Q300,720 386,620 L366,612 Q300,682 234,612Z',"#f3f1ea",w=6)+''.join(P_blatt(x,y) for x,y in((180,744),(424,740)))
    o+=kopf('220,262 380,262 386,380 380,462 338,558 300,582 262,558 220,462 214,380',h,30,(300,564,20,10))+F('M222,190 H378 V292 H222Z',h)+F('M352,190 H378 V292 H338Z',dkl(h,.2))+wange(236,476,o=.2)+wange(364,476,o=.2)+L('M232,440 q-6,20 4,36 M368,440 q6,20 -4,36 M264,318 q36,-8 72,0',3.5,INK,.35)
    for x,q in((252,-1),(348,1)):o+=auge(x,398,h,29,27,3,2,12,.24,.04,wimp=1,q=q,iris="#5f9a6a")
    o+=brauen('218,358 252,340 284,350 282,360 252,352 224,368',"#a9a9b4",r=5)+nase(418,54,14,h,.5,8)+L('M268,518 Q302,534 334,514',7)
    o+=X('206,372 196,250 230,172 300,146 370,172 404,250 394,372 374,300 306,206 294,206 226,300',g,[('316,130 430,130 430,390 388,390 360,270',dkl(g,.16))],26)+L('M300,148 V204 M250,180 Q222,230 220,284 M350,180 Q378,230 380,284',4.5,"#a9a9b4")+an(P_blatt(0,0),226,206,-30,1.5)
    st=''.join(X(f'{310+i*3},{640-i*9} {530+i*3},{626-i*9} {544+i*3},{790-i*3} {322+i*3},{806-i*3}',c,r=4,w=5) for i,c in((4,"#d9c79a"),(3,"#e6d6ad"),(2,"#d9c79a"),(1,"#e6d6ad")))+X('310,640 530,626 544,790 322,806',PA,[('440,610 560,610 560,820 456,820',dkl(PA,.1))],4,w=6)
    st+=an(T(0,-34,"ANTRAG",28,INK)+T(0,-8,"betr. einen Wald",17,"#5c4a34",x2='font-style="italic"')+L('M-84,12 H84 M-84,30 H60',3.5,"#6b5a40"),424,714,-4)+L('M316,734 L538,720',13,"#3f7d5a")+C(426,727,13,"#a3281c",1)
    return G(o,-46,4)+G(st,0,6)+faust(h,310,740,.9,20,1)+faust(h,548,716,.9,-20),""
def trommel(t):
    h="#d9a27a";g="#a34a24";o=X('264,500 336,500 344,620 256,620',dkl(h,.2),r=14)+rock("#7a6a58","#d9c9a4","#5f5244",.74)
    fa=["#1f3a7a","#b23c1c","#86c5ec","#9b9ea3","#d08a1c","#1b1a22","#7b35b0","#efe4c6"]
    k=Y('M186,320 Q120,340 140,420 Q104,460 150,510 Q190,560 240,520 L360,520 Q410,560 450,510 Q496,460 460,420 Q480,340 414,320Z',g,[('330,300 500,300 500,560 350,560',dkl(g,.22))])
    k+=kopf('210,262 390,262 400,384 394,466 350,548 316,568 284,568 250,548 206,466 200,384',h,34,(300,552,22,10))+wange(226,480,o=.45)+wange(374,480,o=.45)
    k+=auge(246,400,h,33,36,2,-2,15,.04,wimp=1,q=-1,iris="#8a6a3a")+auge(354,400,h,33,36,2,-2,15,.04,wimp=1,q=1,iris="#8a6a3a")+brauen('210,358 246,326 284,342 280,354 248,340 218,366',dkl(g,.3),r=6)+nase(426,38,17,h,.5,10)+L('M264,510 Q302,536 342,504 M342,504 l8,-6',8)+''.join(C(x,y,3.4,"#a35a34") for x,y in((264,458),(252,470),(270,474),(336,458),(348,470),(330,474)))
    k+=X('186,322 184,220 230,150 300,130 370,150 416,220 414,322 300,272',"#4f5d52",[('330,110 440,110 440,340 350,340',dkl("#4f5d52",.28))],34)+X('176,300 300,254 424,300 426,342 300,298 174,342',"#66786a",[('330,240 450,240 450,360 340,360',dkl("#66786a",.24))],10)+Y('M206,336 Q186,400 214,420 Q236,384 226,330Z',g,w=6)+Y('M340,306 Q390,320 398,372 Q352,364 326,312Z',g,w=6)
    # Schal aus acht Farben
    s_=''.join(X(f'{188+i*28},{584+12*math.sin(i*math.pi/7):.0f} {218+i*28},{584+12*math.sin((i+1)*math.pi/7):.0f} {218+i*28},{636+16*math.sin((i+1)*math.pi/7):.0f} {188+i*28},{636+16*math.sin(i*math.pi/7):.0f}',c,r=4,w=5) for i,c in enumerate(fa))+''.join(X(f'{372+i*5},{618+i*32} {420+i*5},{612+i*32} {426+i*5},{644+i*32} {378+i*5},{650+i*32}',c,r=4,w=5) for i,c in enumerate((fa[4],fa[0],fa[2])))
    tr=X('126,712 474,712 456,900 144,900',"#b23c1c",[('330,700 500,700 500,910 350,910',dkl("#b23c1c",.25))],8)+L('M140,740 L190,860 L245,740 L300,860 L355,740 L410,860 L460,740',9)+L('M140,740 L190,860 L245,740 L300,860 L355,740 L410,860 L460,740',4,"#f3ead2")+E(300,712,178,38,BR,0,1)+E(300,706,160,29,"#f3ead2",0,1)+L('M196,712 q24,14 60,14',4,"#c9b98c")
    sb=lambda x,y,d,q:an(L('M0,60 V-120',19)+L('M0,60 V-120',9,"#c99a5c")+E(0,-128,13,17,"#c99a5c",0,1),x,y,d)
    v=sb(120,660,-38+76,1)+faust(h,104,690,.85,30,1)+sb(486,560,-34,-1)+faust(h,500,604,.85,-20)+aermel("#7a6a58",'600,860 580,720 540,630 470,640 460,740 420,790')
    v=aermel("#7a6a58",'610,860 596,700 540,626 474,640 470,740 430,800')+sb(486,560,-34,-1)+faust(h,506,604,.88,-20)+tr+sb(150,650,42,1)+faust(h,112,694,.88,42,1)
    return G(o+k,0,0,.96,0,300,600)+s_+v+L('M236,664 l-16,-22 M280,656 l-4,-26 M320,660 l12,-22',6,"#fff",.9),""

NEUTRAL={"blech":("#5a3a38","#e3b878","#3d2626"),"taub":("#48544c","#cfd0ae","#38433d"),"silberlind":("#5f8a78","#e6ead2","#9ab59a"),"trommel":("#56606b","#e4c79a","#3f4852")}
def buehne(sid,c):
    r=random.Random(4)
    if sid=="silberlind":return ''.join(L(f'M{x},820 V{y}',b,c,.75)+C(x,y,q,c).replace("/>",' opacity=".6"/>')+C(x-q*.6,y+q*.5,q*.7,c).replace("/>",' opacity=".5"/>')+C(x+q*.6,y+q*.4,q*.75,c).replace("/>",' opacity=".5"/>') for x,y,b,q in((60,240,22,74),(160,170,16,56),(456,150,18,62),(556,230,24,80)))+''.join(an(F('M0,18 q-14,-22 4,-34 q18,14 2,34Z',"#6d9a4c",.7),r.randint(30,570),r.randint(60,420),r.randint(0,360)) for _ in range(12))
    if sid=="taub":return ''.join(L(d,44,c)+L(d,8,"#fff",.12) for d in('M60,-20 V300 H-20','M170,-20 V820','M400,-20 V160 H640','M-20,420 H120 V820','M560,300 V820'))+''.join(R(x,y,62,22,dkl(c,.3),0,4) for x,y in((29,180),(139,90),(139,470),(529,420)))+''.join(C(330+i*16,120-i*30,20+i*7,"#fff").replace("/>",' opacity=".16"/>') for i in range(3))
    o=''.join(F(f'M-20,{300+i*70} Q300,{250+i*70} 620,{300+i*70} V820 H-20Z',c,.35) for i in range(6))
    if sid=="blech":o+=''.join(C(x+(j%2)*18,306+j*70-34*(1-((x-300)/320)**2)-14,13,dkl(c,.3)).replace("/>",' opacity=".8"/>') for j in range(5) for x in range(10,600,37))
    if sid=="trommel":o+=''.join(C(x,306+j*70-34*(1-((x-300)/320)**2)-14,13,dkl(c,.3)).replace("/>",' opacity=".8"/>') for x,j in((64,0),(452,0),(118,1),(546,1),(40,2),(520,3)))+''.join(L(f'M{x},{y} l-8,34',4,"#dfe8ee",.5) for x,y in((r.randint(20,590),r.randint(40,560)) for _ in range(40)))
    return o
CR=[("pankraz","Pankraz","falken",pankraz,"Tafeldecker","Zwerg","Schlossinsel",
 "Deckt seit neunzehn Jahren jeden Abend für den König. Der Teller kommt immer unberührt zurück. Pankraz versucht es dann mit einem neuen Rezept.","„Vielleicht mag er Kirschen.“"),
("jost","Jost","rammer",jost,"Botenjunge","Mensch","Hammerfeld",
 "Wechselt am Werkstor die Ziffer auf der Unfalltafel. Einmal im Leben möchte er eine zweistellige Zahl hängen. Die Eins hat er schon.","„Wo bestellt man die zweite Tafel?“"),
("fenno","Fenno","sturm",fenno,"Möbelankerer","Zwerg","Hohenanker",
 "Schraubt Schränke fest und hat Höhenangst. Er ist überzeugt, dass der Bezirk eines Tages abhebt, und schläft angeschnallt.","„Hat sich das gerade bewegt?“"),
("marthe","Marthe","mauer",marthe,"Wirtin der Waschküche","Orkfrau","Eisenwall",
 "Wäscht die Trikots der Häftlinge und näht Zettel in den Saum. Es sind keine Fluchtpläne. Es steht drin, wer laufen gelernt hat.","„Taschen leer? Dann kommt jetzt was rein.“"),
("kummer","Rosalinde Kummer","jaeger",kummer,"Stuhlsucherin","Mensch","Pfandwinkel",
 "Kauft zu jedem Heimspiel eine Karte für einen anderen Platz. Irgendwo auf der Tribüne steht der Sessel ihres Vaters. Noch 3.114 Plätze.","„Entschuldigung, darf ich kurz bei Ihnen sitzen?“"),
("tilde","Tilde","schatten",tilde,"Briefverschließerin","Elfe","Siegelgrund",
 "Klebt achthundert gelesene Umschläge am Tag wieder zu. Liebesbriefe klebt sie sorgfältiger. Fehlende Kommas setzt sie ein.","„Ich lese nicht. Ich korrigiere.“"),
("bartel","Der alte Bartel","gold",bartel,"Fischer","Mensch","Südufer",
 "Sitzt jeden Tag an der Kaimauer. In vierzig Jahren hat er zwei Fische gefangen und beide wieder hineingesetzt, damit es noch welche gibt.","„Der hier heißt Dienstag.“"),
("schalter","Schalter 313","amt",schalter,"zuständig","Automat","Registratur",
 "Ist für alles zuständig und immer besetzt. Ein Kind hat ihm einmal eine Mütze aufgesetzt. Sie wird jeden Abend abgestaubt. Von wem, ist nicht bekannt.","„Bitte warten.“"),
("blech","Konstantin Blech",None,blech,"Stadionsprecher","Mensch","alle Stadien",
 "Muss Verletzungen als „vorzeitiges Dienstende“ ansagen. Davor macht er eine Pause. Sie ist jedes Mal genau so lang, wie sie sein muss.","„ … “"),
("taub","Gernot Taub",None,taub,"Obmann der Ventilwärter","Zwerg","unter der Stadt",
 "Schreibt die Unglücksliste fort. Unter jeder Warnung steht der Tag, an dem sie eintraf. Nur bei der Schule steht keiner. Dort war er nachts selbst.","„Ich lese nur, was auf dem Zeiger steht.“"),
("silberlind","Ilvane Silberlind",None,silberlind,"Antragstellerin","Elfe","jeden Montag um acht",
 "Beantragt seit hundertvier Jahren eine Entschädigung für einen Wald. Solange der Antrag läuft, steht der Wald noch auf der Karte.","„Dann bis Montag.“"),
("trommel","Das Mädchen mit der Trommel",None,trommel,"Anhängerin des Letzten","nicht erfasst","jede Kurve",
 "Steht bei jedem Spiel des Letzten in der Kurve, egal welcher Bezirk es ist. Ihr Schal hat acht Farben. Ihren Namen kennt niemand.","„Nächstes Jahr seid ihr hoffentlich langweilig.“")]
RF="#6b4a2a"
def rahmen(ti):
    if not ti:return RF
    t=S.TEAM[ti];return {"amt":t["zweit"],"mauer":"#5d6064","sturm":"#2f6f9c","jaeger":"#94600f"}.get(ti,t["haupt"])
def zeichen(ti,x,y,s):return S.wappen(ti,x,y,s) if ti else an(C(0,0,46,RF,1)+C(0,0,34,"#ecdfbf",1)+X('-20,20 -20,-6 0,-24 20,-6 20,20',RF,r=3,w=4)+R(-6,4,12,16,"#ecdfbf",0),x,y,0,s/1.0)
def gr(n):return 33 if len(n)<14 else 28 if len(n)<17 else 25 if len(n)<23 else 21
def karte(i,x):
    sid,n,ti,f,ro,vo,ort,_,_=x;a,z,c=HI[ti] if ti else NEUTRAL[sid];fig,mo=f(None)
    o=f'<defs><linearGradient id="bg{sid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{z}"/></linearGradient><clipPath id="bc{sid}"><rect x="30" y="30" width="540" height="740" rx="10"/></clipPath></defs>'+R(0,0,600,900,"#ecdfbf",0,18)
    o+=f'<g clip-path="url(#bc{sid})">'+R(0,0,600,800,f"url(#bg{sid})",0)+strahlen("#fff")+(skyline(ti,c) if ti else buehne(sid,c))+mo+fig+'</g>'
    o+=f'<rect x="30" y="30" width="540" height="740" rx="10" fill="none" stroke="{INK}" stroke-width="5"/><rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{rahmen(ti)}" stroke-width="6"/>'
    return o+zeichen(ti,68,824,.56 if ti else .74)+T(534,836,f"C{i+1}",26,INK)+T(302,824,n.upper(),gr(n) if len(n)<23 else 18.5,INK)+T(302,860,f'{ro} · {ort}' if len(ro+ort)<38 else ro,20 if len(ro+ort)<32 else 18,"#6b4a2a",x2='font-style="italic"')
def hinten(i,x):
    sid,n,ti,f,ro,vo,ort,tx,zi=x;fb=rahmen(ti)
    o=R(0,0,600,900,"#ecdfbf",0,18)+f'<rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{fb}" stroke-width="6"/><rect x="26" y="26" width="548" height="848" rx="8" fill="none" stroke="{fb}" stroke-width="2"/>'+T(300,66,"KÖNIGSDRUCKER KURIERBILDER",23,fb,x2='font-weight="700" letter-spacing="2"')+T(300,92,f"Reihe C · Bild {i+1} von 12",18,"#6b4a2a",x2='font-style="italic"')+L('M60,110 H540',2,fb)
    o+=zeichen(ti,300,196,1.1 if ti else 1.4)+T(300,322,n,33 if len(n)<22 else 29,INK)+T(300,356,f'{ro} · {vo}',21,"#6b4a2a",x2='font-style="italic"');zz=S.umbruch(tx,41)
    for j,l in enumerate(zz):o+=T(300,420+j*33,l,21,INK,x2="")
    y=420+len(zz)*33+34;o+=L(f'M200,{y-20} H400',2,fb)
    for j,l in enumerate(S.umbruch(zi,34)):o+=T(300,y+26+j*32,l,22,fb,x2='font-style="italic" font-weight="700"')
    return o+L('M60,772 H540',2,fb)+T(300,803,"Beilage zu Quills Hustenpastillen",20,fb)+T(300,828,"Bei Husten nicht anwenden.",16,"#6b4a2a",x2='font-style="italic"')+T(300,856,"Unvollständige Reihen sind anzuzeigen.",16,"#6b4a2a",x2='font-style="italic"')
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True);VO=[karte(i,x) for i,x in enumerate(CR)];HN=[hinten(i,x) for i,x in enumerate(CR)]
    for x,v,h in zip(CR,VO,HN):open(f'{OUT}/{x[0]}.svg',"w").write(K.svg(600,900,v));open(f'{OUT}/{x[0]}_hinten.svg',"w").write(K.svg(600,900,h))
    open(f"{OUT}/tafel.svg","w").write(tafel(VO,4));open(f"{OUT}/tafel_hinten.svg","w").write(tafel(HN,4))
    if "teile" in sys.argv:open(f"{OUT}/t1.svg","w").write(tafel(VO[:6],3));open(f"{OUT}/t2.svg","w").write(tafel(VO[6:],3))
