"""Profilportraets der Stars: grosse Seitenansicht, Blick nach rechts (oder gespiegelt)."""
import math,random
import karten as K
from karten import P,L,C,R,T,INK,BR,LE,LED
NAHT='stroke-dasharray="7 7"'
def D(d,f,w=9):return L(d,INK,w+7)+L(d,f,w)          # Linie mit Kontur
def E(x,y,a,b,f,g=0,s=1):return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" transform="rotate({g},{x},{y})" {K.S if s else ""}/>'
def dunkel(d,o=.17):return f'<path d="{d}" fill="#000" opacity="{o}"/>'

# st Stirn, br Braue, nh Nasenhoecker, nl Nasenlaenge, nt Nasenspitze (tiefer = +), li Oberlippe, ul Unterlippe, ch Kinn vor, ki Kinn tief, hw Hals
G=dict(st=0,br=0,nh=6,nl=34,nt=0,li=0,ul=0,ch=0,ki=0,hw=128)
def kontur(g):
    st,br,nh,nl,nt,li,ul,ch,ki,hw=[g[x] for x in("st","br","nh","nl","nt","li","ul","ch","ki","hw")]
    return (f'M320,200 C375,200 396,225 {398+st},260 Q{406+br},282 {403+br},297 Q{398+br*.4},308 {391},317 Q{400+nh},334 {394+nl},{368+nt} '
      f'Q{402+nl},{384+nt} {388+nl*.62},{391+nt*.4} L{399},{396} Q{402+li},{404} {411+li},{412} Q{411+li},{420} 400,421 Q{413+ul},{424} {410+ul},{436} Q{401+ul*.4},{444} {399+ul*.3},{451} '
      f'Q{415+ch},{463} {404+ch},{486+ki} Q{388+ch*.6},{508+ki} 350,{503+ki*.8} L336,{526+ki*.8} Q330,580 348,650 H{336-hw} Q{338-hw},520 {214-(hw-128)*.6},430 Q160,215 320,200Z')

def gesicht(f):
    g=dict(G,**f.get("g",{}));s=f["haut"];ki=g["ki"];o=P(kontur(g),s)
    o+=dunkel(f'M250,425 Q270,490 350,{503+ki*.8} L336,{526+ki*.8} Q330,580 348,650 H{336-g["hw"]} Q{338-g["hw"]},520 222,430Z')
    o+=dunkel('M318,372 Q352,392 340,440 Q326,470 292,462 Q310,420 318,372Z',.10)
    # Auge in Seitenansicht
    a=f.get("auge",1.0);bl=f.get("blick",0);h=13*a
    o+=f'<path d="M352,322 Q366,{318-h} 387,{313-h*.35} Q391,320 385,{324+h*.35} Q368,{327+h*.4} 352,322Z" fill="#fff" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
    o+=E(381,318+bl,4.6,min(8,h*.72),INK,0,0)+L(f'M348,323 Q366,{316-h} 390,{311-h*.35}',INK,5)
    if f.get("wimpern"):o+=L(f'M388,{311-h*.35} l10,-7 M380,{310-h*.55} l7,-9',INK,3.5)
    bw,bd,bf=f.get("braue",(0,10,"#3a2618"))
    o+=L(f'M340,{297-bw*.4} Q366,{284-bw*.2} {397+g["br"]*.6},{294+bw}',INK,bd+5)+L(f'M340,{297-bw*.4} Q366,{284-bw*.2} {397+g["br"]*.6},{294+bw}',bf,bd)
    nl=g["nl"];nt=g["nt"]
    o+=L(f'M{388+nl*.12},{384+nt*.4} q-13,-4 -9,-19 q4,-9 13,-9',INK,3)+L(f'M{398+nl*.2},{388+nt*.3} q5,-5 11,-2',INK,4)
    m=f.get("mund",0);o+=L(f'M{402+g["li"]*.4},421 Q388,{422+m*.3} 372,{421+m}',INK,4)
    for z in f.get("falten",()):
        o+={"stirn":L('M360,246 q18,-6 34,2 M356,262 q20,-6 38,2',INK,2.4,'opacity=".6"'),
            "auge":L('M344,316 l-15,-7 M343,324 l-17,1 M345,331 l-14,8',INK,2.4,'opacity=".65"'),
            "wange":L('M376,384 Q364,402 366,432',INK,2.8,'opacity=".65"'),
            "sack":L('M356,336 Q370,344 384,335',INK,2.6,'opacity=".6"'),
            "narbe":L('M352,340 L338,392 M341,352 l14,5 M337,367 l14,5 M334,381 l13,5',"#8d4a3c",3.5),
            "wangenrot":E(338,374,20,12,"#c4584a",0,0).replace("/>",' opacity=".35"/>')}[z]
    if f.get("stoppel"):
        r=random.Random(7);pts=[(r.uniform(270,398),r.uniform(405,496)) for _ in range(150)]
        o+=''.join(f'<path d="M{x:.0f},{y:.0f} l1,5" stroke="{INK}" stroke-width="2" opacity=".45"/>' for x,y in pts if y>520-x*.28 and y<455+x*.1 and not(x>366 and 396<y<446))
    return o
def ohr(f):
    s=f["haut"];v=f["volk"]
    if v=="elf":return P('M286,352 Q272,378 256,364 Q222,322 120,268 Q210,262 270,300 Q292,318 286,352Z',s)+L('M268,346 Q242,312 178,284',INK,3)
    if v=="ork":return P('M288,356 Q270,384 252,364 Q236,334 186,300 Q240,292 274,306 Q296,322 288,356Z',s)+L('M268,348 Q254,326 224,310',INK,3)
    return P('M288,344 Q284,382 262,378 Q246,370 246,340 Q246,304 270,304 Q292,308 288,344Z',s)+L('M276,322 Q258,318 260,342 Q272,342 268,362',INK,3)

def bart(a,f):
    h=lambda d:P(d,f)
    if a=="kaiser":return h('M416,398 Q392,388 372,404 Q346,424 330,408 Q318,392 326,364 Q298,392 312,424 Q332,446 372,432 Q402,424 418,412Z')+L('M400,404 Q372,412 350,422',INK,2,'opacity=".5"')
    if a=="walross":return h('M418,396 Q384,384 352,410 Q330,430 326,468 L342,456 L346,480 L360,460 L370,482 L382,458 L396,474 L402,448 L416,452 Q426,424 418,396Z')+L('M402,408 Q376,418 358,446 M408,418 Q394,428 388,448',INK,2.2,'opacity=".5"')
    if a=="zwirbel":return D('M386,414 C370,450 326,462 316,430 C310,402 340,390 350,408 C356,422 342,432 334,421',f,10)+h('M420,398 Q388,384 360,408 Q344,424 336,432 Q372,442 402,430 Q420,420 420,398Z')
    if a=="menjou":return h('M414,400 Q388,398 360,414 Q386,412 414,408Z').replace('stroke-width="4"','stroke-width="2.5"')
    if a=="buerste":return h('M416,396 L392,396 L364,420 L404,420 L418,412Z')+L('M406,402 l-4,14 M394,402 l-7,15 M384,406 l-7,12',INK,2,'opacity=".5"')
    if a=="versengt":return h('M416,398 Q394,390 378,402 L372,394 L368,408 L358,402 L360,416 L348,414 L356,426 L368,422 L374,432 L384,422 Q404,424 418,412Z')
    if a=="zwirbelchen":return h('M416,399 Q394,392 376,408 Q360,422 350,412 Q342,402 350,392 Q332,398 338,416 Q350,434 376,424 Q402,418 418,410Z')
    return ""
def helm(c=LE,loch=1,bg=1,riemen=1,naht=0,f=None):
    o=P('M405,264 Q412,152 298,134 Q160,136 164,300 Q166,372 204,394 L230,404 L242,456 Q276,480 304,446 L322,336 Q332,290 405,264Z',c)
    o+=L('M298,136 Q306,210 326,300 M190,190 Q262,196 400,226 M178,350 Q230,340 236,400',INK,3,'opacity=".55"')+L('M204,232 Q226,172 290,160',"#fff",9,'opacity=".28"')
    if naht:o+=P('M282,134 L316,136 Q326,210 340,288 L312,304 Q296,214 282,134Z',"#74492b")+L('M292,144 Q304,214 320,290 M308,144 Q318,210 332,284',"#e6cfa4",2.5,NAHT)+P('M212,214 l40,-10 l10,36 l-42,10Z',"#a87a4f")+L('M218,218 l30,-7 l7,26 l-31,7Z',"#e6cfa4",2,NAHT)
    if loch:
        if f["volk"]=="mensch" or f["volk"]=="zwerg":o+=f'<clipPath id="oh{f["id"]}"><circle cx="267" cy="344" r="27"/></clipPath>'+C(267,344,28,"#2a1a12")+f'<g clip-path="url(#oh{f["id"]})">{ohr(f)}</g>'+f'<circle cx="267" cy="344" r="28" fill="none" stroke="{INK}" stroke-width="4"/>'
        else:o+=ohr(f)
    if riemen:o+=D(f'M284,452 Q318,{506+f.get("g",{}).get("ki",0)} 372,{505+f.get("g",{}).get("ki",0)}',"#74492b",8)
    o+=K.riv([(216,372),(312,322),(256,440)])
    return o
def buegel(f):
    n=394+dict(G,**f.get("g",{}))["nl"]+30
    return D(f'M304,366 Q360,352 {n-14},352 Q{n+4},352 {n+4},366',BR,9)+K.riv([(306,366)])

# ---------- Rumpf ----------
def rumpf(f,t,i):
    hw=dict(G,**f.get("g",{}))["hw"];x0=336-hw;b=f'M{x0+6},596 Q{x0-90},620 {x0-122},706 L{x0-150},900 H560 Q530,690 470,650 Q420,618 346,600Z'
    o=P(b,t["haupt"])+f'<clipPath id="ru{f["id"]}"><path d="{b}"/></clipPath><g clip-path="url(#ru{f["id"]})">'
    o+=''.join(L(f'M{x},590 L{x*1.12-40:.0f},900',INK,1.8,'opacity=".25"') for x in range(60,560,26))
    if i=="falken":o+=P('M392,590 L300,900 H360 L440,610Z',"#f3f1ea")
    if i=="rammer":r=random.Random(3);o+=''.join(C(r.randint(100,520),r.randint(620,790),r.randint(5,16),INK,0).replace("/>",' opacity=".25"/>') for _ in range(26))+P('M390,600 L380,900 H480 L452,640Z',LED)
    if i=="sturm":o+=P('M384,590 L394,900 H434 L424,610Z',LE)
    if i=="mauer":o+=''.join(f'<path d="M0,{y} H600 v24 H0Z" fill="#7a4a3a"/>' for y in(622,676,730,784,838))
    if i=="jaeger":o+=P('M360,596 L560,890 H620 L404,604Z',LED)+''.join(C(404+j*30,640+j*42,14,"#e8c25a")+R(400+j*30,636+j*42,8,8,INK,0) for j in range(6))
    if i=="gold":o+='<path d="M400,690 q20,-30 48,-10 q36,-6 26,26 q10,30 -24,28 q-30,20 -46,-8 q-24,-10 -4,-36Z" fill="#c6e03a"/><path d="M352,740 q14,-20 32,-6 q24,0 14,20 q-4,20 -26,14 q-24,-4 -20,-28Z" fill="#e0632a"/>'
    if i=="amt":o+=''.join(L(f'M0,{y} H600',"#7d97b8",2.2,'opacity=".7"') for y in range(620,900,20))+L('M436,590 V900',"#c0564a",3)
    o+='</g>'
    # Kragen
    kr={"schatten":"#26252f","amt":"#fbf5e2","falken":"#f3f1ea"}.get(i,t["zweit"] if i in("rammer","gold") else LE if i=="jaeger" else t["haupt"])
    if i not in("schatten","sturm"):o+=P(f'M{x0-8},584 Q270,628 350,592 L358,622 Q270,664 {x0-14},616Z',kr)
    # Schulterplatte
    pl=t.get("platte","#7d8286");c=x0+62
    o+=P(f'M{c-128},716 Q{c-132},640 {c-30},616 Q{c+100},612 {c+138},700 Q{c+20},664 {c-128},716Z',pl)+P(f'M{c-138},772 Q{c-140},716 {c-122},706 Q{c+20},656 {c+142},694 Q{c+158},730 {c+154},762 Q{c+20},716 {c-138},772Z',pl)+P(f'M{c-140},900 Q{c-148},776 {c-136},762 Q{c+20},712 {c+156},754 Q{c+166},790 {c+160},900 H{c-140}Z',pl)
    o+=L(f'M{c-104},668 Q{c-70},636 {c+10},630 M{c-116},736 Q{c-20},694 {c+100},698',"#fff",6,'opacity=".32"')+K.riv([(c-110,700),(c-20,672),(c+100,684),(c-120,756),(c+10,718),(c+130,744)])
    if t["nr"]:o+="@NR@"
    if i=="amt":o+=P('M356,606 l54,-20 v52Z M356,606 l-38,-16 v42Z',"#8f2f25")+C(356,608,11,"#8f2f25")
    if i=="falken":o+=D(f'M{c+134},690 Q{c+190},760 {c+230},700',BR,6)
    return o
def schal():return P('M206,574 Q280,622 356,582 L366,622 Q282,668 196,618Z',"#f2cf63")+P('M206,590 C150,560 120,640 -20,590 L-10,646 C110,690 150,620 214,634Z',"#f2cf63")+L('M20,602 l-2,44 M40,604 l0,44',INK,3)
def hoch():return P('M196,650 Q176,520 214,452 L300,520 L372,470 Q386,560 372,650Z',"#26252f")+L('M214,470 Q240,580 230,650',"#4a4959",3)

# ---------- Haare und Kopfbedeckung ----------
def haar_flecht(c,blatt=0):
    o=P('M398,254 Q404,150 296,138 Q170,144 172,300 Q176,366 214,398 Q236,380 240,340 Q256,296 330,288 Q350,240 398,254Z',c)
    o+=L('M388,236 Q330,196 236,250 M376,214 Q290,176 204,250 M196,330 Q206,292 250,284',INK,3,'opacity=".5"')
    for i in range(8):o+=E(206-i*5+math.sin(i)*3,404+i*29,23-i*1.3,19,c,18)
    o+=R(154,626,32,15,BR,1,3)
    if blatt:o+=P('M262,250 q-28,-44 8,-62 q42,12 22,60 q-14,14 -30,2Z',"#6d9a4c")+L('M268,250 q6,-26 2,-50',INK,2.5)
    return o
def dutt(c):
    return C(170,196,52,c)+L('M140,176 q30,-20 60,6 M134,204 q34,-14 70,6',INK,3,'opacity=".5"')+P('M400,250 Q396,152 296,140 Q178,146 176,290 Q180,350 218,384 Q238,340 244,316 Q300,292 336,300 Q340,250 400,250Z',c)+L('M390,230 Q300,180 200,214 M376,206 Q290,160 208,192 M200,330 Q200,270 250,240',INK,3,'opacity=".5"')+P('M334,296 q4,40 -8,66 q-14,-30 -10,-60Z',c)
def geschoren(c):return P('M399,256 Q400,160 300,144 Q172,148 176,300 Q180,362 214,400 L330,300Z','@HAUT@').replace('stroke-width="4"','stroke-width="0"')+f'<path d="M399,250 Q398,160 300,146 Q178,150 180,300 Q184,362 216,398 Q244,360 246,320 Q290,300 326,300 Q344,254 399,250Z" fill="{c}" opacity=".38"/>'+L('M399,250 Q400,160 300,144 Q172,148 176,300 Q180,362 214,400',INK,4)
def zottel(c):return P('M404,252 L412,214 L386,222 L398,176 L360,190 L356,140 L318,166 L296,116 L270,164 L228,130 L226,180 L176,170 L194,216 L146,226 L176,262 L140,300 L178,316 L156,360 L202,364 L200,410 L236,388 L250,330 Q300,300 330,298 Q346,256 404,252Z',c)+L('M372,226 L340,206 M300,190 L280,214 M236,214 L250,244 M200,280 L230,288',INK,3,'opacity=".5"')
def versengtes(c):return P('M402,250 L396,206 L372,200 L366,164 L336,166 L316,132 L288,150 L250,124 L238,158 L196,160 L200,200 L168,226 L186,262 L164,306 L190,330 L188,382 L226,392 L246,330 Q300,300 330,298 Q346,254 402,250Z',c)+''.join(L(f'M{x},{y} q-6,-14 4,-26 q10,-12 0,-26',"#9a9a92",4,'opacity=".75"') for x,y in[(320,120),(254,112),(368,152)])
def kranz(c):return P('M399,262 Q396,152 296,144 Q176,148 178,300 L230,390 L330,300Z','@HAUT@').replace('stroke-width="4"','stroke-width="0"')+P('M222,398 Q176,372 178,300 Q182,268 200,252 Q210,300 246,312 Q244,370 222,398Z',c)+L('M396,250 Q392,152 296,144 Q200,146 190,256',INK,4)+L('M230,190 Q256,164 300,162',"#fff",9,'opacity=".35"')
def schirm():return P('M190,282 Q290,226 400,238 L402,262 Q290,256 194,308Z',INK)+P('M396,236 L494,262 Q478,280 398,270Z',"#3f7d5a","fill-opacity=\".9\"")
def nickel():return f'<ellipse cx="380" cy="320" rx="15" ry="27" fill="#fff" fill-opacity=".28" stroke="{INK}" stroke-width="9"/><ellipse cx="380" cy="320" rx="15" ry="27" fill="none" stroke="{BR}" stroke-width="4"/>'+D('M368,314 L274,318',BR,3)
def brille(gl,y=0):return D(f'M172,{262+y} Q290,{208+y} 384,{222+y}',LED,12)+P(f'M356,{196+y} L412,{190+y} Q424,{220+y} 414,{250+y} L360,{250+y} Q348,{222+y} 356,{196+y}Z',BR)+E(412,220+y,9,28,gl,-4)
def horn():
    d='M262,232 C180,120 60,150 74,262 C84,340 178,340 172,274 C168,238 128,246 136,276'
    return L(d,INK,50)+L(d,"#8a8f92",40)+L(d,INK,40,'stroke-dasharray="4 26" style="stroke-linecap:butt" opacity=".55"')+L('M236,200 C170,130 82,166 88,254',"#fff",5,'opacity=".3"')
def hutschatten():return P('M396,250 Q398,146 296,138 Q184,142 186,262Z',"#26252f")+P('M112,300 Q200,236 300,244 Q420,236 486,282 Q500,300 470,300 Q400,272 300,284 Q200,284 130,322 Q104,322 112,300Z',"#1b1a22")+D('M190,254 Q290,222 398,244',"#4a4959",8)
def feder():return P('M250,196 Q190,120 96,40 Q60,20 74,66 Q120,160 232,220Z',"#f3ead2")+L('M240,206 Q160,130 86,48 M170,138 l-40,-2 M200,166 l-44,2 M140,106 l-32,-6',INK,3)
def pickel():return P('M284,138 L292,112 H316 L324,138Z',BR)+C(304,88,26,BR)+L('M292,80 q6,-10 16,-10',"#fff",5,'opacity=".6"')+P('M396,238 L330,222 L340,186 L356,206 L366,172 L380,204 L398,190Z',BR)
def vogel():  # Der Vogel, der auf Rossi nistet
    return P('M84,146 Q130,176 178,146 L170,128 Q130,146 92,128Z',"#8a6a3a")+L('M88,140 l84,4 M96,150 l70,-14 M100,136 l66,16',"#5a4220",3)+P('M104,130 Q96,92 132,86 Q142,68 160,78 L178,84 L160,92 Q162,122 144,132Z',"#7a8fa6")+C(150,84,3,INK,0)+P('M110,114 Q126,96 140,112 Q128,124 110,114Z',"#5a6d84")

# ---------- Hintergruende mit Geschichte ----------
def balkon():return R(388,150,150,16,"#e8d9a0",0)+R(420,64,86,88,"#f5cf6b",0,6)+L('M463,64 V152 M420,106 H506',"#6b5a30",4)+''.join(R(394+i*20,166,6,40,"#e8d9a0",0) for i in range(8))+R(388,204,150,8,"#e8d9a0",0)
def nest():return D('M600,170 Q500,150 430,190 Q400,206 380,196',"#5c6266",12)+D('M500,156 Q480,110 440,92',"#5c6266",8)+''.join(P(f'M{x},{y} q-20,-20 -2,-44 q26,16 2,44Z',"#5f8a55") for x,y in[(440,92),(478,130),(540,160),(560,140)])+P('M428,178 Q466,214 506,170 L500,152 Q466,174 434,160Z',"#9a7440")+L('M432,170 L500,162 M440,184 L498,160',"#5a4220",3)+E(456,158,9,12,"#cfe3e6")+E(476,156,9,12,"#cfe3e6")
def mutter():return ''.join(C(x,y,r,"#c9a08c",0).replace("/>",' opacity=".33"/>') for x,y,r in[(470,250,90),(530,190,80),(420,180,60),(540,330,80),(450,360,70)])+'<g transform="translate(486,250) scale(1.15)" opacity=".85"><circle cx="0" cy="-74" r="17" fill="#2c1512"/><path d="M-16,-54 Q0,-62 16,-54 L26,-6 L14,4 L30,56 L16,60 L0,14 L-22,58 L-36,52 L-12,0 L-14,-20 L-34,2 L-42,-6 L-20,-44Z" fill="#2c1512"/><path d="M12,-20 h30 v22 h-30Z" fill="#8b4a22"/><path d="M-12,-52 L20,-20" stroke="#8b4a22" stroke-width="5"/></g>'
def ballhinten():return f'<g transform="translate(136,110)">{K.ei(0,0,24,.95)}</g>'+''.join(L(f'M{52+i*2},{84+i*18} l28,12',"#fff",5,'opacity=".8"') for i in range(2))
def windpost():return P('M470,420 V330 h70 v90Z',"#5a4038")+P('M462,330 h86 v-18 h-86Z',"#6f5046")+f'<g transform="translate(494,236) rotate(16)">'+P('M-44,-28 H44 V28 H-44Z',"#fbf5e2")+L('M-44,-28 L0,8 L44,-28',INK,3)+C(0,6,8,"#9e2b20")+'</g>'+''.join(L(f'M{420-i*8},{120+i*34} q40,-18 78,0 t80,0',"#fff",5,'opacity=".7"') for i in range(3))
def zelle():return R(430,90,120,130,"#2d3134",1)+R(438,98,104,114,"#9fb9c9",0)+''.join(D(f'M{456+i*24},92 V218',"#4d5154",7) for i in range(4))+f'<g transform="translate(494,310) rotate(5)">'+P('M-46,-56 H46 V60 H-46Z',"#f7efd8")+T(0,-26,"GNADE",20,INK)+L('M-30,-8 H30 M-30,8 H30 M-30,24 H4',INK,2.5)+C(24,42,14,"#9e2b20")+C(0,-54,5,"#8a8f92")+'</g>'
def rohrdruck():return D('M480,40 V780',"#4d5154",44)+L('M466,40 V780',"#8b9094",6)+R(446,400,68,24,"#33373a",1,4)+C(480,250,58,BR)+C(480,250,47,"#fbf5e2")+L('M506,276 A37,37 0 0 0 512,232',"#b23c1c",9)+''.join(L(f'M{480+42*math.cos(math.radians(a)):.0f},{250+42*math.sin(math.radians(a)):.0f} L{480+33*math.cos(math.radians(a)):.0f},{250+33*math.sin(math.radians(a)):.0f}',INK,3) for a in range(-225,50,27))+L('M480,250 L510,264',INK,6)+C(480,250,7,INK,0)+''.join(L(f'M{516+i*10},{430+i*4} q16,-10 10,-26',"#e8ecec",6,'opacity=".7"') for i in range(3))
def schulden():return f'<g transform="translate(486,196) rotate(4)">'+P('M-70,-100 H70 V112 H-70Z',"#f7efd8")+T(0,-68,"OFFEN",26,"#9e2b20")+''.join(T(0,-34+i*28,z,18,INK,x2="") for i,z in enumerate(["Brandt  3,17","Ito  0,02","Rossi  11,40","Zink  240,00"]))+L('M-54,82 H54',INK,2.5)+C(44,92,12,"#9e2b20")+'</g>'
def schluesselbrett():
    o=P('M420,110 H560 V138 H420Z',"#4a2c14")+P('M420,250 H560 V278 H420Z',"#4a2c14")
    for i,(x,y) in enumerate([(438,130),(462,130),(486,130),(510,130),(534,130),(438,270),(462,270),(486,270),(510,270),(534,270)]):o+=f'<g transform="translate({x},{y})"><circle cy="12" r="9" fill="none" stroke="{INK}" stroke-width="8"/><path d="M0,20 V72 M0,64 h10 M0,54 h8" stroke="{INK}" stroke-width="9"/><circle cy="12" r="9" fill="none" stroke="#e8c25a" stroke-width="4"/><path d="M0,20 V72 M0,64 h10 M0,54 h8" stroke="#e8c25a" stroke-width="4"/></g>'
    return o
def familie():
    o=f'<g transform="translate(484,200) rotate(-3)">'+R(-76,-90,152,180,BR,1,4)+R(-62,-76,124,152,"#e9ddbd",1)
    for x,y,s,c in[(-30,30,1.0,"#5b4a3a"),(28,28,1.05,"#6d4a3f"),(-2,52,.6,"#3f4d5c"),(46,56,.5,"#5b6a4a")]:o+=f'<g transform="translate({x},{y}) scale({s})"><circle cy="-44" r="17" fill="#d9a67e" stroke="{INK}" stroke-width="3"/><path d="M-24,28 Q-24,-22 0,-24 Q24,-22 24,28Z" fill="{c}" stroke="{INK}" stroke-width="3"/></g>'
    return o+'</g>'
def gerede():return P('M418,56 H534 Q556,56 556,78 V176 Q556,198 534,198 H476 L440,252 L444,198 H418 Q396,198 396,176 V78 Q396,56 418,56Z',"#fbf5e2")+T(476,98,"Und das Dach,",18,INK)+T(476,132,"immer noch",18,INK)+T(476,166,"undicht?",18,INK)
def kolben():return ''.join(f'<g transform="translate({x},{y}) scale({s})">'+P('M-14,-70 H14 V-20 L48,50 Q50,64 36,64 H-36 Q-50,64 -48,50 L-14,-20Z',"#e9f3ea",'fill-opacity=".85"')+f'<path d="M-24,16 H24 L42,52 Q42,58 34,58 H-34 Q-42,58 -42,52Z" fill="{c}"/>'+T(0,46,n,24,INK)+'</g>' for x,y,s,c,n in[(462,140,.8,"#c6e03a","7"),(530,170,.8,"#e0632a","8"),(496,300,1.05,"#c6e03a","9")])
def erinnerung():return C(446,268,8,"#f3ead2")+C(462,240,13,"#f3ead2")+P('M424,196 Q396,180 416,150 Q410,108 452,104 Q478,70 520,92 Q566,88 566,130 Q590,160 562,186 Q550,220 508,208 Q470,226 424,196Z',"#fbf5e2")+C(466,140,17,"#f2cf63")+''.join(L(f'M{466+23*math.cos(a):.0f},{140+23*math.sin(a):.0f} L{466+31*math.cos(a):.0f},{140+31*math.sin(a):.0f}',"#d9a21b",4) for a in[i*math.pi/4 for i in range(8)])+K.ei(526,134,-24,.42)+T(496,192,". . .",26,"#a79c86")
def geheim():return f'<g transform="translate(488,190) rotate(6)">'+P('M-68,-48 H68 V48 H-68Z',"#fbf5e2")+L('M-68,-48 L0,10 L68,-48',INK,4)+P('M-22,-6 q6,-14 22,-12 q18,-4 22,12 q8,12 -4,24 q-14,12 -30,6 q-20,-8 -10,-30Z',"#9e2b20")+P('M-11,14 L-14,-3 L-5,5 L0,-6 L5,5 L14,-3 L11,14Z',BR).replace('stroke-width="4"','stroke-width="2"')+'</g>'
def winter():
    r=random.Random(2);o=P('M400,40 H572 V430 H400Z',"#31465e")+R(400,40,172,16,"#3e2e19",0)+R(396,40,12,390,"#3e2e19",0)
    for x,y,s in[(470,330,1.15),(524,336,1.05),(500,372,.62),(446,380,.5)]:o+=f'<g transform="translate({x},{y}) scale({s})"><circle cy="-66" r="17" fill="#1c2836"/><path d="M-30,60 Q-30,-40 0,-46 Q30,-40 30,60Z" fill="#1c2836"/></g>'
    return o+''.join(C(r.randint(412,566),r.randint(62,424),r.randint(3,6),"#fff",0) for _ in range(40))
def bewegung(f):return ''.join(f'<path d="{kontur(dict(G,**f["g"]))}" fill="none" stroke="#eaff6a" stroke-width="5" opacity="{o}" transform="translate({x},0)"/>' for x,o in[(-96,.25),(-64,.4),(-34,.6)])

# ---------- Die 16 ----------
F=dict(
 brandt=dict(volk="mensch",haut="#d9a67e",g=dict(nh=14,nl=36,nt=2,ch=8,st=2),auge=.8,braue=(2,9,"#4b2f1c"),mund=3,falten=("auge","sack","stirn"),bart=("kaiser","#5a3a22"),helm="#23232b",auf=pickel,bueg=1,hg=balkon),
 lindner=dict(volk="elf",haut="#e6cfb4",g=dict(nh=0,nl=28,nt=-6,ch=2,ki=-4,hw=112,li=3,ul=3),auge=1.05,blick=2,braue=(-5,6,"#a9853c"),mund=-4,wimpern=1,falten=("wangenrot",),haar=lambda:haar_flecht("#d9b56a",1),hg=nest),
 okafor=dict(volk="mensch",haut="#6f4630",g=dict(nh=0,nl=26,nt=4,li=8,ul=9,ch=2,hw=138),auge=.95,braue=(5,10,"#1a100c"),mund=4,falten=("sack",),bart=("buerste","#1f1613"),helm=LE,bueg=1,hg=mutter),
 rossi=dict(volk="ork",haut="#a39a90",g=dict(st=6,br=16,nh=-8,nl=24,nt=2,li=2,ul=20,ch=20,ki=16,hw=190),auge=.7,blick=-1,braue=(2,15,"#3b3431"),mund=0,hauer=1,falten=("wange",),bart=("walross","#3b3431"),helm=LE,auf=lambda:horn()+vogel(),bueg=0,hg=None),
 sommer=dict(volk="elf",haut="#ecd6bb",g=dict(nh=-6,nl=32,nt=-14,ch=-2,ki=-6,hw=106,li=2),auge=1.25,blick=-5,braue=(-9,6,"#c9973f"),mund=-6,bart=("menjou","#c9973f"),falten=("wangenrot",),helm=LE,auf=lambda:brille("#bfe6f7"),bueg=1,vorn=schal,hg=ballhinten),
 ito=dict(volk="mensch",haut="#dcb088",g=dict(nh=0,nl=26,nt=-2,ch=0,hw=118),auge=.55,braue=(4,8,"#1a1210"),mund=-2,falten=("auge",),bart=("zwirbelchen","#241a16"),haar=lambda:geschoren("#1a1210")+brille("#bfe6f7",-8),vorn=schal,spiegel=0,hg=windpost),
 keller=dict(volk="mensch",haut="#cf9a74",g=dict(nh=20,nl=34,nt=4,ch=12,ki=6,hw=158,br=4),auge=.75,blick=0,braue=(4,12,"#4a382b"),mund=2,stoppel=1,falten=("narbe","sack","stirn"),bart=("walross","#5b4636"),haar=lambda:geschoren("#3a2a20"),hg=zelle),
 klamm=dict(volk="zwerg",haut="#c98f6c",g=dict(nh=8,nl=48,nt=10,ch=4,ki=2,hw=168,br=6),auge=.45,blick=2,braue=(-1,12,"#a3481f"),mund=-3,falten=("auge","wangenrot"),bart=("zwirbel","#b5532a"),helm="#8a5f3d",naht=1,zopf="#b5532a",dy=66,hg=rohrdruck),
 diallo=dict(volk="ork",haut="#968c84",g=dict(st=4,br=10,nh=2,nl=28,nt=0,ul=14,ch=16,ki=8,hw=168),auge=.8,braue=(8,12,"#26201d"),mund=-4,hauer=1,falten=("wange","stirn"),bart=("kaiser","#26201d"),helm=LED,auf=feder,bueg=1,hg=schulden),
 yilmaz=dict(volk="mensch",haut="#c08a5e",g=dict(nh=12,nl=34,nt=0,li=4,ul=5,ch=4,hw=126),auge=1.0,braue=(6,9,"#1d120d"),mund=3,wimpern=1,falten=("sack",),haar=lambda:dutt("#2a1a14"),hg=schluesselbrett),
 lang=dict(volk="elf",haut="#d8c3aa",g=dict(nh=4,nl=40,nt=-2,ch=6,hw=112),auge=.6,braue=(3,7,"#8f8a80"),mund=0,falten=("auge",),haar=lambda:P('M396,262 Q300,250 214,300 Q196,360 214,410 Q242,370 246,322 Q300,296 334,296Z',"#b9b4a8"),auf=hutschatten,vorn=hoch,hg=familie),
 mbeki=dict(volk="mensch",haut="#5f3c2a",g=dict(nh=0,nl=28,nt=2,li=8,ul=10,ch=2,hw=130),auge=1.2,braue=(-8,8,"#17100d"),mund=-9,offen=1,falten=("auge",),bart=("menjou","#17100d"),haar=lambda:geschoren("#17100d"),auf=hutschatten,hg=gerede),
 petit=dict(volk="mensch",haut="#dcae88",g=dict(nh=4,nl=30,nt=-6,ch=-6,ki=-4,hw=108),auge=1.4,blick=0,braue=(-10,7,"#7a3d1c"),mund=5,falten=("sack",),bart=("versengt","#7a3d1c"),haar=lambda:versengtes("#7a3d1c")+brille("#c6e03a",0),hinter=bewegung,hg=kolben),
 jansen=dict(volk="ork",haut="#aba195",g=dict(st=0,br=6,nh=-6,nl=24,nt=-6,ul=12,ch=8,ki=4,hw=146),auge=1.15,blick=-4,braue=(-9,11,"#5a3a24"),mund=-7,hauer=1,bart=("walross","#5a3a24"),haar=lambda:zottel("#5a3a24"),hg=erinnerung),
 kraus=dict(volk="ork",haut="#9a9188",g=dict(st=4,br=10,nh=6,nl=32,nt=4,ul=12,ch=14,ki=12,hw=182),auge=.7,blick=1,braue=(-3,12,"#a8a196"),mund=2,hauer=1,falten=("auge","wange","sack","stirn"),bart=("buerste","#8d867a"),haar=lambda:kranz("#a8a196")+schirm(),brille=1,hg=geheim),
 berger=dict(volk="mensch",haut="#dba581",g=dict(nh=2,nl=38,nt=6,ch=0,ki=12,hw=176),auge=.85,blick=1,braue=(-6,11,"#6b4a2c"),mund=-5,falten=("auge","wangenrot","wange"),bart=("walross","#6b4a2c"),helm=LE,auf=schirm,bueg=0,hg=winter),
)
HALS=78  # so weit rueckt der Rumpf an den Kopf heran
def bueste(s,t):
    f=dict(F[s["id"]],id=s["id"]);o=""
    dy=f.get("dy",0);v=f["volk"];gr={"ork":1.02,"zwerg":1.0,"elf":.98}.get(v,1.0)
    o+=f'<g transform="translate({(1-gr)*300-28:.0f},{(1-gr)*780+dy:.0f}) scale({gr})">'
    if f.get("hinter"):o+=f["hinter"](f)
    if s["t"]=="schatten":o+=P('M196,640 Q170,530 200,450 L236,470 L250,640Z',"#1b1a22")
    o+=gesicht(f)
    if f.get("offen"):o+=P('M409,414 Q392,414 378,408 Q384,440 409,438Z',"#5a1f1c")+'<path d="M406,417 Q394,418 384,414 L387,421 Q396,424 406,423Z" fill="#fff"/>'
    if f.get("bart"):o+=bart(*f["bart"])
    if f.get("hauer"):
        u=dict(G,**f["g"])["ul"]*.55;o+=P(f'M{388+u},440 Q{394+u},404 {410+u},372 Q{421+u},406 {410+u},440Z',"#f3ead2")
    kopf=""
    if f.get("haar"):kopf+=f["haar"]().replace("@HAUT@",f["haut"])+ohr(f)
    if f.get("helm"):kopf+=helm(f["helm"],naht=f.get("naht",0),f=f)
    if f.get("zopf"):kopf+=''.join(E(226-i*3,476+i*27,21-i,17,f["zopf"],16) for i in range(6))+R(196,630,30,14,BR,1,3)
    o+=kopf+(nickel() if f.get("brille") else "")+(f["auf"]() if f.get("auf") else "")
    if f.get("bueg"):o+=buegel(f)
    ru=rumpf(f,t,s["t"]);c=336-dict(G,**f["g"])["hw"]+62
    nr=T(c+10,792-(46 if dy else 0),t["nr"] or "",62,t["nrfarbe"] if t["nr"] else INK,x2=f'font-weight="700" stroke="{INK}" stroke-width="8" paint-order="stroke" stroke-linejoin="round"')
    o+=f'<g transform="translate(0,-{HALS})">'+ru.replace("@NR@",nr)+(f["vorn"]() if f.get("vorn") else "")+'</g>'
    return o+'</g>',(f["hg"]() if f.get("hg") else "")
