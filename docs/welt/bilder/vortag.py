"""Brief zum schlechten Ende. Spiegelt den Bescheid an den Schueler Okafor. Aufruf: python3 vortag.py ziel.svg"""
import sys
import papiere as D
from portraet import *
tx=D.tx
def vortag():
    a=D.bescheid(660,760,"AMT FÜR VERBLEIB","V 57361/120","Jahr 120","An die Schülerin L. Huber, Hammerfeld","Rückkehr des Vaters","Ihre Frage, wann Ihr Vater nach Hause kommt, wurde an die zuständige Stelle weitergeleitet. Der Status lautet unverändert: Zustellung verspätet. Bitte sehen Sie von weiteren Zeichnungen ab.","Rückfragen beschleunigen die Bearbeitung nicht.",4,extra=D.stempel(396,474,"UNVERÄNDERT","STATUS","#22386e",-8,26))
    w=lambda d,b,c:f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{b}" stroke-linecap="round" stroke-linejoin="round" opacity=".82" filter="url(#stf)"/>'
    z=D.papier(500,430,"#f7f1de",23)
    z+=w('M16,372 Q120,360 250,368 T486,364',9,"#5f8a3a")+w('M20,384 q60,-12 120,0 t120,0 t120,-2 t100,0',8,"#6b9f45")
    # Tor
    z+=w('M424,364 V262 M388,262 H460 M388,262 V170 M460,262 V170',9,"#e0a020")
    # Vater, gross und breit, mit Ball und Helm
    z+=w('M214,152 m-30,0 a30,31 0 1 0 60,0 a30,31 0 1 0 -60,0 M184,150 l-13,-7 l11,16 M244,150 l13,-7 l-11,16',7,"#77736c")+w('M182,146 Q184,112 214,112 Q244,112 246,146 Z',8,"#5d6163")+w('M203,150 v3 M225,150 v3 M201,166 q13,13 26,0 M205,168 v-7 M223,168 v-7',5,"#3a2618")
    z+=w('M170,196 H258 V290 H170Z M186,290 V360 M242,290 V360 M170,204 L128,250 M258,204 L292,240',10,"#a3281c")+w('M282,248 q22,-20 44,0 q-22,20 -44,0 M296,248 h16',6,"#8b4a22")+tx(214,262,"44",40,"grob","#22386e","m",zit=.05)
    # Kind an der Hand
    z+=w('M96,300 m-14,0 a14,15 0 1 0 28,0 a14,15 0 1 0 -28,0 M84,292 l-10,-8 M108,292 l10,-8 M96,316 V342 M96,322 L128,254 M96,324 L76,340 M96,342 l-10,24 M96,342 l10,24',6,"#22386e")
    z+=tx(270,120,"PAPA",32,"grob","#a3281c",zit=.07)+tx(34,276,"ich",22,"grob","#22386e",zit=.07)+tx(22,418,"wann ist das Spiel aus",22,"grob","#3a2618",zit=.05)
    z+=D.stempel(118,60,"ZU DEN AKTEN","",d=-9,g=20)
    kl='<g transform="translate(560,470) rotate(8)">'+L('M0,60 V8 q0,-16 14,-16 t14,16 V74 q0,10 -9,10 t-9,-10 V20',7,"#5d6163")+L('M0,60 V8 q0,-16 14,-16 t14,16 V74 q0,10 -9,10 t-9,-10 V20',3,"#cfd4d6")+'</g>'
    return 1100,1060,D.lege(a,60,50,-3)+D.lege(z,540,560,5)+kl
if __name__=="__main__":
    w,h,a=D.baue(vortag);open(sys.argv[1],"w").write(a);print(w,h,len(a)//1024,"KB")
