"""Dokumente zum Endspiel: Plakat, Extrablatt, Einladung mit Antwort. Aufruf: python3 endspiel.py zielordner"""
import sys,os,math,random
import karten as K, stars as S, papiere as D, varn as V, feldpruefer as FPR, landkarte as LKT
import portraet
from portraet import *
from bewohner import an
from stiche import l as sl,p as sp_,schr,k as sk
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
tx,ab=D.tx,D.absatz;TI="#4a3524"
# ---------- Plakat ----------
def leut(x,y,f,s=1,haut="#d9a67e",arm=0,hut=None,hf=None):
    o=f'<g transform="translate({x:.0f},{y:.0f}) scale({s})">'+X('-13,0 -8,-26 8,-26 13,0',f,r=4,w=3)+(L('M-7,-22 L-18,-36 M7,-22 L18,-36',4) if arm else "")+C(0,-34,8.5,haut,1).replace('stroke-width="7"','stroke-width="3"')
    if hut=="z":o+=X('-9,-38 -7,-54 7,-54 9,-38',hf,r=2,w=2.8)+L('M-12,-38 H12',4)
    if hut=="s":o+=X('-9,-37 0,-56 9,-37',hf,r=1,w=2.8)
    if hut=="k":o+=X('-10,-37 -7,-46 7,-46 12,-37',hf,r=3,w=2.8)
    return o+'</g>'
def szene():
    """Feld zwischen den Graeben, 940 x 420: links die Kesselmark, rechts Varn"""
    r=random.Random(120);hk=["#d9a67e","#a39a90","#e6cfb4","#6f4630","#c98f6c"]
    o='<defs><linearGradient id="eh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f675c"/><stop offset=".45" stop-color="#c9bfa4"/><stop offset=".6" stop-color="#bfe0e4"/><stop offset="1" stop-color="#5fb0d8"/></linearGradient><clipPath id="ez"><rect width="940" height="420"/></clipPath><filter id="eq" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter></defs><g clip-path="url(#ez)">'+R(0,0,940,420,"url(#eh)",0)
    o+='<g filter="url(#eq)">'+''.join(C(x,y,q,"#4a443e").replace("/>",' opacity=".55"/>') for x,y,q in((40,40,60),(120,26,54),(210,48,44),(300,30,34),(20,96,40)))+'</g>'
    o+=''.join(X(f'{x},150 {x+4},{y} {x+22},{y} {x+26},150',"#4a3a34",r=1,w=3) for x,y in((20,60),(66,40),(120,72),(176,54),(232,86)))+''.join(V.haus_v(x,150,26,h,f,g,q,c,r) for x,h,f,g,q,c in((690,44,"#f6d2dc",V.TUE,"t",V.GEL),(730,62,"#fbe9b4",V.LIL,"s",V.ROS),(772,50,"#dff0ee",V.ROS,"z",V.TUE),(816,70,"#e9dcf2",V.HIM,"s",V.GEL),(862,52,"#fbdcc0",V.GRUE,"t",V.ORA)))
    o+=F('M0,138 Q240,124 470,136 T940,134 V420 H0Z',"#9c9a63")+F('M470,136 Q700,128 940,134 V420 H470Z',"#8db863",.8)
    # Graeben
    for x0,x1,f in((0,250,"#6b5a42"),(690,940,"#8a7248")):
        for y in(168,):o+=L("M"+" L".join(f"{x0+i*25},{y+(12 if i%2 else 0)}" for i in range(11)),22)+L("M"+" L".join(f"{x0+i*25},{y+(12 if i%2 else 0)}" for i in range(11)),14,f)
    # Feld in Perspektive; Varns Haelfte fuenf Schritt breiter
    P=lambda u,v:(250+440*u+(u-.5)*2*150*v,176+206*v)
    e=lambda u,v:"{:.0f},{:.0f}".format(*P(u,v))
    o+=f'<path d="M{e(0,0)} L{e(.5,0)} L{e(.5,-.06)} L{e(1,-.06)} L{e(1,1.05)} L{e(.5,1.05)} L{e(.5,1)} L{e(0,1)}Z" fill="#79a852" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'+f'<path d="M{e(.5,-.06)} L{e(1,-.06)} L{e(1,1.05)} L{e(.5,1.05)}Z" fill="#8cc45c"/>'
    for i in range(1,10):o+=f'<path d="M{e(i/10,0)} L{e(i/10,1)}" stroke="#f6f3e2" stroke-width="{4.5 if i==5 else 2.4}"/>'
    for u,f in((0,BR),(1,V.ROS)):
        x,y=P(u,.5);o+=L(f'M{x:.0f},{y:.0f} v-30 m-20,0 h40 m-40,0 v-46 m40,46 v-46',9)+L(f'M{x:.0f},{y:.0f} v-30 m-20,0 h40 m-40,0 v-46 m40,46 v-46',4,f)
    # aufgerollter Draht mit Wimpeln
    o+=''.join(L(f'M{x},{y} q9,-14 18,0 t18,0 t18,0',2.6) for x,y in((262,158),(330,152),(560,152),(630,156)))+V.wimpel(470,120,690,140,8,12,.6)
    # Zuschauer
    for i in range(60):
        y=212+r.random()*180;x=r.uniform(6,max(20,P(0,(y-176)/206)[0]-34));o_=leut(x,y,r.choice(["#3a3a44","#5a4a40","#6d6250","#2f3a4c","#7a5a4a"]),.72+y/900,r.choice(hk),r.random()<.25,r.choice(["z","k","k",None]),r.choice(["#23232b","#4a3a30","#5d5a4a"]));l_.append((y,o_))
    for i in range(60):
        y=212+r.random()*180;x=r.uniform(min(920,P(1,(y-176)/206)[0]+34),934);l_.append((y,leut(x,y,r.choice(V.BUNT),.72+y/900,r.choice(hk),r.random()<.6,r.choice(["s","s",None,"k"]),r.choice(V.BUNT+[V.PET]))))
    sp=[(.22,.2,0,0),(.3,.75,0,1),(.36,.4,0,0),(.42,.6,0,1),(.45,.25,0,0),(.46,.85,0,0),(.54,.35,1,0),(.56,.7,1,1),(.6,.2,1,0),(.66,.55,1,1),(.74,.8,1,0),(.8,.3,1,1)]
    for u,v,q,a in sp:x,y=P(u,v);l_.append((y,leut(x,y,V.PET if q else "#1f3a7a",.8+v*.3,r.choice(hk),a,"k",V.SILB if q else LE)))
    for x,y,q in((292,206,1),(652,214,-1)):l_.append((y,LKT.schaf(x,y-12,q,.9)))
    o+=''.join(f for _,f in sorted(l_,key=lambda a:a[0]));l_.clear()
    # Ball mit Siegel und Band, hoch ueber der Mittellinie
    o+=L('M400,250 Q470,60 560,232',3,INK).replace("/>",' stroke-dasharray="3 9"/>')+an(ball(0,0,0,.36)+V.schleife(0,-16,V.ROS,.5)+C(0,8,8,"#a3281c",1).replace('stroke-width="7"','stroke-width="3"'),474,138,-8)
    return o+'</g>'
l_=[]
def plakat():
    w,h=1000,1420;r=random.Random(3)
    o=f'<rect x="24" y="24" width="{w-48}" height="{h-48}" fill="none" stroke="{INK}" stroke-width="7"/>'
    o+=tx(w/2,82,"Auf dem Grenzstreifen, zwischen den Gräben, begegnen sich",22,"zeitk",TI,"m")+tx(w/2,112,"die Kesselmark und die Republik Varn",30,"zeitf",INK,"m")+tx(w/2,212,"Das Grenzspiel",104,"frak","#8f2f25","m")
    # Koepfe: Brandt und Mirabell
    b=portraet.brandt(S.TEAM["falken"]);m_=V.laternentag(None);a,z,c=HI["falken"]
    o+=f'<defs><linearGradient id="ea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d5668"/><stop offset="1" stop-color="#b9b7ae"/></linearGradient><linearGradient id="eb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3a78"/><stop offset="1" stop-color="#f08a6a"/></linearGradient><clipPath id="ec"><path d="M44,244 H540 L460,800 H44Z"/></clipPath><clipPath id="ed"><path d="M540,244 H956 V800 H460Z"/></clipPath></defs>'
    o+=f'<g clip-path="url(#ec)"><g transform="translate(-14,196) scale(.86)">'+R(0,0,660,820,"url(#ea)",0)+strahlen("#fff")+skyline("falken","#39404d")+b[0]+'</g></g>'
    o+=f'<g clip-path="url(#ed)"><g transform="translate(462,196) scale(.86)">'+R(-80,0,700,820,"url(#eb)",0)+strahlen("#fff")+V.tuerme("#f08a6a")+m_[1]+m_[0]+'</g></g>'
    o+=f'<path d="M44,244 H956 V800 H44Z M540,244 L460,800" fill="none" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>'
    o+=an(X('-150,-26 150,-26 150,26 -150,26',"#1f3a7a",r=4,w=5),206,768)+tx(206,777,"BRANDT",27,"titel",WS,"m",sp_=2)+an(X('-166,-26 166,-26 166,26 -166,26',V.PET,r=4,w=5),778,768)+tx(778,777,"LATERNENTAG",25,"titel",WS,"m",sp_=1.5)
    o+=C(500,520,60,"#f3ead2",1)+tx(500,534,"gegen",36,"frak",INK,"m")
    o+=f'<g transform="translate(30,824)">{szene()}</g><rect x="30" y="824" width="940" height="420" fill="none" stroke="{INK}" stroke-width="6"/>'
    # Angaben, zweigeteilt
    o+=L('M500,1258 V1378',2.5)+tx(262,1284,"Fortgesetzte Kurierübung",23,"zeitf",INK,"m")+tx(262,1312,"genehmigt nach Dienstvorschrift 7",18,"zeitk",TI,"m")+tx(738,1284,"Das zwanzigste Siegesfest",23,"zeitf",V.RAND,"m")+tx(738,1312,"mit Musik und Kuchen für beide Seiten",18,"zeitk",TI,"m")
    o+=tx(262,1344,"Waffen am Eingang abgeben.",19,"zeit",INK,"m")+tx(262,1370,"Quittung aufbewahren.",19,"zeit",INK,"m")+tx(738,1344,"Schlechte Nachrichten",19,"zeit",INK,"m")+tx(738,1370,"sind heute untersagt.",19,"zeit",INK,"m")
    o=D.bogen_alt(o,w,h,"#ead9b0",77,verz=1.0,korn=4.3,matt=.15,quer=(1/3,2/3),hoch=(.5,),flecken=60,rand=1)
    return w+70,h+70,D.lege(o,32,30,-.5)
WS="#f3f1ea"
# ---------- Nachtzug, Stich ----------
def nachtzug():
    """Kohlezug bei Nacht am Grenzstreifen, 880 x 330, schwarz auf weiss"""
    W_="#fff";r=random.Random(8);o=f'<rect width="880" height="330" fill="{W_}"/>'
    y=4
    while y<236:o+=sl(f'M0,{y:.1f} H880',2.6-1.7*y/236);y+=5
    o+=sk(742,58,30,W_,2)+f'<circle cx="730" cy="52" r="26" fill="{W_}"/>'+''.join(sk(r.randint(20,860),r.randint(14,120),1.8,W_,.5) for _ in range(26))
    o+=sp_('M0,236 Q200,222 420,234 T880,228 V330 H0Z',W_,2.4)
    # Qualm
    for x,y,q in((566,108,24),(528,86,30),(480,70,36),(420,62,40),(352,56,44),(276,58,42),(200,54,46),(120,60,44),(44,56,48)):o+=sk(x,y,q,W_,2.4)+sl(f'M{x-q*.5:.0f},{y+q*.3:.0f} q{q*.4:.0f},{q*.36:.0f} {q*.9:.0f},0 M{x-q*.2:.0f},{y-q*.4:.0f} q{q*.3:.0f},-{q*.2:.0f} {q*.6:.0f},{q*.1:.0f}',1.4)
    # Gleis
    o+=sl('M0,270 H700 M0,277 H700',3)+''.join(sl(f'M{x},279 l-7,10',5) for x in range(6,700,22))
    # Wagen mit Kohle
    for i in range(4):
        x=-46+i*112;o+=sp_(f'M{x+4},196 L{x+18},178 L{x+34},184 L{x+50},168 L{x+68},180 L{x+84},172 L{x+100},196Z',INK,2)+sl(f'M{x+20},188 l8,-6 M{x+46},182 l8,-6 M{x+74},186 l8,-6',1.6,W_)
        f=f'M{x},196 H{x+104} L{x+98},248 H{x+6}Z';o+=sp_(f,W_,2.6)+schr(f,90,8,1.1,(x,196,x+104,248))+sp_(f'M{x+26},208 H{x+78} V236 H{x+26}Z',W_,2)+''.join(sk(a,258,12,W_,2.6)+sk(a,258,3.5,INK,1) for a in(x+24,x+80))+sl(f'M{x+104},244 h8',5)
        o+=tx(x+52,228,("VARN","EILT","VARN","EILT")[i],17,"typf",INK,"m")
    # Lokomotive
    x=404;kes=f'M{x+66},180 H{x+196} Q{x+210},180 {x+210},210 Q{x+210},236 {x+196},238 H{x+66}Z'
    o+=sp_(f'M{x},158 H{x+66} V246 H{x}Z',W_,3)+schr(f'M{x},158 H{x+66} V246 H{x}Z',0,5,1.2,(x,158,x+66,246))+sp_(f'M{x-8},150 H{x+74} V160 H{x-8}Z',INK,2)+sp_(f'M{x+14},172 H{x+50} V200 H{x+14}Z',W_,2.4)+sk(x+34,190,7,INK,1)+sp_(kes,W_,3)+schr(f'M{x+66},208 H{x+210} V238 H{x+66}Z',0,3.4,1.3,(x+66,208,x+210,238),1)+sl(f'M{x+98},180 V238 M{x+134},180 V238 M{x+168},180 V238',2.4)
    o+=sp_(f'M{x+164},180 L{x+158},132 H{x+194} L{x+188},180Z',INK,2)+sp_(f'M{x+152},122 H{x+200} V134 H{x+152}Z',W_,2.4)+sp_(f'M{x+108},180 Q{x+108},158 {x+122},158 Q{x+136},158 {x+136},180Z',W_,2.4)+sp_(f'M{x+206},246 L{x+242},270 H{x+206}Z',INK,2)+sp_(f'M{x-6},244 H{x+214} V254 H{x-6}Z',INK,1)
    o+=''.join(sk(x+a,258,q,W_,3)+sk(x+a,258,4,INK,1)+''.join(sl(f'M{x+a},258 l{q*.86*math.cos(b):.1f},{q*.86*math.sin(b):.1f}',1.6) for b in[j*math.pi/4 for j in range(8)]) for a,q in((30,18),(84,18),(132,18),(184,12)))+sl(f'M{x+30},264 H{x+134}',4)
    # Lichtkegel bis zum Posten
    o+=f'<path d="M{x+212},196 L880,142 V262 L{x+212},212Z" fill="{W_}" opacity=".86"/>'+sk(x+214,204,10,W_,3)
    # Schilderhaus, Posten mit erhobener Hand, ein Schaf
    o+=sp_('M776,268 V160 L806,134 L836,160 V268Z',W_,3)+schr('M806,134 L836,160 V268 H806Z',0,5,1.3,(806,134,836,268))+sp_('M790,268 V182 H822 V268Z',INK,2)
    o+=sp_('M718,272 L724,224 Q738,214 752,224 L758,272Z',INK,2)+sk(738,204,13,W_,2.4)+sp_('M724,198 L728,180 H750 L754,198Z',INK,2)+sl('M727,212 q11,7 22,0',4)+sl('M726,230 L708,206 L706,186',7)+sk(705,180,5,W_,2)+sl('M752,232 L766,250',7)+sp_('M760,250 h14 v18 h-14Z',W_,2)+sl('M756,262 l-14,6 M778,262 l12,6',1.4)
    o+=''.join(sk(a,b,9,W_,2) for a,b in((650,304),(662,298),(674,304),(662,310)))+sk(686,298,7,INK,1)+sl('M654,314 v9 M670,314 v9',3)
    return o+''.join(sl(f'M{a},{b} l3,-9 l3,9',1.4) for a,b in((r.randint(0,880),r.randint(292,326)) for _ in range(90)))
# ---------- Extrablatt ----------
def extrablatt():
    w,h=960,1330;o=""
    st=lambda y,b=1.8:L(f'M40,{y} H920',b)
    o+=tx(44,46,"Jahr 120 · Nr. 44",15.5,"zeit")+tx(916,46,"unentgeltlich, daher ungenau",15.5,"zeitk",INK,"r")+tx(480,46,"Königsdrucker Anzeiger",22,"frak",INK,"m")+st(58,2)
    o+=tx(480,164,"Extrablatt",124,"frak",INK,"m")+st(188,5)+st(196)
    o+=tx(480,262,"Kohle geliefert",80,"frak",INK,"m")+tx(480,296,"Mit achtundzwanzig Jahren Verspätung · Varn dankt nicht · Truppen sehen nach, warum",20,"zeitk",INK,"m")+st(310)
    o+=f'<svg x="40" y="324" width="880" height="330" viewBox="0 0 880 330">{nachtzug()}</svg><rect x="40" y="324" width="880" height="330" fill="none" stroke="{INK}" stroke-width="4"/>'+tx(480,676,"Der erste von vierzig Zügen, gestern Nacht am Grenzstreifen. Der Posten grüßte. Stich: Anzeiger",15.5,"zeitk",INK,"m")+st(690)
    X3=[(40,276),(342,276),(644,276)];o+=L('M329,700 V1206 M631,700 V1206',1.6)
    o+=D.fluss(40,700,1206,276,[("kopf",["Was geschah"],32),("text","In der Regis|tratur fanden sich am Montag fünf Schreiben aus dem Jahr 92. Varn fragt darin nach seiner be|zahl|ten Kohle, zuletzt recht höf|lich. Die Schrei|ben wurden auf den rich|tigen Stapel gelegt."),("text","Darauf|hin arbei|teten die Auto|maten den Vor|gang ab. Verladen wurde die ge|samte Menge, ein|schließ|lich Zinsen, in einer Nacht."),("text","Ge|fun|den hat die Brie|fe die Be|amtin Anbei. Sie sor|tiert seit acht|zig Jahren An|lagen und sagte, sie hätten unter ihren eige|nen ge|legen. Sie hat um Ver|set|zung ge|be|ten. Sie wurde ab|ge|lehnt."),("linie",),("kopf",["Der Fahrplan"],28),("text","Nach Varn gibt es seit dem Krieg keinen Fahr|plan mehr außer dem Kriegs|fahr|plan. Er wurde an|ge|wandt. Die Züge fuhren daher ver|dun|kelt, ge|pan|zert und mit Musik.")],16)
    o+=D.fluss(342,700,1206,276,[("kopf",["Varn antwortet"],32),("text","Vierzig ge|pan|zerte Züge in einer Nacht haben jen|seits der Grenze Un|ruhe aus|ge|löst. Petrol|far|bene Röcke be|ziehen die alten Gräben. Eine Er|klä|rung liegt nicht vor, dort ist Feier|tag."),("text","Aus einem varni|schen Graben war Blas|musik zu hören. Fach|leute strei|ten, ob es sich um eine Kriegs|list oder um einen Mitt|woch han|delt."),("linie",),("kopf",["Folgen"],28),("text","Bei Trup|pen|be|we|gung an der Grenze gilt der Kriegs|plan vom Februar 100. Er wurde nie auf|ge|hoben. Die Auto|maten fahren fort wie am Vor|tag. Der Vor|tag ist zwan|zig Jahre her."),("text","Der acht|und|fünf|zigste An|griff ist für heute in vier|zehn Tagen an|ge|setzt. Ein Wider|spruch ist beim König ein|zu|rei|chen.")],16)
    o+=D.fluss(644,700,1206,276,[("kopf",["Aufruf"],32),("text","Alle Kuriere der Liga melden sich beim nächsten Schalter. Mit|zu|brin|gen sind Helm, Hand|schuhe und Ver|pfle|gung für un|be|stimmt."),("text","Wer be|reits im letz|ten Krieg ge|dient hat, bringt bitte die|selbe Num|mer mit. Wer ver|spätet ist, bleibt ver|spätet."),("linie",),("kopf",["Berichtigung"],28),("text","Gestern schrie|ben wir, der Krieg sei seit zwan|zig Jahren vor|bei. Richtig muss es heißen: Er wurde nicht be|merkt."),("linie",),("kopf",["Sport"],28),("text","Die Ober|feld|prü|ferin Stich hat um die Heraus|gabe eines alten Regel|buchs ge|beten. Sie las eine Seite, sah lange aus dem Fenster und fragte, ob jemand eine Wiese kenne.")],16)
    o+=st(1218,4)+tx(480,1258,"Bitte bewahren Sie Ruhe. Falls keine vorhanden ist, wird sie zugeteilt.",22,"zeitf",INK,"m")+st(1276,1.6)
    o=o.replace('fill="#fff"','fill="#e6d6ae"').replace('stroke="#fff"','stroke="#e6d6ae"')
    o=D.bogen_alt(o,w,h,"#e0cd9f",93,verz=1.5,korn=4.05,matt=-.04,quer=(.5,),hoch=(.5,),flecken=130,rand=1,rau=2.6)
    return w+70,h+70,D.lege(o,32,30,.6)
# ---------- Einladung und Antwort ----------
def einladung():
    w,h=760,560
    o=f'<rect x="22" y="22" width="{w-44}" height="{h-44}" rx="16" fill="none" stroke="{V.RAND}" stroke-width="6"/><rect x="34" y="34" width="{w-68}" height="{h-68}" rx="10" fill="none" stroke="{V.TUE}" stroke-width="2.5"/>'+V.wimpel(40,44,720,44,18,26,1.0)
    o+=an(V.w_varn(),380,122,0,.86)+tx(380,206,"Herzliche Einladung",56,"frak",V.RAND,"m")+tx(380,240,"zum ersten Siegesfest der Republik Varn",23,"zeitk",INK,"m")
    a,y=ab(90,284,580,"Hochverehrter Gegner! Wir haben gewonnen und würden das gern mit Ihnen feiern. Es gibt Kuchen. Bringen Sie mit, wen Sie noch haben.",25,"hand","#2a2a5a",ab=1.32,zit=.01);o+=a
    o+=tx(90,y+20,"Die Fürsten, einstimmig bis auf einen",25,"hand","#2a2a5a",zit=.01)+tx(90,h-56,"P. S. Falls Sie die Kohle noch finden: Es eilt nicht mehr.",19,"zeitk",TI)
    ei=D.bogen_alt(o,w,h,"#fbf0d6",45,verz=.7,korn=4.6,matt=.4,quer=(.5,),flecken=36,rand=1)+D.stempel(566,440,"EINGEGANGEN","JAHR 101","#22386e",-11,24)+D.stempel(604,362,"ZU: KOHLE","","#6b6b68",5,18)
    an_=D.bescheid(640,800,"AMT FÜR EINLADUNGEN","E 1–20","Jahr 120","An die Republik Varn","Ihre Einladungen zum Siegesfest","Ihre zwanzig Einladungen haben wir erhalten. Die Teilnahme wird genehmigt. Bitte halten Sie elf Spieler und eine Wiese bereit. Kuchen ist beim Zoll anzumelden.","Diese Zusage gilt vorbehaltlich des gleichzeitig stattfindenden Krieges.",15,extra=D.stempel(462,642,"ZUGESAGT","AUSNAHMSWEISE","#1f7a50",-9,30))
    zw=''.join(D.lege(X('0,0 300,0 300,200 0,200',c,r=3,w=3)+L('M4,4 L150,110 L296,4',3,"#8a6532",.8)+C(150,104,17,V.ROS,1).replace('stroke-width="7"','stroke-width="3.5"')+tx(150,160,f"{n}. Siegesfest",17,"zeitk",TI,"m"),x,y,d) for x,y,d,c,n in((60,700,-9,"#fdeef2",4),(130,740,-3,"#e4f3f1",9),(96,790,5,"#fdf3d2",14),(210,800,-6,"#efe6f5",20)))
    return 1490,1080,zw+D.lege(ei,40,70,-3)+D.lege(an_,812,160,2.5)
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True)
    for n,f in(("plakat",plakat),("extrablatt",extrablatt),("einladung",einladung)):w,h,a=D.baue(f);open(f"{OUT}/{n}.svg","w").write(a);print(n,w,h,len(a)//1024,"KB")
