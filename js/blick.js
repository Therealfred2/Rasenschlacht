// BLICKKEGEL: der QB geht beim Pass seine Reads der Reihe nach durch. Wohin er schaut, sieht er gut;
// ein Wurf aus dem Blick heraus ist schwerer. Wo er je Spielzug anfängt, steht in daten.js (LESE_START).
// Reihenfolge: von der Startseite in einem Zug zur anderen, Backs zuletzt; beim Screen steht sein Mann vorn.
// id(e) = Platz in der Formation, x(e) = seine Spalte, mitte = Spalte des QB
function lesefolge(concept,liste,id,x,mitte){
 const back=e=>/^(RB|FB)/.test(id(e)),mann=CONCEPTS[concept]?.screen||CONCEPTS[concept]?.bubble,fest=e=>mann===true?id(e)=="RB":id(e)==mann;
 const start=[...LESE_START[concept]||[],"WR1"].map(s=>liste.find(e=>id(e)==s)).find(Boolean),richtung=start&&x(start)>mitte?-1:1;
 return[...liste].sort((a,b)=>!!fest(b)-!!fest(a)||back(a)-back(b)||(x(a)-x(b))*richtung)}
// beim Snap: p.read = Nummer
function leseReihenfolge(pl){
 for(const p of team(0))p.read=0;
 const l=G.pass&&!pl.draw?lesefolge(pl.concept,team(0).filter(p=>p.route),p=>p.id,p=>p.x,G.pl[0].x):[];
 l.forEach((p,i)=>p.read=i+1);G.reads=l}
// so viele Takte bleibt er bei einem Read: mit höherer Pass Awareness geht er schneller weiter
const leseDauer=qb=>{const K=B.blick;return clamp(Math.round(K.dauer-(qb.a.pas-B.skala.mitteIntern)*K.jePas),K.min,K.max)};
// der Receiver, den er gerade ansieht; beim Screen bleibt er auf seinem Mann
function aktuellerRead(){
 const l=G.reads;if(!l?.length||stMode()||!G.pass)return null;
 const fest=G.playdef.screen||G.playdef.bubble;
 return l[fest?0:clamp(Math.floor((G.t-G.playdef.first)/leseDauer(G.pl[0])),0,l.length-1)]}
// halbe Breite des Kegels in Grad
const kegelHalb=qb=>(B.blick.breiteMin+(B.blick.breiteMax-B.blick.breiteMin)*(qb.a.pas-1)/14)/2;
// wie viele Grad p neben der Blickrichtung steht, vom Rand des Kegels gemessen (<=0: im Kegel)
function nebenBlick(p){
 const z=aktuellerRead();if(!z||z==p)return 0;
 const qb=G.pl[0];let w=Math.atan2(p.y-qb.y,p.x-qb.x)-Math.atan2(z.y-qb.y,z.x-qb.x);
 w=Math.abs(Math.atan2(Math.sin(w),Math.cos(w)))*180/Math.PI;
 return w-kegelHalb(qb)}
// Aufschlag auf den nötigen Wurf: am Rand wenig, weit daneben mehr
function blickAbzug(r){
 const w=nebenBlick(r),K=B.blick,malus=w<=0?0:w<=K.rand?K.randMalus:K.weitMalus;
 // wer an der Line oder dahinter wartet, ist die Notlösung: den findet er auch aus dem Augenwinkel
 return Math.min(malus,r.y>G.los-1?K.kurz:K.weitMalus)-(aktuellerRead()==r?K.frei:0)}
// Wer in den Kegel gerät, den bemerkt der QB auch auf der blinden Seite
const imKegel=d=>!!aktuellerRead()&&nebenBlick(d)<=0;
