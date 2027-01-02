// ANZEIGE: Spielfeld, Buttons, Spielerprofil, Eingaben. Die Auswahl vor dem Snap steht in auswahl.js.
const $=i=>document.getElementById(i);
// Farben
const COLOR={offense:"#f28c28",defense:"#4b3fa8",qb:"#ffe14d",line:"#62b6ff",ink:"#15261b",offSchrift:"#1c1003",defSchrift:"#fff",offRand:"#1c1003",defRand:"#fff"};

// ---------- Buttons ----------
function btn(label,fn,on){const b=document.createElement("button");b.className="btn"+(on=="go"?" go":"");b.textContent=label;
 if(typeof on=="boolean")b.setAttribute("aria-pressed",on);b.onclick=fn;$("ctl").append(b);return b}
const el=(tag,props)=>Object.assign(document.createElement(tag),props);
function controls(){$("ctl").innerHTML="";knoepfe();aktionsleiste()}
const leisteNachUnten=()=>$("ctl").append($("ctl").querySelector(".bar"));

// ---------- Spielfeld ----------
const cv=$("cv");let cam=0,cell=20,ROWS=28;
// so viele Reihen, dass darunter Platz für die Entscheidungen bleibt; während des Spielzugs ändert sich das nicht.
// Beim Aussuchen des Spielzugs ist das Feld kleiner, damit die Vorschläge zu sehen sind
// sichtbare Höhe; ohne Doctype (index.html direkt geöffnet) stimmt clientHeight nicht
const fensterHoehe=()=>document.compatMode=="CSS1Compat"?document.documentElement.clientHeight:innerHeight;
const PLATZ_UNTEN=330,PLATZ_WAHL=470;
const sucht=()=>G.phase=="pre"&&!G.set&&!defMode()&&!stMode();
const reihen=()=>clamp(Math.floor((fensterHoehe()-$("kopf").offsetHeight-(sucht()?PLATZ_WAHL:PLATZ_UNTEN))/cell),sucht()?14:18,28);
// Beim Punt Return rechnet das Spiel mit gedrehtem Feld; die Ansicht dreht es zurück, damit nichts umspringt
const vx=x=>G.flipped?21-x:x,vy=y=>G.flipped?48-y:y;
const X=x=>(vx(x)+G.off)*cell,Y=y=>(vy(y)-cam)*cell;
const playerFont=()=>`bold ${Math.max(8,cell*.45)}px system-ui`;
function draw(){
 const w=cv.clientWidth||360,r=window.devicePixelRatio||1;cell=w/21;ROWS=reihen();
 if(cv.width!=Math.round(w*r)||cv.height!=Math.round(cell*ROWS*r)){cv.width=Math.round(w*r);cv.height=Math.round(cell*ROWS*r);cv.style.height=cell*ROWS+"px"}
 const g=cv.getContext("2d");g.setTransform(r,0,0,r,0,0);
 const focus=G.air||(G.phase=="pre"?{y:G.play=="ko"?losY()-9:losY()}:G.carrier||G.ball);
 // die Kamera fährt während des Spielzugs mit, statt zu springen
 const ziel=clamp(vy(focus.y)-(ROWS*(G.flipped?.39:sucht()?.5:.61)),0,48-ROWS);
 cam=stMode()&&G.phase!="pre"?cam+clamp(ziel-cam,-.7,.7):ziel;
 drawField(g,w);
 if(!defMode()&&G.phase=="pre"&&G.play=="pass")drawRoutes(g);
 drawRunPath(g);
 drawKegel(g);
 g.textAlign="center";g.textBaseline="middle";g.font=playerFont();
 for(const p of G.pl)helmet(g,p,X(p.x),Y(p.y));
 for(const p of G.pl)if(p.muede>=B.muede.zeigen&&!p.down){const dr=druckJetzt(),n=G.phase=="pre"?abzeichenListe(p).length:(symbol(p)?1:0)+(dr&&(p==G.pl[0]||dr.leute.includes(p))?1:0);tropfen(g,X(p.x)+(n?cell*(n*.36+.4):0),Y(p.y),aussen(p))}
 for(const p of G.pl)abzeichen(g,p,X(p.x),Y(p.y));
 drawSymbols(g);
 drawOption(g);
 drawHaltung(g);
 drawBlick(g);
 drawReads(g);
 drawLage(g);
 if(G.air)drawBall(g);
 if(G.lose)drawLose(g);
 g.textBaseline="alphabetic"}
function drawField(g,w){
 // der Rasen selbst wird nie gedreht; nur die Farben der Endzonen folgen den Teams
 const zeile=y=>(y-cam)*cell,oben=G.flipped?COLOR.offense:COLOR.defense,unten=G.flipped?COLOR.defense:COLOR.offense;
 for(let i=0;i<48;i+=2){g.fillStyle=i<4?oben:i>=44?unten:i%4?"#46894e":"#3f7d46";g.fillRect(0,zeile(i),w,cell*2+1)}
 g.fillStyle="#ffffff66";
 for(let i=4;i<=44;i+=4){g.fillRect(0,zeile(i),w,1);g.font="bold 11px system-ui";g.textAlign="left";const v=(i-4)*2.5;if(v&&v<100)g.fillText(Math.min(v,100-v),4,zeile(i)-3)}
 // Hashmarks im Abstand eines Yards (0,4 Kästchen), NFL-Maß: je 1,23 Kästchen neben der Mitte; dazu Striche an den Seitenlinien
 g.fillStyle="#ffffff99";
 for(let v=1;v<100;v++){const y=zeile(4+v*.4)-.5;for(const x of[9.27,11.73])g.fillRect(x*cell-cell*.2,y,cell*.4,1);g.fillRect(0,y,cell*.25,1);g.fillRect(w-cell*.25,y,cell*.25,1)}
 // Torstangen an beiden Enden, so breit wie der Abstand der Hashmarks zueinander
 g.fillStyle="#ffd23f";
 for(const[y,d]of[[zeile(0)+2,1],[zeile(48)-5,-1]]){g.fillRect((10.5-HASH)*cell,y,2*HASH*cell,3);for(const x of[10.5-HASH,10.5+HASH]){g.beginPath();g.arc(x*cell,y+1.5,cell*.22,0,7);g.fill()}}
 const bar=(y,c)=>{g.fillStyle=c;g.fillRect(0,Y(y)-1.5,w,3)};bar(losY(),COLOR.line);if(G.fd)bar(ENDZONE+G.fd,COLOR.qb)}
function drawRoutes(g){
 g.strokeStyle="#ffffffaa";g.setLineDash([4,3]);g.lineWidth=1.5;
 for(const p of team(0)){
  const f=ROUTES[G.routes[p.id]];if(!f||["QB","OL"].includes(p.pos))continue;
  g.beginPath();g.moveTo(X(p.x),Y(p.y));for(const[a,b]of f(aussenVon(p.x)))g.lineTo(X(setX(p.x+a)),Y(p.y+b));g.stroke()}
 g.setLineDash([])}
// Blickkegel des QB, solange er beim Pass den Ball hat: helle Fläche, abschaltbar in den Einstellungen
function kegelZiel(){return(G.phase=="live"||G.phase=="ask")&&!G.carrier&&!G.air&&!G.lose&&!G.pl[0].down?aktuellerRead():null}
function drawKegel(g){
 const z=einstellung.kegel=="an"&&kegelZiel();if(!z)return;
 const qb=G.pl[0],x=X(qb.x),y=Y(qb.y),w=Math.atan2(Y(z.y)-y,X(z.x)-x),h=kegelHalb(qb)*Math.PI/180;
 g.beginPath();g.moveTo(x,y);g.arc(x,y,cell*14,w-h,w+h);g.closePath();
 g.fillStyle="#ffffff24";g.fill();g.strokeStyle="#ffffff80";g.lineWidth=1;g.stroke()}
// Nummern der Reads oben links am Helm; hell ist der, den der QB gerade ansieht
function drawReads(g){
 const vor=G.phase=="pre"&&!defMode()&&!stMode()&&G.play=="pass",jetzt=kegelZiel();
 if(!vor&&!jetzt)return;
 const l=vor?lesefolge(playById(G.pid).concept,team(0).filter(p=>!["QB","OL"].includes(p.pos)&&ROUTES[G.routes[p.id]]),p=>p.id,p=>p.x,G.pl[0].x):G.reads,r=cell*.34;
 l.forEach((p,i)=>{const x=X(p.x)-cell*.62,y=Y(p.y)-cell*.55,hell=vor?!i:p==jetzt;
  g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=hell?"#fff":COLOR.ink;g.fill();g.strokeStyle=hell?COLOR.ink:"#fff";g.lineWidth=1.2;g.stroke();
  g.fillStyle=hell?COLOR.ink:"#fff";g.font=`bold ${Math.round(r*1.6)}px system-ui`;g.fillText(i+1,x,y+.5)});
 g.font=playerFont()}
// Pfeil für die gewählte Laufrichtung
function drawRunPath(g){
 const pd=playById(G.pid),rb=!defMode()&&!stMode()&&G.phase=="pre"&&pd.gaps&&back();
 if(!rb)return;
 const gx=X(fit(pd.gaps[dirOf(pd)][1])),top=Y(losY()-3.5),pts=[[X(rb.x),Y(rb.y)],[gx,Y(losY()+1)],[gx,top]];
 g.strokeStyle=COLOR.qb;g.lineWidth=2.5;g.beginPath();pts.forEach(([x,y],i)=>g[i?"lineTo":"moveTo"](x,y));
 g.moveTo(gx-5,top+6);g.lineTo(gx,top);g.lineTo(gx+5,top+6);g.stroke()}
// Option: weißer Ring um den Verteidiger, um den es gerade geht
function drawOption(g){
 const d=G.phase=="ask"&&G.option?.frage;if(!d)return;
 g.save();g.strokeStyle="#fff";g.lineWidth=3;g.setLineDash([6,4]);g.beginPath();g.arc(X(d.x),Y(d.y),cell*.95,0,7);g.stroke();g.restore()}
// Druck wird nur gezeigt, solange der QB beim Passspielzug den Ball hat
function druckJetzt(){
 if(!(G.pass&&!G.playdef.draw&&!G.carrier&&!G.air&&(G.phase=="live"||G.phase=="ask")&&!G.pl[0].down))return null;
 const d=druckAuf();return d.leute.length?d:null}
// Rote Zeichen: "!" oder "!!" beim QB, ein Pfeil zum QB bei jedem, der Druck macht
function drawDruck(g,d){
 if(!d)return;const qb=G.pl[0],r=cell*.4;
 for(const p of[qb,...d.leute]){
  const x=X(p.x)+(symbol(p)?cell*.42:0),y=Y(p.y)+aussen(p)*cell*.95;
  g.fillStyle="#d81e2c";g.strokeStyle="#fff";g.lineWidth=1.5;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle="#fff";
  if(p==qb){g.font=`bold ${cell*.6}px system-ui`;g.fillText(d.druck+d.pocket>1?"!!":"!",x,y+.5)}
  else{g.save();g.translate(x,y);g.rotate(Math.atan2(Y(qb.y)-Y(p.y),X(qb.x)-X(p.x)));g.beginPath();g.moveTo(r*.8,0);g.lineTo(-r*.5,-r*.45);g.lineTo(-r*.5,r*.45);g.closePath();g.fill();g.restore()}}
 g.font=`bold ${Math.max(8,cell*.42)}px system-ui`}
function drawSymbols(g){
 const druck=druckJetzt();
 for(const p of G.pl){
  const f=symbol(p);if(!f)continue;const x=X(p.x)-(druck&&druck.leute.includes(p)?cell*.42:0),y=Y(p.y)+aussen(p)*cell*.95;
  g.fillStyle="#fff";g.strokeStyle=COLOR.ink;g.lineWidth=1;g.beginPath();g.arc(x,y,cell*.38,0,7);g.fill();g.stroke();
  g.fillStyle=COLOR.ink;g.font=`bold ${cell*.55}px system-ui`;g.fillText(f,x,y+.5);g.font=`bold ${Math.max(8,cell*.42)}px system-ui`}
 drawDruck(g,druck)}
// leuchtendes Zeichen schräg am Helm: ein Situations-Skill wirkt gerade
function drawLage(g){
 for(const p of G.pl){
  if(!p.lage?.length)continue;const r=cell*.33;
  p.lage.forEach((k,i)=>{const x=X(p.x)+cell*.62+i*r*1.7,y=Y(p.y)-aussen(p)*cell*.42;
   g.save();g.shadowColor="#ffd23f";g.shadowBlur=cell*.7;g.fillStyle="#ffd23f";g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fill();g.restore();
   g.strokeStyle=COLOR.ink;g.lineWidth=1;g.stroke();g.fillStyle=COLOR.ink;g.font=`bold ${Math.round(r*1.7)}px system-ui`;g.fillText(SYM[k],x,y+.5)})}
 g.font=`bold ${Math.max(8,cell*.42)}px system-ui`}
function drawBall(g){
 g.beginPath();g.ellipse(X(G.air.x),Y(G.air.y),cell*.35,cell*.22,-.7,0,7);g.fillStyle="#7a3f17";g.fill();g.strokeStyle="#fff";g.lineWidth=1.5;g.stroke();
 // Zeichen am Ball: wie er kommt, und ob er als enge Spirale fliegt
 const l=[G.air.q&&[G.air.q,G.air.q=="schlecht"?"#d81e2c":"#fff"],G.air.spiral&&["spiral","#ffd23f"]].filter(Boolean),r=cell*.34;
 l.forEach(([k,farbe],i)=>{const x=X(G.air.x)+cell*.6+i*r*2.1,y=Y(G.air.y)-cell*.4;
  g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=farbe;g.fill();g.strokeStyle=COLOR.ink;g.lineWidth=1;g.stroke();
  g.fillStyle=k=="schlecht"?"#fff":COLOR.ink;g.font=`bold ${Math.round(r*1.6)}px system-ui`;g.fillText(SYM[k],x,y+.5)});
 g.font=`bold ${Math.max(8,cell*.42)}px system-ui`}
// wie der Ballträger den Ball hält: locker weit vom Körper (rot umrandet), normal am Arm, fest mitten am Körper
function drawHaltung(g){
 const c=G.carrier;if(!c||G.phase=="pre"||G.air||G.lose||c.down)return;
 const h=c.halt||"normal",dir=(c.side?-1:1)*(G.flipped?-1:1),[dx,dy]={locker:[.85,.25],normal:[.45,.45],fest:[0,.5]}[h];
 g.beginPath();g.ellipse(X(c.x)+dir*dx*cell,Y(c.y)+dy*cell,cell*.26,cell*.17,-.7*dir,0,7);
 g.fillStyle="#7a3f17";g.fill();g.strokeStyle=h=="locker"?"#ff5a4a":"#fff";g.lineWidth=1.3;g.stroke()}
// der freie Ball hüpft und bekommt einen Ring, damit man ihn im Gedränge findet
function drawLose(g){
 const b=G.lose,x=X(b.x),y=Y(b.y),h=Math.abs(Math.sin(b.t*1.3))*cell*.25*(Math.hypot(b.vx,b.vy)>.05?1:0);
 g.beginPath();g.arc(x,y,cell*.6,0,7);g.strokeStyle="#ffd23f";g.lineWidth=2.5;g.stroke();
 g.beginPath();g.ellipse(x,y-h,cell*.38,cell*.24,b.t*.9,0,7);g.fillStyle="#7a3f17";g.fill();g.strokeStyle="#fff";g.lineWidth=1.5;g.stroke()}
// wohin ein Verteidiger in der Deckung schaut: Spitze am Helm. Zeigt sie vom QB weg, hat er sich umgedreht und sieht den Ball nicht
function drawBlick(g){
 if(G.phase=="pre"||stMode()||!G.pass)return;
 for(const p of team(1)){if(p.pos=="DL"||p.rush||p.down||p.eng)continue;
  const w=blick(p)+(G.flipped?Math.PI:0),r=cell*.78;g.save();g.translate(X(p.x),Y(p.y));g.rotate(w);
  g.beginPath();g.moveTo(r+cell*.3,0);g.lineTo(r,-cell*.24);g.lineTo(r,cell*.24);g.closePath();
  g.fillStyle=p.gedreht?"#fff":COLOR.qb;g.fill();g.strokeStyle=COLOR.ink;g.lineWidth=1;g.stroke();g.restore()}}
// Seitenansicht: Offense blickt nach rechts, Defense nach links
function helmet(g,p,x,y){
 const r=cell*.56,dir=(p.side?-1:1)*(G.flipped?-1:1),ring=p==G.sel?"#fff":p==G.carrier||p==G.ball&&!G.air&&!G.carrier?COLOR.qb:null;
 g.save();g.translate(x,y);if(p.down){g.rotate(dir*1.7);g.globalAlpha=.55}
 if(ring){g.beginPath();g.arc(0,0,r*1.2,0,7);g.strokeStyle=ring;g.lineWidth=2.5;g.stroke()}
 g.scale(dir,1);
 // Schale
 g.beginPath();g.moveTo(r*.45,r*.72);g.lineTo(-r*.35,r*.78);
 g.bezierCurveTo(-r*1.2,r*.5,-r*1.2,-r*.95,0,-r*.95);g.bezierCurveTo(r*.7,-r*.95,r*1.0,-r*.45,r*.95,-r*.05);
 g.lineTo(r*.3,r*.1);g.closePath();
 const farbe=p.side?COLOR.defense:COLOR.offense,schrift=p.side?COLOR.defSchrift:COLOR.offSchrift,rand=p.side?COLOR.defRand:COLOR.offRand;
 g.fillStyle=farbe;g.fill();g.strokeStyle=rand;g.lineWidth=1.4;g.stroke();
 // Gesichtsgitter
 g.beginPath();g.moveTo(r*.55,r*.05);g.lineTo(r*1.12,r*.2);g.lineTo(r*1.02,r*.72);g.lineTo(r*.45,r*.72);g.moveTo(r*.45,r*.42);g.lineTo(r*1.08,r*.45);
 g.strokeStyle="#e6e9ee";g.lineWidth=1.6;g.stroke();g.scale(dir,1);
 g.fillStyle=schrift;if(!p.down)g.fillText(p.nr,-dir*r*.12,-r*.22);
 g.restore()}
// Symbole: kurz nach einer Aktion, bei Rushern solange sie ihren Move ausführen
// Zeichen am Helm und am Ball; die der Skills stehen bei den Skills (skills.js)
const SYM={hoch:"▲",niedrig:"▼",schlecht:"✕",speed:"»",bull:"▲",inside:"↩",shed:"!",pancake:"✸",broke:"✱",tackle:"✕",throw:"➶",catch:"✓",pull:"⇢",...Object.fromEntries(Object.entries(SKILL).map(([k,s])=>[k,s.sym]))};
function symbol(p){if(G.phase=="pre")return;if(p.fx&&p.fx.until>G.t)return SYM[p.fx.k];if(p.down)return;
 if(p.pull)return SYM.pull;if(p.side&&G.pass&&p.move&&!G.air&&!G.carrier)return SYM[p.move]}

// ---------- Aktualisieren und Eingaben ----------
// Schlussphase: rote Spielstandzeile; das Banner zur Warnung bleibt bis zum nächsten Snap oder bis man es antippt
function schlussAnzeige(){
 const b=$("warnung");if(G.phase=="live")G.warnung=false;
 $("s").classList.toggle("schluss",drillMode()||gameMode()&&G.phase!="over"&&lastTwo());
 b.hidden=!(gameMode()&&G.warnung);
 if(!b.hidden){b.lastElementChild.textContent=`${G.quarter}. Viertel · ${clockText(G.clock)} · Die Uhr steht`;b.onclick=()=>{G.warnung=false;b.hidden=true}}}
function bildZeichnen(ticking){
 kopfzeile();schlussAnzeige();nachOben();
 paint(offenseMeine); // in den Übungen wechselt das Team, ohne dass ein Spiel neu beginnt
 draw();if(!ticking||G.phase!="live"){controls();statsPanel()}profile()}
const fieldPoint=e=>{const b=cv.getBoundingClientRect();return{x:vx((e.clientX-b.left)/cell-G.off),y:vy((e.clientY-b.top)/cell+cam)}};
cv.onclick=e=>{const q=fieldPoint(e),p=nearest(q,G.pl);
 if(!p||dist(p,q)>1.2)return;
 // erneuter Klick schließt, auch solange die Maus noch darüber steht
 if(G.sel?.key==p.key){G.sel=G.hover=null;G.closed=p.key}else{G.sel=p;G.closed=null}
 render(G.phase=="live")};
// Maus: Profil beim Überfahren
cv.onpointermove=e=>{if(e.pointerType!="mouse")return;const q=fieldPoint(e),p=nearest(q,G.pl),k=p&&dist(p,q)<=.8?p.key:null;
 if(k!=G.closed)G.closed=null;else if(k)return;
 if(k!=G.hover){G.hover=k;profile()}};
cv.onpointerleave=()=>{G.hover=null;profile()};
addEventListener("resize",()=>draw());
// ---------- Anschluss an die Spiellogik (js/schnittstelle.js) ----------
let timer;
let offenseMeine=true;
function paint(mine){
 offenseMeine=mine;trikotsSetzen();if(G?.mode=="def")mine=false; // beim Üben der Defense greift der Gegner an
 const o=TRIKOT[mine?"h":"a"],d=TRIKOT[mine?"a":"h"];Object.assign(COLOR,{offense:o.farbe,defense:d.farbe,offSchrift:o.schrift,defSchrift:d.schrift,offRand:o.rand,defRand:d.rand})}
Object.assign(BILD,{zeichne:bildZeichnen,farben:paint,
 meldung(text){$("msg").textContent=text},
 starte(){clearInterval(timer);timer=setInterval(()=>{takt()();render(true)},TEMPO[einstellung.tempo][1])},
 halte(){clearInterval(timer)}});
farbenSetzen(farbreihe);ansichtSetzen();einstellungen();newGame();
menueAuf();
