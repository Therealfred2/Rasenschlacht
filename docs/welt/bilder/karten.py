import math,random,sys,os
OUT=sys.argv[1] if len(sys.argv)>1 else "aus";W,H=600,900
INK="#1b1512";BR="#c79a45";BRD="#8a6425";LE="#6b4026";LED="#40251a"
S=f'stroke="{INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'
def P(d,f,x=""):return f'<path d="{d}" fill="{f}" {S} {x}/>'
def L(d,c=INK,w=3,x=""):return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {x}/>'
def C(x,y,r,f,s=1):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" {S if s else ""}/>'
def R(x,y,w,h,f,s=1,rx=0,x2=""):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}" {S if s else ""} {x2}/>'
def T(x,y,t,sz,f,font="Georgia,'DejaVu Serif',serif",x2='font-weight="700"'):return f'<text x="{x}" y="{y}" font-size="{sz}" fill="{f}" text-anchor="middle" font-family="{font}" {x2}>{t}</text>'
def riv(pts,c=BR):return ''.join(f'<circle cx="{x}" cy="{y}" r="4" fill="{c}" stroke="{INK}" stroke-width="2"/>' for x,y in pts)

# Koerperbau: Schulter, Huefte, Hoehen (y), Kopfgroesse
B={"mensch":dict(sh=104,hi=62,top=300,wa=500,kn=640,fo=745,k=48,arm=30),
   "ork":dict(sh=142,hi=86,top=292,wa=505,kn=645,fo=745,k=54,arm=42),
   "elf":dict(sh=88,hi=50,top=272,wa=482,kn=628,fo=745,k=44,arm=24),
   "zwerg":dict(sh=132,hi=92,top=415,wa=590,kn=680,fo=745,k=58,arm=38)}
SK={"mensch":"#d9a67e","ork":"#a39a90","elf":"#e6cfb4","zwerg":"#c98f6c"}

def glied(p,w,f):
    d="M"+" L".join(f"{x:.1f},{y:.1f}" for x,y in p);return L(d,INK,w+8)+L(d,f,w)
def weiter(p,l,a,q):a=math.radians(a);return(p[0]+q*l*math.sin(a),p[1]+l*math.cos(a))
def posenbein(t,b,q,w):
    """Winkel: 0 = nach unten, 90 = nach aussen, negativ = zur anderen Seite"""
    h=(300+q*b["hi"]*.52,b["wa"]+4);k=weiter(h,b["kn"]-b["wa"],w[0],q);f=weiter(k,b["fo"]-b["kn"]-14,w[1],q);d=b["hi"]
    o=glied([k,f],d*.62,t["strumpf"])
    if t.get("ringel"):
        for u in(.35,.68):
            x,y=k[0]+(f[0]-k[0])*u,k[1]+(f[1]-k[1])*u;g=math.atan2(f[1]-k[1],f[0]-k[0]);nx,ny=-math.sin(g)*d*.3,math.cos(g)*d*.3
            o+=f'<path d="M{x-nx:.1f},{y-ny:.1f} L{x+nx:.1f},{y+ny:.1f}" stroke="{t["ringel"]}" stroke-width="10"/>'
    o+=glied([h,k],d*.92,t["hose"])
    z=-w[1]*q;ri=1 if w[1]>=-25 else -1
    if len(w)>2:ri=w[2]
    o+=f'<g transform="translate({f[0]:.1f},{f[1]:.1f}) rotate({z:.0f}) scale({q*ri},1)">'+P(f'M{-d*.36},-10 H{d*.34} L{d*.75},16 Q{d*.82},32 {d*.62},32 H{-d*.38}Z',LED)+R(-d*.38,-15,d*.74,9,BR,1,2)+'</g>'
    return o,f[1]+16*max(.2,math.cos(math.radians(w[1])))+16
def posenarm(t,b,q,w):
    sch=(300+q*b["sh"]*.86,b["top"]+38);l=(b["wa"]-b["top"])
    e=weiter(sch,l*.56,w[0],q);h=weiter(e,l*.5,w[1],q);a=b["arm"];m=(e[0]+(h[0]-e[0])*.72,e[1]+(h[1]-e[1])*.72)
    o=glied([sch,e,m],a*1.45,t.get("aermel",t["haupt"]))+glied([(e[0]+(h[0]-e[0])*.66,e[1]+(h[1]-e[1])*.66),m],a*1.5,LE)
    return o,h,a
def ei(x,y,g,s=.8):return f'<g transform="translate({x:.1f},{y:.1f}) rotate({g}) scale({s})">'+P('M-58,0 Q0,-58 58,0 Q0,58 -58,0Z',"#8b4a22")+L('M-34,-20 Q-26,0 -34,20 M34,-20 Q26,0 34,20',"#f0dfb8",4)+R(-13,-10,26,20,BR,1,3)+C(0,0,4,INK,0)+L('M-44,-6 Q0,-46 44,-6',"#fff",3,'opacity=".25"')+'</g>'
def hand(h,a,w,q):
    g=-w*q;return f'<g transform="translate({h[0]:.1f},{h[1]:.1f}) rotate({g:.0f})">'+P(f'M{-a*.62},-6 Q{-a*.8},{a*.9} {-a*.3},{a*1.05} H{a*.35} Q{a*.8},{a*.9} {a*.62},-6Z',LE)+L(f'M{-a*.2},{a*.45} v{a*.42} M{a*.18},{a*.45} v{a*.42}',INK,2.5)+'</g>'

def figur(t,po=None):
    b=dict(B[t["bau"]],pose=bool(po));sh,hi,top,wa,kn,fo,k,arm=[b[x] for x in("sh","hi","top","wa","kn","fo","k","arm")]
    m,z,h,s=t["haupt"],t["zweit"],t["hose"],t.get("haut",SK[t["bau"]]);o=[];cx=300
    o.append(f'<ellipse cx="300" cy="{fo+16}" rx="{sh+60}" ry="16" fill="#000" opacity=".35"/>')
    if po:
        be=[posenbein(t,b,q,po[n]) for q,n in((-1,"beinL"),(1,"beinR"))];dy=fo+12-max(f for _,f in be)-po.get("sprung",0)
        o.append(f'<g transform="translate({300+po.get("dx",0)},{fo+12}) scale({po.get("gr",.86)}) translate(-300,{-fo-12+dy:.1f})">')
        kipp=f'<g transform="rotate({po.get("neig",0)},{cx},{wa})">'
        o.append(kipp+t.get("hinten",lambda b:"")(b)+'</g>'+(be[1][0]+be[0][0] if po.get("vorne")=="L" else be[0][0]+be[1][0])+kipp)
    else:o.append(t.get("hinten",lambda b:"")(b))
    for q in(() if po else (-1,1)):  # Beine
        x=lambda v:cx+q*v
        o.append(P(f'M{x(4)},{wa} L{x(hi)},{wa} Q{x(hi+22)},{(wa+kn)/2} {x(hi+8)},{kn} L{x(20)},{kn} Z',h))
        for i in range(1,4):o.append(L(f'M{x(18+i*hi/5)},{wa+22} L{x(20+i*hi/5.5)},{kn-8}',INK,1.5,'opacity=".45"'))
        o.append(P(f'M{x(22)},{kn} L{x(hi+6)},{kn} L{x(hi)},{fo-26} L{x(26)},{fo-26} Z',t["strumpf"]))
        if t.get("ringel"):
            for i in range(2):
                y=kn+(fo-26-kn)*(.22+.42*i);o.append(f'<path d="M{x(24)},{y} L{x(hi+3)},{y} L{x(hi+2)},{y+11} L{x(24)},{y+11}Z" fill="{t["ringel"]}"/>')
        o.append(P(f'M{x(20)},{fo-34} L{x(hi+4)},{fo-34} L{x(hi+30)},{fo-4} Q{x(hi+34)},{fo+12} {x(hi+18)},{fo+12} L{x(18)},{fo+12} Z',LED))
        o.append(R(min(x(20),x(hi+4)),fo-36,hi-16,9,BR,1,2))
    hy=wa+20
    # linker Arm (haengt), rechter Arm haelt den Ball
    if not po:
        o.append(P(f'M{cx-sh+6},{top+34} Q{cx-sh-arm-26},{(top+wa)/2} {cx-sh-arm+2},{wa-14} L{cx-sh+arm*.6},{wa-14} Q{cx-sh+4},{(top+wa)/2+10} {cx-sh+arm+12},{top+60} Z',t.get("aermel",m)))
        o.append(P(f'M{cx-sh-arm-2},{wa-18} h{arm*1.65} l5,28 h-{arm*1.65+10} Z',LE))
        o.append(P(f'M{cx-sh-arm},{wa+10} q-10,34 8,46 q22,12 {arm*1.2},-2 q12,-20 4,-44 Z',LE))
        o.append(L(f'M{cx-sh-arm+16},{wa+34} v18 M{cx-sh-arm+30},{wa+36} v18',INK,2.5))
    # Rumpf
    leib=f'M{cx-sh+6},{top+22} Q{cx},{top-14} {cx+sh-6},{top+22} L{cx+hi+12},{wa+8} Q{cx},{wa+24} {cx-hi-12},{wa+8} Z'
    o.append(P(leib,m));i=t["id"]
    o.append(f'<clipPath id="l{i}"><path d="{leib}"/></clipPath><g clip-path="url(#l{i})">')
    for v in range(-7,8):o.append(L(f'M{cx+v*24},{top-20} L{cx+v*17},{wa+30}',INK,1.6,'opacity=".28"'))
    o.append(t.get("brust",lambda b:"")(b))
    o.append(f'<path d="M{cx+22},{top-30} L{cx+260},{top-30} V{wa+40} H{cx+hi*.25} Q{cx+hi+10},{(top+wa)/2} {cx+22},{top-30}Z" fill="#000" opacity=".2"/></g>')
    if t.get("nr"):o.append(T(cx-12,(top+wa)/2+34,t["nr"],88 if t["bau"]!="elf" else 74,t["nrfarbe"],"'DejaVu Serif',Georgia,serif",f'font-weight="700" stroke="{INK}" stroke-width="7" paint-order="stroke" stroke-linejoin="round"'))
    o.append(P(f'M{cx-hi-13},{wa-10} Q{cx},{wa+8} {cx+hi+13},{wa-10} L{cx+hi+15},{wa+12} Q{cx},{wa+30} {cx-hi-15},{wa+12} Z',LE))
    o.append(R(cx-19,wa-6,38,28,BR,1,3)+R(cx-9,wa+2,18,12,LED,1,2))
    o.append(t.get("guertel",lambda b:"")(b))
    # Hals und Kopf
    hy=top-k*.95
    o.append(P(f'M{cx-k*.5},{top-k*.4} L{cx+k*.5},{top-k*.4} L{cx+k*.62},{top+16} Q{cx},{top+30} {cx-k*.62},{top+16} Z',s))
    if t["bau"]=="elf":
        for q in(-1,1):o.append(P(f'M{cx+q*k*.8},{hy+6} L{cx+q*k*1.75},{hy-26} L{cx+q*k*.85},{hy+26} Z',s))
    if t["bau"]=="ork":
        for q in(-1,1):o.append(P(f'M{cx+q*k*.85},{hy-2} L{cx+q*k*1.4},{hy-8} L{cx+q*k*.88},{hy+20} Z',s))
    br=1.0 if t["bau"]!="ork" else 1.1
    o.append(P(f'M{cx-k*.86},{hy-14} L{cx-k*.86*br},{hy+k*.45} Q{cx-k*.7*br},{hy+k*1.02} {cx},{hy+k*1.08} Q{cx+k*.7*br},{hy+k*1.02} {cx+k*.86*br},{hy+k*.45} L{cx+k*.86},{hy-14} Z',s))
    o.append(f'<path d="M{cx+k*.25},{hy-14} L{cx+k*.86},{hy-14} L{cx+k*.86*br},{hy+k*.45} Q{cx+k*.7*br},{hy+k*1.0} {cx+6},{hy+k*1.05} Q{cx+k*.55},{hy+k*.5} {cx+k*.25},{hy-14}Z" fill="#000" opacity=".16"/>')
    for q in(-1,1):
        o.append(f'<ellipse cx="{cx+q*k*.36}" cy="{hy+k*.16}" rx="{k*.15}" ry="{k*.1}" fill="#fff" stroke="{INK}" stroke-width="2.5"/>'+C(cx+q*k*.34,hy+k*.17,k*.065,INK,0))
        o.append(L(f'M{cx+q*k*.15},{hy+k*.03} L{cx+q*k*.58},{hy-k*.06}',INK,5))
    o.append(L(f'M{cx+2},{hy+k*.2} q{-k*.14},{k*.28} 2,{k*.3}',INK,3))
    o.append(L(f'M{cx-k*.26},{hy+k*.74} q{k*.26},{-k*.05} {k*.52},0',INK,3.5))
    if t["bau"]=="ork":
        for q in(-1,1):o.append(P(f'M{cx+q*k*.42},{hy+k*.78} l{q*3},{-k*.32} l{-q*k*.17},{k*.3} Z',"#f3ead2"))
    o.append(t.get("gesicht",lambda c,y,k:"")(cx,hy,k))
    # Schnurrbart: liegt auf dem Gesicht, aber unter Helm, Kinnriemen und Buegel
    if t.get("bart"):
        o.append(schnurrbart(cx,hy,k,*t["bart"]))
        if t["bau"]=="ork":
            for q in(-1,1):o.append(f'<path d="M{cx+q*k*.44},{hy+k*.98} Q{cx+q*k*.52},{hy+k*.72} {cx+q*k*.44},{hy+k*.5} Q{cx+q*k*.26},{hy+k*.72} {cx+q*k*.18},{hy+k*.98}Z" fill="#f3ead2" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>')
    # Helm
    hf=t.get("helm",LE)
    o.append(P(f'M{cx-k*1.02},{hy+2} Q{cx-k*1.08},{hy-k*1.12} {cx},{hy-k*1.14} Q{cx+k*1.08},{hy-k*1.12} {cx+k*1.02},{hy+2} Q{cx},{hy-k*.28} {cx-k*1.02},{hy+2} Z',hf))
    o.append(L(f'M{cx},{hy-k*1.12} V{hy-k*.2} M{cx-k*.56},{hy-k*.98} Q{cx-k*.68},{hy-k*.5} {cx-k*.56},{hy-k*.14} M{cx+k*.56},{hy-k*.98} Q{cx+k*.68},{hy-k*.5} {cx+k*.56},{hy-k*.14}',INK,3,'opacity=".6"'))
    o.append(L(f'M{cx-k*.72},{hy-k*.52} Q{cx-k*.6},{hy-k*.92} {cx-k*.25},{hy-k*1.0}',"#fff",6,'opacity=".3"'))
    for q in(-1,1):
        o.append(P(f'M{cx+q*k*1.02},{hy-4} L{cx+q*k*.72},{hy-6} L{cx+q*k*.74},{hy+k*.55} Q{cx+q*k*.9},{hy+k*.7} {cx+q*k*1.03},{hy+k*.42} Z',hf))
        o.append(riv([(cx+q*k*.88,hy+k*.3)]))
    o.append(t.get("kopf",lambda c,y,k:"")(cx,hy,k))
    if t.get("buegel",1):o.append(L(f'M{cx-k*.85},{hy+k*.34} Q{cx},{hy+k*.58} {cx+k*.85},{hy+k*.34}',INK,12)+L(f'M{cx-k*.85},{hy+k*.34} Q{cx},{hy+k*.58} {cx+k*.85},{hy+k*.34}',BR,6))
    # rechter Arm mit Ball
    if not po:
        by=(top+wa)/2+52;bx=cx+sh*.72+26
        o.append(P(f'M{cx+sh-6},{top+34} Q{cx+sh+arm+34},{(top+wa)/2} {cx+sh+arm-2},{by+34} Q{cx+sh+6},{by+52} {cx+sh-14},{by+30} Q{cx+sh+2},{by-20} {cx+sh-arm-12},{top+60} Z',t.get("aermel",m)))
        o.append(f'<g transform="translate({bx},{by+16}) rotate(-34) scale(.88)">'+P('M-58,0 Q0,-58 58,0 Q0,58 -58,0Z',"#8b4a22")+L('M-34,-20 Q-26,0 -34,20 M34,-20 Q26,0 34,20',"#f0dfb8",4)+R(-13,-10,26,20,BR,1,3)+C(0,0,4,INK,0)+L('M-44,-6 Q0,-46 44,-6',"#fff",3,'opacity=".25"')+'</g>')
        o.append(P(f'M{cx+sh+arm-2},{by+30} q4,26 -{arm},36 q-{arm*.9},10 -{arm*1.6},-2 q-8,-14 6,-20 q{arm*.6},2 {arm},-20 Z',LE))
    haende={}
    if po:
        for q,n in((-1,"armL"),(1,"armR")):
            a,h,ab=posenarm(t,b,q,po[n]);haende[n]=h;o.append(a)
            if po.get("ball",("",))[0]==n:o.append(ei(h[0]+po["ball"][2],h[1]+po["ball"][3],po["ball"][1]))
            o.append(hand(h,ab,po[n][1],q))
    # Schulterplatten aus Kesselblech
    pl=t.get("platte","#7d8286");g=t.get("pgr",1)
    for q in(-1,1):
        x=lambda v:cx+q*v
        o.append(P(f'M{x(sh*.42)},{top+6} Q{x(sh*.8)},{top-34*g} {x(sh+30*g)},{top+10} Q{x(sh+44*g)},{top+44*g} {x(sh+34*g)},{top+62*g} Q{x(sh)},{top+34*g} {x(sh*.5)},{top+44} Z',pl))
        o.append(P(f'M{x(sh+38*g)},{top+44*g} Q{x(sh+44*g)},{top+72*g} {x(sh+30*g)},{top+88*g} Q{x(sh+4)},{top+64*g} {x(sh*.72)},{top+62*g} L{x(sh*.7)},{top+40} Q{x(sh+6)},{top+34*g} {x(sh+38*g)},{top+44*g}Z',pl))
        o.append(riv([(x(sh*.58),top+18),(x(sh*.86),top+4),(x(sh+18*g),top+22)]))
        o.append(L(f'M{x(sh*.62)},{top-4} Q{x(sh*.86)},{top-18*g} {x(sh+16*g)},{top+4}',"#fff",4,'opacity=".35"'))
    o.append(t.get("vorn",lambda b:"")(b))
    if po:o.append(po.get("extra",lambda h,b:"")(haende,b)+'</g></g>')
    return ''.join(o)

# ---------- Hintergruende ----------
def rauch(x,y,c,n=5,sd=1):
    r=random.Random(sd);return ''.join(f'<circle cx="{x+i*24+r.randint(-8,8)}" cy="{y-i*24+r.randint(-8,8)}" r="{16+i*7}" fill="{c}" opacity="{.75-i*.11:.2f}"/>' for i in range(n))
def bg_schloss():
    a="#2b3a5c";o=R(60,300,480,460,a,0)+f'<path d="M190,300 L300,215 L410,300Z" fill="{a}"/><path d="M60,300 h70 v-70 q-35,-50 -70,0Z M470,300 h70 v-70 q-35,-50 -70,0Z" fill="{a}"/>'
    for y in range(330,700,62):
        for x in range(84,530,50):o+=R(x,y,22,38,"#f5cf6b",0,10)
    return o
def bg_huette():
    o=""
    for i,(x,h) in enumerate([(30,420),(110,300),(440,350),(520,250)]):o+=f'<path d="M{x},760 L{x+10},{h} h36 L{x+58},760Z" fill="#3a1d18"/>'+rauch(x+28,h-10,"#2c1a17",6,i)
    return o+'<path d="M0,760 V600 l70,-46 v46 l70,-46 v46 l70,-46 v46 l70,-46 v46 l70,-46 v46 l70,-46 v46 l70,-46 v46 l70,-46 v46 l40,-26 V760Z" fill="#2c1512"/>'+''.join(R(x,650,26,40,"#ff9a3c",0) for x in range(20,600,70))
def schiff(x,y,s,c):return f'<g transform="translate({x},{y}) scale({s})"><path d="M-100,0 Q-60,-42 20,-40 Q90,-34 110,0 Q90,34 20,40 Q-60,42 -100,0Z M-100,0 l-28,-30 h40Z M-100,0 l-28,30 h40Z" fill="{c}"/><path d="M-20,46 h60 l-10,20 h-40Z" fill="{c}"/><path d="M-90,-8 Q0,-22 104,-6 M-90,8 Q0,22 104,6" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/></g>'
def bg_himmel():return C(445,235,74,"#ffe9a6",0)+schiff(120,250,.95,"#41637f")+schiff(500,390,.7,"#5b7f9b")+schiff(70,470,.45,"#7b9cb3")+''.join(f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{w*.3}" fill="#8b8d8c" opacity=".8"/>' for x,y,w in[(80,700,170),(300,730,220),(520,690,170),(200,650,120),(440,640,110)])
def bg_mauer():
    o=R(0,250,600,510,"#565a5e",0)
    for j,y in enumerate(range(250,760,34)):
        for x in range(-40+(j%2)*40,600,80):o+=R(x+2,y+2,76,30,["#6a6e72","#63676b","#72767a"][(x*3+y)%3],0,2)
    o+=''.join(f'<path d="M{x},250 v-34 h40 v34Z" fill="#565a5e"/>' for x in range(0,600,75))
    return o+'<path d="M-10,420 H120 V640 H-10 M610,360 H480 V600 H610" fill="none" stroke="#33373a" stroke-width="34"/><path d="M-10,414 H114 M610,354 H486" stroke="#8b9094" stroke-width="5" fill="none"/>'+C(120,420,26,"#33373a",0)+C(480,360,26,"#33373a",0)
def bg_pfand():
    d="#4a2c14";e="#6a431e";o=R(0,640,600,120,d,0)
    o+=f'<path d="M20,640 V430 h110 v210Z M30,430 v-60 q45,-40 90,0 v60Z" fill="{e}"/>'+R(40,455,70,60,d,0)+R(40,530,70,60,d,0)
    o+=f'<path d="M430,640 v-150 h160 v150Z" fill="{e}"/>'+R(430,540,160,22,"#efe0bd",0)+''.join(R(438+i*20,540,8,14,INK,0) for i in range(8))
    o+=f'<path d="M455,490 v-90 q0,-20 20,-20 h50 q20,0 20,20 v90 h-14 v-34 h-62 v34Z" fill="{d}"/><g transform="translate(75,330) rotate(12)"><circle r="42" fill="{d}"/><circle r="34" fill="#efe0bd"/><path d="M0,0 V-24 M0,0 L16,8" stroke="{INK}" stroke-width="5"/></g>'
    r=random.Random(3);return o+''.join(C(r.randint(20,580),r.randint(560,750),7,BR,0) for _ in range(46))
def bg_rohr():
    o=""
    for i,x in enumerate([40,100,170,430,500,560]):o+=f'<path d="M{x},170 V760" stroke="#2f2f3d" stroke-width="{30-i%3*6}"/><path d="M{x-7},170 V760" stroke="#5d5d74" stroke-width="3"/>'+''.join(R(x-20,y,40,14,"#454557",0,3) for y in range(230+i*17,760,130))
    return o+''.join(f'<ellipse cx="{x}" cy="{y}" rx="13" ry="7" fill="#e9d68c" opacity=".85"/>'+C(x,y,4,INK,0) for x,y in[(100,330),(500,290),(170,560),(560,520)])
def bg_labor():
    o=""
    for x,h,c in[(50,330,"#5a2a80"),(135,430,"#7a3aa5"),(470,300,"#5a2a80"),(550,420,"#7a3aa5")]:
        o+=f'<path d="M{x-14},{h} v110 L{x-52},760 H{x+52} L{x+14},{h+110} V{h}Z" fill="{c}" opacity=".9"/><path d="M{x-36},700 L{x-24},{h+220} H{x+24} L{x+36},700Z" fill="#c6e03a" opacity=".55"/>'+rauch(x,h-14,"#c6e03a",5,x)
    return o
def bg_akten():
    o=R(0,190,600,570,"#6b5433",0);r=random.Random(5)
    for y in range(200,760,92):
        x=4
        while x<596:
            w=r.randint(14,30);h=r.randint(58,80);o+=R(x,y+82-h,w,h,r.choice(["#e8d9b0","#d3bf8d","#2d4a72","#8f2f25","#c9b27a","#f1e6c6"]),0);x+=w+2
        o+=R(0,y+82,600,10,"#3e2e19",0)
    return o

# ---------- Beigaben ----------
def v_falke(b):return P(f'M{300-b["sh"]+14},{b["top"]+10} L{300+b["hi"]-6},{b["wa"]+20} h28 L{300-b["sh"]+56},{b["top"]}Z',"#f3f1ea")+P(f'M{300+b["sh"]-14},{b["top"]+10} L{300-b["hi"]+6},{b["wa"]+20} h-28 L{300+b["sh"]-56},{b["top"]}Z',"#f3f1ea")
def k_falke(c,y,k):return P(f'M{c-9},{y-k*1.1} h18 l-3,-16 h-12Z',BR)+C(c,y-k*1.62,13,BR)+f'<path d="M{c-30},{y-k*.42} L{c-20},{y-k*.86} L{c-9},{y-k*.62} L{c},{y-k*.94} L{c+9},{y-k*.62} L{c+20},{y-k*.86} L{c+30},{y-k*.42} Q{c},{y-k*.6} {c-30},{y-k*.42}Z" fill="{BR}" {S}/>'
def schnurrbart(c,y,k,art,f):
    """Schnurrbaerte: kaiser, walross, zwirbel, menjou, versengt, buerste"""
    def h(d):return P(d,f)
    m=y+k*.58;o=""
    X=lambda q,v:c+q*k*v
    Y=lambda v:m+k*v
    if art=="kaiser":
        for q in(-1,1):o+=h(f'M{c},{Y(-.04)} Q{X(q,.22)},{Y(-.12)} {X(q,.42)},{Y(.06)} Q{X(q,.6)},{Y(.08)} {X(q,.64)},{Y(-.24)} Q{X(q,.8)},{Y(.26)} {X(q,.42)},{Y(.3)} Q{X(q,.18)},{Y(.32)} {c},{Y(.17)}Z')
    elif art=="walross":
        o=h(f'M{c},{Y(-.06)} Q{X(-1,.5)},{Y(-.16)} {X(-1,.72)},{Y(.2)} L{X(-1,.7)},{Y(.62)} L{X(-1,.5)},{Y(.46)} L{X(-1,.36)},{Y(.64)} L{X(-1,.18)},{Y(.44)} L{c},{Y(.58)} L{X(1,.18)},{Y(.44)} L{X(1,.36)},{Y(.64)} L{X(1,.5)},{Y(.46)} L{X(1,.7)},{Y(.62)} L{X(1,.72)},{Y(.2)} Q{X(1,.5)},{Y(-.16)} {c},{Y(-.06)}Z')
        o+=L(f'M{c},{Y(.04)} V{Y(.3)} M{X(-1,.3)},{Y(.08)} L{X(-1,.36)},{Y(.36)} M{X(1,.3)},{Y(.08)} L{X(1,.36)},{Y(.36)}',INK,2,'opacity=".5"')
    elif art=="zwirbel":
        for q in(-1,1):
            d=f'M{X(q,.08)},{Y(.1)} C{X(q,.45)},{Y(.04)} {X(q,.7)},{Y(.44)} {X(q,1.12)},{Y(.34)} C{X(q,1.56)},{Y(.2)} {X(q,1.54)},{Y(-.28)} {X(q,1.3)},{Y(-.24)} C{X(q,1.12)},{Y(-.2)} {X(q,1.16)},{Y(.06)} {X(q,1.32)},{Y(.0)}'
            o+=L(d,INK,15)+L(d,f,8)
        for q in(-1,1):o+=h(f'M{c},{Y(-.04)} Q{X(q,.34)},{Y(-.12)} {X(q,.66)},{Y(.24)} Q{X(q,.5)},{Y(.46)} {c},{Y(.24)}Z')
    elif art=="menjou":
        for q in(-1,1):o+=h(f'M{X(q,.03)},{Y(.02)} Q{X(q,.3)},{Y(-.06)} {X(q,.68)},{Y(.2)} Q{X(q,.3)},{Y(.26)} {X(q,.03)},{Y(.2)}Z').replace('stroke-width="4"','stroke-width="2.5"')
    elif art=="versengt":
        o=h(f'M{c},{Y(-.04)} Q{X(-1,.22)},{Y(-.12)} {X(-1,.42)},{Y(.06)} Q{X(-1,.6)},{Y(.08)} {X(-1,.64)},{Y(-.24)} Q{X(-1,.8)},{Y(.26)} {X(-1,.42)},{Y(.3)} Q{X(-1,.18)},{Y(.32)} {c},{Y(.17)}Z')
        o+=h(f'M{c},{Y(-.04)} Q{X(1,.18)},{Y(-.1)} {X(1,.32)},{Y(.0)} L{X(1,.26)},{Y(.08)} L{X(1,.38)},{Y(.13)} L{X(1,.27)},{Y(.2)} L{X(1,.32)},{Y(.29)} Q{X(1,.14)},{Y(.3)} {c},{Y(.17)}Z')
        o+=''.join(C(X(1,.46+i*.1),Y(.08-i*.1),3+i,"#8d8d86",0).replace("/>",' opacity=".8"/>') for i in range(3))
    elif art=="buerste":
        o=h(f'M{X(-1,.12)},{Y(-.02)} H{X(1,.12)} L{X(1,.62)},{Y(.34)} H{X(-1,.62)}Z')+L(' '.join(f'M{X(1,v)},{Y(.2)} V{Y(.32)}' for v in(-.4,-.24,-.08,.08,.24,.4)),INK,1.8,'opacity=".45"')
    return o
def v_schurz(b):return P(f'M{300-b["hi"]+6},{b["wa"]+14} Q300,{b["wa"]+32} {300+b["hi"]-6},{b["wa"]+14} L{300+b["hi"]+2},{b["kn"]-20} L282,{b["kn"]+2} L{300-b["hi"]-2},{b["kn"]-26}Z',LED)+riv([(300-b["hi"]+18,b["wa"]+36),(300+b["hi"]-18,b["wa"]+36)])+L(f'M330,{b["wa"]+50} l14,26 l-10,4 l12,24',"#8d5a38",3)
def k_ramm(c,y,k):
    o=""
    for q in(-1,1):
        d=f'M{c+q*k*.8},{y-k*.7} C{c+q*k*1.7},{y-k*1.35} {c+q*k*2.35},{y-k*.35} {c+q*k*1.75},{y+k*.1} C{c+q*k*1.4},{y+k*.3} {c+q*k*1.25},{y-k*.05} {c+q*k*1.5},{y-k*.22}'
        o+=L(d,INK,27)+L(d,"#8a8f92",19)+L(d,INK,19,'stroke-dasharray="3 17" style="stroke-linecap:butt" opacity=".6"')
    return o
def russ(b):
    r=random.Random(9);return ''.join(C(r.randint(170,430),r.randint(b["top"],b["wa"]),r.randint(3,13),"#1b1512",0).replace("/>",' opacity=".28"/>') for _ in range(34))
def h_schal(b):y=b["top"];return P(f'M320,{y+4} C420,{y-60} 470,{y+10} 590,{y-46} L578,{y-6} C480,{y+48} 430,{y-8} 330,{y+34}Z',"#f2cf63")+L(f'M548,{y-32} l-6,38 M560,{y-36} l-6,38',INK,2.5)
def v_schal(b):y=b["top"];return P(f'M258,{y-4} Q300,{y+22} 342,{y-4} L346,{y+20} Q300,{y+48} 254,{y+20}Z',"#f2cf63")
def v_gurt(b):return P(f'M{300-b["sh"]+18},{b["top"]+8} L{300-22},{b["wa"]+18} h18 L{300-b["sh"]+44},{b["top"]}Z',LE)+P(f'M{300+b["sh"]-18},{b["top"]+8} L{300+22},{b["wa"]+18} h-18 L{300+b["sh"]-44},{b["top"]}Z',LE)
def k_brille(gl):
    def f(c,y,k):
        o=L(f'M{c-k*1.0},{y-k*.34} Q{c},{y-k*.66} {c+k*1.0},{y-k*.34}',INK,13)
        for q in(-1,1):o+=C(c+q*k*.38,y-k*.5,k*.3,BR)+C(c+q*k*.38,y-k*.5,k*.19,gl)+L(f'M{c+q*k*.38-6},{y-k*.55} l7,-6',"#fff",3)
        return o
    return f
def b_mauer(b):
    o=""
    for i,y in enumerate(range(b["top"]+6,b["wa"]+20,42)):o+=f'<path d="M150,{y} H450 v19 H150Z" fill="#7a4a3a"/>'
    return o
def v_mauer(b):
    x=300-b["sh"]-14;y=b["top"]+98;o=""
    for i in range(4):o+=L(f'M{x+i*8},{y} v24',"#f3ead2",3.5)
    o+=L(f'M{x-5},{y+19} L{x+30},{y+4}',"#f3ead2",3.5)
    for i in range(3):o+=f'<ellipse cx="{300-b["hi"]-4+i*4}" cy="{b["wa"]+26+i*22}" rx="{8 if i%2 else 11}" ry="15" fill="none" stroke="{INK}" stroke-width="11"/><ellipse cx="{300-b["hi"]-4+i*4}" cy="{b["wa"]+26+i*22}" rx="{8 if i%2 else 11}" ry="15" fill="none" stroke="#a9aeb1" stroke-width="5"/>'
    return o
def k_kappe(c,y,k):  # alte Football-Lederkappe: Kreuznaht, Flicken, Kinnriemen
    n='stroke-dasharray="6 6"'
    o=P(f'M{c-k*.17},{y-k*1.13} L{c+k*.17},{y-k*1.13} L{c+k*.2},{y-k*.14} L{c-k*.2},{y-k*.14}Z',"#74492b")
    o+=L(f'M{c-k*.1},{y-k*1.05} L{c-k*.12},{y-k*.2} M{c+k*.1},{y-k*1.05} L{c+k*.12},{y-k*.2}',"#e6cfa4",2.5,n)
    o+=P(f'M{c+k*.42},{y-k*.82} l{k*.3},{k*.1} l{-k*.05},{k*.3} l{-k*.32},{-k*.08}Z',"#a87a4f")
    return o+L(f'M{c-k*.8},{y+k*.5} Q{c-k*.7},{y+k*1.12} {c},{y+k*1.16} Q{c+k*.7},{y+k*1.12} {c+k*.8},{y+k*.5}',INK,10)+L(f'M{c-k*.8},{y+k*.5} Q{c-k*.7},{y+k*1.12} {c},{y+k*1.16} Q{c+k*.7},{y+k*1.12} {c+k*.8},{y+k*.5}',"#74492b",5)
def g_zopf(c,y,k):
    o=""
    for q in(-1,1):
        for i in range(5):o+=f'<ellipse cx="{c+q*(k*1.02+i*2)}" cy="{y+k*.72+i*19}" rx="{14-i}" ry="13" fill="#b5532a" {S}/>'
        o+=R(c+q*(k*1.02+10)-9,y+k*.72+90,18,11,BR,1,2)
    return o
def h_mantel(b):return P(f'M{300-b["hi"]-6},{b["wa"]-20} L{300-b["hi"]-60},{b["fo"]-50} L292,{b["kn"]+10} L308,{b["kn"]+10} L{300+b["hi"]+60},{b["fo"]-50} L{300+b["hi"]+6},{b["wa"]-20}Z',"#8f5c10")
def v_gurtm(b):
    o=P(f'M{300-b["sh"]+20},{b["top"]+8} L{300+b["hi"]-2},{b["wa"]+10} h22 L{300-b["sh"]+52},{b["top"]-2}Z',LED)
    n=7
    for i in range(n):
        u=(i+.6)/n;x=300-b["sh"]+38+u*(b["hi"]+b["sh"]-28);y=b["top"]+4+u*(b["wa"]-b["top"]);o+=C(x,y,10,"#e8c25a")+R(x-3,y-3,6,6,INK,0)
    return o
def v_brief(b):
    o=''
    y=b["wa"]+24;o+=P(f'M338,{y-6} l34,4 l-6,62 l-34,-4Z',"#f3ead2")+L(f'M343,{y+10} l20,2 M342,{y+20} l20,2 M341,{y+30} l12,1',INK,2)+C(352,y+46,9,"#9e2b20")
    return o
def k_feder(c,y,k):return R(c-k*1.05,y-k*.42,k*2.1,13,INK,0,4)+P(f'M{c+k*.5},{y-k*.7} Q{c+k*1.0},{y-k*2.1} {c+k*1.75},{y-k*2.0} Q{c+k*1.3},{y-k*1.2} {c+k*.68},{y-k*.55}Z',"#f3ead2")+L(f'M{c+k*.6},{y-k*.65} Q{c+k*1.05},{y-k*1.5} {c+k*1.62},{y-k*1.95}',INK,2.5)
def v_kragen(b):
    y=b["top"];return P(f'M{300-62},{y+30} L{300-54},{y-46} L296,{y-20} L300,{y+42}Z',"#26252f")+P(f'M{300+62},{y+30} L{300+54},{y-46} L304,{y-20} L300,{y+42}Z',"#1d1c25")+''.join(C(300,y+70+i*36,6,"#3a3947") for i in range(4))
def h_umhang(b):return P(f'M{300-b["sh"]+4},{b["top"]+10} Q{300-b["sh"]-52},{b["wa"]} {300-b["sh"]-30},{b["fo"]-30} L{300+b["sh"]+30},{b["fo"]-30} Q{300+b["sh"]+52},{b["wa"]} {300+b["sh"]-4},{b["top"]+10}Z',"#12111a")
def k_schatten(c,y,k):return f'<path d="M{c-k*.86},{y-8} Q{c},{y-k*.24} {c+k*.86},{y-8} V{y+k*.62} H{c-k*.86}Z" fill="#0c0b12" opacity=".82"/>'+''.join(f'<ellipse cx="{c+q*k*.36}" cy="{y+k*.18}" rx="7" ry="4.5" fill="#f3dc86"/>' for q in(-1,1))+P(f'M{c-k*1.5},{y-k*.26} Q{c},{y-k*.62} {c+k*1.5},{y-k*.26} Q{c},{y+k*.12} {c-k*1.5},{y-k*.26}Z',"#26252f")
def v_flasch(b):
    o=""
    for x,c in[(-54,"#c6e03a"),(-32,"#e0632a"),(34,"#4bc2c9"),(56,"#c6e03a")]:
        y=b["wa"]+14;o+=P(f'M{300+x-5},{y} h10 v14 q12,8 10,26 h-30 q-2,-18 10,-26Z',"#dfeee6")+f'<path d="M{300+x-12},{y+26} h24 q2,8 2,13 h-28 q0,-7 2,-13Z" fill="{c}"/>'+R(300+x-6,y-7,12,9,LE,1,2)
    return o
def b_fleck(b):
    r=random.Random(4);return ''.join(f'<path d="M{x},{y} q14,-22 32,-8 q26,-6 20,18 q8,22 -16,20 q-20,16 -32,-4 q-20,-6 -4,-26Z" fill="{c}" opacity=".9"/>' for x,y,c in[(212,b["wa"]-58,"#c6e03a"),(345,b["top"]+26,"#c6e03a"),(330,b["wa"]-26,"#e0632a")])
def h_dampf(b):return rauch(215,b["top"]-10,"#c6e03a",5,3)
def v_amt(b):
    o="";sh,arm,wa,top=b["sh"],b["arm"],b["wa"],b["top"]
    if not b["pose"]:o+=P(f'M{300-sh-arm-10},{(top+wa)/2+24} l{arm*1.5},8 l2,22 l-{arm*1.55},-8Z',INK)
    o+=P(f'M300,{top+22} l-34,-16 v36Z M300,{top+22} l34,-16 v36Z',"#8f2f25")+C(300,top+24,8,"#8f2f25")
    y=wa+18;o+=f'<g transform="translate({300-b["hi"]+8},{y})">'+P('M-7,0 h14 l3,24 h-20Z',LE)+R(-19,24,38,13,BRD,1,2)+R(-17,37,34,7,"#8f2f25",1,1)+'</g>'
    o+=P(f'M{300+b["hi"]-28},{y-4} l32,6 l-10,56 l-32,-6Z',"#fbf5e2")+T(300+b["hi"]-18,y+36,"313",14,"#8f2f25")
    return o
def b_amt(b):return ''.join(L(f'M150,{y} H450',"#7d97b8",2,'opacity=".7"') for y in range(b["top"]+30,b["wa"],22))+L(f'M218,{b["top"]-20} V{b["wa"]+20}',"#c0564a",3)
def k_schirm(c,y,k):return P(f'M{c-k*1.0},{y-k*.2} Q{c},{y-k*.62} {c+k*1.0},{y-k*.2} L{c+k*1.18},{y+2} Q{c},{y-k*.34} {c-k*1.18},{y+2}Z',"#3f7d5a")
def g_brille(c,y,k):return ''.join(f'<circle cx="{c+q*k*.36}" cy="{y+k*.18}" r="{k*.25}" fill="#fff" fill-opacity=".25" stroke="{BRD}" stroke-width="5"/>' for q in(-1,1))+L(f'M{c-k*.11},{y+k*.16} h{k*.22}',BRD,5)

# ---------- Wappen ----------
def w_falke():
    o=P('M-16,-26 L-19,-46 L-8,-37 L0,-48 L8,-37 L19,-46 L16,-26Z',BR)
    for q in(-1,1):o+=P(f'M{q*6},-6 Q{q*22},-24 {q*42},-22 L{q*40},-8 L{q*34},-6 L{q*34},8 L{q*26},8 L{q*25},20 L{q*16},18 L{q*8},26Z',"#f3f1ea")
    return o+P('M0,-20 Q12,-18 10,-4 L10,24 L16,46 L0,40 L-16,46 L-10,24 L-10,-4 Q-12,-18 0,-20Z',"#f3f1ea")+P('M8,-12 l11,5 l-10,4Z',BR)+C(3,-10,2.5,INK,0)
def w_ramm():return P('M-16,-20 H16 L12,16 Q0,34 -12,16Z',"#d9d4cb")+''.join(L(f'M{q*14},-18 C{q*46},-38 {q*52},10 {q*30},14 C{q*18},14 {q*20},-2 {q*30},-3',"#d9d4cb",9) for q in(-1,1))+C(-6,-4,2.5,INK,0)+C(6,-4,2.5,INK,0)
def w_sturm():return C(0,8,22,"#f2cf63")+P('M-44,-14 Q-20,-34 0,-4 Q20,-34 44,-14 Q18,-18 0,16 Q-18,-18 -44,-14Z',"#fbf8ee")
def w_mauer():
    o=""
    for j in range(4):
        for i in range(-2,3):
            x=i*24-(12 if j%2 else 0)-11;y=-32+j*17
            if (i,j)==(0,1):continue
            if -40<x<34 and abs(x+11)<44-j*3:o+=R(x,y,22,15,"#a8604a",1,1).replace('stroke-width="4"','stroke-width="2.5"')
    return o
def w_jaeger():return C(0,10,26,"#e8c25a")+R(-8,2,16,16,INK,0)+''.join(L(f'M{q*8},-16 C{q*14},-36 {q*34},-30 {q*38},-42 M{q*18},-28 l{q*2},-16 M{q*28},-32 l{q*-1},-14',"#f3ead2",5) for q in(-1,1))
def w_schatten():
    p=[];n=26
    for i in range(n):
        r=34+(3 if i%2 else -3)+(4 if i%7==0 else 0);a=i*2*math.pi/n;p.append(f'{r*math.cos(a):.1f},{r*math.sin(a):.1f}')
    return f'<polygon points="{" ".join(p)}" fill="#3a3947" stroke="#8b8aa0" stroke-width="3" stroke-linejoin="round"/><circle r="21" fill="none" stroke="#8b8aa0" stroke-width="3"/>'
def w_gold():return P('M-9,-38 H9 V-12 L32,30 Q34,38 24,38 H-24 Q-34,38 -32,30 L-9,-12Z',"#e9f3ea")+'<path d="M-17,10 H17 L28,31 Q28,34 24,34 H-24 Q-28,34 -28,31Z" fill="#c6e03a"/>'+C(-6,20,4,"#7b35b0",0)+C(8,26,5,"#7b35b0",0)+L('M12,-6 l-7,9 l8,5 l-5,8',INK,3)
def w_amt():return P('M-18,34 Q-20,6 -4,-6 L-26,4 Q-36,2 -32,-8 L-8,-28 L-6,-42 L6,-30 Q30,-18 26,34Z',"#fbf5e2")+C(-6,-17,3,INK,0)+L('M8,-26 Q24,-8 18,22',"#8f2f25",5)+L('M-29,-3 l5,2',INK,2)

teams=[
 dict(id="falken",name="GARDE-FALKEN",ort="Schlosskessel · Schlossinsel",bau="mensch",haupt="#1f3a7a",zweit="#f3f1ea",hose="#f3f1ea",strumpf="#1b1a22",nr="12",nrfarbe="#f3f1ea",platte=BR,himmel=("#5f77a8","#c9cfda"),bg=bg_schloss,brust=v_falke,kopf=k_falke,bart=("kaiser","#4b2f1c"),helm="#23232b",w=w_falke),
 dict(id="rammer",name="RAMMBÖCKE",ort="Hammerkessel · Hammerfeld",bau="ork",haupt="#b23c1c",zweit="#2a2523",hose="#4a4038",strumpf="#2a2523",nr="63",nrfarbe="#efe4d2",platte="#5d6163",pgr=1.25,himmel=("#7a2f1c","#e08a46"),bg=bg_huette,brust=russ,vorn=v_schurz,bart=("walross","#3b3431"),kopf=k_ramm,w=w_ramm),
 dict(id="sturm",name="STURMVÖGEL",ort="Hebekessel · Hohenanker",bau="elf",haupt="#86c5ec",zweit="#f2cf63",hose="#e9dfc8",strumpf="#f2cf63",ringel="#5b9cc6",nr="11",nrfarbe="#fbf8ee",platte="#c9a26a",pgr=.8,himmel=("#3f8fc9","#cfe6ee"),bg=bg_himmel,brust=v_gurt,hinten=h_schal,vorn=v_schal,bart=("menjou","#c9973f"),kopf=k_brille("#bfe6f7"),w=w_sturm),
 dict(id="mauer",name="DIE MAUER",ort="Pumpkessel · Eisenwall",bau="zwerg",haupt="#9b9ea3",zweit="#7a4a3a",hose="#75787c",strumpf="#9b9ea3",ringel="#7a4a3a",nr="90",nrfarbe="#f3ead2",platte="#4d5154",pgr=1.1,buegel=0,helm="#8a5f3d",kopf=k_kappe,bart=("zwirbel","#b5532a"),himmel=("#8a949b","#c6cbcb"),bg=bg_mauer,brust=b_mauer,vorn=v_mauer,gesicht=g_zopf,w=w_mauer),
 dict(id="jaeger",name="DIE JÄGER",ort="Münzkessel · Pfandwinkel",bau="ork",haupt="#d08a1c",zweit="#3a2416",hose="#3a2416",strumpf="#d9c08a",nr="99",nrfarbe="#fbf1d6",platte="#8a6425",himmel=("#a8692a","#f0cf8e"),bg=bg_pfand,hinten=h_mantel,brust=v_gurtm,vorn=v_brief,bart=("kaiser","#26201d"),kopf=k_feder,helm=LED,w=w_jaeger),
 dict(id="schatten",name="– –",ort="Postkessel · kein Eintrag",bau="elf",haupt="#1b1a22",zweit="#6c6f85",hose="#23222c",strumpf="#1b1a22",nr=None,platte="#33323f",pgr=.85,himmel=("#17161f","#4a4a5e"),bg=bg_rohr,hinten=h_umhang,vorn=v_kragen,kopf=k_schatten,helm="#26252f",buegel=0,w=w_schatten),
 dict(id="gold",name="GOLDMACHER",ort="Retortenkessel · Südufer",bau="mensch",haupt="#7b35b0",zweit="#c6e03a",hose="#d8cfb4",strumpf="#c6e03a",ringel="#7b35b0",nr="14",nrfarbe="#eaff6a",platte="#4f8a80",himmel=("#3b1c57","#c58fd0"),bg=bg_labor,brust=b_fleck,hinten=h_dampf,vorn=v_flasch,bart=("versengt","#7a3d1c"),kopf=k_brille("#c6e03a"),w=w_gold),
 dict(id="amt",name="AMTSSCHIMMEL",ort="Aktenkessel · Registratur",bau="ork",haupt="#efe4c6",zweit="#22406b",hose="#2b2b33",strumpf="#efe4c6",ringel="#22406b",nr="55",nrfarbe="#2d5288",platte="#a78f5a",pgr=.9,himmel=("#b79a62","#efe0b8"),bg=bg_akten,brust=b_amt,vorn=v_amt,kopf=k_schirm,gesicht=g_brille,bart=("buerste","#80552f"),w=w_amt)]

def karte(t,n):
    a,z=t["himmel"];i=t["id"]
    o=f'<defs><linearGradient id="h{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{z}"/></linearGradient><clipPath id="c{i}"><rect x="30" y="30" width="540" height="740" rx="10"/></clipPath></defs>'
    o+=R(0,0,W,H,"#ecdfbf",0,18)+f'<g clip-path="url(#c{i})">'+R(0,0,600,800,f"url(#h{i})",0)+f'<g opacity=".8">{t["bg"]()}</g>'
    o+=f'<path d="M0,735 Q300,712 600,735 V800 H0Z" fill="#4f7a3f"/>'+''.join(f'<path d="M{x},{746+(x*7)%16} l4,-13 l4,13Z" fill="#83a657"/>' for x in range(34,570,13))
    o+=figur(t)+'</g>'
    o+=f'<rect x="30" y="30" width="540" height="740" rx="10" fill="none" stroke="{INK}" stroke-width="5"/><rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{t["zweit"] if i=="amt" else t["haupt"]}" stroke-width="6"/>'
    o+=f'<g transform="translate(98,102)"><path d="M-50,-50 H50 V14 Q50,46 0,62 Q-50,46 -50,14Z" fill="{t["haupt"] if i not in("amt","mauer") else t["zweit"] if i=="amt" else "#d5d2ca"}" {S}/>{t["w"]()}</g>'
    o+=T(300,825,t["name"],46 if len(t["name"])<12 else 42,INK)+T(300,860,t["ort"],21,"#6b4a2a",x2='font-style="italic"')
    o+=T(540,70,f"{n}",26,"#fff",x2=f'font-weight="700" stroke="{INK}" stroke-width="5" paint-order="stroke"')
    return o
svg=lambda w,h,b:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{b}</svg>'
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True)
    K=[karte(t,i+1) for i,t in enumerate(teams)]
    for t,k in zip(teams,K):open(f'{OUT}/{t["id"]}.svg',"w").write(svg(W,H,k))
    def tafel(sp):
        g=24;ze=-(-8//sp);w=sp*W+(sp+1)*g;h=ze*H+(ze+1)*g
        return svg(w,h,R(0,0,w,h,"#2a211b",0)+''.join(f'<g transform="translate({g+i%sp*(W+g)},{g+i//sp*(H+g)})">{k}</g>' for i,k in enumerate(K)))
    open(f"{OUT}/tafel.svg","w").write(tafel(4));open(f"{OUT}/tafel_hoch.svg","w").write(tafel(2))
