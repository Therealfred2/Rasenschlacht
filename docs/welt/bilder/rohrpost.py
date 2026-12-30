"""Aushang: Befoerderungsordnung der Rohrpost. Aufruf: python3 rohrpost.py ziel.svg"""
import sys,math,random
import papiere as D, karten as K
from portraet import *
from portraet import _n
from trainer import wange
from bewohner import an
tx,ab=D.tx,D.absatz;TI="#4a3524"
def kapsel(inhalt,i):
    """Stehende Kapsel mit Glasfenster, 260 breit, 640 hoch, Mitte bei 0,0"""
    o=X('-112,-262 112,-262 112,262 -112,262',"#dfeef0",[('40,-300 130,-300 130,300 50,300',"#c3dade")],26,w=8)
    o+=f'<clipPath id="kp{i}"><path d="{weich("-108,-258 108,-258 108,258 -108,258",24)}"/></clipPath><g clip-path="url(#kp{i})">{inhalt}</g>'
    o+=L('M-84,-226 V150',11,"#fff",.55)+L('M-84,176 V204',11,"#fff",.55)
    for q in(-1,1):
        o+=X(f'-126,{q*232} 126,{q*232} 126,{q*282} -126,{q*282}',BR,[(f'30,{q*232-60} 140,{q*232-60} 140,{q*282+60} 40,{q*282+60}',BRD)],8,w=8)+X(f'-98,{q*282} 98,{q*282} 74,{q*326} -74,{q*326}',"#8b9094",[(f'20,{q*270-70} 110,{q*270-70} 110,{q*330+70} 30,{q*330+70}',"#5d6266")],8,w=8)+''.join(C(x,q*257,6,"#f0d79a",1).replace('stroke-width="7"','stroke-width="4"') for x in(-100,-50,0,50,100))
    return o
def brief():
    r=random.Random(3);u=lambda x,y,d,c,s=1:an(X('-78,-50 78,-50 78,50 -78,50',c,[('20,-60 90,-60 90,60 30,60',dkl(c,.12))],4,w=6)+L('M-76,-48 L0,14 L76,-48',6)+C(0,10,15,"#a3281c",1).replace('stroke-width="7"','stroke-width="5"'),x,y,d,s)
    return u(8,196,8,"#e6d6ad")+u(-14,138,-12,"#efe3c4")+u(18,84,6,"#e6d6ad")+u(-10,24,-5,"#f7efd8")+u(14,-40,14,"#efe3c4")+u(-6,-112,-9,"#f7efd8")
def wurst():
    zi=lambda q,l:L(f'M{q*(l/2+22)},-6 l{q*14},-9 M{q*(l/2+22)},-2 l{q*15},5',6)
    def w(x,y,d,l=150,c="#a8483a"):return an(L(f'M{-l/2},0 Q0,26 {l/2},0',52)+L(f'M{-l/2},0 Q0,26 {l/2},0',38,c)+L(f'M{-l/2+6},-9 Q0,14 {l/2-10},-9',7,"#e08a72",.8)+zi(1,l)+zi(-1,l),x,y,d)
    def biss(x,y,d,l=140,c="#a8483a"):
        """Wurst mit echter Bisskante: Umriss berechnet, nichts wird uebermalt"""
        B=lambda t:(-l/2+l*t,52*t*(1-t));e=.80;n=16;ob=[];un=[]
        for k in range(n+1):
            t=e*k/n;px,py=B(t);dx,dy=l,52*(1-2*t);h=math.hypot(dx,dy);ob.append((px+dy/h*22,py-dx/h*22));un.append((px-dy/h*22,py+dx/h*22))
        (ax,ay),(bx,by)=ob[-1],un[-1];p=f'M{ob[0][0]:.1f},{ob[0][1]:.1f} '+' '.join(f'L{a:.1f},{b:.1f}' for a,b in ob[1:])
        z=3
        for k in range(z):   # drei Zahnabdruecke, nach innen gewoelbt
            x1,y1=ax+(bx-ax)*(k+1)/z,ay+(by-ay)*(k+1)/z;xm,ym=ax+(bx-ax)*(k+.5)/z-13,ay+(by-ay)*(k+.5)/z;p+=f' Q{xm:.1f},{ym:.1f} {x1:.1f},{y1:.1f}'
        p+=' '+' '.join(f'L{a:.1f},{b:.1f}' for a,b in reversed(un[:-1]))+f' A22,22 0 0 1 {ob[0][0]:.1f},{ob[0][1]:.1f}Z'
        _n[0]+=1;q=_n[0];kx=(ax+bx)/2
        o=f'<clipPath id="wb{q}"><path d="{p}"/></clipPath><path d="{p}" fill="{c}"/><g clip-path="url(#wb{q})">'+L(f'M{-l/2+4},-10 Q0,12 {l*.3},-2',7,"#e08a72",.8)
        o+=E(kx-6,(ay+by)/2,13,25,"#e3a08c",6)+''.join(C(kx-10+a,(ay+by)/2+b,2.2,"#f4d3c4") for a,b in((0,-12),(3,0),(-2,11),(5,8)))+'</g>'
        return an(o+f'<path d="{p}" fill="none" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>'+zi(-1,l),x,y,d)
    return w(0,206,-4,130)+w(4,140,7,126,"#b9583f")+w(-2,72,-6,130)+w(4,4,5,126,"#8f3a30")+w(-2,-64,-5,130,"#b9583f")+L('M-24,-262 V-146',7,"#c9b48e")+biss(4,-134,6)
def zwerg():
    h="#c98f6c";z="#b5532a";k=X('60,900 110,690 210,600 390,600 490,690 540,900',"#5c5346",[('310,560 640,560 640,920 380,920',dkl("#5c5346",.25))],34)+X('214,640 386,640 400,900 200,900',"#8a6a3a",r=8)+C(300,700,9,BR,1)+C(300,770,9,BR,1)
    k+=ohren("mensch",h,8)+kopf('204,262 396,262 412,380 436,454 414,560 354,606 246,606 186,560 164,454 188,380',h,38,(300,580,50,18))+wange(214,484,o=.4)+wange(386,484,o=.4)
    # Augen durch die Brille, Schnurrbart senkrecht nach oben gedrueckt
    for x in(246,354):k+=auge(x,386,h,33,34,0,-8,12,.0)+f'<circle cx="{x}" cy="386" r="46" fill="#bfe6f7" fill-opacity=".25" stroke="{INK}" stroke-width="17"/><circle cx="{x}" cy="386" r="46" fill="none" stroke="{BR}" stroke-width="8"/>'
    k+=L('M186,376 L166,366 M414,376 L434,366',15,LED)
    for q in(-1,1):k+=DL(f'M{300+q*36},488 C{300+q*100},530 {300+q*142},500 {300+q*138},400 C{300+q*134},300 {300+q*142},200 {300+q*132},76 C{300+q*128},36 {300+q*84},44 {300+q*92},84',z,16)
    k+=X('300,458 252,452 196,486 178,516 234,522 300,498',z,r=14)+X(sp('300,458 252,452 196,486 178,516 234,522 300,498'),dkl(z,.12),r=14)+Y('M262,548 Q300,532 338,548 Q330,574 300,574 Q270,574 262,548Z',"#5a1f1c",w=6)+L('M266,549 H334',8,WS_)
    k+=X('278,392 322,392 348,448 354,482 332,506 268,506 246,482 252,448',h,[('308,360 390,360 390,520 304,520',dkl(h,.2))],22)
    k+=X('188,316 182,226 226,158 300,136 374,158 418,226 412,316 300,262',LE,[('320,120 440,120 440,330 350,330',LED)],30)+L('M300,138 V262 M240,160 Q222,220 226,290 M360,160 Q378,220 374,290',5,INK,.5)
    # Zettel am Kragen, Haende an der Hosennaht
    k+=an(X('-62,-40 62,-40 62,40 -62,40',"#f7efd8",r=4,w=6)+C(-48,0,7,INK)+T(8,-8,"EILT",26,"#a3281c")+T(8,20,"nicht knicken",14,INK),300,694,-5)
    return f'<g transform="translate(-204,-262) scale(.68)">{k}</g>'
WS_="#f3f1ea"
def ordnung():
    w,h=1180,1420
    o=f'<rect x="24" y="24" width="{w-48}" height="{h-48}" fill="none" stroke="{INK}" stroke-width="7"/><rect x="38" y="38" width="{w-76}" height="{h-76}" fill="none" stroke="{INK}" stroke-width="2"/>'
    o+=D.krone(w/2,78,1.0)+tx(w/2,176,"Königliche Rohrpost",76,"frak",INK,"m")+tx(w/2,216,"Beförderungsordnung · an jeder Klappe gut sichtbar anzubringen",22,"zeitk",TI,"m")+L(f'M70,236 H{w-70}',4)+L(f'M70,244 H{w-70}',1.5)
    X3=(230,590,950)
    # Rohr, an dem die Kapseln haengen
    o+=''.join(an(kapsel(f(),i),x,604,0,.98) for i,(x,f) in enumerate(zip(X3,(brief,wurst,zwerg))))
    for x,ti,ge,a,b,c in((230,"Briefe","gebührenfrei","Annahme kann nicht","verweigert werden.","Zustellung nachts."),(590,"Würste","2 Pfennig je Zipfel","Eine Stichprobe wird","entnommen.","Zustellung mittags."),(950,"Zwerge","nur in Notfällen","Bart hochbinden, Füße voran.","Rücksendung nicht möglich.","Zustellung sofort.")):
        o+=tx(x,1000,ti,50,"frak","#8f2f25","m")+tx(x,1034,ge,22,"zeitf",INK,"m")+tx(x,1070,a,20,"zeit",INK,"m")+tx(x,1096,b,20,"zeit",INK,"m")+tx(x,1122,c,20,"zeitk",TI,"m")
    o+=''.join(L(f'M{x},270 V1130',1.8) for x in(410,770))+L(f'M70,1150 H{w-70}',4)
    for i,t in enumerate(("Nicht befördert werden: Suppe, Enten sowie Beschwerden über die Rohrpost.","Bei Verstopfung Ruhe bewahren und nachschieben.","Fehlgeleitete Zwerge sind bis zur Klärung zu verpflegen.","Am Schlag der Klappe ist nicht zu erkennen, was kommt. Gegenteilige Behauptungen sind Aberglaube.")):o+=tx(76,1188+i*32,f"§ {i+1}",20,"zeitf",INK)+tx(126,1188+i*32,t,20,"zeit",INK)
    o+=tx(76,1344,"Das Amt für Zustellung",22,"zeitf",INK)+D.automat(850,1340)
    bl=tx(150,274,"muss das sein?",23,"grob","#22386e",d=-5,zit=.05)+tx(500,274,"mehr davon!!",25,"grob","#22386e",d=-4,zit=.05)+tx(846,274,"Gruß an Onkel Fips",23,"grob","#a3281c",d=-3,zit=.05)
    o=D.bogen_alt(o+bl,w,h,"#ead9b0",88,verz=1.2,korn=4.2,matt=.08,quer=(.5,),hoch=(.5,),flecken=110,rand=1,rau=2.4)
    fett=''.join(F(f'M{x},{y} q{a},-{a} {a*1.7:.0f},4 q{a*.2:.0f},{a} -{a},{a*.9:.0f} q-{a*1.1:.0f},2 -{a*.7:.0f},-{a}Z',"#a8641f",.22) for x,y,a in((640,1060,34),(520,960,18),(700,300,22),(480,1128,14)))
    return w+70,h+70,D.lege(o+fett+C(w/2,18,8,"#4a4038",1),34,32,-.4)
if __name__=="__main__":
    w,h,a=D.baue(ordnung);open(sys.argv[1],"w").write(a);print(w,h,len(a)//1024,"KB")
