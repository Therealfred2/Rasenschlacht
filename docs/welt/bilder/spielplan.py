"""Amtlicher Spielplan 119 als Aushang. Aufruf: python3 spielplan.py ziel.svg"""
import sys,random
import papiere as D, stars as S
from portraet import *
from bewohner import an
tx,ab=D.tx,D.absatz;TI="#4a3524";ROT="#a3281c"
# je Spieltag: (Wochentag, Tag, Monat, Heim, Gast)
PLAN=[[('Sa', 17, 10, 'falken', 'sturm'), ('Sa', 17, 10, 'rammer', 'gold'), ('So', 18, 10, 'schatten', 'jaeger'), ('So', 18, 10, 'amt', 'mauer')], [('Sa', 24, 10, 'mauer', 'schatten'), ('Sa', 24, 10, 'jaeger', 'amt'), ('So', 25, 10, 'sturm', 'rammer'), ('So', 25, 10, 'gold', 'falken')], [('Sa', 31, 10, 'jaeger', 'gold'), ('Sa', 31, 10, 'mauer', 'rammer'), ('So', 1, 11, 'amt', 'sturm'), ('So', 1, 11, 'schatten', 'falken')], [('Sa', 7, 11, 'sturm', 'schatten'), ('Sa', 7, 11, 'falken', 'amt'), ('So', 8, 11, 'gold', 'mauer'), ('So', 8, 11, 'rammer', 'jaeger')], [('Sa', 14, 11, 'jaeger', 'falken'), ('Sa', 14, 11, 'mauer', 'sturm'), ('So', 15, 11, 'amt', 'gold'), ('So', 15, 11, 'schatten', 'rammer')], [('Sa', 21, 11, 'gold', 'schatten'), ('Sa', 21, 11, 'amt', 'rammer'), ('So', 22, 11, 'falken', 'mauer'), ('So', 22, 11, 'sturm', 'jaeger')], [('So', 29, 11, 'gold', 'sturm'), ('So', 29, 11, 'mauer', 'jaeger'), ('So', 29, 11, 'rammer', 'falken'), ('So', 29, 11, 'schatten', 'amt')]]
N=dict(falken="Garde-Falken",rammer="Rammböcke",sturm="Sturmvögel",mauer="Die Mauer",jaeger="Die Jäger",schatten="–  –",gold="Goldmacher",amt="Amtsschimmel")
FU={1:"Bitte rechtzeitig aufbrechen, aber nicht vor Befehl.",2:"Rückfragen werden gesammelt.",3:"Fehlbestände sind zu melden.",4:"Donnerstag, 5. 11.: Landsturm (verliert).",5:"Taschentücher sind mitzubringen.",6:"Einsprüche nur noch bis gestern.",7:"Alle Spiele zugleich. Rechnen ist verboten."}
def zug(x,y,b,d=0):
    return f'<path d="M{x},{y} C{x+b*.02:.0f},{y-34} {x+b*.98:.0f},{y-38} {x+b},{y-2} C{x+b*.99:.0f},{y+34} {x+b*.05:.0f},{y+36} {x-4},{y-8}" fill="none" stroke="{ROT}" stroke-width="4.5" stroke-linecap="round" opacity=".8" filter="url(#stf)"/>'
def aushang():
    w,h=1240,1810;o="";z=""
    o+=D.krone(620,64,1.25)+tx(620,128,"Fortgesetzte Kurierübung der acht Kesselbezirke",25,"titel",INK,"m",sp_=1)
    o+=tx(286,232,"Spielplan",112,"frak",INK)+tx(954,232,"119",92,"titel",INK,"r")+L('M50,258 H1190',6)+L('M50,268 H1190',2)
    o+=tx(620,298,"Neunzehnte Saison · Gilt als bekannt, sobald er hängt · Im Auftrag des Königs",21,"zeitk",TI,"m")
    B,HH=560,344
    for i,sp in enumerate(PLAN):
        x=50+(i%2)*(B+20);y=322+(i//2)*(HH+14)
        o+=X(f'{x},{y} {x+B},{y} {x+B},{y+50} {x},{y+50}',"#1f3f35" if i<6 else "#7a2418",r=3,w=4)+tx(x+16,y+35,f"{i+1}.",27,"titel","#f3e6c4")+tx(x+52,y+35,"Spieltag",31,"frak","#f3e6c4")
        a,b=sp[0],sp[-1];dt=f"{a[1]}. {a[2]}. / {b[1]}. {b[2]}." if a[1]!=b[1] else f"{a[1]}. {a[2]}."
        o+=tx(x+B-16,y+34,dt,22,"buchf","#f3e6c4","r")+f'<rect x="{x}" y="{y}" width="{B}" height="{HH}" fill="none" stroke="{INK}" stroke-width="4"/>'
        for j,(d,t,m,he,ga) in enumerate(sp):
            yy=y+50+j*64
            if j%2:o+=f'<rect x="{x+3}" y="{yy}" width="{B-6}" height="64" fill="#8a6532" opacity=".10"/>'
            o+=tx(x+30,yy+40,d,19,"buchk",TI,"m")+S.wappen(he,x+78,yy+31,.42)+tx(x+110,yy+39,N[he],21,"buchf")+tx(x+290,yy+39,"–",22,"buch",TI,"m")+tx(x+B-76,yy+39,N[ga],21,"buchf",INK,"r")+S.wappen(ga,x+B-42,yy+31,.42)
            if "mauer" in(he,ga):z+=zug(x+52,yy+34,B-66)
        o+=L(f'M{x+3},{y+306} H{x+B-3}',1.6)+tx(x+B/2,y+331,FU[i+1],17,"zeitk",TI,"m")
    x,y=50+B+20,322+3*(HH+14)
    o+=f'<rect x="{x}" y="{y}" width="{B}" height="{HH}" fill="#e9d6a4" stroke="{INK}" stroke-width="4"/><rect x="{x+9}" y="{y+9}" width="{B-18}" height="{HH-18}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    def zeile(yy,k,t,u):return tx(x+B/2,yy,k,18,"buchk",TI,"m")+tx(x+B/2,yy+33,t,33,"frak",INK,"m")+tx(x+B/2,yy+57,u,17.5,"buch",INK,"m")
    o+=zeile(y+44,"Sonntag, 6. 12. · zum Geburtstag des Königs","Kraft gegen Tempo","Der Platz des Jubilars bleibt frei")+L(f'M{x+150},{y+120} h{B-300}',1.6)
    o+=zeile(y+146,"Samstag, 12. 12. · mittags · beim Siebten","Die Rückstellung","Siebter gegen Achter")+L(f'M{x+150},{y+222} h{B-300}',1.6)
    o+=zeile(y+248,"Samstag, 12. 12. · abends · Exerzierplatz","Die Zustellung","Erster gegen Zweiter, danach dreihundertelf Stufen")
    yf=322+4*(HH+14)
    o+=L(f'M50,{yf+4} H1190',2);a,_=ab(50,yf+28,840,"Fällt ein Spiel aus, findet es trotzdem statt. Zu – – werden keine Angaben gemacht, auch nicht zum Ort. Gäste melden sich an einer beliebigen Ecke und warten.",16,"zeitk",TI);o+=a+tx(1190,yf+28,"Amt für Bestand, Königsdruck",16,"zeitk",TI,"r")+tx(1190,yf+49,"Nicht abreißen. Ist gezählt.",16,"zeitk",TI,"r")
    s=lambda x,y,t,g,d:tx(x,y,t,g,"hand",ROT,zit=.012,d=d)
    # Anns Anmerkungen
    x5,y5=50,322+2*(HH+14)
    z+=s(x5+428,y5+334,"hab ich!",30,-4)+s(x5+14,y5+334,"Uhr!",30,-4)
    z+=s(x5+444,y5+HH+14+332,"nicht pfeifen",20,-3)
    na=[f'<g transform="translate({a},{b})">'+C(0,0,9,"#8f9698",1).replace('stroke-width="7"','stroke-width="3.5"')+C(-2.5,-2.5,2.6,"#fff")+'</g>' for a,b in((26,26),(1214,26),(26,1784),(1214,1784))]
    zt=X('0,0 250,0 250,150 0,150',"#fbf3c9",r=2,w=2)+tx(18,38,"Jeder Sieg = 1 Tag",27,"hand",ROT,zit=.012)+tx(18,74,"noch 212",34,"hand",ROT,zit=.012)+tx(18,108,"und der Kleine lernt",22,"hand","#22386e",zit=.012)+tx(18,132,"gerade Schleife binden",22,"hand","#22386e",zit=.012)
    bl=D.bogen_alt(o,w,h,"#ead9ae",119,verz=1.0,korn=4.35,matt=.16,quer=(.3718,.7674),hoch=(.5,),flecken=100,rand=1,dazu=z,rau=2.2)+"".join(na)
    return w+90,h+90,D.lege(bl,44,40,.3)+D.lege(zt,1046,42,5)
if __name__=="__main__":
    w,h,a=D.baue(aushang);open(sys.argv[1],"w").write(a);print(w,h,len(a)//1024,"KB")
