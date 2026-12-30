"""Zeichnet die 16 Starkarten: Profilportraet, Rueckseite und Aktionsbild (Unterordner aktion). Aufruf: python3 stars.py zielordner"""
import sys,os,math,copy
import karten as K
import portraet
from karten import P,L,C,R,T,INK,BR,LE,LED,W,H,svg
OUT=sys.argv[1] if len(sys.argv)>1 else "aus"
TEAM={t["id"]:t for t in K.teams}
V=dict(mensch="Mensch",ork="Ork",elf="Elf",zwerg="Zwerg")

# ---------- Beigaben ----------
def zopf(f,l=5):  # Zopf im Nacken
    def g(c,y,k):
        o=""
        for i in range(l):o+=f'<ellipse cx="{c+k*1.0+i*5}" cy="{y+k*.75+i*17}" rx="{13-i}" ry="12" fill="{f}" stroke="{INK}" stroke-width="4"/>'
        return o+R(c+k*1.0+l*5-9,y+k*.75+l*17-8,16,10,BR,1,2)
    return g
def zettel(h,b):x,y=h["armL"];return f'<g transform="translate({x-14:.0f},{y-62:.0f}) rotate(-8)">'+P('M-42,-62 H42 V52 H-42Z',"#f7efd8")+T(0,-36,"OFFEN",17,"#9e2b20")+L('M-28,-20 H28 M-28,-6 H28 M-28,8 H12',INK,2.5)+C(22,32,12,"#9e2b20")+'</g>'
def blase(h,b):return P('M24,150 Q24,116 58,116 H216 Q250,116 250,150 V206 Q250,238 216,238 H204 L232,282 L168,238 H58 Q24,238 24,206Z',"#fbf5e2")+T(137,158,"Und das Dach,",22,INK)+T(137,190,"immer noch",22,INK)+T(137,220,"undicht?",22,INK)
def stempel(h,b):x,y=h["armR"];return f'<g transform="translate({x:.0f},{y-30:.0f}) rotate(8)">'+P('M-9,16 H9 L13,-22 H-13Z',LE)+C(0,18,13,LE)+R(-30,-36,60,16,BR,1,2)+R(-27,-46,54,10,"#8f2f25",1,1)+'</g>'
def nummer(h,b):x,y=h["armR"];return f'<g transform="translate({x+8:.0f},{y+44:.0f}) rotate(6)">'+P('M-30,-26 H30 V26 H-30Z',"#fbf5e2")+T(0,9,"001",26,"#8f2f25")+'</g>'
def schluessel(h,b):
    x,y=h["armL"];o=f'<circle cx="{x:.0f}" cy="{y+38:.0f}" r="20" fill="none" stroke="{INK}" stroke-width="11"/><circle cx="{x:.0f}" cy="{y+38:.0f}" r="20" fill="none" stroke="{BR}" stroke-width="5"/>'
    for g in(-38,-12,14,40):o+=f'<g transform="translate({x:.0f},{y+38:.0f}) rotate({g})"><path d="M0,20 V62 M0,54 h11 M0,44 h8" stroke="{INK}" stroke-width="10" fill="none"/><path d="M0,20 V62 M0,54 h11 M0,44 h8" stroke="#d9b45c" stroke-width="5" fill="none"/></g>'
    return o
def fragen(h,b):return ''.join(T(x,y,"?",s,"#f3ead2",x2=f'font-weight="700" stroke="{INK}" stroke-width="6" paint-order="stroke" transform="rotate({g},{x},{y})"') for x,y,s,g in[(190,b["top"]-70,56,-16),(150,b["top"]-10,38,-26),(222,b["top"]-134,40,6)])
def wind(h,b):x,y=h["armL"];return P(f'M{x-7:.0f},{y-14:.0f} v-34 q7,-12 14,0 v34Z',LE)+''.join(L(f'M{x-90:.0f},{y-60+i*18:.0f} q34,-12 62,0 t54,0',"#fff",4,'opacity=".75"') for i in range(3))
def striche(h,b):return ''.join(L(f'M{40+i*9},{b["top"]+60+i*62} h{74-i*8}',"#fff",5,'opacity=".6"') for i in range(4))
def streifen_r(h,b):return ''.join(L(f'M{486-i*6},{b["top"]+70+i*66} h{70-i*7}',"#fff",5,'opacity=".6"') for i in range(4))
def flug(h,b):return K.ei(500,150,-24,.72)+''.join(L(f'M{536+i*5},{122+i*16} l44,-20',"#fff",4,'opacity=".8"') for i in range(3))

# ---------- Die Stars ----------
# Posen: Arme und Beine als (oben, unten) in Grad, 0 = haengt, 90 = nach aussen, 180 = nach oben
S=[
 dict(id="brandt",n="Hauptmann Brandt",pos="Quarterback",nr=12,t="falken",bau="mensch",mass="191 cm, 101 kg",
  w=[("Pass Aw.",13),("Nerven",13),("Disziplin",11),("Wurf kurz",11)],
  po=dict(armL=(84,100),armR=(118,196),beinL=(34,8),beinR=(24,34),neig=5,dx=18,ball=("armR",-38,6,-26)),bart=("kaiser","#4b2f1c"),
  tx="Salutiert seit neunzehn Jahren jeden Morgen vor einem leeren Balkon. Er weiß, dass dort niemand mehr steht. Er weiß auch, was geschieht, wenn die Garde es zugibt."),
 dict(id="lindner",n="Lindner",pos="Tight End",nr=87,t="falken",bau="elf",v="Elfe",mass="196 cm, 115 kg",
  w=[("Nerven",11),("Disziplin",11),("Fangen",10),("Lauf-Block",10)],
  po=dict(armL=(150,205),armR=(150,205),beinL=(26,-34),beinR=(12,8),sprung=40,ball=("armR",4,-34,-22)),bart=None,gesicht=zopf("#d9b56a"),
  tx="Streicht im Frühjahr die eisernen Linden der Schlossallee mit. Bei der dritten von links lässt sie jedes Mal eine Stelle frei. Dort war einmal ein Nest."),
 dict(id="okafor",n="Okafor",pos="Running Back",nr=22,t="rammer",bau="mensch",haut="#6f4630",mass="180 cm, 98 kg",
  w=[("Tempo",13),("Agilität",11),("Lauf-Aw.",11),("Ausdauer",11)],
  po=dict(armL=(78,92),armR=(38,-62),beinL=(58,-18),beinR=(20,72),neig=-9,dx=22,ball=("armR",-62,-6,-14),extra=streifen_r),bart=("buerste","#1f1613"),pgr=.95,kopf=None,
  tx="Seine Mutter blieb mit einer Depesche im Qualm. In den Akten steht: Zustellung verspätet. Okafor lässt den Ball nie vor der Linie liegen. Irgendwer, sagt er, muss ja ankommen."),
 dict(id="rossi",n="Rossi",pos="Right Guard",nr=63,t="rammer",bau="ork",mass="196 cm, 152 kg",
  w=[("Kraft",15),("Lauf-Block",13),("Lauf-Aw.",11),("Agilität",1)],
  po=dict(armL=(56,172),armR=(56,172),beinL=(46,2),beinR=(46,2),neig=0),bart=("walross","#3b3431"),
  tx="Gab einmal sein Wort, sich nicht vom Fleck zu rühren. Es dauerte zwei Tage, bis jemand merkte, dass man ihn davon entbinden musste."),
 dict(id="sommer",n="Sommer",pos="Wide Receiver",nr=11,t="sturm",bau="elf",mass="183 cm, 84 kg",
  w=[("Tempo",15),("Fangen",10),("Agilität",10),("Nerven",6)],
  po=dict(armL=(52,-40),armR=(34,120),beinL=(66,-26),beinR=(26,84),neig=-7,dx=6,sprung=16,extra=lambda h,b:flug(h,b)),bart=("menjou","#c9973f"),
  tx="Mit hundertsechzig Jahren noch ein Halbstarker. Wenn der Rasen frisch gemäht ist, vergisst er manchmal, wo er ist. Meistens kommt in diesem Moment der Ball."),
 dict(id="ito",n="Ito",pos="Kicker",nr=9,t="sturm",bau="mensch",haut="#dcb088",mass="178 cm, 82 kg",
  w=[("Kick genau",15),("Nerven",13),("Disziplin",11),("Kickweite",6)],
  po=dict(armL=(120,184),armR=(74,58),beinL=(4,2),beinR=(74,86,-1),neig=-8,dx=-34,extra=wind),bart=("zwirbelchen","#241a16"),
  tx="Warf früher vom Luftschiff aus Post durch Schornsteine. Weit konnte er nie, dafür gab es das Schiff. Vor jedem Kick nennt er die Straße, aus der der Wind weht."),
 dict(id="keller",n="Keller",pos="Middle Linebacker",nr=54,t="mauer",bau="mensch",mass="188 cm, 112 kg",
  w=[("Lauf-Aw.",15),("Tackling",13),("Disziplin",13),("Ausdauer",12)],
  po=dict(armL=(48,-46),armR=(48,-46),beinL=(18,6),beinR=(18,6)),bart=("walross","#5b4636"),gesicht=None,
  tx="Sitzt für eine Tat, die er nicht begangen hat. Die Begnadigung liegt unterschrieben in seiner Zelle. Er geht nicht. Ohne ihn verliert Eisenwall, und dann kommt ein Jahr lang kein Arzt."),
 dict(id="klamm",n="Hedda Klamm",pos="Nose Tackle",nr=90,t="mauer",bau="zwerg",v="Zwergin",mass="148 cm, 128 kg",
  w=[("Kraft",14),("Lauf-Stopp",14),("Lauf-Aw.",13),("Tempo",2)],
  po=dict(armL=(10,-6),armR=(66,-24),beinL=(66,-6),beinR=(60,-4),neig=-12),bart=("zwirbel","#b5532a"),
  tx="Meldete als Ventilwärterin elf Mal einen Riss im Rohr. Nach der Explosion bekam sie die Rechnung und holte sich das Geld zurück. Heute spürt sie im Boden, wohin der Lauf geht."),
 dict(id="diallo",n="Diallo",pos="Defensive End",nr=99,t="jaeger",bau="ork",mass="193 cm, 116 kg",
  w=[("Pass Rush",13),("Tempo",11),("Agilität",11),("Disziplin",6)],
  po=dict(armL=(48,142),armR=(40,-40),beinL=(30,6),beinR=(16,18),neig=-4,dx=46,extra=zettel),bart=("kaiser","#26201d"),
  tx="Vergisst keine Schuld, auch keine kleine. Jedem Quarterback nennt er beim Aufhelfen den offenen Betrag, auf den Pfennig genau. Er hatte noch nie unrecht."),
 dict(id="yilmaz",n="Yilmaz",pos="Outside Linebacker",nr=56,t="jaeger",bau="mensch",haut="#c08a5e",mass="193 cm, 113 kg",
  w=[("Pass Rush",13),("Tempo",11),("Tackling",10),("Disziplin",8)],
  po=dict(armL=(44,70),armR=(104,186),beinL=(50,-10),beinR=(22,58),neig=-8,dx=24,extra=schluessel),bart=None,gesicht=zopf("#2a1a14"),
  tx="In ihrem Spind hängen elf Schlüssel zu Wohnungen, die sie nicht geräumt hat. Im Bericht stand jedes Mal: Niemand angetroffen."),
 dict(id="lang",n="Lang",pos="Free Safety",nr=33,t="schatten",bau="elf",mass="183 cm, 91 kg",
  w=[("Pass Aw.",15),("Disziplin",13),("Ausdauer",12),("Coverage",11)],
  po=dict(armL=(12,-30),armR=(62,132),beinL=(8,2),beinR=(8,2),ball=("armR",-14,2,-34),dx=-36),
  tx="Beobachtet seit sechzig Jahren dieselbe Familie und ist inzwischen Taufpate. Im Spiel steht er immer schon dort, wo der Ball hinkommt."),
 dict(id="mbeki",n="Mbeki",pos="Cornerback",nr=24,t="schatten",bau="mensch",haut="#5f3c2a",mass="180 cm, 86 kg",
  w=[("Tempo",13),("Agilität",13),("Coverage",10),("Disziplin",5)],
  po=dict(armL=(50,128),armR=(56,118),beinL=(26,-10),beinR=(30,10),neig=3,extra=blase),bart=("menjou","#17100d"),kopf=lambda c,y,k:P(f'M{c-k*1.35},{y-k*.3} Q{c},{y-k*.72} {c+k*1.35},{y-k*.3} Q{c},{y-k*.02} {c-k*1.35},{y-k*.3}Z',"#26252f"),vorn=lambda b:P(f'M{300-56},{b["top"]+34} L{300-78},{b["top"]-18} L290,{b["top"]+46}Z',"#26252f")+P(f'M{300+56},{b["top"]+34} L{300+78},{b["top"]-18} L310,{b["top"]+46}Z',"#26252f"),
  tx="Der einzige Geheimpolizist, der nicht schweigen kann. Er redet das ganze Spiel mit dem Mann, den er deckt: über dessen Schwester, das undichte Dach, den Geburtstag. Er meint es nett."),
 dict(id="petit",n="Petit",pos="Wide Receiver",nr=14,t="gold",bau="mensch",mass="178 cm, 83 kg",
  w=[("Agilität",15),("Routen",15),("Pass Aw.",13),("Fangen",11)],
  po=dict(armL=(82,60),armR=(48,-50),beinL=(4,44),beinR=(58,40),neig=17,dx=14,ball=("armR",-50,-4,-12),extra=striche),bart=("versengt","#7a3d1c"),
  tx="Einziger Überlebender von Versuchsreihe neun. Seitdem kann er stehen bleiben, ohne vorher langsamer zu werden. Er wüsste lieber, ob es wieder aufhört."),
 dict(id="jansen",n="Jansen",pos="Wide Receiver",nr=83,t="gold",bau="ork",mass="185 cm, 87 kg",schmal=1,
  w=[("Tempo",13),("Agilität",8),("Nerven",6),("Disziplin",5)],
  po=dict(armL=(26,-6),armR=(116,238),beinL=(14,4),beinR=(16,8),neig=3,ball=("armL",-58,-34,22),extra=fragen),bart=("walross","#5a3a24"),
  tx="Ein Ork mit Gedächtnislücken. Abends erzählen ihm die Mitspieler, was tagsüber war. Er behält nur die guten Stellen. Niemand hat ihm verraten, dass sie ihm nur die erzählen."),
 dict(id="kraus",n="Kraus",pos="Center",nr=55,t="amt",bau="ork",mass="191 cm, 137 kg",
  w=[("Pass Aw.",15),("Lauf-Aw.",13),("Nerven",13),("Tempo",3)],
  po=dict(armL=(34,-4),armR=(92,176),beinL=(14,4),beinR=(14,4),dx=-14,ball=("armL",-58,-36,22),extra=stempel),bart=("buerste","#80552f"),
  tx="Das Gedächtnis der Behörde. Er hörte den letzten Befehl des Königs, Wort für Wort. In neunzehn Jahren hat ihn niemand danach gefragt, und ungefragt darf er nicht aussagen."),
 dict(id="berger",n="Berger",pos="Left Tackle",nr=72,t="amt",bau="mensch",mass="198 cm, 140 kg",breit=1,
  w=[("Pass-Block",13),("Pass Aw.",11),("Kraft",10),("Nerven",10)],
  po=dict(armL=(80,176),armR=(36,-10),beinL=(28,4),beinR=(26,6),neig=0,dx=8,extra=nummer),bart=("walross","#6b4a2c"),gesicht=None,
  tx="Bewachte vierzehn Jahre die Große Schalterhalle. Eines Winters ließ er eine Familie ohne Nummer hinein, weil es zu kalt war. Man versetzte ihn in die Offensive Line. Er hält es für eine Beförderung."),
]
# Zusaetzliche Koerperbauten
K.B["ork_schmal"]=dict(K.B["ork"],sh=112,hi=66,arm=34);K.SK["ork_schmal"]=K.SK["ork"]
K.B["mensch_breit"]=dict(K.B["mensch"],sh=134,hi=88,arm=40,k=52);K.SK["mensch_breit"]=K.SK["mensch"]
_sb=K.schnurrbart
def sb(c,y,k,a,f):
    if a!="zwirbelchen":return _sb(c,y,k,a,f)
    m=y+k*.7;o=""
    for q in(-1,1):o+=P(f'M{c},{m-3} Q{c+q*k*.3},{m-7} {c+q*k*.48},{m+7} Q{c+q*k*.66},{m+8} {c+q*k*.62},{m-13} Q{c+q*k*.82},{m+15} {c+q*k*.48},{m+17} Q{c+q*k*.2},{m+15} {c},{m+8}Z',f)
    return o
K.schnurrbart=sb

def spieler(s):
    t=dict(TEAM[s["t"]]);t["id"]=s["id"];t["nr"]=str(s["nr"]) if t["nr"] else None
    for x in("haut","bart","gesicht","kopf","vorn","hinten","pgr"):
        if x in s:
            if s[x] is None:t.pop(x,None)
            else:t[x]=s[x]
    t["bau"]=s["bau"]
    if s.get("breit"):t["bau"]="mensch_breit"
    return t
def vorne(s,n):
    """Portraet"""
    t=TEAM[s["t"]];hg,fig=portraet.szene(s["id"],t);i=s["id"];rf=t["zweit"] if s["t"]=="amt" else t["haupt"]
    o=f'<defs><clipPath id="p{i}"><rect x="30" y="30" width="540" height="740" rx="10"/></clipPath></defs>'+R(0,0,W,H,"#ecdfbf",0,18)+f'<g clip-path="url(#p{i})">{hg}{fig}</g>'
    o+=f'<rect x="30" y="30" width="540" height="740" rx="10" fill="none" stroke="{INK}" stroke-width="5"/><rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{rf}" stroke-width="6"/>'
    o+=wappen(s["t"],68,824,.56)+T(536,836,t["nr"] and str(s["nr"]) or "– –",30,INK)
    return o+T(302,824,s["n"].upper(),44 if len(s["n"])<9 else 36 if len(s["n"])<12 else 30,INK)+T(302,860,f'{s["pos"]} · {t["name"].title() if s["t"]!="schatten" else "– –"}',20,"#6b4a2a",x2='font-style="italic"')
def aktion(s,n):
    """Ganzkoerper in Pose"""
    t=spieler(s);f=K.figur
    if s.get("schmal"):
        alt=K.B["ork"];K.B["ork"]=K.B["ork_schmal"];fig=f(t,s["po"]);K.B["ork"]=alt
    else:fig=f(t,s["po"])
    return karte(s,n,fig,.8,1)
def karte(s,n,fig,deck,rasen):
    t=spieler(s)
    a,z=t["himmel"];i=("a" if rasen else "s")+s["id"];b=TEAM[s["t"]]
    o=f'<defs><linearGradient id="h{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{z}"/></linearGradient><clipPath id="c{i}"><rect x="30" y="30" width="540" height="740" rx="10"/></clipPath></defs>'
    o+=R(0,0,W,H,"#ecdfbf",0,18)+f'<g clip-path="url(#c{i})">'+R(0,0,600,800,f"url(#h{i})",0)+f'<g opacity="{deck}">{b["bg"]()}</g>'
    if rasen:o+=f'<path d="M0,735 Q300,712 600,735 V800 H0Z" fill="#4f7a3f"/>'+''.join(f'<path d="M{x},{746+(x*7)%16} l4,-13 l4,13Z" fill="#83a657"/>' for x in range(34,570,13))
    o+=fig+'</g>'+f'<rect x="30" y="30" width="540" height="740" rx="10" fill="none" stroke="{INK}" stroke-width="5"/><rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{b["zweit"] if s["t"]=="amt" else b["haupt"]}" stroke-width="6"/>'
    o+=wappen(s["t"],84,90,.78) if rasen else wappen(s["t"],512,700,.86)
    o+=T(300,825,s["n"].upper(),46 if len(s["n"])<12 else 36,INK)+T(300,860,f'{s["pos"]} · {b["name"].title() if s["t"]!="schatten" else "– –"}',21,"#6b4a2a",x2='font-style="italic"')
    return o+T(536 if rasen else 62,72,f"{n}",26,"#fff",x2=f'font-weight="700" stroke="{INK}" stroke-width="5" paint-order="stroke"')
def wappen(i,x,y,s):
    t=TEAM[i];f=t["zweit"] if i=="amt" else "#d5d2ca" if i=="mauer" else t["haupt"]
    return f'<g transform="translate({x},{y}) scale({s})"><path d="M-50,-50 H50 V14 Q50,46 0,62 Q-50,46 -50,14Z" fill="{f}" {K.S}/>{t["w"]()}</g>'
def uhr(x,y,n,v):
    """Druckanzeige von 1 bis 15"""
    g=lambda u:math.radians(-225+270*(u-1)/14);o=C(x,y,50,BR)+C(x,y,41,"#fbf5e2")
    p=[(x+33*math.cos(g(u)),y+33*math.sin(g(u))) for u in(12,13,14,15)]
    o+=L("M"+" L".join(f"{a:.1f},{b:.1f}" for a,b in p),"#b23c1c",7)
    for u in range(1,16):o+=L(f'M{x+37*math.cos(g(u)):.1f},{y+37*math.sin(g(u)):.1f} L{x+30*math.cos(g(u)):.1f},{y+30*math.sin(g(u)):.1f}',INK,2)
    o+=L(f'M{x},{y} L{x+29*math.cos(g(v)):.1f},{y+29*math.sin(g(v)):.1f}',INK,5)+C(x,y,6,INK,0)
    return o+T(x,y+31,str(v),19,INK)+T(x,y+76,n,17,"#4a3524")
def umbruch(t,n):
    z=[""]
    for w in t.split():
        if len(z[-1])+len(w)+1>n and z[-1]:z.append("")
        z[-1]=(z[-1]+" "+w).strip()
    return z
def hinten(s,n):
    b=TEAM[s["t"]];f=b["zweit"] if s["t"]=="amt" else b["haupt"]
    if s["t"]=="mauer":f="#5d6064"
    if s["t"]=="sturm":f="#2f6f9c"
    if s["t"]=="jaeger":f="#94600f"
    o=R(0,0,W,H,"#ecdfbf",0,18)+f'<rect x="14" y="14" width="572" height="872" rx="12" fill="none" stroke="{f}" stroke-width="6"/><rect x="26" y="26" width="548" height="848" rx="8" fill="none" stroke="{f}" stroke-width="2"/>'
    o+=T(300,66,"KÖNIGSDRUCKER KURIERBILDER",23,f,x2='font-weight="700" letter-spacing="2"')+T(300,92,f"Reihe A · Bild {n} von 16",18,"#6b4a2a",x2='font-style="italic"')
    o+=L('M60,110 H540',f,2)+wappen(s["t"],300,176,.9)+T(300,276,s["n"],38,INK)
    o+=T(300,308,f'{s["pos"]}, Nr. {s["nr"]}' if s["t"]!="schatten" else f'{s["pos"]}, Nummer nicht lesbar',21,"#4a3524",x2="")+T(300,336,f'{s.get("v",V[s["bau"]])} · {s["mass"]}',19,"#6b4a2a",x2='font-style="italic"')
    for i,(k,v) in enumerate(s["w"]):o+=uhr(105+i*130,412,k,v)
    z=umbruch(s["tx"],41);y=548+(7-len(z))*13
    for i,l in enumerate(z):o+=T(300,y+i*31,l,21,INK,x2="")
    o+=L('M60,772 H540',f,2)+T(300,803,"Beilage zu Quills Hustenpastillen",20,f)+T(300,828,"Bei Husten nicht anwenden.",16,"#6b4a2a",x2='font-style="italic"')
    return o+T(300,856,"Unvollständige Reihen sind anzuzeigen.",16,"#6b4a2a",x2='font-style="italic"')
if __name__=="__main__":
    os.makedirs(OUT,exist_ok=True);VO=[vorne(s,i+1) for i,s in enumerate(S)];HI=[hinten(s,i+1) for i,s in enumerate(S)]
    AK=[aktion(s,i+1) for i,s in enumerate(S)]
    os.makedirs(OUT+"/aktion",exist_ok=True)
    for s,a in zip(S,AK):open(f'{OUT}/aktion/{s["id"]}.svg',"w").write(svg(W,H,a))
    for s,v,h in zip(S,VO,HI):
        open(f'{OUT}/{s["id"]}.svg',"w").write(svg(W,H,v));open(f'{OUT}/{s["id"]}_hinten.svg',"w").write(svg(W,H,h))
    def tafel(l,sp):
        g=24;ze=-(-len(l)//sp);w=sp*W+(sp+1)*g;h=ze*H+(ze+1)*g
        return svg(w,h,R(0,0,w,h,"#2a211b",0)+''.join(f'<g transform="translate({g+i%sp*(W+g)},{g+i//sp*(H+g)})">{k}</g>' for i,k in enumerate(l)))
    open(f"{OUT}/tafel.svg","w").write(tafel(VO,4));open(f"{OUT}/aktion/tafel.svg","w").write(tafel(AK,4));open(f"{OUT}/tafel_hinten.svg","w").write(tafel(HI,4))
    if "hoch" in sys.argv:open(f"{OUT}/hoch1.svg","w").write(tafel(VO[:8],2));open(f"{OUT}/hoch2.svg","w").write(tafel(VO[8:],2));open(f"{OUT}/hoch3.svg","w").write(tafel(HI,2))
