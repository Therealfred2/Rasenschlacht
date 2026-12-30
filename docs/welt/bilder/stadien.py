"""Zeichnet die acht Stadien als Ansichtskarten (900 x 600). Aufruf: python3 stadien.py zielordner"""
import sys,os,math,random
import karten as K, stars as S
from portraet import *
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
W,H_=900,600
HO,XO0,XO1,XU0,XU1,HU=296,300,600,20,880,520          # Spielfeld in Perspektive
def rand(u,s):return (XO0+(XU0-XO0)*u) if s<0 else (XO1+(XU1-XO1)*u)
def feld(a,b,linie="#f3f1ea",muster=0):
    o="";n=10;t=[(i/n)**1.75 for i in range(n+1)];y=[HO+(HU-HO)*u for u in t]
    for i in range(n):
        o+=f'<polygon points="{rand(t[i],-1):.0f},{y[i]:.1f} {rand(t[i],1):.0f},{y[i]:.1f} {rand(t[i+1],1):.0f},{y[i+1]:.1f} {rand(t[i+1],-1):.0f},{y[i+1]:.1f}" fill="{a if i%2 else b}"/>'
        if muster:
            for j in range(0,8,2):
                q=(j+i%2)/8;f=lambda u,v:rand(u,-1)+(rand(u,1)-rand(u,-1))*v
                o+=f'<polygon points="{f(t[i],q):.0f},{y[i]:.1f} {f(t[i],q+.125):.0f},{y[i]:.1f} {f(t[i+1],q+.125):.0f},{y[i+1]:.1f} {f(t[i+1],q):.0f},{y[i+1]:.1f}" fill="#fff" opacity=".10"/>'
    for i in range(1,n):o+=L(f'M{rand(t[i],-1):.0f},{y[i]:.1f} H{rand(t[i],1):.0f}',1.2+4*t[i],linie,.9)
    for i in range(1,n):
        for v in(.4,.6):x=rand(t[i],-1)+(rand(t[i],1)-rand(t[i],-1))*v;o+=L(f'M{x:.0f},{y[i]-2-5*t[i]:.1f} V{y[i]+2+5*t[i]:.1f}',1+3*t[i],linie,.9)
    return o+L(f'M{XO0},{HO} H{XO1} L{XU1},{HU} H{XU0}Z',5)+tor(450,HO)
def tor(x,y,s=1):
    d=f'M{x},{y} v{-26*s} M{x-34*s},{y-26*s} h{68*s} M{x-34*s},{y-26*s} v{-58*s} M{x+34*s},{y-26*s} v{-58*s}';return L(d,11)+L(d,5,"#f2cf63")
def leute(n,punkt,farben,r0,r1,sd=1,extra=None):
    """punkt(u,v): u entlang der Reihe 0..1, v Reihe 0 (vorn) .. 1 (hinten)"""
    r=random.Random(sd);o="";reihen=n[1]
    for k in range(reihen-1,-1,-1):
        v=k/max(1,reihen-1)
        for i in range(n[0]):
            x,y,g=punkt((i+.5*(k%2)+.25)/n[0],v);q=r0+(r1-r0)*g;f=r.choice(farben);h=r.choice(["#d9a67e","#a39a90","#e6cfb4","#6f4630","#c98f6c","#dcb088"])
            o+=f'<path d="M{x-q*1.25:.1f},{y+q*2.3:.1f} q0,{-q*1.7:.1f} {q*1.25:.1f},{-q*1.7:.1f} t{q*1.25:.1f},{q*1.7:.1f}Z" fill="{f}" stroke="{INK}" stroke-width="{q*.22:.1f}"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{q:.1f}" fill="{h}" stroke="{INK}" stroke-width="{q*.22:.1f}"/>'
            if extra:o+=extra(x,y,q,r)
    return o
def seite(s,hoch=120,ab=14):
    """Tribuene laengs der Seitenlinie: s=-1 links, 1 rechts"""
    def p(u,v):
        g=u**1.55;x=rand(g,s)+s*(ab+10*g)*(1+1.2*g)+s*v*(66+250*g);y=HO+(HU-HO)*g-6-v*(40+hoch*g);return x,y,g
    return p
def tribuene(s,f,hoch=120):
    p=seite(s,hoch);e=lambda u,v:"{:.0f},{:.0f}".format(*p(u,v)[:2]);n=[i/8 for i in range(9)]
    v=" ".join(e(u,-.08) for u in n);h=" ".join(e(u,1.12) for u in reversed(n));return f'<polygon points="{v} {h}" fill="{f}" {ST.replace("7","5",1)}/>'+''.join(f'<polyline points="{" ".join(e(u,k/6) for u in n)}" fill="none" stroke="{INK}" stroke-width="2" opacity=".35"/>' for k in range(1,7))
def grad(i,a,b,m_=None):return f'<defs><linearGradient id="sg{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/>'+(f'<stop offset=".55" stop-color="{m_}"/>' if m_ else "")+f'<stop offset="1" stop-color="{b}"/></linearGradient></defs>'+R(0,0,900,540,f"url(#sg{i})",0)
def fenster(x,y,b,h,f,r=6):return R(x,y,b,h,f,0,r)+L(f'M{x+b/2},{y} V{y+h} M{x},{y+h*.45} H{x+b}',2.5,"#8a6f35")

def exerzierplatz():
    o=grad("a","#4a6296","#d5d9e2")
    o+=X('190,296 190,150 710,150 710,296',"#e9e4d6",[('460,100 800,100 800,320 480,320',"#c9c3b2")],4,w=5)+X('180,152 212,104 688,104 720,152',"#2b3a5c",r=4,w=5)+X('380,150 380,70 450,34 520,70 520,150',"#e9e4d6",[('452,20 560,20 560,170 452,170',"#c9c3b2")],4,w=5)+X('372,74 450,30 528,74 520,82 450,46 380,82',"#2b3a5c",r=3,w=5)
    for q in(196,704):o+=X(f'{q-34},296 {q-34},120 {q+34},120 {q+34},296',"#f0ecdf",r=4,w=5)+Y(f'M{q-40},120 Q{q-36},60 {q},44 Q{q+36},60 {q+40},120Z',"#2b3a5c",w=5)+L(f'M{q},44 v-22',5,BR)
    for x in range(248,660,42):
        if not 376<x+10<524:o+=fenster(x,168,22,34,"#f5cf6b")+fenster(x,226,22,34,"#f5cf6b")
    o+=fenster(424,84,52,54,"#f5cf6b",20)+R(404,136,92,10,"#f3f1ea",1,2)+''.join(R(410+i*14,146,5,20,"#f3f1ea",0,2) for i in range(6))+R(404,166,92,7,"#f3f1ea",1,2)
    for x,s in((120,1.0),(780,1.0),(46,1.35),(854,1.35)):o+=f'<g transform="translate({x},300) scale({s})">'+L('M0,0 V-70',13)+L('M0,0 V-70',6,"#5c6266")+C(0,-96,40,"#5f8a55",1)+''.join(L(f'M0,-96 L{34*math.cos(a):.0f},{-96+34*math.sin(a):.0f}',3,"#3f5f38",.8) for a in[i*math.pi/4 for i in range(8)])+C(0,-96,6,BR,1)+'</g>'
    o+=tribuene(-1,"#2b3a5c")+tribuene(1,"#2b3a5c")+leute((20,6),seite(-1),["#1f3a7a"],4,15)+leute((20,6),seite(1),["#1f3a7a"],4,15)
    o+=feld("#5b8f4a","#6b9f57",muster=1)
    return o+''.join(L(f'M{x},{y} v-34',7)+L(f'M{x},{y} v-34',3,BR)+Y(f'M{x},{y-34} h22 l-6,8 l6,8 h-22Z',"#1f3a7a",w=3) for x,y in((288,300),(612,300)))
def giesshalle():
    o=grad("b","#2a120d","#d8662a","#7a2c17")
    for i,(x,h) in enumerate([(450,30),(450,70),(450,108)]):
        w=430-i*95;o+=f'<path d="M{x-w},300 V{h+150-i*30} Q{x-w},{h} {x},{h} Q{x+w},{h} {x+w},{h+150-i*30} V300" fill="none" stroke="{INK}" stroke-width="{30-i*7}"/><path d="M{x-w},300 V{h+150-i*30} Q{x-w},{h} {x},{h} Q{x+w},{h} {x+w},{h+150-i*30} V300" fill="none" stroke="#5a2a1c" stroke-width="{19-i*5}"/>'
        o+=''.join(C(x+w*math.cos(a),h+140-i*28-(140-i*28)*math.sin(a),3.4-i*.6,BR) for a in[math.pi*j/12 for j in range(1,12)])
    o+=Y('M360,298 V220 Q360,150 450,150 Q540,150 540,220 V298Z',"#3a1d18",w=6)+Y('M382,298 V224 Q382,172 450,172 Q518,172 518,224 V298Z',"#ff9a3c",[('400,240 500,240 520,320 380,320',"#ffd27a")],w=5)
    o+=L('M640,0 V96 M700,0 V96',7,"#8a8f92")+f'<g transform="translate(670,140) rotate(24)">'+Y('M-52,-44 H52 L40,44 H-40Z',"#5d6163",[('6,-60 70,-60 70,60 6,60',"#3f4345")])+F('M-46,-44 H46 L44,-32 H-44Z',"#ffd27a")+'</g>'+L('M716,168 Q742,200 742,286',22,"#ff9a3c")+L('M716,168 Q742,200 742,286',10,"#fff0b8")+C(742,286,26,"#ffb347").replace("/>",' opacity=".8"/>')
    r=random.Random(2);o+=''.join(C(r.uniform(640,850),r.uniform(120,300),r.uniform(1.6,4),"#ffd27a") for _ in range(40))
    lo=lambda x,y,q,r:(L(f'M{x+q:.1f},{y+q*1.2:.1f} l{q*.9:.1f},{-q*2.6:.1f}',q*.34,"#c9ccce")+E(x+q*2,y-q*1.8,q*.42,q*.6,"#c9ccce",20,0)) if r.random()<.45 else ""
    o+=tribuene(-1,"#43190f")+tribuene(1,"#43190f")+leute((20,6),seite(-1),["#b23c1c","#2a2523","#8f2f16"],4,15,2,lo)+leute((20,6),seite(1),["#b23c1c","#2a2523","#8f2f16"],4,15,3,lo)
    return o+feld("#4f6f38","#5b7d40")+F('M300,296 H600 L880,520 H20Z',"#ff7a2a",.13)
def landefeld():
    o=grad("c","#2f86c4","#e4f1ef")+C(770,84,46,"#ffe9a6")+C(770,84,62,"#ffe9a6").replace("/>",' opacity=".35"/>')
    o+=G(K.schiff(0,0,1.0,"#5b8fb0"),150,250,.55,0,0,0)+G(K.schiff(0,0,1.0,"#7fa9c2"),690,206,.4,0,0,0)
    o+=''.join(E(x,y,w,w*.26,"#b9bfbf",0,0).replace("/>",f' opacity="{a}"/>') for x,y,w,a in[(80,300,190,.9),(820,306,210,.9),(300,286,160,.8),(610,284,170,.8),(450,300,300,.7)])
    o+=L('M208,300 L236,60 M264,300 L236,60 M216,236 H256 M222,180 H250 M228,124 H244',13)+L('M208,300 L236,60 M264,300 L236,60 M216,236 H256 M222,180 H250 M228,124 H244',6,"#7a5236")
    o+='<g transform="translate(430,104)">'+Y('M-196,0 Q-120,-84 40,-80 Q170,-68 206,0 Q170,68 40,80 Q-120,84 -196,0Z',"#86c5ec",[('-220,16 230,16 230,100 -220,100',"#4f8fb8")])+Y('M-180,-8 L-236,-62 H-160 L-132,-34Z M-180,8 L-236,62 H-160 L-132,34Z',"#f2cf63",w=5)+L('M-186,-16 Q20,-50 200,-14 M-186,16 Q20,50 200,14',4,INK,.4)+X('-46,86 96,86 80,126 -30,126',"#7a5236",r=8,w=5)+''.join(R(-26+i*26,96,14,14,"#ffe9a6",0,4) for i in range(4))+'</g>'+L('M236,62 Q240,96 250,100',5)
    r=random.Random(6);hu=''
    for _ in range(9):
        x,y=r.uniform(330,720),r.uniform(190,290);hu+=f'<g transform="translate({x:.0f},{y:.0f}) rotate({r.uniform(-40,40):.0f}) scale({r.uniform(.7,1.15):.2f})">'+X('-16,-12 16,-12 14,4 -14,4',r.choice(["#2b2b33","#7a5236","#8f2f25"]),r=3,w=3)+X('-24,3 24,3 24,9 -24,9',r.choice(["#2b2b33","#7a5236"]),r=3,w=3)+'</g>'
    o+=tribuene(-1,"#7a5236")+tribuene(1,"#7a5236")+leute((20,6),seite(-1),["#86c5ec","#f2cf63","#f3f1ea"],4,15,4)+leute((20,6),seite(1),["#86c5ec","#f2cf63","#f3f1ea"],4,15,5)
    return o+feld("#6aa659","#7ab867")+hu+''.join(L(f'M{x},{y} l{dx},-26',4,"#c9a26a")+C(x,y,6,"#5c6266",1) for x,y,dx in((292,302,-20),(608,302,20)))
def gefaengnishof():
    o=grad("d","#6d7881","#cdd3d3")+R(0,92,900,210,"#6a6e72",0)
    for j,y in enumerate(range(92,300,26)):o+=''.join(R(x+(j%2)*26-26,y+2,48,22,["#747a7e","#6c7175","#7d8387"][(x//52+j)%3],0,3) for x in range(0,960,52))
    o+=L('M0,92 H900',7)+''.join(L(f'M{x},92 q9,-26 18,0 q9,-26 18,0',3) for x in range(0,900,36))
    for x in range(196,720,58):
        if abs(x+16-450)>60:
            for y in(122,186):o+=R(x,y,32,38,"#22262a",1,4)+L(f'M{x+10},{y} v38 M{x+21},{y} v38',4,"#9b9ea3")
    for x,y in((206,204),(612,140),(670,204),(264,140)):o+=L(f'M{x+16},{y+14} l16,-20',11)+L(f'M{x+16},{y+14} l16,-20',5,"#c98f6c")+C(x+33,y-8,5,"#c98f6c",1).replace('stroke-width="7"','stroke-width="3"')
    for x,q in((92,1),(808,-1)):
        o+=f'<polygon points="{x},70 {x+q*250},300 {x+q*420},300" fill="#fff3c4" opacity=".28"/>'+X(f'{x-44},300 {x-34},96 {x+34},96 {x+44},300',"#585d61",[(f'{x+4},80 {x+70},80 {x+70},310 {x+4},310',"#44484c")],4,w=5)+X(f'{x-46},98 {x-46},48 {x+46},48 {x+46},98',"#7a4a3a",r=4,w=5)+X(f'{x-54},50 {x},14 {x+54},50',"#2d3134",r=4,w=5)+C(x,72,16,"#fff3c4",1)
    o+=C(450,148,44,"#f3ead2",1)+''.join(L(f'M{450+36*math.cos(a):.0f},{148+36*math.sin(a):.0f} L{450+30*math.cos(a):.0f},{148+30*math.sin(a):.0f}',3.5) for a in[i*math.pi/6 for i in range(12)])+L('M450,148 V120 M450,148 L472,158',5)+DL('M0,268 H180 M720,268 H900',"#8b9094",15)
    o+=tribuene(-1,"#565d63")+tribuene(1,"#565d63")
    tu=lambda x,y,q,r:(L(f'M{x+q:.1f},{y+q:.1f} l{q:.1f},{-q*2.4:.1f}',q*.4)+F(f'M{x+q*2:.1f},{y-q*1.6:.1f} l{q*1.9:.1f},{-q*.6:.1f} l{-q*.3:.1f},{q*1.5:.1f}Z',"#fff")) if r.random()<.33 else ""
    o+=leute((20,6),seite(-1),["#5b4a3a","#6d4a3f","#3f4d5c","#8a7a5c"],4,15,6,tu)+leute((20,6),seite(1),["#9b9ea3","#7a4a3a"],4,15,7)
    return o+feld("#5f8250","#6c905b")
def pfandhof():
    o=grad("e","#9a5a1e","#f6dc9e")
    for x,h,f in((-10,60,"#5a3819"),(120,96,"#6b4520"),(238,130,"#5a3819"),(560,126,"#6b4520"),(668,88,"#5a3819"),(784,54,"#6b4520")):
        o+=X(f'{x},310 {x},{h+34} {x+62},{h} {x+124},{h+34} {x+124},310',f,r=4,w=5)+''.join(fenster(x+18+i*36,y,22,28,"#f5cf6b" if (x+i+y)%3 else "#2c1c0e",3) for i in range(3) for y in range(h+52,270,48))
    st=lambda x,y,s,f:f'<g transform="translate({x},{y}) scale({s})">{f}</g>'
    kl=X('0,0 110,0 110,74 0,74',"#3a2110",r=5,w=5)+X('-5,34 115,34 115,54 -5,54',"#f7efd8",r=2,w=4)+''.join(R(6+i*15,35,7,11,INK,0) for i in range(7))
    sch=X('0,0 74,0 74,120 0,120',"#7a4e24",[('40,-10 90,-10 90,130 40,130',"#5f3b19")],4,w=5)+L('M37,4 V116',3)+C(30,62,4,BR)+C(44,62,4,BR)
    uhr=X('0,20 22,0 44,20 44,130 0,130',"#5a3015",r=4,w=5)+C(22,30,15,"#f7efd8",1).replace('stroke-width="7"','stroke-width="4"')+L('M22,30 V20 M22,30 l7,4',3)+C(22,96,8,BR)
    o+=st(328,176,1,sch)+st(410,222,1,kl)+st(424,148,1,kl)+st(534,168,1,uhr)+st(300,250,.6,kl)
    o+=L('M124,92 Q450,190 780,86',3.5)
    for x,y in((250,122),(450,136),(650,120)):o+=L(f'M{x},{y} v12',4)+L(f'M{x-26},{y+30} Q{x},{y+48} {x+26},{y+30} M{x},{y+12} v28',5,BR)+''.join(R(x+d-3,y+17,6,13,"#f7efd8",0)+E(x+d,y+12,3.4,6,"#ffd27a") for d in(-26,0,26))
    def sessel(s,sd):
        r=random.Random(sd);p=seite(s);a=""
        for k in range(4,-1,-1):
            for i in range(12):
                x,y,g=p((i+.5*(k%2)+.3)/12,k/4);q=(7+22*g);f=r.choice(["#8f2f25","#3f6b4a","#2f4f7a","#b98a2a","#6b3f6a","#7a4e24"])
                a+=f'<g transform="translate({x:.0f},{y:.0f}) scale({q/22:.2f})">'+Y('M-22,20 V-14 Q-22,-32 0,-32 Q22,-32 22,-14 V20Z',f,w=4)+(C(0,-14,11,r.choice(["#d9a67e","#a39a90","#e6cfb4","#6f4630"]),1).replace('stroke-width="7"','stroke-width="3.5"')+Y('M-15,20 Q-14,-3 0,-3 Q14,-3 15,20Z',r.choice(["#d08a1c","#3a2416","#5a3819"]),w=3.5) if r.random()<.8 else "")+X('-30,2 -18,2 -18,28 -30,28',dkl(f,.2),r=5,w=4)+X('30,2 18,2 18,28 30,28',dkl(f,.2),r=5,w=4)+'</g>'
        return a
    return o+tribuene(-1,"#3a2416")+tribuene(1,"#3a2416")+sessel(-1,3)+sessel(1,8)+feld("#6f9450","#7ea35c")
def siegelgrund():
    o=grad("f","#0f0e16","#3a394c","#1f1e2a")
    for i in range(5):
        w=470-i*66;h=10+i*42;o+=f'<path d="M{450-w},310 V{h+130-i*14} Q{450-w},{h} 450,{h} Q{450+w},{h} {450+w},{h+130-i*14} V310" fill="none" stroke="{["#2e2d3c","#353446","#3d3c50","#46455b","#504f67"][i]}" stroke-width="{24-i*3}"/>'
    for x in(60,130,770,840):o+=DL(f'M{x},0 V300',"#5d5d74",17)+''.join(R(x-17,y,34,12,BR,1,3) for y in(70,170,250))
    for x in(250,350,550,650):o+=L(f'M{x},{60 if x in(350,550) else 90} v44',4)+f'<circle cx="{x}" cy="{120 if x in(350,550) else 150}" r="46" fill="#f3dc86" opacity=".16"/>'+C(x,120 if x in(350,550) else 150,15,"#f3dc86",1)
    def aug(s,sd):
        r=random.Random(sd);p=seite(s);a=""
        for k in range(5,-1,-1):
            for i in range(18):
                x,y,g=p((i+.5*(k%2)+.3)/18,k/5);q=4+11*g;a+=F(f'M{x-q*1.4:.0f},{y+q*2:.0f} V{y-q*.2:.0f} Q{x:.0f},{y-q*1.8:.0f} {x+q*1.4:.0f},{y-q*.2:.0f} V{y+q*2:.0f}Z',"#14131c")+L(f'M{x-q*2:.0f},{y-q*.35:.0f} H{x+q*2:.0f}',q*.4,"#14131c")
                if r.random()<.6:a+=E(x-q*.45,y+q*.15,q*.2,q*.16,"#f3dc86")+E(x+q*.45,y+q*.15,q*.2,q*.16,"#f3dc86")
        return a
    o+=tribuene(-1,"#24232d")+tribuene(1,"#24232d")+aug(-1,1)+aug(1,2)+feld("#3f9a4e","#4fb060")+F('M300,296 H600 L880,520 H20Z',"#d9ffb0",.10)
    ba=lambda x,y,w,h,g:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#0b0a10" transform="rotate({g},{x+w/2},{y+h/2})"/>'
    return o+ba(392,176,150,38,-2)+ba(90,214,220,34,3)+ba(610,236,196,32,-3)+f'<g transform="translate(690,150) rotate(-10)" opacity=".85"><rect x="-150" y="-34" width="300" height="68" rx="6" fill="none" stroke="#c23a2c" stroke-width="7"/>'+T(0,9,"NICHT VORHANDEN",24,"#c23a2c")+'</g>'
def krater():
    o=grad("g","#1d0d33","#b776c9","#5a2a80");r=random.Random(9)
    o+=''.join(C(r.uniform(0,900),r.uniform(0,140),r.uniform(.8,2.2),"#fff") for _ in range(60))
    for i,(x,h,b) in enumerate([(120,70,34),(236,120,28),(668,104,30),(776,50,36),(860,130,26)]):
        o+=X(f'{x-b},300 {x-b*.6},{h} {x+b*.6},{h} {x+b},300',"#4b2170",[(f'{x+4},{h-10} {x+80},{h-10} {x+80},310 {x+4},310',"#35144f")],5,w=5)+Y(f'M{x-b*.8},{h} Q{x},{h-46} {x+b*.8},{h}Z',"#c6e03a" if i%2 else "#7b35b0",w=5)+''.join(fenster(x-8,y,16,20,"#c6e03a",6) for y in range(h+26,250,46))+''.join(C(x+10+j*9,h-54-j*20,10+j*4,"#c6e03a").replace("/>",f' opacity="{.55-j*.12:.2f}"/>') for j in range(4))
    for x in(400,520):o+=X(f'{x-26},300 {x-20},232 {x-8},244 {x+2},222 {x+14},240 {x+24},300',"#3b1c57",r=3,w=5)
    o+=X('-20,330 -20,232 60,214 130,244 210,226 300,262 380,250 450,266 540,248 620,264 700,224 780,246 850,212 920,236 920,330',"#5b3a4c",[('-20,290 920,290 920,340 -20,340',"#452b3b")],8,w=6)
    o+=tribuene(-1,"#5b3a4c",130)+tribuene(1,"#5b3a4c",130)+leute((20,6),seite(-1,130),["#7b35b0","#c6e03a","#4f8a80"],4,15,8)+leute((20,6),seite(1,130),["#7b35b0","#c6e03a","#4f8a80"],4,15,9)
    o+=F('M280,284 H620 L900,540 H0Z',"#c6e03a",.35)+feld("#8fd13a","#a8e34a","#fff")+''.join(f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{w*.28}" fill="{c}" stroke="{INK}" stroke-width="3"/>' for x,y,w,c in((330,452,44,"#e0632a"),(620,400,26,"#7b35b0"),(540,476,34,"#4bc2c9")))
    return o+f'<g transform="translate(212,470)"><circle cy="-26" r="54" fill="#eaff6a" opacity=".3"/>'+Y('M-18,30 Q-20,-14 0,-18 Q20,-14 18,30Z',"#d9f27a",w=4)+C(0,-32,15,"#eaff9a",1).replace('stroke-width="7"','stroke-width="4"')+Y('M-22,-38 H22 L14,-50 H-14Z',"#4f8a80",w=4)+L('M22,34 V-30 M12,-30 h20 M12,-30 v-12 M22,-30 v-12 M32,-30 v-12',4)+'</g>'
def innenhof():
    o=grad("h","#b89c63","#efe3c0")+R(0,0,900,302,"#c9ad72",0)
    for x in range(8,900,64):
        for y in(14,84,154,224):o+=R(x,y,46,56,"#f7ecc8" if (x//64+y)%3 else "#8a7446",1,3).replace('stroke-width="4"','stroke-width="3"')+L(f'M{x+23},{y} v56 M{x},{y+26} h46',2.5)
    o+=L('M0,78 H900 M0,148 H900 M0,218 H900',4,"#6b5433")
    o+=X('330,300 330,96 570,96 570,300',"#d9c48e",[('452,80 600,80 600,320 452,320',"#bfa668")],4,w=6)+X('312,100 450,36 588,100',"#22406b",r=4,w=6)+''.join(X(f'{346+i*62},300 {346+i*62},204 {368+i*62},204 {368+i*62},300',"#f3ead2",r=3,w=4) for i in range(4))+X('360,120 540,120 540,188 360,188',"#22262a",r=6,w=5)+T(450,146,"ES SPIELT NUMMER",13,"#f3ead2")+T(450,178,"313",32,"#ff9a3c")
    o+=tribuene(-1,"#6b5433")+tribuene(1,"#6b5433")
    def sc(x,y,q,r):
        if r.random()<.3:f=r.choice(["#22406b","#2b2b33","#8f2f25"]);return L(f'M{x:.0f},{y:.0f} v{-q*2.4:.0f}',q*.25)+f'<path d="M{x-q*2.3:.0f},{y-q*1.7:.0f} Q{x:.0f},{y-q*4.6:.0f} {x+q*2.3:.0f},{y-q*1.7:.0f}Z" fill="{f}" stroke="{INK}" stroke-width="{q*.25:.1f}"/>'
        if r.random()<.25:return f'<rect x="{x-q*.8:.0f}" y="{y+q*1.0:.0f}" width="{q*1.6:.0f}" height="{q*1.0:.0f}" fill="#fff" stroke="{INK}" stroke-width="{q*.2:.1f}"/>'
        return ""
    o+=leute((20,6),seite(-1),["#efe4c6","#22406b","#5c5262"],4,15,10,sc)+leute((20,6),seite(1),["#efe4c6","#22406b","#5c5262"],4,15,11,sc)+feld("#6c9a55","#7aa862")
    r=random.Random(4)
    for _ in range(26):
        x,y,s=r.uniform(40,860),r.uniform(20,480),r.uniform(.5,1.2)
        if 330<x<570 and 80<y<215:continue
        o+=f'<g transform="translate({x:.0f},{y:.0f}) rotate({r.uniform(-60,60):.0f}) scale({s:.2f})"><rect x="-11" y="-15" width="22" height="30" fill="#fbf5e2" stroke="{INK}" stroke-width="2.5"/><path d="M-6,-7 h12 M-6,-1 h12 M-6,5 h7" stroke="#7d97b8" stroke-width="2"/></g>'
    return o
ST_=[("falken","Exerzierplatz","Schlossinsel",exerzierplatz,"Gejubelt wird auf Kommando, aber ehrlich."),
("rammer","Alte Gießhalle","Hammerfeld",giesshalle,"Bitte eigenen Löffel mitbringen."),
("sturm","Landefeld","Hohenanker",landefeld,"Hüte werden nach dem Spiel sortiert."),
("mauer","Gefängnishof","Eisenwall",gefaengnishof,"Gäste werden beim Einlass und beim Auslass gezählt."),
("jaeger","Hof der Pfandkammer","Pfandwinkel",pfandhof,"Ihr Sessel ist vermutlich auch da."),
("schatten","– –","kein Eintrag",siegelgrund,"Dieses Bild zeigt nichts."),
("gold","Der Krater","Südufer",krater,"Entstanden an einem Dienstag."),
("amt","Innenhof des Zentralarchivs","Registratur",innenhof,"Bitte ziehen Sie vor dem Anpfiff eine Nummer.")]
def karte(x):
    ti,n,bz,f,sp_=x;t=S.TEAM[ti];fb={"amt":t["zweit"],"mauer":"#5d6064","sturm":"#2f6f9c","jaeger":"#94600f"}.get(ti,t["haupt"])
    o=R(0,0,W,H_,"#ecdfbf",0,14)+f'<clipPath id="sc{ti}"><rect x="22" y="22" width="856" height="488" rx="8"/></clipPath><g clip-path="url(#sc{ti})">{f()}</g><rect x="22" y="22" width="856" height="488" rx="8" fill="none" stroke="{INK}" stroke-width="5"/><rect x="9" y="9" width="882" height="582" rx="9" fill="none" stroke="{fb}" stroke-width="4"/>'
    o+=S.wappen(ti,66,549,.5)+T(450,551,("Gruß von der " if n.startswith("Alte") else "Gruß vom ")+n.replace("Alte ","Alten ").replace("Der ","") if ti!="schatten" else "Gruß von – –",32 if len(n)<22 else 28,fb,x2='font-style="italic" font-weight="700"')
    return o+T(450,579,f"{bz} · {sp_}",16.5,"#6b4a2a",x2='font-style="italic"')+(R(812,526,52,44,"#e2d1a6",0)+f'<rect x="812" y="524" width="54" height="50" fill="#e2d1a6" stroke="{fb}" stroke-width="2.5" stroke-dasharray="5 3"/>'+T(839,547,"KÖNIGL.",9.5,fb)+T(839,564,"5 Pf",13,fb))
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True);KA=[karte(x) for x in ST_]
    for x,k in zip(ST_,KA):open(f'{OUT}/{x[0]}.svg',"w").write(K.svg(W,H_,k))
    for sp_,na in((2,"tafel"),)+(((1,"hoch"),) if "hoch" in sys.argv else ()):
        g=24;ze=-(-8//sp_);w=sp_*W+(sp_+1)*g;h=ze*H_+(ze+1)*g
        open(f"{OUT}/{na}.svg","w").write(K.svg(w,h,R(0,0,w,h,"#2a211b",0)+''.join(f'<g transform="translate({g+i%sp_*(W+g)},{g+i//sp_*(H_+g)})">{k}</g>' for i,k in enumerate(KA))))
