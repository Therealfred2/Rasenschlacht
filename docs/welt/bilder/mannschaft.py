"""Mannschaftsfoto des Landsturms: 43 Leute, ein Schaf, eine Fotografie. Aufruf: python3 mannschaft.py ziel.svg"""
import sys,math,random
import papiere as D, karten as K, landkarte as LK, bahnschild as BS
from portraet import *
from bewohner import an
tx=D.tx
HA=dict(m=["#d9a67e","#e2b592","#c99070","#8a5a3e"],z=["#c98f6c"],e=["#e8d6bd"],o=["#a29a92"])
# Rueckennummer: (Volk, Frau), wie in teams/landsturm.md
WER={7: ('m', 1), 23: ('o', 0), 44: ('o', 0), 85: ('o', 1), 11: ('o', 0), 15: ('m', 1), 82: ('m', 0), 73: ('o', 1), 65: ('z', 0), 52: ('z', 0), 61: ('m', 0), 76: ('o', 0), 91: ('m', 0), 94: ('o', 1), 96: ('m', 0), 99: ('m', 0), 54: ('m', 1), 57: ('z', 0), 59: ('o', 0), 22: ('m', 1), 25: ('e', 0), 31: ('m', 0), 36: ('e', 1), 28: ('e', 0), 3: ('m', 1), 9: ('m', 0), 12: ('m', 0), 33: ('m', 1), 40: ('m', 0), 88: ('o', 1), 81: ('o', 0), 17: ('m', 0), 80: ('m', 1), 19: ('m', 0), 62: ('z', 1), 70: ('o', 0), 78: ('m', 0), 92: ('o', 0), 95: ('z', 0), 50: ('o', 1), 56: ('m', 0), 21: ('e', 0), 34: ('m', 1)}
HUT={7:'form',52:'lampe',36:'globus',23:'stahl',11:'sieb',34:'dutt',31:'kanne',50:'topf'}
def helm_(a,c):
    if a=="topf":return X('-23,-14 -21,-44 21,-44 23,-14',c,[('4,-60 40,-60 40,0 6,0',dkl(c,.26))],5,w=5)+L('M-22,-36 h-10 v10 h10 M22,-36 h10 v10 h-10',5)+X('-27,-18 27,-18 27,-11 -27,-11',dkl(c,.16),r=2,w=4)
    if a=="sieb":return Y('M-23,-12 Q-24,-46 0,-46 Q24,-46 23,-12Z',c,w=5)+''.join(C(x,y,2,INK) for x,y in((0,-38),(-9,-33),(9,-33),(-14,-23),(-5,-24),(5,-24),(14,-23)))+X('-27,-16 27,-16 27,-9 -27,-9',dkl(c,.16),r=2,w=4)
    if a=="form":return X('-24,-14 -28,-32 -16,-46 16,-46 28,-32 24,-14',c,[('4,-60 40,-60 40,0 6,0',dkl(c,.26))],6,w=5)+L('M-14,-44 Q-18,-30 -14,-16 M0,-46 V-16 M14,-44 Q18,-30 14,-16',3)+X('-5,-54 5,-54 6,-46 -6,-46',c,r=2,w=4)
    if a=="globus":return Y('M-24,-12 Q-25,-48 0,-48 Q25,-48 24,-12Z',c,w=5)+F('M-16,-34 q8,-10 14,-2 q-2,12 -12,10Z M4,-24 q10,-8 14,2 q-6,8 -12,4Z',"#f0ead8",.6)+L('M0,-48 V-54',5)
    if a=="stahl":return Y('M-26,-10 Q-26,-46 -4,-46 Q0,-41 4,-47 Q27,-44 26,-10Z',c,w=5)+C(9,-28,3,INK)+Y('M-32,-8 Q0,-22 32,-8 L30,-3 Q0,-14 -30,-3Z',dkl(c,.16),w=4)
    if a=="eimer":return X('-19,-14 -25,-48 25,-48 19,-14',c,[('4,-60 40,-60 40,0 6,0',dkl(c,.26))],3,w=5)+L('M-20,-14 Q0,6 20,-14',3)
    if a=="kanne":return X('-20,-12 -20,-34 -12,-44 -12,-54 12,-54 12,-44 20,-34 20,-12',c,[('4,-60 40,-60 40,0 6,0',dkl(c,.26))],4,w=5)+X('-15,-60 15,-60 15,-53 -15,-53',dkl(c,.16),r=2,w=4)
    if a=="dutt":return C(0,-40,12,c,1).replace('stroke-width="7"','stroke-width="5"')+Y('M-22,-6 Q-24,-34 0,-34 Q24,-34 22,-6 Q0,-26 -22,-6Z',c,w=5)
    if a=="lampe":return helm_("topf",c)+C(0,-30,9,"#fff3c4",1).replace('stroke-width="7"','stroke-width="4"')
def person(x,y,volk,hut,r,b=None,blick=0,extra="",frau=0,wackel=0,nr=""):
    """Kopfmitte bei x,y; Oberkoerper bis +130"""
    h=r.choice(HA[volk]);br=dict(m=1.0,z=1.12,e=.9,o=1.18)[volk]*(.95 if frau else 1);kx=dict(m=(20,25),z=(23,24),e=(17,27),o=(24,27))[volk]
    o=X(f'{-40*br:.0f},240 {-38*br:.0f},52 {-20*br:.0f},33 {20*br:.0f},33 {38*br:.0f},52 {40*br:.0f},240',"#cdb286",[('4,20 60,20 60,250 10,250',"#ab9066")],9,w=5)
    o+=''.join(X(f'{q*16*br:.0f},33 {q*36*br:.0f},36 {q*48*br:.0f},56 {q*46*br:.0f},74 {q*20*br:.0f},58',"#8f6638",r=5,w=5)+L(f'M{q*27*br:.0f},37 L{q*29*br:.0f},62 M{q*38*br:.0f},42 L{q*39*br:.0f},68',2.4,INK,.7) for q in(-1,1))
    o+=tx(0,84,nr,24,"typf","#fbf7ea","m",d=-4)+tx(0,104,"50 kg",12,"typf","#5a3a22","m")
    if volk=="e":o+=''.join(Y(f'M{q*15},-6 L{q*40},-20 L{q*17},8Z',h,w=4.5) for q in(-1,1))
    if volk=="o":o+=''.join(Y(f'M{q*20},-6 L{q*38},-12 L{q*22},9Z',h,w=4.5) for q in(-1,1))
    if frau and volk!="z":o+=''.join(X(f'{q*14},-14 {q*28},-10 {q*28},26 {q*15},26',"#6b4a32",r=8,w=5) for q in(-1,1))
    o+=E(0,2,kx[0],kx[1],h,0,1).replace('stroke-width="7"','stroke-width="5"')+F(f'M4,-22 Q{kx[0]},-18 {kx[0]-1},4 Q{kx[0]-3},24 4,28Z',dkl(h,.2),.8)
    o+=''.join(C(q*8+blick,-1,5.4,"#fff",1).replace('stroke-width="7"','stroke-width="2.4"')+C(q*8+blick*1.7,-.4,2.5,INK) for q in(-1,1))+E(0,8,5 if volk!="z" else 8,6 if volk!="z" else 8,h,0,1).replace('stroke-width="7"','stroke-width="3"')
    if b=="w":o+=Y('M0,11 Q-16,9 -17,22 L-11,20 L-7,25 L-2,20 L3,25 L8,20 L13,24 L17,21 Q16,9 0,11Z',"#5b4636",w=3)
    elif b=="z":o+=DL('M-4,15 C-14,22 -30,20 -29,8 C-28,0 -20,2 -22,8',"#7a4a2a",3)+DL('M4,15 C14,22 30,20 29,8 C28,0 20,2 22,8',"#7a4a2a",3)+L('M-5,21 q5,3 10,0',2.6)
    elif b=="v":o+=X('-18,8 18,8 14,34 0,42 -14,34',"#d9d2c4",r=7,w=4)+L('M-6,18 q6,3 12,0',2.6)
    else:o+=L(f'M-7,17 q7,{r.choice((5,4,2,-2))} 14,0',3)
    if volk=="o":o+=''.join(F(f'M{q*10},20 l{q*2},-10 l{-q*5},9Z',"#f3ead2") for q in(-1,1))
    o+=helm_(hut,dict(topf="#a3abb0",sieb="#c3cbd0",form="#b8683a",globus="#7fb0c4",stahl="#6f7263",eimer="#8b9094",kanne="#b9bfb4",dutt="#d9d4ca",lampe="#a3abb0")[hut])+extra
    s=f'<g transform="translate({x},{y})">{o}</g>'
    if wackel:s=f'<g filter="url(#wk1)">{s}</g><g opacity=".45" transform="translate(9,-3)">{s}</g>'
    return s
def bild():
    r=random.Random(43);W,H=1500,960
    o=R(0,0,W,H,"#cfc8b2",0)+F('M0,120 Q400,60 800,110 T1500,90 V400 H0Z',"#b5ad92")
    # Wagen vierter Klasse
    o+=X('60,120 1440,120 1440,470 60,470',"#6b5a42",[('1000,100 1460,100 1460,480 1040,480',"#55472f")],6)+X('30,84 1470,84 1440,124 60,124',"#3f3a34",r=6)+''.join(L(f'M{x},130 V466',2.6,INK,.4) for x in range(84,1430,24))
    for i in(0,1,5,6):   # drei Fenster weichen dem Schild
        x=(130+i*190)+(-18 if i<2 else 18);o+=X(f'{x},176 {x+112},176 {x+112},280 {x},280',"#2b2a28",r=5,w=6)+F(f'M{x+10},186 L{x+50},186 L{x+20},270 H{x+10}Z',"#fff",.16)+L(f'M{x+56},176 V280',5,"#8a7a5c")
    # der Wagen selbst: Flicken, vernageltes Fenster, fehlende Latte
    o+=F('M1405,132 h22 v190 l-7,-8 l-6,12 l-9,-6Z',"#2b2a28")+an(X('-70,-13 70,-13 70,13 -70,13',"#8f7a58",r=2,w=5)+C(-58,0,3,INK)+C(58,0,3,INK),1154,206,14)+an(X('-70,-13 70,-13 70,13 -70,13',"#a08a64",r=2,w=5)+C(-58,0,3,INK)+C(58,0,3,INK),1154,250,-9)
    o+=an(X('-34,-26 34,-26 34,26 -34,26',"#9a865f",r=2,w=5)+''.join(C(a,b,3,INK) for a in(-26,26) for b in(-18,18)),356,338,-6)
    o+=BS.schild(750,282,.98)
    o+=F('M0,600 H1500 V960 H0Z',"#a39a7c")+X('90,470 1410,470 1410,540 90,540',"#33302b",r=3,w=5)+''.join(C(x,570,38,"#4a463e",1)+C(x,570,9,INK) for x in(200,300,1200,1300))+L('M0,612 H1500',9,"#4a463e")
    # drei Reihen: 14 hinten auf dem Trittbrett, 14 in der Mitte, 15 vorn sitzend
    hu=["topf","eimer","sieb","kanne","topf","form","stahl","eimer","topf","kanne","sieb"];n_=[0,0]
    def leute(nrn,x0,dx,y0):
        o=""
        for i,nr in enumerate(nrn):
            v,f=WER[nr];hut=HUT.get(nr) or hu[(n_[0]*4+i)%11];b="z" if v=="z" else None if f or v=="e" else "w" if v=="o" else (None,"w",None,"v",None,"w",None)[(nr+i)%7]
            ex=""
            if nr==7:ex=an(Y('M-34,0 Q-32,-19 0,-20 Q32,-19 34,0 Q31,16 0,17 Q-31,16 -34,0Z',"#c98a3c",w=5)+L('M-16,-13 l7,11 M0,-15 l7,11 M14,-13 l6,10',4,"#f0d49a"),0,112,-8)
            if nr==34:ex=''.join(f'<circle cx="{q*8}" cy="-1" r="8" fill="none" stroke="{BR}" stroke-width="2.6"/>' for q in(-1,1))+an(ball(0,0,-10,.40),0,112)
            if nr==11:ex=an(X('-9,-16 -5,-22 -5,-36 5,-36 5,-22 9,-16 9,26 -9,26',"#e6f2f2",r=4,w=4)+X('-6,-43 6,-43 6,-35 -6,-35',"#a8743f",r=2,w=3),26,108,8)
            if nr==52:ex=X('-34,104 34,104 34,122 -34,122',BR,r=3,w=5)+X('-12,107 12,107 12,119 -12,119',"#b9d86a",r=3,w=3)
            o+=person(x0+i*dx,y0+((i+n_[0])%2)*9,v,hut,r,b,0 if nr==34 else (1.5,-1.5,0)[i%3],ex,f,wackel=nr==40,nr=str(nr));n_[1]+=1
        n_[0]+=1;return o
    o+=leute((85,73,65,44,28,76,61,91,95,59,40,25,70,82),110,98.5,446)
    o+=leute((94,96,54,99,57,22,21,31,81,88,92,62,17,56),92,101,592)
    o+=leute((3,15,33,12,52,7,36,34,23,11,9,80,19,78,50),76,96.3,756)
    n=n_[1]
    assert n==43,n
    o+=X('0,892 1500,892 1500,960 0,960',"#8f8566",r=1,w=4)+LK.schaf(890,912,1,2.3)
    # zerkratzte Platte
    o+=''.join(L(f'M{x},{y} l{a},{b}',1.4,"#fff",.5) for x,y,a,b in((210,60,14,180),(1120,500,-9,240),(700,20,6,110),(1380,300,22,90),(420,700,-6,130)))+''.join(C(r.randint(0,W),r.randint(0,H),r.uniform(.8,2.6),"#fff").replace("/>",' opacity=".55"/>') for _ in range(90))
    return W,H,o
def foto():
    W,H,o=bild();B,HH=W+150,H+260
    de='<defs><filter id="sep" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".33 .50 .17 0 .035 .30 .46 .155 0 .012 .235 .36 .12 0 -.03 0 0 0 1 0"/><feComponentTransfer><feFuncR type="gamma" amplitude="1" exponent=".88"/><feFuncG type="gamma" amplitude="1" exponent=".92"/><feFuncB type="gamma" amplitude="1" exponent="1"/></feComponentTransfer></filter><filter id="wk1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2 .8"/></filter><radialGradient id="vig" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#3a2410" stop-opacity="0"/><stop offset="1" stop-color="#2a180a" stop-opacity=".62"/></radialGradient><clipPath id="fr"><rect width="'+str(W)+'" height="'+str(H)+'" rx="6"/></clipPath></defs>'
    k=D.papier(B,HH,"#d8c49a",43,2.2)+f'<rect x="22" y="22" width="{B-44}" height="{HH-44}" fill="none" stroke="#6b4a24" stroke-width="3"/><g transform="translate(75,66)"><g clip-path="url(#fr)"><g filter="url(#sep)">{o}</g><rect width="{W}" height="{H}" fill="url(#vig)"/></g><rect width="{W}" height="{H}" rx="6" fill="none" stroke="#3a2410" stroke-width="4"/></g>'
    k+=tx(B/2,H+130,"Der Landsturm",50,"frak","#3a2410","m")+tx(B/2,H+168,"Abfahrt Garbenau, Jahr 119 · 43 Personen, 1 Schaf (ohne Fahrkarte)",25,"zeitk","#4a3524","m")+tx(B-70,H+214,"„Bitte jetzt nicht bewegen.“",22,"zeitk","#6b4a24","r")+tx(80,H+214,"Lichtbildnerei Ährenfeld",22,"zeitk","#6b4a24")
    return B+70,HH+70,de+D.lege(k,34,30,-.5)
if __name__=="__main__":
    w,h,a=D.baue(foto);open(sys.argv[1],"w").write(a);print(w,h,len(a)//1024,"KB")
