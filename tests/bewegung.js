// Gangarten: Sprint ist schneller, Lauf wendiger; Antritt und Richtungswechsel kosten Tempo; Tackles im offenen Feld sind schwerer.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const f=await p.evaluate(()=>{still();computerSpielt();startwert(3);const f=[],soll=(ok,t)=>{if(!ok)f.push(t)};
 setMode("off");choose("4.zone");lineUp();snap();const c=team(0).find(q=>q.pos=="RB"),d=team(1)[0];
 // n Takte in eine Richtung, danach Winkel grad; zurück: Tempo als Anteil am Höchsttempo
 const weg=(gang,n,grad=0,agi=5,nach=0)=>{Object.assign(c,{x:10.5,y:40,v:0,rx:null,ry:null});c.a.agi=agi;const t=(w,k)=>{for(let i=0;i<k;i++){c.px=c.x;c.py=c.y;laufe(c,{x:c.x+Math.sin(w)*5,y:c.y-Math.cos(w)*5},gang);messeTempo()}};t(0,n);if(grad)t(grad*Math.PI/180,1+nach);return c.v/c.sp};
 soll(weg("sprint",20)>weg("lauf",20)+.1,"Sprint nicht schneller");soll(weg("sprint",1)<.5,"kein Antritt");
 soll(weg("sprint",20,60)<.9*weg("sprint",20),"Cut im Sprint kostet nichts");soll(weg("lauf",20,50)>.97*weg("lauf",20),"Cut im Lauf kostet Tempo");
 soll(weg("lauf",20,120,9)>weg("lauf",20,120,2)+.05,"Agility hilft nicht");soll(weg("sprint",20,180)<.4&&weg("sprint",20,180,5,12)>.9,"Kehrtwende");
 // Blick: wer läuft, schaut in Laufrichtung, wer steht, zum Ball
 weg("sprint",5);soll(Math.abs(blick(c)+Math.PI/2)<.01,"Blick in Laufrichtung");d.gang=null;G.carrier=c;Object.assign(d,{x:c.x+3,y:c.y,v:0});soll(Math.abs(Math.abs(blick(d))-Math.PI)<.01,"Blick zum Ball");
 // Hüfte: der Steife braucht länger, bis er mitrennt; vorher schaut er zum QB, danach in Laufrichtung
 const go=w=>{const v=team(1)[2];Object.assign(d,{x:10,y:30,v:0,rx:null,gedreht:false,dreht:0,gang:null});d.a.agi=d.a.fus=w;G.carrier=null;G.ball=G.pl[0];G.pl[0].x=10;G.pl[0].y=42;let n=0;
  const schritt=voll=>{d.px=d.x;d.py=d.y;decke(d,{x:10,y:d.y-3},voll);messeTempo()};schritt(false);const rueck=d.v/d.sp;soll(Math.sin(blick(d))>.9,"schaut beim Rückwärtslaufen nicht zum QB");
  while(!d.gedreht&&n++<20)schritt(true);schritt(true);schritt(true);schritt(true);soll(Math.sin(blick(d))<-.9,"schaut nach der Drehung nicht in Laufrichtung");return{n,rueck,sprint:d.v/d.sp}};
 const st=go(2),we=go(9);soll(st.n>we.n+2,"Hüftdrehung "+st.n+" und "+we.n);soll(we.rueck<we.sprint-.15,"rückwärts zu schnell");
 G.carrier=c;d.gedreht=false;d.dreht=0;d.gang=null;
 // überlaufen: enge Deckung zählt nicht, wenn der Receiver vorbei ist
 const r={x:5,y:20,v:.3,sp:.3,rx:0,ry:-1};soll(ueberlaufen(r,{gedreht:true,y:20.6})==2&&ueberlaufen(r,{gedreht:true,y:19})==0&&ueberlaufen(r,{gedreht:false,y:20.6})==0,"überlaufen");
 // Kick Slide: nach vorn schnell, seitwärts langsamer, mit Beweglichkeit besser; ist der Rusher vorbei, rennt er hinterher
 const ol=team(0).find(q=>q.pos=="OL"),qb=G.pl[0];qb.x=10;qb.y=42;const schritt=(zx,zy,dx,dy,w=5)=>{Object.assign(ol,{x:10,y:38});ol.a.agi=ol.a.fus=w;gleite(ol,{x:10+zx,y:38+zy},{x:10+dx,y:38+dy},1);return Math.hypot(ol.x-10,ol.y-38)/ol.sp};
 soll(schritt(0,-3,0,-2)>.99,"Kick Slide nach vorn");const quer=schritt(3,0,0,-2);soll(quer<.75&&quer>.4,"Kick Slide quer "+quer);soll(schritt(3,0,0,-2,8)>schritt(3,0,0,-2,2)+.2,"Beweglichkeit der Line");soll(schritt(0,3,0,3)>.99,"läuft dem Rusher nicht nach");
 // Ausdauer: Sprint kostet mehr als Lauf, Gleiten weniger
 const kosten=g=>{Object.assign(c,{px:c.x,py:c.y+.3,gang:g,arbeit:0,eng:null});messeTempo();return c.arbeit};soll(kosten("sprint")>kosten("lauf")&&kosten("lauf")>kosten("seit"),"Ausdauer je Gangart");c.px=c.x;c.py=c.y;messeTempo();c.gang=null;d.v=0;
 // Route: Cut mit gutem Footwork und Route Running behält mehr Tempo; der Manndecker merkt ihn erst nach ein paar Takten
 const cut=w=>{Object.assign(c,{x:10,y:38,v:0,rx:null,gang:null,down:false,route:"Dig",spur:null});c.a.fus=c.a.rte=w;const lauf=(x,y)=>{c.px=c.x;c.py=c.y;laufe(c,{x:c.x+x,y:c.y+y},"route");messeTempo()};for(let i=0;i<14;i++)lauf(0,-5);c.px=c.x;c.py=c.y;laufe(c,{x:c.x,y:c.y-5},"route");const vor=vermutet(d,c);soll(Math.abs(vor.x-c.x)+Math.abs(vor.y-c.y)<.05,"geradeaus falsch vermutet");messeTempo();const tempo=c.v/c.sp;lauf(5,0);const r={tempo,nach:c.v/c.sp};lauf(5,0);r.fehler=Math.hypot(vermutet(d,c).x-c.x,vermutet(d,c).y-c.y);return r};
 d.a.cov=5;const roh=cut(2),sauber=cut(9);soll(roh.tempo>.95,"Route nicht voll schnell");soll(sauber.nach>roh.nach+.2,"Cut "+roh.nach+" und "+sauber.nach);soll(sauber.fehler>.2&&sauber.fehler>roh.fehler,"Manndecker sieht den Cut sofort");soll(verzug(d,{a:{rte:9}})>verzug(d,{a:{rte:2}})+1,"Route Running ohne Wirkung");Object.assign(c,{route:null,spur:null,gang:null});
 // offenes Feld: allein schwerer als mit Hilfe, an der Line zählt es nicht
 const e=team(1)[1];for(const q of team(1)){q.eng=null;q.x=1;q.y=45;q.down=false}G.los=40;c.y=20;d.x=c.x;d.y=19.5;const allein=tackleChance(d,c);e.x=c.x+1;e.y=19.5;const zuzweit=tackleChance(d,c);soll(allein<zuzweit-.12,"offenes Feld "+allein+" "+zuzweit);e.x=1;c.y=39.5;d.y=39;soll(tackleChance(d,c)==zuzweit,"an der Line"); // wer beim Fang schon dran ist, hat keinen Abzug; später schon
 e.x=1;c.y=20;d.y=19.5;G.t=50;c.fangTakt=49;soll(!offenesFeld(d,c),"Abzug direkt beim Fang");c.fangTakt=30;soll(offenesFeld(d,c),"offenes Feld nach dem Fang");c.fangTakt=null;
 // bleibt sein Mann zum Blocken zurück, sichert der Manndecker die Mitte
 const rb={pos:"RB",route:null,chip:false,x:12,y:44,a:{rte:5}};Object.assign(d,{man:rb,rush:false,spy:false,attack:null,zone:null,bite:0,eng:null,x:13,y:37,v:0,gang:null,gedreht:false,dreht:0});G.carrier=null;G.air=null;G.pass=true;G.t=20;for(let i=0;i<30;i++){d.px=d.x;d.py=d.y;defense(d);messeTempo()}soll(d.y<G.los-B.reaktion.freiTiefe+.5&&Math.abs(d.x-10.5)<1.5,"freier Manndecker sichert nicht ab: "+d.x+" "+d.y);d.man=null;
 // Verkehr und Platz
 c.y=20;d.y=19.5;soll(ballGang(c)=="lauf","Verkehr");d.y=5;soll(ballGang(c)=="sprint","Platz");
 return f});
console.log("Fehler",JSON.stringify(f),JSON.stringify(err.slice(0,3)));await b.close();process.exit(f.length||err.length?1:0)})();
