"""Dienstbuch eines Kuriers, zugleich Vorlage fuer eine Spielerseite. Aufruf: python3 dienstbuch.py ziel.svg"""
import sys,random
import papiere as D, portraet as PO, stars as S, aktenzeichen as AZ
from portraet import *
tx,ab=D.tx,D.absatz;TI="#4a3524";BL="#22386e";ROT="#a3281c";GR="#1f7a50"
SEP='<filter id="dbs" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".33 .50 .17 0 .035 .30 .46 .155 0 .012 .235 .36 .12 0 -.03 0 0 0 1 0"/><feComponentTransfer><feFuncR type="gamma" amplitude="1.04" exponent=".66"/><feFuncG type="gamma" amplitude="1.02" exponent=".70"/><feFuncB type="gamma" amplitude="1" exponent=".80"/></feComponentTransfer></filter>'
def zeile(x,y,w,t,inh,g=24):return tx(x,y,t,13,"buch",TI)+L(f'M{x},{y+38} H{x+w}',1.2,INK,.7)+tx(x+8,y+31,inh,g,"hand",BL,zit=.012,seed=int(y))
def ueber(x,y,w,t):return tx(x,y,t,25,"frak",INK)+L(f'M{x},{y+9} H{x+w}',2.4)
def rund(x,y,t,f,an_=1,d=-8):
    if not an_:return f'<circle cx="{x}" cy="{y}" r="21" fill="none" stroke="{TI}" stroke-width="1.6" stroke-dasharray="4 5" opacity=".6"/>'
    return f'<g transform="translate({x},{y}) rotate({d})" filter="url(#stf)"><circle r="21" fill="none" stroke="{f}" stroke-width="4"/><circle r="15.5" fill="none" stroke="{f}" stroke-width="1.4"/>'+tx(0,6.5,t,18,"titel",f,"m")+'</g>'
def schule():
    """Stempel der Schule"""
    return f'<g transform="rotate(-4)" filter="url(#stf)"><rect x="-134" y="-29" width="268" height="58" rx="7" fill="none" stroke="{BL}" stroke-width="4"/><rect x="-128" y="-23" width="256" height="46" rx="4" fill="none" stroke="{BL}" stroke-width="1.5"/>'+tx(0,0,"KGL. KURIERSCHULE NR. 4",16.5,"typf",BL,"m")+tx(0,16,"KÖNIGSDRUCK · JAHR 113",12,"typf",BL,"m")+'</g>'
def buch():
    B,H=720,1010;o=""
    # linke Seite
    x=54;o+=D.krone(B/2,50,.95)+tx(B/2,104,"DIENSTBUCH",34,"titel",INK,"m",sp_=5)+tx(B/2,130,"der Fortgesetzten Kurierübung · nicht übertragbar, nicht knicken",15,"buchk",TI,"m")+L(f'M{x},146 H{B-50}',3)+L(f'M{x},152 H{B-50}',1)
    hg,fig=PO.szene("okafor",S.TEAM["rammer"])
    foto=f'<svg x="14" y="14" width="232" height="290" viewBox="40 60 520 650" preserveAspectRatio="xMidYMid slice"><g filter="url(#dbs)">{R(0,0,600,900,"#b9b0a0",0)}<g opacity=".35">{hg}</g>{fig}</g></svg>'
    li=o+zeile(x+282,176,330,"Name","Okafor",32)+zeile(x+282,234,330,"Bezirk und Mannschaft","Hammerfeld, Rammböcke")+zeile(x+282,292,156,"Volk","Mensch")+zeile(x+456,292,156,"geboren","14. März 93",21)+zeile(x+282,350,156,"Dienst","Running Back",22)+zeile(x+456,350,156,"Rückennummer","22")+zeile(x+282,408,156,"Dienstgrad","Hauptkurier")+zeile(x+456,408,156,"Dienstnummer","EO 1403",25)
    y=510;li+=ueber(x,y,612,"Beurteilung")
    for i,(n,w,b) in enumerate((("Schnelligkeit",13,"kommt früher an als der Bescheid"),("Agilität",11,"weicht aus, auch Fragen"),("Übersicht im Lauf",11,"findet die Lücke, bevor sie da ist"))):
        yy=y+40+i*50;li+=tx(x,yy,n,18,"buchf")+tx(x+612,yy,b,15,"buchk",TI,"r")+''.join(f'<rect x="{x+j*41}" y="{yy+10}" width="35" height="13" fill="{"#8f3a22" if j<w else "none"}" stroke="{INK}" stroke-width="1.8"/>' for j in range(15))
    y=714;li+=ueber(x,y,612,"Besoldungsgrad")+tx(x+612,y,"Bezüge: unverändert seit Jahr 100",15,"buchk",TI,"r")
    li+=f'<rect x="{x}" y="{y+26}" width="612" height="24" fill="none" stroke="{INK}" stroke-width="2.6"/><rect x="{x+3}" y="{y+29}" width="424" height="18" fill="{BR}"/>'+''.join(L(f'M{x+k*61.2:.0f},{y+26} v24',1.4,INK,.6) for k in range(1,10))+tx(x,y+78,"K 7",24,"titel",INK)+tx(x+306,y+75,"bis zur nächsten Beförderung",15,"buchk",TI,"m")+tx(x+612,y+78,"K 8",24,"titel",TI,"r")
    y=834;li+=ueber(x,y,612,"Besondere Merkmale")+tx(x+4,y+112,"Aktenzeichen (ohne Bedeutung):",15,"buchk",TI)
    a,_=ab(x+4,y+42,604,"Legt den Ball immer hinter die Linie. Auch im Training. Auch, wenn schon gepfiffen ist.",24,"hand",BL,ab=1.25,zit=.012);li+=a+tx(B/2,H-34,"2",16,"buch",TI,"m")
    # rechte Seite
    x=50;re_=ueber(x,72,620,"Vermerke")+tx(x+440,66,"I",15,"titel",TI,"m")+tx(x+512,66,"II",15,"titel",TI,"m")+tx(x+584,66,"III",15,"titel",TI,"m")
    for i,(n,b,st) in enumerate((("Juke","Seitenschritt, amtlich „Ausweichen vor Zuständigkeit“",3),("YAC Attack","läuft nach dem Fang einfach weiter",2),("Stiff Arm","von Huber gezeigt bekommen, unabsichtlich",1),("Truck","noch nicht beantragt",0))):
        yy=118+i*62;re_+=tx(x,yy,n,21,"buchf")+tx(x,yy+21,b,14.5,"buchk",TI)+''.join(rund(x+440+j*72,yy+2,"I"*(j+1),GR,j<st,(-9,6,-4)[j]) for j in range(3))+L(f'M{x},{yy+34} H{x+620}',1,INK,.35)
    y=398;re_+=ueber(x,y,620,"Abwesenheiten")
    for i,(j_,t,w,f) in enumerate((("114","Angestoßen","saß einen Drive lang",TI),("116","Vorübergehend unpässlich","ein Spiel, Arzt kam nach vieren",TI),("118","Abwesend mit Nachweis","drei Spiele. Narbe an der Schulter",ROT))):
        yy=y+42+i*36;re_+=tx(x,yy,"Jahr "+j_,17,"typf")+tx(x+104,yy,t,18,"buchf",f if f==ROT else INK)+tx(x+620,yy,w,20,"hand",BL,"r",zit=.01,seed=i)
    re_+=tx(x,y+154,"Zu 118: Der Arzt kam sofort, allerdings zu einem anderen EO 1403.",15,"buchk",TI)
    y=596;re_+=ueber(x,y,620,"Dienstjahre")
    # Alterskurve: 18 bis 40, Mensch
    X_=lambda a:x+20+(a-18)*580/22
    ku=((18,.42),(20,.62),(23,.9),(27,1),(31,.92),(35,.62),(40,.2));pk=[(X_(a),y+118-v*78) for a,v in ku];d=f'M{pk[0][0]:.0f},{pk[0][1]:.0f}'
    for i in range(1,len(pk)):   # glatte Kurve durch alle Punkte
        p0,p1,p2,p3=pk[max(i-2,0)],pk[i-1],pk[i],pk[min(i+1,len(pk)-1)]
        d+=f' C{p1[0]+(p2[0]-p0[0])/6:.0f},{p1[1]+(p2[1]-p0[1])/6:.0f} {p2[0]-(p3[0]-p1[0])/6:.0f},{p2[1]-(p3[1]-p1[1])/6:.0f} {p2[0]:.0f},{p2[1]:.0f}'
    re_+=f'<rect x="{X_(23):.0f}" y="{y+22}" width="{X_(31)-X_(23):.0f}" height="98" fill="{BR}" opacity=".28"/>'+L(d,4,"#8f3a22")+L(f'M{x+20},{y+120} H{x+600}',2)+''.join(L(f'M{X_(a):.0f},{y+120} v7',2)+tx(X_(a),y+144,str(a),14.5,"buch",INK,"m") for a in(18,23,27,31,35,40))+tx(X_(27.2),y+111,"beste Jahre",15,"buchk",TI,"m")
    re_+=C(X_(26),y+118-.985*78,8,ROT,1).replace('stroke-width="7"','stroke-width="3"')+tx(X_(26)-14,y+36,"heute, 26",21,"hand",ROT,"r",zit=.01)
    y=790;re_+=ueber(x,y,620,"Letzte Seite")+tx(x,y+36,"Beim Abschied auszufüllen. Ich gebe weiter:",16,"buch")+L(f'M{x},{y+82} H{x+300} M{x+340},{y+82} H{x+620}',1.4)+tx(x,y+100,"Vermerk",13,"buchk",TI)+tx(x+340,y+100,"an (Name des Jüngeren)",13,"buchk",TI)+tx(x+8,y+74,"noch lange nicht",24,"hand",BL,zit=.012)
    re_+=tx(x,H-60,"Verlust dieses Buches gilt als Neubeginn.",15,"buchk",TI)+tx(B/2,H-34,"3",16,"buch",TI,"m")
    L_=D.bogen_alt(li,B,H,"#efe2be",61,.7,4.5,.3,quer=(),flecken=40,rand=0,rau=1.2);R_=D.bogen_alt(re_,B,H,"#efe2be",62,.7,4.5,.3,quer=(),flecken=40,rand=0,rau=1.2)
    f_=lambda q:'<path d="M0,0 H60 V%d H0Z" fill="url(#falz%d)"/>'%(H,q)
    ph_az=f'<g transform="translate({28+566},{28+948})">'+AZ.zeichen("wieder","WIEDERVORLAGE",BL,0,0,.58,-5)+'</g>'
    gr='<defs>'+SEP+''.join(f'<linearGradient id="falz{q}" x1="{0 if q else 1}" y1="0" x2="{1 if q else 0}" y2="0"><stop offset="0" stop-color="#2a180a" stop-opacity=".55"/><stop offset=".35" stop-color="#2a180a" stop-opacity=".16"/><stop offset="1" stop-color="#2a180a" stop-opacity="0"/></linearGradient>' for q in(0,1))+'</defs>'
    deck=X(f'0,0 {2*B+56},0 {2*B+56},{H+56} 0,{H+56}',"#5a2f1c",[(f'{B+28},0 {2*B+60},0 {2*B+60},{H+60} {B+28},{H+60}',"#4a2515")],16,w=6)+''.join(X(p,BR,r=8,w=5) for p in(f'-6,-6 54,-6 -6,54',f'{2*B+62},-6 {2*B+2},-6 {2*B+62},54',f'-6,{H+62} 54,{H+62} -6,{H+2}',f'{2*B+62},{H+62} {2*B+2},{H+62} {2*B+62},{H+2}'))
    seiten=''.join(f'<rect x="{28-k*3}" y="{28+k*2}" width="{2*B+k*6}" height="{H}" fill="#d9c79a" stroke="#8a6532" stroke-width="1"/>' for k in(3,2,1))
    ph=D.lege(X('0,0 260,0 260,318 0,318',"#f3ead2",r=3,w=2)+foto+f'<rect x="14" y="14" width="232" height="290" fill="none" stroke="#3a2410" stroke-width="2.5"/>',28+50,28+162,-2,.96)+f'<g transform="translate({28+466},{28+480})">'+schule()+'</g>'
    kl=f'<g transform="translate({28+192},{28+150}) rotate(3)">'+L('M0,58 V8 q0,-14 11,-14 t11,14 V66 q0,9 -7,9 t-7,-9 V20',6,"#5d6163")+L('M0,58 V8 q0,-14 11,-14 t11,14 V66 q0,9 -7,9 t-7,-9 V20',2.6,"#cfd4d6")+'</g>'
    band=Y(f'M{B+20},{H+20} V{H+92} L{B+32},{H+78} L{B+44},{H+92} V{H+20}Z',ROT,w=4)
    o=gr+f'<g filter="url(#wurf)">{deck}</g>'+band+seiten+f'<g transform="translate(28,28)">{L_}<g transform="translate({B-60},0)">{f_(0)}</g></g><g transform="translate({28+B},28)">{R_}{f_(1)}</g>'+ph+kl+ph_az
    return 2*B+56+100,H+56+110,f'<g transform="translate(50,44)">{o}</g>'
if __name__=="__main__":
    w,h,a=D.baue(buch);open(sys.argv[1],"w").write(a);print(w,h,len(a)//1024,"KB")
