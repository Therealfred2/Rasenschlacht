"""Drei Amateurteams aus aller Welt: Uniformen als Kurierbilder. Aufruf: python3 welt_teams.py zielordner"""
import sys,os,random,re
import karten as K
from karten import P,L,C,R,T,INK,BR,BRD,LE,LED
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
GE,BL="#e8b23a","#2f86a8"
f_=lambda d,f,o=1:f'<path d="{d}" fill="{f}" opacity="{o}"/>'
# ---------- Klippland ----------
def w_klipp():return P('M-14,-40 H12 V-8 L32,2 Q40,8 36,20 H-14Z',GE)+L('M-14,-30 H12',INK,4)+L('M-38,32 q9,-9 19,0 t19,0 t19,0 t19,0',"#f4ead0",6)+L('M-28,44 q9,-8 18,0 t18,0 t18,0',"#f4ead0",5)
def bg_klipp():
    r=random.Random(4);o=C(450,190,54,"#fff1c0",0)+f_('M0,470 H600 V760 H0Z',"#5fa3b8")+f_('M0,590 H600 V760 H0Z',"#c9b98e")
    o+=P('M-10,600 L-10,250 L70,232 L104,300 L96,400 L142,470 L150,610Z',"#7d8088")+f_('M60,240 L104,300 L96,400 L142,470 L150,610 H96 L70,420Z',"#5d6068")+f_('M-10,250 L70,232 L104,300 L60,290 L20,300 L-10,284Z',"#7fa05a")
    o+=P('M10,240 V196 L40,172 L70,196 V232Z',"#f4ead0")+P('M4,200 L40,168 L76,200Z',"#a3453a")+R(32,204,16,18,"#ffe9a6")+L('M118,430 V600 M138,440 V600'+''.join(f' M118,{y} H138' for y in range(450,600,20)),"#5a3a1c",5)
    o+=L('M462,640 V520 M426,520 H498 M426,520 V410 M498,520 V410',INK,15)+L('M462,640 V520 M426,520 H498 M426,520 V410 M498,520 V410',"#f3f1ea",8)
    o+=''.join(L(f'M{x},{y} q12,-8 24,0 t24,0',"#e8f4f4",4) for x,y in((180,500),(260,530),(390,560),(520,500),(520,590),(200,570),(420,640),(480,655)))
    return o+''.join(L(f'M{x},{y} q9,-9 16,0 q8,-9 17,0',"#f7f7f2",4) for x,y in((180,130),(240,180),(370,110)))
def suedwester(c,y,k):
    return P(f'M{c-k*.98},{y-k*.3} Q{c-k*1.02},{y-k*1.36} {c},{y-k*1.4} Q{c+k*1.02},{y-k*1.36} {c+k*.98},{y-k*.3} Q{c},{y-k*.62} {c-k*.98},{y-k*.3}Z',GE)+f_(f'M{c+k*.3},{y-k*1.36} Q{c+k*1.0},{y-k*1.2} {c+k*.98},{y-k*.3} L{c+k*.42},{y-k*.47}Z',"#000",.18)+L(f'M{c-k*.4},{y-k*1.28} Q{c-k*.5},{y-k*.8} {c-k*.42},{y-k*.48} M{c+k*.4},{y-k*1.28} Q{c+k*.5},{y-k*.8} {c+k*.42},{y-k*.48}',INK,3,'opacity=".6"')+P(f'M{c-k*1.0},{y-k*.42} Q{c},{y-k*.82} {c+k*1.0},{y-k*.42} L{c+k*1.5},{y+k*.22} Q{c+k*1.1},{y+k*.12} {c+k*.94},{y-k*.04} Q{c},{y-k*.42} {c-k*.94},{y-k*.04} Q{c-k*1.1},{y+k*.12} {c-k*1.5},{y+k*.22}Z',"#d39c26")
def b_klipp(b):
    y=b["wa"]-62;return ''.join(L('M180,%d '%(y+i*22)+'q15,-14 30,0 '+'t30,0 '*8,"#f4ead0",8) for i in range(2))
def v_klipp(b):
    s,t=b["sh"],b["top"];o=''.join(C(300+q*(s*.62+i*19),t+4+abs(i-1)*7+j*17,3.4,"#8a6534",0) for q in(-1,1) for i in range(4) for j in range(2))
    y=b["wa"]+4;tau=f'M{300-b["hi"]-14},{y} Q300,{y+22} {300+b["hi"]+14},{y}'
    o+=L(tau,INK,19)+L(tau,"#e6d6ad",12)+L(tau,"#a8854e",12,'stroke-dasharray="3 9" opacity=".7"')
    x=300-b["hi"]+6;o+=L(f'M{x},{y+8} V{y+30}',INK,9)+L(f'M{x},{y+8} V{y+30}',"#e6d6ad",4)+f'<g transform="translate({x},{y+62}) rotate(84)">'+P('M-34,0 Q-6,-22 26,0 L44,-14 V14 L26,0 Q-6,22 -34,0Z',"#a9c3c9")+C(-20,-3,3,INK,0)+L('M-8,-9 q6,9 0,18',INK,2.5)+'</g>'
    return o
# ---------- Hohenstieg ----------
LO="#5f6f45"
def edel(x,y,s=1):return f'<g transform="translate({x},{y}) scale({s})">'+''.join(f'<path d="M0,0 Q-9,-15 0,-30 Q9,-15 0,0Z" fill="#f7f4e8" stroke="{INK}" stroke-width="2.6" transform="rotate({a})"/>' for a in range(0,360,45))+C(0,0,8,"#e8c25a")+'</g>'
def w_hohen():return P('M-46,34 L-16,-18 L-4,-2 L14,-34 L44,34Z',"#8d9298")+P('M14,-34 L2,-12 L12,-16 L18,-8 L27,-10Z',"#fff")+edel(-22,30,.62)
def bg_hohen():
    o=f_('M0,470 L90,260 L150,350 L262,130 L372,330 L450,210 L600,440 V760 H0Z',"#8a93a0")+f_('M262,130 L212,228 L246,214 L264,240 L290,210 L318,232Z M90,260 L64,320 L88,312 L112,318 L120,306Z M450,210 L420,256 L446,248 L470,262 L486,254Z',"#fff")
    o+=f_('M262,130 L372,330 L450,210 L600,440 V600 H330Z',"#6f7886",.6)+f_('M-10,700 L610,410 V760 H-10Z',"#7da257")+''.join(L(f'M{x},{y} l46,64',"#f3f1ea",5) for x,y in((90,656),(190,609),(290,562),(390,516),(490,469)))
    o+=f'<g transform="translate(534,440) rotate(-25)">'+L('M0,0 V-66 M-30,-66 H30 M-30,-66 V-140 M30,-66 V-140',INK,14)+L('M0,0 V-66 M-30,-66 H30 M-30,-66 V-140 M30,-66 V-140',"#f3d36a",7)+'</g>'
    o+=f'<g transform="translate(62,604)">'+P('M-36,40 V0 H40 V40Z',"#8a5a34")+P('M-50,4 L2,-34 L54,4Z',"#5a3a22")+R(-10,12,18,16,"#ffe9a6")+C(-28,-14,8,"#9a9a94")+C(26,-10,7,"#9a9a94")+'</g>'
    return o+''.join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="15" fill="#fff" opacity=".8"/>' for x,y,a in((150,300,70),(200,312,54),(470,330,66)))
def glocke(c,y,k):
    """Kuhglocke als Helm"""
    o=L(f'M{c-k*.46},{y-k*1.2} V{y-k*1.52} Q{c},{y-k*1.72} {c+k*.46},{y-k*1.52} V{y-k*1.2}',INK,22)+L(f'M{c-k*.46},{y-k*1.2} V{y-k*1.52} Q{c},{y-k*1.72} {c+k*.46},{y-k*1.52} V{y-k*1.2}',"#7a4a28",13)
    o+=P(f'M{c-k*.72},{y-k*1.22} Q{c},{y-k*1.4} {c+k*.72},{y-k*1.22} L{c+k*1.02},{y-k*.44} Q{c+k*1.1},{y-k*.2} {c+k*1.2},{y-k*.02} Q{c},{y-k*.4} {c-k*1.2},{y-k*.02} Q{c-k*1.1},{y-k*.2} {c-k*1.02},{y-k*.44}Z',"#b98a3c")
    o+=f_(f'M{c+k*.28},{y-k*1.31} L{c+k*.72},{y-k*1.22} L{c+k*1.02},{y-k*.44} L{c+k*1.2},{y-k*.02} L{c+k*.44},{y-k*.2}Z',"#000",.24)+L(f'M{c-k*.56},{y-k*1.08} L{c-k*.8},{y-k*.46}',"#fff",6,'opacity=".5"')+L(f'M{c-k*1.0},{y-k*.44} Q{c},{y-k*.76} {c+k*1.0},{y-k*.44}',INK,3.5)
    return o+edel(c-k*.02,y-k*.86,.62)
def v_hohen(b):
    s,t,w=b["sh"],b["top"],b["wa"];d=f'M{300-s*.62},{t+26} Q{300-10},{(t+w)/2+20} {300+b["hi"]*.86},{w-6}'
    o=""
    x,y=300+b["hi"]*.5,w-26;return o+L(f'M{x},{y} q30,-6 24,26 q-8,26 -30,10 q-12,-18 6,-36',INK,11)+L(f'M{x},{y} q30,-6 24,26 q-8,26 -30,10 q-12,-18 6,-36',"#c6ccd0",5)
def b_hohen(b):
    s,t,w=b["sh"],b["top"],b["wa"];d=f'M{300-s*.9},{t+10} Q{300-20},{(t+w)/2+24} {300+b["hi"]*.9},{w}'
    return traeger(b)+L(d,INK,22)+L(d,"#d9a03a",15)+L(d,"#a3352a",15,'stroke-dasharray="6 14"')
def traeger(b):return P(f'M{300-34},{b["top"]-10} L{300-52},{b["wa"]+30} H{300-30} L{300-14},{b["top"]-10}Z M{300+34},{b["top"]-10} L{300+52},{b["wa"]+30} H{300+30} L{300+14},{b["top"]-10}Z',"#7a4a28")
# ---------- Weitsand ----------
TE,NA="#b9573a","#27345c"
def halm(x,y,s=1):return f'<g transform="translate({x},{y}) scale({s})">'+P('M-4,0 Q-8,-34 12,-58 Q8,-28 6,0Z',"#6fae3f")+'</g>'
def w_weit():return C(20,-20,15,"#f2cf63")+P('M-46,30 Q-22,-10 4,10 Q26,26 46,14 V22 Q40,44 0,58 Q-36,46 -46,30Z',"#e6cf98")+halm(-14,8,.72)
def bg_weit():
    o=C(150,200,62,"#fff1bd",0)+f_('M0,440 Q120,360 260,430 T600,400 V760 H0Z',"#e0bd7a")+f_('M260,430 Q340,392 420,420 T600,400 V560 Q420,470 260,430Z',"#c99d58",.8)+f_('M0,540 Q160,450 330,540 T600,520 V760 H0Z',"#ecd093")+f_('M330,540 Q440,590 600,520 V640 Q440,640 330,540Z',"#d3aa66",.8)+f_('M0,650 Q200,600 380,650 T600,640 V760 H0Z',"#f3dca6")
    o+=''.join(L(f'M{x},{y} q30,-10 60,0 t60,0',"#b98d4c",2.5,'opacity=".6"') for x,y in((30,600),(400,560),(420,690),(60,690)))
    # weit entfernte Pfosten, Segelwagen, der Halm mit Zaun
    o+=L('M470,398 V372 M460,372 H480 M460,372 V344 M480,372 V344',INK,4)
    o+='<g transform="translate(92,498)">'+P('M0,-6 V-92 L56,-22Z',"#f4ead0")+L('M0,10 V-96',INK,6)+P('M-34,0 H62 L50,16 H-24Z',"#8a5a34")+C(-20,22,11,"#5a3a22")+C(44,22,11,"#5a3a22")+'</g>'
    return o+'<g transform="translate(516,706)">'+halm(0,0,1.15)+''.join(L(f'M{x},6 V-24',INK,8)+L(f'M{x},6 V-24',"#d9c08a",4) for x in(-40,40))+L('M-40,-16 Q0,-4 40,-16',"#a3352a",4)+'</g>'
def nacken(b):s,t,k=b["sh"],b["top"],b["k"];return P(f'M{300-k*.98},{t-k*1.2} L{300-k*1.5},{t+22} Q300,{t+44} {300+k*1.5},{t+22} L{300+k*.98},{t-k*1.2}Z',"#efe3c4")
def haube(c,y,k):
    o=P(f'M{c-k*1.0},{y-k*.24} Q{c-k*1.04},{y-k*1.24} {c},{y-k*1.28} Q{c+k*1.04},{y-k*1.24} {c+k*1.0},{y-k*.24} Q{c},{y-k*.58} {c-k*1.0},{y-k*.24}Z',"#e6d3a4")+f_(f'M{c+k*.3},{y-k*1.24} Q{c+k*1.02},{y-k*1.1} {c+k*1.0},{y-k*.24} L{c+k*.42},{y-k*.42}Z',"#000",.18)
    o+=P(f'M{c-k*1.0},{y-k*.3} Q{c},{y-k*.66} {c+k*1.0},{y-k*.3} L{c+k*1.22},{y+2} Q{c},{y-k*.36} {c-k*1.22},{y+2}Z',TE)
    return o+K.k_brille("#8fc3c9")(c,y-k*.32,k*.92)
def b_weit(b):
    t,w=b["top"],b["wa"];return f_(f'M150,{w-74} Q230,{w-122} 300,{w-86} T460,{w-92} V{w+40} H150Z',"#ecd093")+L(f'M150,{w-74} Q230,{w-122} 300,{w-86} T460,{w-92}',INK,4)
def v_weit(b):
    y=b["wa"]+10;o=''
    for x,d in((300-b["hi"]+2,-7),(300+b["hi"]-14,6)):o+=f'<g transform="translate({x},{y+34}) rotate({d})">'+P('M-9,-30 H9 V-20 Q20,-14 20,2 Q20,24 0,26 Q-20,24 -20,2 Q-20,-14 -9,-20Z',"#8a5a34")+R(-7,-38,14,10,BR,1,2)+L('M-12,2 h24',"#e0c48e",3)+'</g>'
    return o
TEAMS=[dict(id="klippland",name="NASSE FÜSSE",ort="Klippland · bei Ebbe",bau="mensch",haupt=BL,zweit=GE,hose="#efe4c6",strumpf=GE,nr="5",nrfarbe="#f4ead0",platte="#c99a62",pgr=.9,buegel=0,helm="#d39c26",kopf=suedwester,brust=b_klipp,vorn=v_klipp,bart=("menjou","#8a5a2c"),himmel=("#8fc0cf","#e6eedd"),bg=bg_klipp,w=w_klipp),
 dict(id="hohenstieg",name="SCHRÄGLAGE",ort="Hohenstieg · am Hang",bau="zwerg",haupt=LO,zweit="#f7f4e8",hose="#6b4a32",strumpf="#efe9d8",ringel="#a3352a",nr="51",nrfarbe="#f7f4e8",platte="#7d8288",pgr=1.0,buegel=0,helm="#7a4a28",kopf=glocke,brust=b_hohen,vorn=v_hohen,bart=("walross","#d9d4c8"),himmel=("#7fb2d4","#e8eef0"),bg=bg_hohen,w=w_hohen),
 dict(id="weitsand",name="WANDERDÜNEN",ort="Weitsand · beim Halm",bau="elf",haupt=TE,zweit="#ecd093",hose="#efe3c4",strumpf=NA,ringel="#ecd093",nr="3",nrfarbe="#f7ecc8",platte="#d9c08a",pgr=.85,buegel=0,helm="#e6d3a4",kopf=haube,hinten=nacken,brust=b_weit,vorn=v_weit,himmel=("#5f9fc0","#f6e2b0"),bg=bg_weit,w=w_weit)]
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True);g=24;ka=[]
    for i,t in enumerate(TEAMS):
        k=K.karte(t,"A").replace(">A</text>",f">A{i+1}</text>")
        # Boden: in Weitsand gibt es nur einen Halm, in Klippland nur Watt
        if t["id"]!="hohenstieg":k=re.sub(r'<path d="[^"]*" fill="#83a657"/>','',k).replace('fill="#4f7a3f"','fill="#e9cc8c"' if t["id"]=="weitsand" else 'fill="#a99a74"')
        if t["id"]=="klippland":k=k.replace(f'fill="{LED}"',f'fill="{GE}"')   # Gummistiefel
        x,d=(118,-7) if t["id"]=="weitsand" else (486,-9)
        k+=f'<g transform="translate({x},716) rotate({d})"><rect x="-74" y="-22" width="148" height="44" rx="5" fill="#ecdfbf" stroke="#a3352a" stroke-width="5"/>'+T(0,8,"AMATEUR",22,"#a3352a")+'</g>'
        ka.append(k);open(f'{OUT}/{t["id"]}.svg',"w").write(K.svg(600,900,k))
    w=3*600+4*g;open(f"{OUT}/tafel.svg","w").write(K.svg(w,900+2*g,R(0,0,w,900+2*g,"#2a211b",0)+''.join(f'<g transform="translate({g+i*(600+g)},{g})">{k}</g>' for i,k in enumerate(ka))))
