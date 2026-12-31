"""Post zwischen den Spieltagen. Aufruf: python3 post.py zielordner"""
import sys,os
import papiere as D, stiche, stadtplan, trainer, stars as S
from portraet import *
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
tx,ab=D.tx,D.absatz;TI="#4a3524";BL="#22386e";SE="#3a2618"
def vorher():
    a=D.bescheid(660,800,"AMT FÜR BESTAND","B 43/43","16. Okt. 119","An die Mannschaft, Umkleide","Auffällige Zählung","Ihre Mannschaft wurde gezählt. Ergebnis: 43. Das Ergebnis des Vorjahres lautete ebenfalls 43. Die Übereinstimmung ist auffällig. Bitte nehmen Sie Stellung.","Keine Antwort gilt als Antwort.",14,unter=0,
        extra="".join(f'<rect x="54" y="{y-16}" width="18" height="18" fill="none" stroke="{INK}" stroke-width="2.2"/>'+tx(86,y,t,20,"typ",zit=.015) for y,t in((506,"Zufall"),(548,"Fleiß"),(590,"Wir bitten um Nachsicht")))+D.stempel(478,560,"GEZÄHLT","43 VON 43",BL,-8,30)+tx(50,692,"Im Auftrag des Königs",16,"buchk",TI)+D.automat(330,694))
    w,h=600,840
    o=tx(32,50,"SCHLOSSKÜCHE",23,"titel",sp_=2)+tx(w-32,50,"an: Vorratskeller",18,"buchk",TI,"r")+L(f'M32,62 H{w-32}',2.4)+tx(w/2,112,"Speisezettel",44,"frak",INK,"m")+tx(w/2,138,"für den Teller des Königs, 10. bis 16. Oktober",16,"buchk",TI,"m")
    o+=L(f'M32,156 H{w-32} M32,190 H{w-32} M362,156 V526',1.6)+tx(40,180,"hinein",17,"buchf")+tx(374,180,"heraus",17,"buchf")
    for i,(t,s,z) in enumerate((("Sa","Kartoffelsuppe","unberührt"),("So","Braten, klein","unberührt"),("Mo","Suppe, dieselbe","unberührt"),("Di","Fisch","unberührt"),("Mi","Pfannkuchen","unberührt"),("Do","leerer Teller, zum Vergleich","unberührt"),("Fr","Kirschkompott","unberührt"))):
        y=222+i*48;o+=tx(40,y,t,17,"buchf",TI)+tx(76,y,s,24,"hand",SE,zit=.012,seed=i)+tx(376,y,z,25,"hand",SE,zit=.02,seed=i*3+1)+L(f'M32,{y+16} H{w-32}',.9,INK,.4)
    t,y=ab(40,584,w-80,"Neunzehn Jahre und kein Krümel. Vielleicht weniger Salz?",31,"hand",SE,ab=1.35,zit=.012);o+=t+tx(w-50,y+18,"Pankraz",36,"hand",SE,"r",d=-3)
    ki=lambda x,y:C(x,y,14,"#a3182a",1).replace('stroke-width="7"','stroke-width="3"')+L(f'M{x},{y-13} q6,-32 28,-46',3,"#4f6b2c")+L(f'M{x-5},{y-5} q3,-4 7,-4',3,"#fff",.8)
    o+=ki(78,768)+ki(106,778)
    fl="".join(E(x,y,r1,r2,"#a3182a").replace("/>",f' opacity="{q}"/>') for x,y,r1,r2,q in((520,520,34,28,.17),(556,552,9,8,.24),(488,548,6,5,.24)))
    b=D.bogen_alt(o,w,h,"#f3ead0",44,.7,4.45,.12,quer=(.5,),flecken=30,rand=0,dazu=fl)+D.stempel(410,772,"FEHLLEITUNG","ROHRPOST","#a3281c",6,27)
    return 1400,980,D.lege(a,60,70,-2.5)+D.lege(b,750,60,2.5)
GI=None
def seite(titel,unter,links,bild,bu,rechts,ton,seed):
    w,h=860,1090;st=lambda a,b,c,d,q=1.6:L(f'M{a},{b} L{c},{d}',q)
    o=tx(36,38,"Preis: 3 Pfennig",14,"zeit")+tx(w-36,38,"Jahr 119 · Nr. 292",14,"zeit",INK,"r")+tx(w/2,38,"Geprüft und für wahr befunden",14,"zeitk",INK,"m")+st(36,48,w-36,48)
    o+=tx(w/2,118,"Königsdrucker Anzeiger",78,"frak",INK,"m")+D.krone(w/2,142,.55)+st(36,156,w/2-26,156)+st(w/2+26,156,w-36,156)+st(36,164,w-36,164,4.5)
    g=70
    while D.sch("frak").b(titel,g)>w-76:g-=1
    o+=tx(w/2,232,titel,g,"frak",INK,"m")+tx(w/2,262,unter,18.5,"zeitk",INK,"m")+st(36,276,w-36,276)
    o+=f'<svg x="36" y="290" width="{w-72}" height="400" viewBox="{bild[1]}" preserveAspectRatio="xMidYMid slice">{bild[0]}</svg><rect x="36" y="290" width="{w-72}" height="400" fill="none" stroke="{INK}" stroke-width="4"/>'+tx(w/2,712,bu,15,"zeitk",INK,"m")+st(36,724,w-36,724,4)
    sp=(w-72-40)/3
    for i,t in enumerate([links[0],links[1],rechts]):
        x=36+i*(sp+20);o+=D.fluss(x,738,1046,sp,t,17)+(st(x-10,736,x-10,1048) if i else "")
    o+=st(36,1056,w-36,1056,2)+tx(w/2,1074,"Der Anzeiger erscheint täglich, außer es ist etwas geschehen.",13,"zeitk",INK,"m")
    o=o.replace('fill="#fff"',f'fill="{ton}"').replace('stroke="#fff"',f'stroke="{ton}"').replace('fill="#ffffff"',f'fill="{ton}"')
    return D.bogen_alt(o,w,h,ton,seed,1.2,4.15,0,quer=(.5,),hoch=(.5,),flecken=90,rand=1,rau=2.4)
def zeitungen():
    hof=[("kopf",["Hofbericht"],28),("text","Der König hat die Er|öff|nung der Sai|son vom Bal|kon aus ver|folgt. Der Bal|kon war leer. Bei|des wurde vom zu|stän|di|gen Amt be|stä|tigt."),("linie",),("kopf",["Ver|loren".replace("|","")],28),("text","Ein Speise|zettel. Hin|weise bitte an die Schloss|küche. Er ist nicht wichtig, aber es war Mühe. Der Finder darf den Nach|tisch be|halten.")]
    ohne=lambda t:stadtplan.druck(t).replace(stadtplan.MUSTER,"")
    gr=ohne(R(-200,0,1000,800,"#8d2f18",0)+'<g transform="translate(-210,0) scale(1.7,1)">'+strahlen("#ffffff")+skyline("rammer","#1b1512")+'</g>'+trainer.grobe(S.TEAM["rammer"])[0])
    sieg=seite("Seite eins genügt","Neununddreißig Läufe, neununddreißig Mal Mitte · Goldmacher leuchten noch nach",
      ([("kopf",["Sport"],32),("text","Die Ramm|böcke haben die Gold|macher zum Auf|takt be|siegt. Der Spiel|plan be|stand aus einem Lauf. Er wurde bis zum Schluss nicht durch|schaut, obwohl er an|gesagt war."),("text","Die Gäste waren am Ein|lass zwei Stun|den lang auf Flüssig|keiten unter|sucht worden. Man fand elf. Eine da|von fand die Kon|trolle.")],
       [("kopf",["Stimmen"],32),("text","„Seite eins“, sagte Mutter Grobe. Auf Nach|frage las sie die Seite vor."),("text","Pro|fes|sorin Quill sprach von einem sehr schönen Knall. Es habe aller|dings keiner statt|finden sollen. Für das nächste Mal ver|sprach sie einen klei|ne|ren."),("linie",),("text","Am Sonn|tag geht es zu den Sturm|vögeln. Man nimmt die Treppe.")]),
      (stiche.giesshalle()+tx(412,87.5,"HAMMERKESSEL",12,"typf",INK,"m"),"0 0 824 452"),"Die Alte Gießhalle. Archivbild, der Zeichner war beim zwanzigsten Lauf eingeschlafen.",hof,"#e6d5a8",61)
    nied=seite("Seite eins genügt nicht","Mutter Grobe blättert um und kehrt zurück · Halle leuchtet noch zwei Tage",
      ([("kopf",["Sport"],32),("text","Die Ramm|böcke haben zum Auf|takt gegen die Gold|macher ver|loren. Neun|und|dreißig Mal lief man durch die Mitte. Beim vier|zig|sten Mal war die Mitte nicht mehr da."),("text","Pro|fes|sorin Quill be|dauert den Vor|fall und bittet, das Loch nicht an|zu|fassen. Es sei noch warm. Zwei Ver|tei|di|ger haben es trotz|dem ge|tan und leuch|ten.")],
       [("kopf",["Stimmen"],32),("text","„Dann eben noch mal“, sagte Mutter Grobe und kochte für beide Mann|schaf|ten."),("text","Die Löffel blieben nach dem Ab|pfiff eine Minute still. Dann fing je|mand wieder an, und alle an|deren auch."),("linie",),("text","Am Sonn|tag geht es zu den Sturm|vögeln. Man nimmt die Treppe.")]),
      (gr,"-90 150 780 396"),"Mutter Grobe nach dem Spiel. Stich: Anzeiger",hof,"#e2d0a0",62)
    de='<defs>'+stadtplan.MUSTER.replace("<defs>","").replace("</defs>","").replace('fill="#fff"','fill="#e2d0a0"')+'</defs>'
    return 1880,1230,de+D.lege(sieg,50,60,-1.6)+D.lege(nied,970,70,1.8)
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True)
    for n,f in(("spieltag1_vorher",vorher),("spieltag1_anzeiger",zeitungen)):w,h,a=D.baue(f);open(f"{OUT}/{n}.svg","w").write(a);print(n,w,h,len(a)//1024,"KB")
