"""Die falsch zugestellte Post der Spieltage 2 bis 7 und vor dem Finale. Aufruf: python3 hinweise.py zielordner"""
import sys,os,random
import papiere as D
from portraet import *
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
tx,ab=D.tx,D.absatz;TI="#4a3524";BL="#22386e";SE="#3a2618";ROT="#a3281c"
hd=lambda x,y,t,g=24,f=SE,an="l",s=1,d=0:tx(x,y,t,g,"hand",f,an,zit=.014,seed=s,d=d)
def protokoll():
    w,h=620,800;o=tx(34,46,"VENTILWÄRTER · OBMANN",19,"titel",sp_=1.5)+tx(w-34,46,"Blatt 1 von 1",15,"buchk",TI,"r")+L(f'M34,58 H{w-34}',2.4)+tx(w/2,104,"Wartungsprotokoll",38,"frak",INK,"m")+tx(w/2,130,"Heizleitung zum Arbeitszimmer Seiner Majestät",16,"buchk",TI,"m")
    o+=tx(48,166,"Jahr",15,"buchf")+tx(130,166,"Druck",15,"buchf")+tx(240,166,"Bemerkung",15,"buchf")+L(f'M34,174 H{w-34}',1.8)+L('M112,150 V748 M222,150 V748',1.2,INK,.6)
    be={101:"Zeiger geputzt",104:"noch mal geputzt",107:"Zeiger getauscht",110:"Uhr getauscht",112:"Es ist nicht die Uhr.",115:"Brille getauscht",118:"dreht da nie jemand?",119:"nein."}
    for i,j in enumerate(range(101,120)):
        y=198+i*30;o+=tx(48,y,str(j),17,"typ",zit=.02,seed=j)+hd(134,y,"1,4",24,BL,s=j)+(hd(238,y,be[j],24,BL,s=j) if j in be else "")+L(f'M34,{y+7} H{w-34}',.8,INK,.3)
    return D.bogen_alt(o,w,h,"#ece3cb",71,.8,4.4,.15,quer=(.5,),flecken=40,rand=1)
def eingang():
    a=D.bescheid(660,760,"ALLGEMEINE EINGANGSSTELLE","E 211605","30. Okt. 119","An Herrn Amtsrat Th. Zapf","Sitzgelegenheit für Wartende","Ihr Antrag ist eingegangen und wurde dem König vorgelegt. Vor Ihnen liegen 211.604 Vorgänge. Davon seit dem Jahr 100 bearbeitet: 0. Wir bitten um etwas Geduld.","Bitte warten Sie im Stehen.",8,extra=D.stempel(430,540,"LIEGT VOR","DEM KÖNIG",ROT,-9,30))
    return a
def flasche():
    """Ole Tidens klare Flasche neben vier anderen"""
    o=""
    for i,(c,t,s) in enumerate((("#6b4a22","Jan. 100",.86),("#7a5a86","Mai 104",.86),("#dff1f2","Februar 100",1.12),("#8a7a2a","Sept. 111",.86),("#5a3a1c","gestern",.86))):
        x=70+i*132;y=560
        o+=f'<g transform="translate({x},{y}) scale({s})">'+Y('M-38,-6 V-190 Q-38,-222 -15,-240 V-296 H15 V-240 Q38,-222 38,-190 V-6 Q38,0 30,0 H-30 Q-38,0 -38,-6Z',"#e9f2ec",w=6)+F('M-34,-8 V-176 H34 V-8 Q34,-4 28,-4 H-28 Q-34,-4 -34,-8Z',c)+E(0,-176,34,7,misch(c,"#ffffff",.35),0)+X('-14,-318 14,-318 14,-292 -14,-292',"#a8743f",r=3,w=5)+L('M-24,-184 V-60',6,"#fff",.6)
        o+=X('-34,-120 34,-120 34,-72 -34,-72',"#f3e6c4",r=2,w=3)+hd(0,-90,t,15 if i!=2 else 13,SE,"m",s=i)+'</g>'
    o+=''.join(L(f'M{334+a},{b} l{c},{d}',5,"#fff6cf",.9) for a,b,c,d in((-74,250,-22,-12),(74,250,22,-12),(-62,196,-16,-20),(62,196,16,-20),(0,176,0,-24)))
    o+=X('-6,560 680,560 680,592 -6,592',"#6b4a2c",[('-10,578 690,578 690,600 -10,600',"#4f351d")],r=3,w=6)
    k=D.papier(560,120,"#fbf3dc",77);t,_=ab(24,46,520,"Einen Vormittag lang. Dann war sie wieder braun.",27,"hand",BL,ab=1.3,zit=.012);t+=hd(530,92,"O. T.",30,BL,"r")
    return o+D.lege(k+t,56,630,-2)
def lochkarte():
    w,h=680,330;r=random.Random(3);o=tx(30,40,"AKTENKESSEL · NACHT",15,"titel",sp_=1.5)+tx(w-30,40,"03:00 Uhr · Lauf 7.194",15,"typ",INK,"r")+L(f'M30,52 H{w-30}',1.6)
    o+=tx(30,84,"VORGANG: NACHFOLGER",19,"typf")+tx(30,110,"KARTE FEHLT",19,"typf")+tx(30,136,"BITTE WENDEN SIE SICH AN DEN KÖNIG",19,"typf")
    lo=''.join(f'<rect x="{30+i*15.6:.0f}" y="{162+j*24}" width="8" height="16" rx="1" fill="#2a211b"/>' if r.random()<.34 else f'<rect x="{30+i*15.6:.0f}" y="{162+j*24}" width="8" height="16" rx="1" fill="none" stroke="#a8925e" stroke-width="1"/>' for i in range(40) for j in range(6))
    a=D.bogen_alt(o,w,h,"#eadbb0",73,.6,4.5,.1,flecken=16,rand=0,dazu=lo,rau=.5)+X(f'0,0 46,0 0,46',"#3a2618",r=0,w=1)
    b=D.bogen_alt(hd(40,90,"Kann mal jemand",34,"#4b4b4b")+hd(40,138,"den König fragen?",34,"#4b4b4b",s=4),420,180,"#eadbb0",74,.6,4.5,.1,flecken=10,rand=0,rau=.5)
    return D.lege(a,0,0,0)+D.lege(b,240,362,-4)
def vorladung():
    w,h=660,800;o=D.krone(w/2,46,.95)+tx(w/2,96,"ZEUGENVORLADUNG",27,"titel",INK,"m",sp_=2)+tx(w/2,120,"unausgefüllt nicht gültig, ausgefüllt sofort",15,"buchk",TI,"m")+L(f'M50,134 H{w-50}',3)+L(f'M50,140 H{w-50}',1)
    o+=tx(50,196,"Als Zeuge wird geladen:",20,"typ")+L(f'M50,254 H{w-50}',2)+tx(50,306,"Er hat auszusagen über:",20,"typ")+L(f'M50,364 H{w-50}',2)
    t,y=ab(50,424,560,"Wer geladen ist, muss antworten. Wer nicht geladen ist, darf es nicht.",24,"typf",ab=1.5,zit=.015);o+=t+tx(50,y+30,"Im Auftrag des Königs",16,"buchk",TI)+D.automat(62,y+78)
    o+=tx(50,h-44,"Ungefragte Aussagen gelten als nicht gehört.",13,"buchk",TI)+L(f'M50,{h-64} H{w-50}',1)
    return D.bogen_alt(o,w,h,"#efe3c4",75,.9,4.35,.12,quer=(1/3,2/3),flecken=34,rand=0)+D.stempel(478,620,"DRINGEND","SEIT 19 JAHREN",ROT,-8,28)
def regel():
    w,h=560,800;o=tx(w/2,48,"Dienstvorschrift für Kuriere",18,"zeitk",TI,"m")+L(f'M44,60 H{w-44}',1.4)
    t,y=ab(44,96,w-88,"darf nur gelaufen werden, solange der Weg vorhanden ist. Fehlt der Weg, gilt die Richtung.",19,"zeit",ab=1.35);o+=t
    o+=tx(w/2,y+34,"Von der Zustellung",35,"frak",INK,"m");y0=y+72
    t,y=ab(44,y0,w-88,"Trägt eine Sendung den Vermerk „eigenhändig“, so öffnet dem Kurier jeder Posten und jede Tür.",23,"zeitf",ab=1.38);o+=t;t,y=ab(44,y+4,w-88,"Den Vermerk bringt der Kurier selbst an.",23,"zeitf",ab=1.38);o+=t
    t,y=ab(44,y+18,w-88,"Solange eine Zustellung läuft, ruht das Feuer. Danach geht es weiter wie zuvor.",19,"zeit",ab=1.35);o+=t
    o+=tx(w/2,y+38,"Vom Schuhwerk",35,"frak",INK,"m");t,y=ab(44,y+74,w-88,"Der Kurier trägt zwei. Verliert er einen, so trägt er den anderen",19,"zeit",ab=1.35);o+=t
    o+=tx(w/2,h-32,"93",18,"zeit",TI,"m")
    ka=f'<g fill="none" stroke="#6b3f1c" opacity=".34" transform="translate(420,610)"><circle r="78" stroke-width="7"/><circle r="70" stroke-width="2"/></g>'
    return D.bogen_alt(o,w,h,"#ead7a6",76,1.2,4.2,.1,hoch=(),flecken=80,rand=1,dazu=ka,rau=2.4)
def karte():
    w,h=560,330;o=f'<rect x="22" y="22" width="{w-44}" height="{h-44}" fill="none" stroke="#1f3a7a" stroke-width="3"/>'+D.krone(w/2,62,.7,"#1f3a7a")
    o+=hd(w/2,148,"Er antwortet nicht mehr.",36,"#1c1c28","m")+hd(w/2,200,"Ich grüße trotzdem.",36,"#1c1c28","m",s=5)+hd(w-70,276,"B.",40,"#1c1c28","r",s=9)
    return D.bogen_alt(o,w,h,"#fbf7ea",78,.5,4.6,.05,flecken=8,rand=0,rau=.5)
def anhaenger():
    w,h=640,360;p=f'M70,0 H{w} V{h} H70 L0,{h-90} V90Z'
    o=f'<path d="{p}" fill="#e2c88c" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/><path d="M84,16 H{w-16} V{h-16} H84 L18,{h-98} V98Z" fill="none" stroke="{INK}" stroke-width="1.6"/>'+C(52,h/2,20,BR,1).replace('stroke-width="7"','stroke-width="4"')+C(52,h/2,9,"#3a2618")
    o+=L(f'M52,{h/2} C-10,{h/2-50} -30,{h/2+60} -80,{h/2+20}',8,INK)+L(f'M52,{h/2} C-10,{h/2-50} -30,{h/2+60} -80,{h/2+20}',4,"#b89a5e")
    for i,(a,b) in enumerate((("An:","den König"),("Von:","den Rammböcken"),("Vermerk:",""))):
        y=96+i*88;o+=tx(108,y,a,24,"typf")+L(f'M232,{y+8} H{w-44}',2.4)+(hd(246,y,b,34,BL,s=i) if b else L(f'M246,{y+2} V{y-30}',4,BL))
    return o
def blatt(l):return ''.join(D.lege(o,x,y,d,s) for o,x,y,d,s in l)
def eins():
    return 1500,1660,blatt([(protokoll(),50,60,-2.5,1),(eingang(),760,50,2,1)])+f'<g transform="translate(50,900)">{flasche()}</g>'+f'<g transform="translate(780,980) rotate(2)">{lochkarte()}</g>'
def zwei():
    return 1500,1400,blatt([(vorladung(),50,50,-2,1),(regel(),810,60,2.5,1),(karte(),60,960,2,1),(anhaenger(),790,960,-2.5,1)])
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True)
    for n,f in(("hinweise_1",eins),("hinweise_2",zwei)):w,h,a=D.baue(f);open(f"{OUT}/{n}.svg","w").write(a);print(n,w,h,len(a)//1024,"KB")
