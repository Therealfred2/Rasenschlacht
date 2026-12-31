"""Aushang der Geburtenstelle: die acht Aktenzeichen. Aufruf: python3 aktenzeichen.py ziel.svg"""
import sys,math
import papiere as D
from portraet import *
tx,ab=D.tx,D.absatz;TI="#4a3524"
def pf(d,c,w=6,f="none"):return f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
SY=dict(
 eilt=lambda c:pf('M-30,-22 L-8,0 L-30,22 M-6,-22 L16,0 L-6,22 M18,-22 L40,0 L18,22',c,7),
 wieder=lambda c:pf('M24,-14 A28,28 0 1 0 28,10',c,7)+pf('M10,-20 L27,-11 L31,-31',c,7),
 vorbehalt=lambda c:pf('M0,-30 V26 M-20,30 H20 M-32,-18 L32,-26',c,6)+pf('M-46,6 L-32,-18 L-18,6 Q-32,18 -46,6Z M18,-2 L32,-26 L46,-2 Q32,10 18,-2Z',c,5),
 vertraulich=lambda c:pf('M-36,-6 Q0,28 36,-6 M-24,8 l-9,13 M-8,15 l-4,16 M8,15 l4,16 M24,8 l9,13',c,6),
 einspruch=lambda c:pf('M0,-32 V8',c,12)+f'<circle cy="27" r="7.5" fill="{c}"/>'+pf('M-22,-26 L-30,-34 M22,-26 L30,-34 M-26,-4 H-38 M26,-4 H38',c,5),
 kenntnis=lambda c:pf('M-22,-8 H20 V14 Q20,28 4,28 H-6 Q-22,28 -22,14Z M20,-2 Q38,-4 36,8 Q34,18 20,16',c,6)+pf('M-10,-18 q-6,-8 0,-16 M8,-18 q-6,-8 0,-16',c,5),
 kopie=lambda c:pf('M-28,-30 H8 V-14 M-28,-30 V18 H-12',c,6)+pf('M-10,-14 H28 V32 H-10Z M0,0 H18 M0,12 H18',c,6),
 unzustellbar=lambda c:pf('M-34,20 H-6 V-14 Q-6,-26 6,-26 H12 Q24,-26 24,-14 V24',c,7)+pf('M12,14 L24,28 L36,14',c,7))
Z=[("eilt","EILT","#a3281c","Ungeduldig. Großartig am Anfang.","Diese Woche: Sie werden zu früh kommen. Nehmen Sie etwas zu lesen mit."),
("wieder","WIEDERVORLAGE","#22386e","Nach jedem Rückschlag wieder da.","Diese Woche: wie letzte Woche. Diesmal klappt es aber."),
("vorbehalt","UNTER VORBEHALT","#7a3f86","Mal glänzend, mal gar nicht.","Diese Woche wird wunderbar. Oder es wird Donnerstag."),
("vertraulich","VERTRAULICH","#2b2b33","Still und schwer zu durchschauen.","Diese Woche: Das geht hier niemanden etwas an."),
("einspruch","EINSPRUCH","#b5561c","Wird besser, wenn es schlecht läuft.","Diese Woche läuft alles gut. Sie werden damit leben müssen."),
("kenntnis","ZUR KENNTNIS","#1f7a50","Durch nichts aus der Ruhe zu bringen.","Diese Woche geschieht etwas Unerhörtes. Sie trinken aus."),
("kopie","IN KOPIE","#1d6f86","Blüht neben anderen auf.","Diese Woche: Besuchen Sie jemanden. Egal wen."),
("unzustellbar","UNZUSTELLBAR","#6b4a1c","Geht immer seinen eigenen Weg.","Diese Woche: Ihr Horoskop kam zurück.")]
def zeichen(k,t,c,x,y,s=1,d=0):
    """Rechteckiger Stempel mit Sinnbild"""
    b=D.sch("typf").b(t,25)+46
    return f'<g transform="translate({x},{y}) rotate({d}) scale({s})" filter="url(#stf)"><circle cy="-34" r="55" fill="none" stroke="{c}" stroke-width="5"/><circle cy="-34" r="48" fill="none" stroke="{c}" stroke-width="1.6"/><g transform="translate(0,-34) scale(.9)">{SY[k](c)}</g><rect x="{-b/2}" y="32" width="{b}" height="42" rx="5" fill="none" stroke="{c}" stroke-width="4.5"/>'+tx(0,62,t,25,"typf",c,"m")+'</g>'
def mitte(t,w,g=18):
    """Bricht auf moeglichst gleich lange Zeilen um"""
    b=D.sch("zeitk").b
    if b(t,g)<=w:return [t]
    q=t.split();k=min(range(1,len(q)),key=lambda i:max(b(" ".join(q[:i]),g),b(" ".join(q[i:]),g)));return [" ".join(q[:k])," ".join(q[k:])]
def aushang():
    w,h=1120,1600;o=D.krone(w/2,58,1.15)+tx(w/2,120,"GEBURTENSTELLE KÖNIGSDRUCK",25,"titel",INK,"m",sp_=2)+tx(w/2,206,"Die acht Aktenzeichen",80,"frak",INK,"m")+tx(w/2,244,"Zugeteilt wird, was oben liegt. Ein Umtausch ist nicht vorgesehen.",20,"zeitk",TI,"m")+L(f'M50,264 H{w-50}',5)+L(f'M50,273 H{w-50}',1.6)
    z=""
    for i,(k,t,c,a,b) in enumerate(Z):
        x=50+(i%2)*515;y=292+(i//2)*300;o+=f'<rect x="{x}" y="{y}" width="505" height="286" fill="none" stroke="{INK}" stroke-width="2.6"/>'
        z+=zeichen(k,t,c,x+252,y+104,1.0,(-4,3,2,-3,-2,4,3,-4)[i])
        o+=tx(x+252,y+212,a,19.5,"zeitf",INK,"m");o+="".join(tx(x+252,y+240+j*23,l,18,"zeitk",INK,"m") for j,l in enumerate(mitte(b,410)))
    o+=L(f'M50,{h-94} H{w-50}',5)+tx(w/2,h-58,"Das Aktenzeichen hat keine Bedeutung.",27,"titel",INK,"m")+tx(w/2,h-30,"Bitte fragen Sie trotzdem nicht nach dem Ihrer Schwiegermutter.",17.5,"zeitk",TI,"m")
    na=''.join(f'<g transform="translate({a},{b})">'+C(0,0,9,"#8f9698",1).replace('stroke-width="7"','stroke-width="3.5"')+C(-2.5,-2.5,2.6,"#fff")+'</g>' for a,b in((24,24),(w-24,24),(24,h-24),(w-24,h-24)))
    return w+90,h+90,D.lege(D.bogen_alt(o,w,h,"#ecdcb2",808,1.0,4.35,.14,quer=(.5535,),hoch=(.5,),flecken=90,rand=1,dazu=z,rau=2.2)+na,44,40,.3)
if __name__=="__main__":
    w,h,a=D.baue(aushang);open(sys.argv[1],"w").write(a);print(w,h,len(a)//1024,"KB")
