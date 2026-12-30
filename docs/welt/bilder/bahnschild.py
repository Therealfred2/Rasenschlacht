"""Schild der Koeniglich Kesselmaerkischen Staatsbahn: Emaille, Messingrahmen, Fluegelrad. Aufruf: python3 bahnschild.py ziel.svg"""
import sys,math
import papiere as D
from portraet import *
from bewohner import an
tx=D.tx
ME,MH,MD,EM="#d2a24a","#f6dc96","#8a6224","#1c2f4c"
def tafel_(a,b,k):
    """Umriss mit eingezogenen Ecken"""
    return f'M{-a+k},{-b} H{a-k} A{k},{k} 0 0 0 {a},{-b+k} V{b-k} A{k},{k} 0 0 0 {a-k},{b} H{-a+k} A{k},{k} 0 0 0 {-a},{b-k} V{-b+k} A{k},{k} 0 0 0 {-a+k},{-b}Z'
def pf(d,f="none",s=INK,w=0,x=""):return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def ranke(q,p,s=1):
    """Eckranke, gespiegelt ueber q und p"""
    d='M0,0 C26,-2 44,8 46,22 C47,33 33,36 31,27 C30,21 37,20 38,24 M0,0 C-2,20 6,34 18,36 C28,37 30,26 22,25 M20,3 C30,-8 48,-8 62,0 C70,5 78,4 84,-1'
    return f'<g transform="scale({q*s},{p*s})">'+pf(d,"none",ME,3.2)+C(27,12,3,MH)+C(84,-1,2.8,ME)+C(18,31,2.2,MH)+'</g>'
def rad(x,y,s=1):
    """Fluegelrad mit Krone"""
    o=""
    for q in(-1,1):
        g=""
        for i,(l,h) in enumerate(((112,-30),(98,-13),(80,3),(60,17))):
            g+=pf(f'M18,{-12+i*8} C{l*.45:.0f},{h-14} {l*.8:.0f},{h-13} {l},{h-8} C{l*.92:.0f},{h+6} {l*.55:.0f},{h+9} 18,{-2+i*8}Z',(ME,MH,ME,MH)[i],INK,3.4)+pf(f'M26,{-7+i*8} Q{l*.55:.0f},{h-4} {l*.84:.0f},{h-3}',"none",MD,1.6)
        o+=f'<g transform="scale({q},1)">{g}</g>'
    o+=C(0,0,30,ME,1).replace('stroke-width="7"','stroke-width="4.5"')+C(0,0,21,EM,1).replace('stroke-width="7"','stroke-width="3"')
    o+=''.join(pf(f'M0,0 L{21*math.cos(k*math.pi/4):.1f},{21*math.sin(k*math.pi/4):.1f}',"none",MH,3) for k in range(8))+C(0,0,8,ME,1).replace('stroke-width="7"','stroke-width="3"')+C(-2,-2,2.4,"#fff")
    o+=pf('M-20,-32 L-27,-56 L-12,-46 L0,-64 L12,-46 L27,-56 L20,-32Z',ME,INK,4)+pf('M2,-58 L12,-46 L27,-56 L20,-32 H6Z',MD,INK,0,'opacity=".55"')+pf('M-21,-36 H21',"none",MD,3)+''.join(C(a,b,4.4,MH,1).replace('stroke-width="7"','stroke-width="2.6"') for a,b in((-27,-58),(0,-66),(27,-58)))
    return f'<g transform="translate({x},{y}) scale({s})">{o}</g>'
def schild(x,y,s=1):
    """Mitte der Tafel bei x,y; Tafel 548 x 172, darueber das Fluegelrad"""
    o=pf(tafel_(274,86,26),"#000","none",0,'opacity=".32" transform="translate(7,10)"')
    # Voluten an den Seiten
    for q in(-1,1):o+=f'<g transform="scale({q},1)">'+pf('M268,-44 C304,-48 312,-18 292,-13 C279,-11 277,-26 288,-27 M268,44 C304,48 312,18 292,13 C279,11 277,26 288,27',"none",INK,13)+pf('M268,-44 C304,-48 312,-18 292,-13 C279,-11 277,-26 288,-27 M268,44 C304,48 312,18 292,13 C279,11 277,26 288,27',"none",ME,6.5)+C(300,0,7,MH,1).replace('stroke-width="7"','stroke-width="3.4"')+'</g>'
    o+=pf(tafel_(274,86,26),ME,INK,6)+pf('M-244,-81 H244 M-269,-56 V52',"none",MH,3.4)+pf('M-244,81 H244 M269,-52 V56',"none",MD,3.8)
    # Perlstab
    o+=''.join(C(a,b,3.3,MH)+C(a+1,b+1.2,1.8,MD) for a in range(-232,233,16) for b in(-72.5,72.5))+''.join(C(a,b,3.3,MH)+C(a+1,b+1.2,1.8,MD) for b in range(-40,41,16) for a in(-260.5,260.5))
    o+=pf(tafel_(248,60,20),EM,INK,4.5)
    o+='<g>'+pf('M-150,-58 L-96,-58 L-150,58 L-204,58Z M-84,-58 L-70,-58 L-124,58 L-138,58Z',"#fff","none",0,'opacity=".10"')+'</g>'
    o+=pf(tafel_(239,51,17),"none",ME,2.2)
    for q in(-1,1):
        for p in(-1,1):
            o+=f'<g transform="translate({q*-216},{p*-39})">{ranke(q,p,.62)}</g>'
            o+=C(q*257,p*69,7.4,ME,1).replace('stroke-width="7"','stroke-width="3"')+pf(f'M{q*257-4},{p*69-3} l8,6',"none",INK,2.4)
    o+=tx(0,-10,"Königlich Kesselmärkische",30,"frak","#fbf1d6","m")
    b=D.sch("frak").b("Staatsbahn",47)/2+16
    o+=tx(0,35,"Staatsbahn",47,"frak","#fbf1d6","m")
    for q in(-1,1):o+=pf(f'M{q*b:.0f},22 H{q*(b+48):.0f}',"none",ME,2.4)+pf(f'M{q*(b+24):.0f},15 l7,7 l-7,7 l-7,-7Z',MH,INK,1.6)
    # Klassentaefelchen
    o+=f'<g transform="translate(0,82)">'+pf(tafel_(74,18,9),ME,INK,4.5)+pf(tafel_(67,12,6),"none",MD,2)+tx(0,7,"IV. Klasse",21,"frak",INK,"m")+'</g>'
    return f'<g transform="translate({x},{y}) scale({s})">'+o+rad(0,-101,.92)+'</g>'
def einzeln():
    W,H=820,470
    o=R(0,0,W,H,"#6b5a42",0)+F('M520,0 H820 V470 H590Z',"#55472f")+''.join(L(f'M{x},0 V{H}',3,INK,.45) for x in range(18,W,44))+''.join(L(f'M{x},{y} q3,{l/2} -1,{l}',1.8,INK,.35) for x,y,l in((40,60,90),(88,300,120),(130,20,60),(700,330,100),(745,60,130),(786,250,80),(210,380,70),(610,390,60)))
    return W,H,o+schild(W/2,270,1.18)
if __name__=="__main__":
    w,h,a=D.baue(einzeln);open(sys.argv[1],"w").write(a);print(w,h,len(a)//1024,"KB")
