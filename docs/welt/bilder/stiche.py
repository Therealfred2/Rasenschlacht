"""Detaillierte Stiche fuer den Anzeiger. Nur Schwarz und Papierweiss, 824 x 452 bzw. frei skalierbar."""
import math,random
from portraet import weich,INK
W_="#fff"
l=lambda d,w=1.6,c=INK,o="":f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {o}/>'
p=lambda d,f=W_,w=1.8,o="":f'<path d="{d}" fill="{f}" stroke="{INK}" stroke-width="{w}" stroke-linejoin="round" {o}/>'
k=lambda x,y,r,f=W_,w=1.6:f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{f}" stroke="{INK}" stroke-width="{w}"/>'
_c=[0]
def schr(form,winkel,ab,w,bb,kreuz=0):
    """Schraffur innerhalb einer Form (Pfad), bb = x0,y0,x1,y1"""
    _c[0]+=1;x0,y0,x1,y1=bb;r=math.hypot(x1-x0,y1-y0)/2+4;mx,my=(x0+x1)/2,(y0+y1)/2;o=""
    for g in((winkel,winkel+90) if kreuz else (winkel,)):
        d="";t=-r
        while t<r:d+=f'M{-r:.0f},{t:.1f} H{r:.0f} ';t+=ab
        o+=f'<path d="{d}" stroke="{INK}" stroke-width="{w}" transform="translate({mx:.1f},{my:.1f}) rotate({g})"/>'
    return f'<clipPath id="sg{_c[0]}"><path d="{form}"/></clipPath><g clip-path="url(#sg{_c[0]})">{o}</g>'

def zuschauer(x,y,q,r,loeffel=.4):
    """Ein Kopf mit Gesicht, Muetze, Bart oder Ohren; q = Kopfradius"""
    o="";w=max(.8,q*.16);sch=r.random()
    o+=p(f'M{x-q*1.6:.1f},{y+q*3.2:.1f} Q{x-q*1.7:.1f},{y+q*1.1:.1f} {x-q*.5:.1f},{y+q*.9:.1f} H{x+q*.5:.1f} Q{x+q*1.7:.1f},{y+q*1.1:.1f} {x+q*1.6:.1f},{y+q*3.2:.1f}Z',INK if sch<.45 else W_,w)
    if sch>=.45 and q>4:o+=l(''.join(f'M{x-q*1.3+i*q*.42:.1f},{y+q*1.5:.1f} V{y+q*3:.1f} ' for i in range(7)),w*.6)
    v=r.random()
    if v<.2:o+=p(f'M{x-q*.8:.1f},{y:.1f} L{x-q*1.9:.1f},{y-q*.7:.1f} L{x-q*.7:.1f},{y-q*.4:.1f}Z M{x+q*.8:.1f},{y:.1f} L{x+q*1.9:.1f},{y-q*.7:.1f} L{x+q*.7:.1f},{y-q*.4:.1f}Z',W_,w)
    o+=k(x,y,q,W_,w)
    if q>4.2:
        o+=f'<circle cx="{x-q*.35:.1f}" cy="{y+q*.02:.1f}" r="{q*.12:.1f}" fill="{INK}"/><circle cx="{x+q*.35:.1f}" cy="{y+q*.02:.1f}" r="{q*.12:.1f}" fill="{INK}"/>'
        if r.random()<.55:o+=f'<path d="M{x:.1f},{y+q*.36:.1f} Q{x-q*.4:.1f},{y+q*.2:.1f} {x-q*.75:.1f},{y+q*.55:.1f} Q{x-q*.3:.1f},{y+q*.66:.1f} {x:.1f},{y+q*.52:.1f} Q{x+q*.3:.1f},{y+q*.66:.1f} {x+q*.75:.1f},{y+q*.55:.1f} Q{x+q*.4:.1f},{y+q*.2:.1f} {x:.1f},{y+q*.36:.1f}Z" fill="{INK}"/>'
        else:o+=f'<ellipse cx="{x:.1f}" cy="{y+q*.52:.1f}" rx="{q*.2:.1f}" ry="{q*.24:.1f}" fill="{INK}"/>'
    h=r.random()
    if h<.42:o+=p(f'M{x-q*1.05:.1f},{y-q*.3:.1f} Q{x-q*.9:.1f},{y-q*1.35:.1f} {x:.1f},{y-q*1.3:.1f} Q{x+q*.95:.1f},{y-q*1.3:.1f} {x+q*1.0:.1f},{y-q*.35:.1f} L{x+q*1.45:.1f},{y-q*.12:.1f}Z',INK if r.random()<.6 else W_,w)      # Schiebermuetze
    elif h<.6:o+=p(f'M{x-q*1.35:.1f},{y-q*.45:.1f} H{x+q*1.35:.1f} M{x-q*.75:.1f},{y-q*.45:.1f} V{y-q*1.9:.1f} H{x+q*.75:.1f} V{y-q*.45:.1f}Z',INK,w)  # Zylinder
    elif h<.76:o+=p(f'M{x-q*1.0:.1f},{y+q*.1:.1f} Q{x-q*1.1:.1f},{y-q*1.25:.1f} {x:.1f},{y-q*1.2:.1f} Q{x+q*1.1:.1f},{y-q*1.25:.1f} {x+q*1.0:.1f},{y+q*.1:.1f} Q{x:.1f},{y-q*.7:.1f} {x-q:.1f},{y+q*.1:.1f}Z',W_,w)+(''.join(f'<circle cx="{x+a*q:.1f}" cy="{y-q*b:.1f}" r="{q*.11:.1f}" fill="{INK}"/>' for a,b in((-.5,.72),(0,.98),(.5,.72))))  # Kopftuch
    else:o+=f'<path d="M{x-q:.1f},{y-q*.1:.1f} Q{x-q:.1f},{y-q*1.15:.1f} {x:.1f},{y-q*1.08:.1f} Q{x+q:.1f},{y-q*1.15:.1f} {x+q:.1f},{y-q*.1:.1f} Q{x+q*.4:.1f},{y-q*.65:.1f} {x-q:.1f},{y-q*.1:.1f}Z" fill="{INK}"/>'
    if r.random()<loeffel:
        a=r.uniform(-.5,.5);x1,y1=x+q*1.4,y+q*1.4;x2,y2=x1+a*q*2,y1-q*3.4
        o+=l(f'M{x1:.1f},{y1:.1f} L{x2:.1f},{y2:.1f}',w*2.6)+l(f'M{x1:.1f},{y1:.1f} L{x2:.1f},{y2:.1f}',w*1.1,W_)+f'<ellipse cx="{x2:.1f}" cy="{y2-q*.5:.1f}" rx="{q*.42:.1f}" ry="{q*.62:.1f}" fill="{W_}" stroke="{INK}" stroke-width="{w}" transform="rotate({a*50:.0f},{x2:.1f},{y2:.1f})"/>'
    return o

def spieler(x,y,s,pose,dunkel=1,q=1):
    """Kleine Figur, Fuesse bei x,y. pose: lauf, block, wurf, sitz, fang, steh"""
    f=INK if dunkel else W_;g=W_ if dunkel else INK
    gl=lambda d,w=8:l(d,w+2.6)+l(d,w-1.2,f if dunkel else W_);b=lambda d:l(d,9)+l(d,5.6,W_)
    rum=lambda dx=0,dy=0,rot=0,h="":f'<g transform="translate({dx},{dy}) rotate({rot})">'+p('M-11,-54 Q0,-60 11,-54 L8,-28 H-8Z',f,2)+p('M-18,-50 Q-13,-60 -3,-56 L-6,-46 Q-12,-48 -17,-43Z M18,-50 Q13,-60 3,-56 L6,-46 Q12,-48 17,-43Z',W_ if dunkel else INK,1.8)+k(0,-66,9,W_,2)+p('M-9.5,-64 Q-10,-77 0,-77 Q10,-77 9.5,-64 Q0,-70 -9.5,-64Z',INK,1.6)+l('M-7,-62 Q0,-58 7,-62',2)+h+'</g>'
    o=f'<ellipse cx="0" cy="1" rx="22" ry="4" fill="{INK}"/>'
    if pose=="lauf":o+=b('M2,-30 L14,-18 L8,-2 M-2,-30 L-12,-16 L-24,-12')+gl('M-12,-48 L-20,-36 L-10,-28')+rum(rot=8)+gl('M14,-46 L24,-38 L30,-48')
    if pose=="steh":o+=b('M4,-30 L9,-16 L9,-1 M-4,-30 L-9,-16 L-9,-1')+gl('M-13,-48 L-22,-34 L-16,-24 M13,-48 L22,-34 L16,-24')+rum()
    if pose=="block":o+=b('M4,-26 L16,-16 L12,-1 M-4,-26 L-16,-14 L-22,-1')+rum(2,2,24)+gl('M14,-38 L30,-34 L36,-44 M8,-34 L26,-24 L34,-30')
    if pose=="wurf":o+=b('M4,-30 L14,-16 L16,-1 M-4,-30 L-10,-15 L-18,-1')+gl('M-13,-49 L-26,-54 L-34,-46')+rum(rot=-8)+gl('M12,-52 L24,-66 L18,-84')
    if pose=="fang":o+=b('M4,-34 L10,-22 L4,-10 M-4,-34 L-12,-22 L-20,-16')+gl('M-12,-54 L-16,-74 L-8,-88 M12,-54 L16,-74 L8,-88')+rum(0,-4)
    if pose=="sitz":o+=gl('M-12,-32 L-25,-18 L-29,-3')+rum(-4,24,-12)+b('M-6,-5 L20,-17 L38,-3 M-4,-3 L10,-5 L31,3')+p('M36,-9 q10,-3 10,7 h-10Z M29,-2 q10,-3 10,7 h-10Z',INK,1.4)+gl('M6,-32 L16,-22 L20,-14')+l('M-22,-60 l-8,-5 M-14,-66 l-3,-9 M-3,-66 l4,-8',2)
    return f'<g transform="translate({x},{y}) scale({s*q},{s})">{o}</g>'

def giesshalle():
    """Die Alte Giesshalle beim ersten Pass seit Jahren"""
    r=random.Random(17);o=f'<rect width="824" height="452" fill="{W_}"/>';vx,vy=412,176
    # Rueckwand: Ziegel mit Verlauf, dunkler zum Dach
    y=20;i=0
    while y<214:
        t=(214-y)/194;o+=l(f'M0,{y:.1f} H824',.5+1.9*t**1.5);y+=5.2;i+=1
    for j in range(24):
        yy=100+j*4.8;o+=l(''.join(f'M{x+(j%2)*9},{yy:.1f} v4.6 ' for x in range(236,592,18)),.8)
    # Lichtstrahlen aus den Oberlichtern
    for a,b in((250,300),(368,392),(470,500),(586,560)):o+=f'<path d="M{a},34 h26 L{b+64},214 H{b-34}Z" fill="{W_}" opacity=".62"/>'
    # Dach: Pfetten zum Fluchtpunkt, Bindern mit Fachwerk
    for x in range(-60,900,60):o+=l(f'M{x},-4 L{vx+(x-vx)*.42:.0f},{84 if abs(x-vx)<330 else 104}',3.4)+l(f'M{x},-4 L{vx+(x-vx)*.42:.0f},{84 if abs(x-vx)<330 else 104}',1.1,W_)
    for n,(rx,top,b,dicke) in enumerate(((186,78,214,13),(262,50,232,19),(362,14,262,27),(500,-34,310,38))):
        hh=b-top;P=lambda a,d=0:(vx+(rx-d)*math.cos(a),b-(hh-d)*math.sin(a));N=26+n*6
        a1=[P(math.pi*i/N) for i in range(N+1)];a2=[P(math.pi*i/N,dicke) for i in range(N+1)]
        f="M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in a1)+" L"+" L".join(f"{x:.1f},{y:.1f}" for x,y in reversed(a2))+"Z"
        o+=p(f,W_,2+n*.5)+l("".join(f"M{a1[i][0]:.1f},{a1[i][1]:.1f} L{a2[i+1][0]:.1f},{a2[i+1][1]:.1f} M{a2[i][0]:.1f},{a2[i][1]:.1f} L{a1[i+1][0]:.1f},{a1[i+1][1]:.1f} " for i in range(N)),.9+n*.45)
        o+=l("M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in a1),2.4+n)+l("M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in a2),2+n*.7)+''.join(k(*P(math.pi*i/N,dicke/2),1+n*.45,INK,.6) for i in range(0,N+1,2))
    # Ofen: Mauerbogen, Glut, Strahlen, Zahnrad, Rohre, Schild
    of='M346,214 V146 Q346,96 412,96 Q478,96 478,146 V214Z';oi='M364,214 V150 Q364,114 412,114 Q460,114 460,150 V214Z'
    o+=p(of,W_,3)+''.join(l(f'M{412+48*math.cos(a):.1f},{150-37*math.sin(a):.1f} L{412+66*math.cos(a):.1f},{148-52*math.sin(a):.1f}',1.5) for a in[math.pi*i/14 for i in range(15)])+l(''.join(f'M346,{y} h18 M460,{y} h18 ' for y in range(158,214,9)),1.4)+p(oi,W_,3)
    o+=''.join(l(f'M412,196 L{412+90*math.cos(a):.0f},{196-90*math.sin(a):.0f}',1.0) for a in[math.pi*i/22 for i in range(23)]).replace('<path','<path clip-path="url(#ofen)"')+f'<clipPath id="ofen"><path d="{oi}"/></clipPath>'+p('M382,214 Q376,190 392,176 Q390,190 400,192 Q398,166 414,152 Q412,172 424,182 Q430,172 428,164 Q446,186 440,214Z',W_,1.8)+p('M398,214 Q394,200 406,190 Q408,202 416,198 Q428,204 424,214Z',INK,1)
    o+=p('M360,74 H464 V92 H360Z',W_,2)
    for zx,zy,zr,n in((300,150,25,12),(330,184,15,9),(528,158,28,14)):o+=p("M"+" L".join(f"{zx+(zr+(4 if j%4 in(0,1) else 0))*math.cos(j*math.pi/(2*n)):.1f},{zy+(zr+(4 if j%4 in(0,1) else 0))*math.sin(j*math.pi/(2*n)):.1f}" for j in range(4*n))+"Z",W_,1.6)+k(zx,zy,zr*.72,W_,1.2)+''.join(l(f'M{zx},{zy} L{zx+zr*.72*math.cos(a):.1f},{zy+zr*.72*math.sin(a):.1f}',1.8) for a in[j*math.pi/3 for j in range(6)])+k(zx,zy,zr*.2,INK,1)
    for d in('M250,214 V122 Q250,110 262,110 H282','M572,214 V112 Q572,100 560,100 H494','M590,214 V96'):o+=l(d,9)+l(d,5.4,W_)+l(d,1,INK,'stroke-dasharray="1 7"')
    o+=k(572,150,9,W_,1.8)+l('M572,150 l4,-5',1.6)+k(250,160,9,W_,1.8)+l('M250,160 l-4,-5',1.6)
    # Laufkran mit Giesspfanne
    o+=p('M470,66 H812 V84 H470Z',W_,2.4)+l(''.join(f'M{470+i*18},66 l9,18 l9,-18 ' for i in range(19)),1.3)+p('M632,58 h52 v14 h-52Z',INK,1.6)+k(642,60,5,W_)+k(674,60,5,W_)
    for x in(644,672):o+=''.join(f'<ellipse cx="{x}" cy="{78+i*7}" rx="{2.6 if i%2 else 1.4}" ry="4.4" fill="none" stroke="{INK}" stroke-width="1.6"/>' for i in range(6))
    pf='M-42,-32 H42 L32,34 Q0,44 -32,34Z';o+='<g transform="translate(660,150) rotate(20)">'+p('M-46,-6 Q-52,-46 0,-50 Q52,-46 46,-6',"none",4)+p(pf,W_,2.6)+schr('M4,-32 H42 L32,34 Q18,40 4,40Z',0,3.2,1.3,(4,-32,42,40),1)+schr('M-42,-32 H4 V40 Q-20,40 -32,34Z',0,5,.9,(-42,-32,4,40))+l('M-40,-20 H40 M-34,22 H34',3)+''.join(k(-34+i*11.4,-20,1.7,W_,1) for i in range(7))+''.join(k(-28+i*11.4,22,1.7,W_,1) for i in range(6))+p('M42,-32 l12,-6 l-2,12 l-11,4Z',W_,2)+'</g>'
    gu='M706,136 Q728,150 730,196 L732,238 H718 L716,196 Q714,160 698,146Z';o+=p(gu,W_,2)+l('M710,146 Q724,160 724,232 M716,158 Q722,180 722,214',.9)
    o+=''.join(l(f'M{x:.0f},{y:.0f} l{a:.0f},{b:.0f}',1.1) for x,y,a,b in[(725+math.cos(t)*u,232+math.sin(t)*u*.8,math.cos(t)*8,math.sin(t)*7) for t,u in((r.uniform(3.3,6.1),r.uniform(12,54)) for _ in range(46))])
    o+=''.join(k(x,y,q,W_,1.3)+l(f'M{x-q*.5:.0f},{y-q*.3:.0f} q{q*.5:.0f},{-q*.4:.0f} {q:.0f},0',.8) for x,y,q in((744,150,10),(757,136,13),(772,118,15),(790,100,17),(768,142,9)))
    # Feld
    F=lambda u,t:(vx+(u-.5)*(212+700*t),216+240*t)
    e=lambda u,t:"{:.1f},{:.1f}".format(*F(u,t));fe=f'M{e(0,0)} L{e(1,0)} L{e(1,1)} L{e(0,1)}Z';o+=p(fe,W_,2.5)
    for i in range(60):
        t=(i/60)**1.7
        if i%2:a,b=F(0,t),F(1,t);o+=l(f'M{a[0]+4:.0f},{a[1]:.1f} H{b[0]-4:.0f}',.5+.5*t,INK,f'stroke-dasharray="{3+9*t:.1f} {2+5*t:.1f}"')
    for _ in range(420):
        t=r.random()**.7;x,y=F(r.random(),t);h=1.5+5*t;o+=l(f'M{x-h*.4:.1f},{y:.1f} l{h*.3:.1f},{-h:.1f} l{h*.25:.1f},{h:.1f}',.6+.5*t)
    for i in range(1,9):
        t=(i/9)**1.75;a,b=F(0,t),F(1,t);o+=l(f'M{a[0]:.0f},{a[1]:.1f} H{b[0]:.0f}',3+7*t,W_)+l(f'M{a[0]:.0f},{a[1]-1.5-3.4*t:.1f} H{b[0]:.0f} M{a[0]:.0f},{a[1]+1.5+3.4*t:.1f} H{b[0]:.0f}',.9)
    d='M412,216 v-16 M392,200 h40 M392,200 v-34 M432,200 v-34';o+=l(d,6.4)+l(d,3,W_)
    # Tribuenen
    for s in(-1,1):
        T=lambda u,v:((lambda t:(F(0 if s<0 else 1,t)[0]+s*(8+14*t+v*(80+330*t)),216+240*t-4-v*(34+118*t)))(u**1.5))
        q=lambda u,v:"{:.1f},{:.1f}".format(*T(u,v));U=[i/10 for i in range(11)]
        o+=p("M"+" L".join(q(u,-.04) for u in U)+" L"+" L".join(q(u,1.15) for u in reversed(U))+"Z",W_,2.4)
        for v in[i/7 for i in range(9)]:o+=l("M"+" L".join(q(u,v) for u in U),1)
        fl="M"+" L".join(q(u,-.04) for u in U)+" L"+" L".join(q(u,1.15) for u in reversed(U))+"Z";xs=[T(u,v)[0] for u in(0,1) for v in(0,1.15)];o+=schr(fl,45,4,.9,(min(xs),60,max(xs),456))
        for v in[i/6 for i in range(6,-1,-1)]:
            n=17
            for i in range(n):
                u=(i+.5*(int(round(v*6))%2)+.2)/n;x,y=T(u,v);z=2.6+9.4*u**1.5
                if -20<x<844:o+=zuschauer(x,y-z*.6,z,r)
        ba=[T(u,-.08) for u in U];o+=l("M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in ba),5)+l("M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in ba),1.8,W_)+''.join(l(f'M{x:.1f},{y:.1f} v{4+12*(i/10)**1.5:.1f}',2.4) for i,(x,y) in enumerate(ba))
    # Banner
    for x,y,t in((176,120,-6),):o+=f'<g transform="translate({x},{y}) rotate({t})">'+l('M-34,46 V-4 M34,46 V-4',4)+p('M-38,-14 H38 V12 L30,18 L22,12 L14,18 L6,12 L-2,18 L-10,12 L-18,18 L-26,12 L-38,18Z',W_,2)+p('M-9,-8 Q0,-12 9,-8 L6,4 Q0,9 -6,4Z',INK,1)+l('M-8,-6 q-12,-7 -14,3 q0,8 8,5 M8,-6 q12,-7 14,3 q0,8 -8,5',2.6)+'</g>'
    # Spieler: Rammboecke dunkel, Gegner hell
    sp=[(300,268,.5,"steh",0),(520,262,.48,"lauf",0),(410,258,.46,"steh",0),
        (330,318,.74,"block",1,1),(374,322,.76,"block",1,1),(414,324,.78,"block",1,1),(456,322,.76,"block",1,-1),(498,318,.74,"block",1,-1),
        (352,302,.68,"block",0,-1),(436,300,.68,"block",0,1),(486,304,.68,"block",0,-1),
        (232,300,.66,"lauf",1,-1),(590,296,.66,"fang",1,1),(560,316,.72,"lauf",0,1),
        (470,392,1.08,"block",1,1),(356,398,1.12,"wurf",1,1),
        (212,382,1.0,"sitz",0,1),(270,414,1.12,"sitz",0,1),(560,412,1.12,"sitz",0,-1)]
    for a in sorted(sp,key=lambda a:a[1]):o+=spieler(*a)
    # Ball mit Flugbahn
    o+=l('M392,296 Q470,196 566,214',2,W_,'')+l('M388,300 Q470,190 570,220',1.7,INK,'stroke-dasharray="2 7"')+'<g transform="translate(474,212) rotate(-18)">'+p('M-15,0 Q-7,-9 0,-9 Q7,-9 15,0 Q7,9 0,9 Q-7,9 -15,0Z',W_,2.2)+l('M-9,-5 Q-6,0 -9,5 M9,-5 Q6,0 9,5 M-4,0 h8',1.5)+schr('M-15,0 Q-7,9 0,9 Q7,9 15,0Z',0,2.4,.9,(-15,0,15,9))+'</g>'+l('M444,226 l-14,6 M446,218 l-12,2 M450,232 l-10,8',1.4)
    # Feldpruefer mit Zylinder und Kette
    o+='<g transform="translate(118,430) scale(1.02)">'+p('M-14,0 V-30 Q-16,-58 0,-60 Q16,-58 14,-30 V0 H4 V-22 H-4 V0Z',INK,2)+k(0,-70,9,W_,2)+p('M-15,-76 H15 M-10,-76 V-98 H10 V-76Z',INK,2)+l('M-5,-66 q5,3 10,0',2)+l('M12,-50 L34,-34',7)+'</g>'+''.join(f'<ellipse cx="{156+i*10}" cy="{398+abs(i-5)*-1.4+8:.1f}" rx="5.6" ry="3" fill="none" stroke="{INK}" stroke-width="1.7"/>' for i in range(5))
    return o

def sonne(w=262,h=132):
    """Holzschnitt-Sonne mit Gesicht, halb im Qualm"""
    x,y=w/2,62;o=""
    for i in range(24):
        a=i*math.pi/12;c,s=math.cos(a),math.sin(a)
        if i%2==0:o+=p(f'M{x+33*math.cos(a-.10):.1f},{y+33*math.sin(a-.10):.1f} L{x+57*c:.1f},{y+57*s:.1f} L{x+33*math.cos(a+.10):.1f},{y+33*math.sin(a+.10):.1f}Z',W_,1.7)+f'<path d="M{x+33*c:.1f},{y+33*s:.1f} L{x+57*c:.1f},{y+57*s:.1f} L{x+33*math.cos(a+.10):.1f},{y+33*math.sin(a+.10):.1f}Z" fill="{INK}"/>'
        else:
            q=[(x+t*c+m_*s,y+t*s-m_*c) for t,m_ in((34,0),(40,4),(46,-4),(53,2))];o+=l(f'M{q[0][0]:.1f},{q[0][1]:.1f} Q{q[1][0]:.1f},{q[1][1]:.1f} {(q[1][0]+q[2][0])/2:.1f},{(q[1][1]+q[2][1])/2:.1f} T{q[3][0]:.1f},{q[3][1]:.1f}',2.6)
    o+=k(x,y,32,W_,2.6)+k(x,y,28.5,"none",.9)
    ha=f'M{x+4},{y-29} A29,29 0 0 1 {x+4},{y+29} Q{x+20},{y} {x+4},{y-29}Z';o+=schr(ha,45,2.8,.9,(x+2,y-30,x+31,y+30))
    for s in(-1,1):o+=p(f'M{x+s*4.5},{y-6} Q{x+s*11},{y-13} {x+s*18.5},{y-6} Q{x+s*11},{y-1.5} {x+s*4.5},{y-6}Z',W_,1.5)+f'<circle cx="{x+s*11}" cy="{y-6.4}" r="2.7" fill="{INK}"/>'+l(f'M{x+s*3},{y-12} Q{x+s*10},{y-20} {x+s*21},{y-12}',2.3)+l(f'M{x+s*6},{y-.4} q{s*5},3 {s*11},-1',.9)+l(f'M{x+s*19},{y+5} q{s*3},4 {s*1},9',1)
    o+=l(f'M{x-2},{y-7} Q{x-3},{y+3} {x-5},{y+5.5} Q{x},{y+9} {x+5},{y+5.5}',1.7)+f'<path d="M{x},{y+10} Q{x-7},{y+6.5} {x-13},{y+12} Q{x-18},{y+15} {x-20},{y+9} Q{x-21},{y+19} {x-12},{y+18} Q{x-4},{y+17.5} {x},{y+13.5} Q{x+4},{y+17.5} {x+12},{y+18} Q{x+21},{y+19} {x+20},{y+9} Q{x+18},{y+15} {x+13},{y+12} Q{x+7},{y+6.5} {x},{y+10}Z" fill="{INK}"/>'+l(f'M{x-6},{y+21} Q{x},{y+24} {x+6},{y+21}',1.8)
    # Qualm davor
    def wolke(d,bb):return p(d,W_,2.2)+schr(d,0,3.6,.8,bb)
    o+=wolke('M6,112 Q-2,98 16,94 Q18,78 38,84 Q50,68 68,82 Q86,78 88,94 Q104,96 98,112Z',(0,99,104,112))+wolke(f'M{w-92},116 Q{w-102},102 {w-84},98 Q{w-82},82 {w-62},88 Q{w-48},72 {w-32},88 Q{w-12},86 {w-14},102 Q{w},106 {w-6},116Z',(w-100,104,w,116))
    o+=l('M26,96 q8,-8 16,-2 M56,92 q8,-7 15,0 M190,100 q8,-7 15,0 M218,96 q8,-7 14,1',1.5)+l(f'M0,118 H{w*.42:.0f} M{w*.58:.0f},122 H{w} M30,124 H84 M{w-70},128 H{w-20}',1.6)
    return o
