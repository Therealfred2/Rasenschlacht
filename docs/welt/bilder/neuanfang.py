"""Dokumente zum Neuanfang: Weltpresse, Gruendungsantraege. Aufruf: python3 neuanfang.py zielordner"""
import sys,os,math,random
import papiere as D
from portraet import *
from bewohner import an
from stiche import l as sl,p as sp_,schr,k as sk
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
tx,ab=D.tx,D.absatz;TI="#4a3524";W_="#fff";BL="#22386e"
def helle():
    """Stich 620 x 300: Stadt ohne Rauch, grosse Sonne, Fluss mit Muenzen am Grund"""
    r=random.Random(120);o=R(0,0,620,300,W_,0)
    o+=''.join(sl(f'M{310+62*math.cos(a):.0f},{112+62*math.sin(a):.0f} L{310+(330 if i%2 else 230)*math.cos(a):.0f},{112+(330 if i%2 else 230)*math.sin(a):.0f}',1.5) for i,a in enumerate(math.pi+math.pi*j/30 for j in range(31)))
    o+=sk(310,112,50,W_,3.4)+sk(310,112,43,W_,1.2)
    for x,w,h in((0,54,60),(50,40,84),(92,58,52),(150,36,96),(188,60,60),(372,56,64),(430,38,92),(470,58,54),(530,42,82),(574,50,60)):
        f=f'M{x},176 V{176-h} L{x+w/2},{176-h-16} L{x+w},{176-h} V176Z';o+=sp_(f,W_,2.6)+schr(f'M{x+w*.55},{176-h-4} H{x+w} V176 H{x+w*.55}Z',90,4,1.2,(x,176-h-20,x+w,176))+''.join(sp_(f'M{x+8+a*13},{176-h+14+b*20} h6 v10 h-6Z',INK,1) for a in range(int((w*.5)//13)) for b in range(int((h-20)//20)))
    # Schlote, kalt, mit Vogelnest
    for x,h in((128,134),(236,120),(352,124),(512,138)):
        o+=sp_(f'M{x-9},176 L{x-6},{176-h} H{x+8} L{x+11},176Z',W_,2.8)+schr(f'M{x+1},176 V{176-h} H{x+8} L{x+11},176Z',0,4,1.3,(x-9,176-h,x+11,176))+sp_(f'M{x-10},{176-h-7} H{x+12} V{176-h+2} H{x-10}Z',INK,1)
    o+=sl('M340,42 q6,8 14,7 t14,-7 M342,44 l24,3 M345,49 l18,-6',2)+sp_('M348,40 q2,-12 12,-9 l6,2 l-6,3 q-1,6 -6,6Z',INK,1)
    # Bruecke mit Leuten
    o+=sp_('M0,176 H620 V300 H0Z',W_,0)+sl('M0,300 V176 H620 V300',2)
    o+=sp_('M0,176 H620 V200 H0Z',W_,2.6)+''.join(sl(f'M{x},180 V196',1.2) for x in range(10,620,14))+''.join(sp_(f'M{x},200 h26 v34 q-13,-10 -26,0Z',W_,2.2)+schr(f'M{x+13},200 h13 v30 h-13Z',90,4,1.2,(x,200,x+26,234)) for x in(96,298,500))
    for i in range(23):
        x=22+i*25.5+r.uniform(-4,4);h=r.uniform(-3,3);o+=sp_(f'M{x-8:.0f},182 L{x-6:.0f},{162+h:.0f} H{x+6:.0f} L{x+8:.0f},182Z',INK if i%3 else W_,2)+sk(x,154+h,6,W_,2)+(sp_(f'M{x-6:.0f},{150+h:.0f} v-9 h12 v9Z',INK,1) if i%4==0 else sp_(f'M{x-8:.0f},{150+h:.0f} q8,-13 16,0Z',INK,1) if i%4==2 else "")
    # klares Wasser, Muenzen
    o+=''.join(sl(f'M{a:.0f},{b:.0f} q12,-5 24,0 t24,0',1.2) for a,b in((r.uniform(0,570),r.uniform(212,246)) for _ in range(20)))
    for i in range(120):
        a,b=r.uniform(8,612),252+44*r.random()**.8;o+=f'<ellipse cx="{a:.0f}" cy="{b:.0f}" rx="8" ry="3.8" fill="{W_}" stroke="{INK}" stroke-width="1.7"/>'+sl(f'M{a-3:.0f},{b:.0f} h6',1.1)
    return o+sp_('M392,226 q16,-12 34,0 l12,-8 v16 l-12,-8 q-18,12 -34,0Z',W_,2)+sk(400,225,1.6,INK,0)
def blatt(w,h,ton,seed,o,s=1):return D.bogen_alt(o,w,h,ton,seed,verz=1.1,korn=4.2,matt=.06,quer=(.5,),flecken=40,rand=0,rau=2.4)
def notiz_(w,h,ton,seed,kopf,kf,kg,ort,titel,tg,text,tf="buch",schl=None,bild=""):
    o=tx(w/2,20+kg*.8,kopf,kg,kf,INK,"m");y=34+kg*.8;o+=L(f'M22,{y} H{w-22}',3)+tx(w/2,y+18,ort,13.5,"zeitk",TI,"m")+L(f'M22,{y+26} H{w-22}',1.2);y+=26
    for t in titel:y+=tg*1.12;o+=tx(w/2,y,t,tg,kf if kf!="titel" else "titel",INK,"m")
    y+=16
    if bild:o+=f'<g transform="translate({w/2},{y})">{bild[0]}</g>';y+=bild[1]
    a,y=ab(26,y+14,w-52,text,17,tf,ab=1.32,block=0);o+=a
    if schl:o+=L(f'M{w/2-40},{y-4} h80',1.4)+tx(w/2,y+18,schl,15,"zeitk",INK,"m")
    return blatt(w,h,ton,seed,o)
def weltpresse():
    w,h=700,850
    o=tx(30,38,"Jahr 120, Herbst",15,"zeit")+tx(670,38,"Preis: heute keiner",15,"zeitk",INK,"r")+tx(350,102,"Königsdrucker Anzeiger",62,"frak",INK,"m")+L('M30,120 H670',4)+L('M30,127 H670',1.4)
    o+=tx(350,190,"Der Himmel ist blau",58,"frak",INK,"m")+tx(350,218,"Ursache bekannt · Friede mit Varn unterzeichnet, diesmal von Lebenden",17.5,"zeitk",INK,"m")
    o+=f'<svg x="40" y="234" width="620" height="300" viewBox="0 0 620 300">{helle()}</svg><rect x="40" y="234" width="620" height="300" fill="none" stroke="{INK}" stroke-width="4"/>'+tx(350,554,"Auf der Hellebrücke. Am Grund liegen die Münzen aller acht Mannschaften. Stich: Anzeiger",14.5,"zeitk",INK,"m")+L('M30,566 H670',1.6)+L('M350,576 V816',1.4)
    a,y=ab(34,600,300,"Der neue König hat gestern seinen ersten Befehl erteilt. Er lautete: „Das sollen alle erfahren.“ Die Automaten haben daraufhin an alle geschrieben.",17,"zeit",ab=1.24);o+=a
    a,y=ab(34,y+6,300,"Die Rohrpost war die ganze Nacht in Betrieb. Beigelegt war das Regelbuch, in jeder zweiten Sendung außerdem eine Wurst.",17,"zeit",ab=1.24);o+=a
    a,_=ab(34,y+6,300,"Wer keine erhalten hat, meldet sich bitte. Wer zwei erhalten hat, bitte nicht.",17,"zeitk",ab=1.24);o+=a
    o+=tx(516,602,"Anfragen",27,"frak",INK,"m");a,y=ab(366,628,300,"Bis Redaktionsschluss wollten einhundertvier Orte wissen, wo man eine Mannschaft anmeldet. Das Amt dafür wird gegründet, sobald jemand das Schild gefunden hat.",17,"zeit",ab=1.24);o+=a+L(f'M430,{y-4} H604',1.4)
    o+=tx(516,y+26,"Berichtigung",27,"frak",INK,"m");a,_=ab(366,y+52,300,"Wir schrieben im Februar, das Spiel sei zu Ende. Es war Halbzeit.",17,"zeit",ab=1.24);o+=a
    mitte=D.bogen_alt(o.replace('fill="#fff"','fill="#ead9b0"').replace('stroke="#fff"','stroke="#ead9b0"'),w,h,"#e4d2a4",77,verz=1.4,korn=4.1,matt=0,quer=(.5,),hoch=(.5,),flecken=90,rand=1,rau=2.4)
    boot=(L('M-70,40 q18,-12 35,0 t35,0 t35,0 t35,0',4)+X('-46,30 46,30 32,48 -32,48',"#fff",r=5,w=4)+L('M0,30 V-8',4)+Y('M4,-6 L40,22 H4Z',"#fff",w=3.5)+an(E(0,0,13,8,"#fff",0,1).replace('stroke-width="7"','stroke-width="3.5"')+L('M-5,0 h10',2.4),-22,18,-14),62)
    berg=('<g transform="translate(0,24)">'+L('M-100,56 L-46,-4 L-22,22 L18,-22 L62,28 L80,10 L108,56',5)+L('M-46,-4 l-8,14 l8,-3 l7,6 M18,-22 l-11,18 l10,-4 l10,8',3)+L('M-2,56 V34 M-14,34 H10 M-14,34 V18 M10,34 V18',4)+an(E(0,0,10,6,INK),64,-2,30)+L('M56,-14 q-6,-12 -18,-16',2)+'</g>',92)
    a1=notiz_(430,350,"#e3e6d6",11,"Die Abendflut","buchf",34,"Klippland · erscheint bei Ebbe",["Beide angekommen,","keiner ertrunken"],27,"Das Kurierspiel verlangt eine Wiese. Unsere steht zweimal täglich unter Wasser. Der erste Verein nennt sich „Nasse Füße“ und trainiert schnell.","buch",None,boot)
    a2=notiz_(430,362,"#efdcc8",12,"Gipfelbote","titel",36,"Hohenstieg · zweimal jährlich",["Erstes Spielfeld fertig"],25,"Es misst hundert Yards, davon sechzig bergauf. Die Seite wird ausgelost. Der Ball der ersten Partie wird im Nachbartal erwartet.","buch",None,berg)
    a3=notiz_(420,264,"#f0e2b4",13,"Weitsander Dünenblatt","zeitf",32,"Weitsand · heute vier Zeilen",["Gesucht:"],30,"43 Leute, gern auch ohne Erfahrung. Außerdem Rasen, gern auch wenig. Vorhanden: Platz.","zeit","Die Wurst kam trocken an und schmeckte.")
    a4=notiz_(430,300,"#f8dde4",14,"Reigener Festblatt","frak",42,"Reigen · 1. Tag nach dem Friedensfest",["Unentschieden! Beide gewonnen!"],24,"Der Dienst hatte frei und hat sich dabei erkältet. Der Wochenfürst verspricht ein weltweites Turnier. Darum kümmert sich gewiss sein Nachfolger.","zeit","Kuchen auf Seite 2 bis 9")
    return 1680,1000,D.lege(a1,44,110,-5)+D.lege(a3,70,590,4)+D.lege(a2,1218,70,4.5)+D.lege(a4,1204,602,-4)+D.lege(mitte,490,74,-.8)
def feld(x,y,w,h,nr,t,inh="",g=23,f=BL):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="{INK}" stroke-width="1.8"/>'+tx(x+8,y+17,f"{nr}  {t}",12.5,"buch",TI)+(tx(x+16,y+h-14,inh,g,"hand",f,zit=.012,seed=int(nr) if nr.isdigit() else 3) if inh else "")
def kreuz(x,y,t,an_=0):return f'<rect x="{x}" y="{y-13}" width="15" height="15" fill="none" stroke="{INK}" stroke-width="2"/>'+(L(f'M{x-3},{y-16} L{x+18},{y+5} M{x+17},{y-17} L{x-2},{y+4}',3,BL) if an_ else "")+tx(x+24,y,t,16,"buch")
def kopf_(w,amt,titel):return D.krone(w/2,44,.9)+tx(w/2,94,amt,22,"titel",INK,"m",sp_=1.3)+tx(w/2,116,"Hauptstadt Königsdruck · Schalter 1",14,"buchk",TI,"m")+L(f'M46,130 H{w-46}',3)+L(f'M46,136 H{w-46}',1)+tx(w/2,176,titel,31,"frak",INK,"m")
def gruendung():
    w,h=720,1010
    o=kopf_(w,"AMT FÜR NEUE MANNSCHAFTEN","Antrag auf Gründung einer Mannschaft")
    o+=feld(46,200,400,66,"1","Name der Mannschaft","Die Nassen Füße",30)+feld(46,266,400,66,"2","Heimat","Klippland, bei Ebbe",27)
    o+=feld(446,200,228,196,"3","Wappen (bitte selbst malen)")
    bl=lambda d,b,c:f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{b}" stroke-linecap="round" stroke-linejoin="round" opacity=".85" filter="url(#stf)"/>'
    o+='<g transform="translate(560,304)">'+bl('M-62,-66 H62 V14 Q58,58 0,80 Q-58,58 -62,14Z',6,"#3b3a55")+bl('M-46,36 q12,-12 23,0 t23,0 t23,0 t23,0 M-36,54 q12,-10 24,0 t24,0 t22,0',7,"#2f86a8")+bl('M-16,-48 V2 Q-18,20 -2,20 H36 Q42,2 24,-4 L10,-10 V-48Z M-16,-34 H10',7,"#c98a1c")+bl('M-34,-26 v10 M-42,-6 v10 M36,-36 v10',5,"#2f86a8")+'</g>'
    o+=feld(46,332,400,64,"4","Farben")+''.join(X(f'{66+i*84},356 {134+i*84},356 {134+i*84},386 {66+i*84},386',c,r=3,w=3) for i,c in enumerate(("#2f86a8","#e8b23a","#f4ead0")))+tx(330,379,"nass wie trocken",17,"hand",BL,zit=.01)
    o+=feld(46,396,628,100,"5","Wie gedenken Sie vorzugehen?")+tx(62,446,"Offense: geradeaus, solange der Boden da ist",23,"hand",BL,zit=.012)+tx(62,480,"Defense: aufhalten, bis die Flut kommt",23,"hand",BL,zit=.012,seed=4)
    o+=feld(46,496,314,66,"6","Zahl der Spieler (43)","43, davon 11 Schwimmer",22)+feld(360,496,314,66,"7","Trainer, soweit vorhanden","meine Mutter",25)
    o+=feld(46,562,628,122,"8","Grund der Gründung (Zutreffendes ankreuzen)")+kreuz(66,608,"Ehre")+kreuz(66,638,"Bewegung an der Luft")+kreuz(66,668,"Kuchen",1)+kreuz(330,608,"Der Nachbarort hat auch eine",1)+kreuz(330,638,"Es kam eine Wurst mit der Post",1)+kreuz(330,668,"Weiß nicht")
    o+=feld(46,684,628,58,"9","Dem König zur persönlichen Entscheidung vorzulegen")+tx(62,730,"ja / nein",22,"typ")+L('M58,723 H188',3,BL)+tx(210,731,"entfällt, er hat Training",22,"hand",BL,zit=.01)
    a,_=ab(46,h-54,628,"Dieser Antrag gilt als genehmigt, wenn er genehmigt ist. Ein Fluss in gewünschter Farbe ist nicht mehr lieferbar.",13,"buchk",TI);o+=a+L(f'M46,{h-74} H674',1)
    o+=tx(46,790,"Im Auftrag des Königs",16,"buchk",TI)+tx(60,838,"v. Dohlen",40,"hand",BL,zit=.02)+tx(60,864,"(eigenhändig)",13,"buchk",TI)
    A=D.bogen_alt(o,w,h,"#f1e6c8",31,.8,4.45,.25,quer=(1/3,2/3),flecken=26,rand=0)+D.stempel(486,826,"GENEHMIGT","STEMPEL NEUWERTIG","#1f7a50",-9,42)+D.stempel(300,898,"AMATEUR","BIS AUF WEITERES","#a3281c",4,31)
    w2,h2=640,760
    o=kopf_(w2,"AMT FÜR NEUE MANNSCHAFTEN","Antrag auf Gründung einer Liga")
    o+=feld(46,200,548,64,"1","Name der Liga","Küstenrunde Klippland",28)+feld(46,264,274,64,"2","Zahl der Mannschaften","sechs, bald sieben",23)+feld(320,264,274,64,"3","Spieltage","bei Niedrigwasser",23)
    o+=feld(46,328,548,132,"4","Woran erkennt man den Meister?")+kreuz(66,374,"Tabelle",1)+kreuz(66,404,"Endspiel",1)+kreuz(66,434,"Man sieht es ihm an")+kreuz(300,374,"Er hat den Pokal")+kreuz(300,404,"Er hat den Kuchen",1)
    o+=feld(46,460,548,64,"5","Wer misst nach?","ein Feldprüfer, bitte mit Stiefeln",24)
    a,_=ab(46,h2-58,548,"Besteht eine Liga aus nur einer Mannschaft, so ist diese Meister. Als Erfolg gilt das nicht.",13,"buchk",TI);o+=a+L(f'M46,{h2-78} H594',1)
    B=D.bogen_alt(o,w2,h2,"#e9efdd",32,.8,4.45,.25,quer=(.5,),flecken=22,rand=0)+D.stempel(440,600,"GENEHMIGT","GERN GESCHEHEN","#1f7a50",-6,34)
    n=X('0,0 380,0 380,176 0,176',"#fbf3c9",r=2,w=2)
    a,_=ab(26,48,336,"Bitte alles genehmigen, wofür sich elf Leute finden.",28,"hand",BL,ab=1.25,zit=.012);n+=a+tx(350,150,"v. D.",32,"hand",BL,"r",zit=.02)+C(190,8,8,"#a3281c",1).replace('stroke-width="7"','stroke-width="3"')
    leer=''.join(D.lege(D.bogen_alt(kopf_(w,"AMT FÜR NEUE MANNSCHAFTEN","Antrag auf Gründung einer Mannschaft"),w,560,t,40+i,.8,4.4,.2,flecken=10,rand=0),x,y,d) for i,(x,y,d,t) in enumerate(((800,590,6,"#eee3c6"),(760,640,-4,"#f4ead0"))))
    return 1540,1190,leer+D.lege(B,846,60,3)+D.lege(A,60,80,-2)+D.lege(n,1080,930,-5)
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True)
    for n,f in(("weltpresse",weltpresse),("gruendung",gruendung)):w,h,a=D.baue(f);open(f"{OUT}/{n}.svg","w").write(a);print(n,w,h,len(a)//1024,"KB")
