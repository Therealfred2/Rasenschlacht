// DER QB: ausweichen, Step-up, Rausrollen, was davon in seinen Wurf eingeht, und der Slide beim Laufen.
// Slide: nur der QB als Ballträger jenseits der Line of Scrimmage
const kannSlide=c=>c==G.pl[0]&&c.y<G.los&&!stMode();
// der Computer rutscht, wenn das First Down geschafft ist oder nicht mehr erreichbar scheint;
// nicht kurz vor der Endzone und nicht beim 4. Versuch vor dem First Down
function slideLieber(c){
 if(!kannSlide(c))return false;
 const S=B.slide,zurEndzone=(c.y-ENDZONE)*2.5,zumFirst=(c.y-ENDZONE-G.fd)*2.5;
 if(zurEndzone<=S.endzone)return false;
 // ein beweglicher QB sucht auch bei weitem Weg erst noch Raumgewinn
 return zumFirst<=0||G.dn<4&&zumFirst>S.weit&&beweglich(c)<=0}
// BLINDE SEITE: gegenüber der Wurfhand. Bisher werfen alle rechts, das Feld hand ("l" oder "r") ist vorgesehen
const blindeSeite=qb=>qb.hand=="l"?1:-1;
// Steht d für den QB im toten Winkel? Also auf der blinden Seite und nicht klar vor ihm (ein Kegel nach vorn). Erster Schritt zum Vision Cone (#12)
const imTotenWinkel=(qb,d)=>{const s=(d.x-qb.x)*blindeSeite(qb),S=B.blind;return s>S.seit&&qb.y-d.y<s*S.kegel+S.vorn};
// Hat der QB diesen Gegner bemerkt? Was er sieht, sofort. Aus dem toten Winkel erst nach ein paar Ticks, je nach Pass Awareness
function qbSieht(qb,d){
 if(d.bemerkt||!imTotenWinkel(qb,d)||imKegel(d))return d.bemerkt=true;
 const S=B.blind;d.blindAb??=G.t+Math.max(0,Math.round(S.verzug-(qb.a.pas-B.skala.mitteIntern)*S.jePas-skillStufe(qb,"pocket")*S.jePocket+rnd()*S.streu));
 return d.bemerkt=G.t>=d.blindAb}
// je Tick: wer in Druckweite ist, wird wahrgenommen. true, wenn der QB einen davon bemerkt hat
function qbMerktDruck(){
 const qb=G.pl[0],P=B.pass,weit=P.druckAbstand+qb.a.pas*P.druckJeAwareness+quick()*B.wirkung.quick.frueh;
 let merkt=false;for(const d of team(1))if(free(d)&&dist(d,qb)<weit&&qbSieht(qb,d))merkt=true;
 return merkt}
// trifft d den werfenden QB, ohne dass er ihn kommen sah?
const blindTreffer=(d,c)=>c==G.pl[0]&&G.pass&&!G.carrier&&!stMode()&&!d.bemerkt&&imTotenWinkel(c,d);
// QB weicht in der Pocket aus
function dropBack(p){
 const r=nearest(p,team(1).filter(d=>free(d)&&d.rush));
 // wer rausrollt, läuft erst seinen Weg (gute Füße sind schneller) und weicht danach dort draußen weiter aus
 const roll=p.roll;
 // kommt ihm dort einer entgegen, bricht er ab, statt in ihn hineinzulaufen
 if(roll&&!roll.da){if(r&&(r.x-p.x)*roll.seite>0&&dist(r,p)<B.lauf.abbruch){roll.da=true;roll.x=p.x;roll.y=p.y}
  else if(dist(p,roll)<.3)roll.da=true;else return moveTo(p,roll,1+(p.a.fus-B.skala.mitteIntern)*B.fuss.pocket)}
 if(!roll)stepUp(p);
 let f=1,t=p.stepUp||(roll?{x:roll.x,y:roll.y}:{x:G.qbStart.x,y:Math.max(G.qbStart.y,G.los+4)});
 if(r&&dist(r,p)<3&&!(p.stepUp&&(r.y>p.y-.3||dist(r,p)>2)))t={x:clamp(p.x+(p.x>=r.x?3:-3),1-G.off,20-G.off),y:p.y};
 // gute Füße bringen den QB schneller aus der Gefahr und nach vorn
 if(r&&dist(r,p)<3||p.stepUp)f=1+(p.a.fus-B.skala.mitteIntern)*B.fuss.pocket;
 moveTo(p,t,f)}
// Step-up: kommt der Druck von außen und ist die Mitte frei, rückt der QB nach vorn, und die Edge Rusher laufen an ihm vorbei
function stepUp(qb){
 const S=B.stepUp,edge=team(1).filter(d=>d.rush&&d.edge&&!d.down);
 if(!qb.stepUp){
  if(G.t<qb.sieht||qb.y-S.weit<G.los+S.minTiefe||!edge.some(d=>Math.abs(d.x-qb.x)>.8&&d.y>qb.y-S.hoehe&&dist(d,qb)<S.nah))return;
  const ziel={x:qb.x,y:qb.y-S.weit};
  if(team(1).some(d=>d.rush&&!d.down&&dist(d,ziel)<S.gasse))return;
  // ob er es merkt, hängt an seiner Pass Awareness; Pocket Presence hilft
  if(d10()+S.schwelle>qb.a.pas+S.jeStufe*skillStufe(qb,"pocket")){qb.sieht=G.t+S.nochmal;return}
  qb.stepUp=ziel;qb.tiefe=qb.y;say(`${qb.label} rückt in der Pocket nach vorn.`)}
 for(const d of edge)if(!d.vorbei&&d.y>qb.y+S.vorbei){d.vorbei=true;
  if(d.eng)d.boost=-S.halt;else d.stun=Math.max(d.stun,S.drehen)}}
// wer nach vorn in den Wurf steigen kann, gibt dem Ball mehr Zip; nicht, wenn schon einer direkt an ihm dran ist
const mitZip=()=>{const qb=G.pl[0];return!!qb.stepUp&&qb.tiefe-qb.y>=B.stepUp.zipAb&&druckAuf().druck<2};
// weit aus der Pocket geworfen kostet; wer gute Fußarbeit hat, steht trotzdem sauber
const imLauf=()=>dist(G.pl[0],G.qbStart)>3.5&&G.pl[0].a.fus<B.fuss.wurfImLauf;
// Abzug auf einen Wurf zu r aus der Bewegung; wer gerade erst abgedriftet ist, verliert höchstens 1
const querWurf=r=>{const qb=G.pl[0];return!!qb.roll&&(r.x-qb.x)*qb.roll.seite<-B.lauf.quer};
function laufAbzug(r){
 const qb=G.pl[0],Q=B.lauf,s=skillStufe(qb,"onrun");
 if(!qb.roll)return imLauf()&&!s?1:0;
 return Math.max(0,Q.abzug-s-(qb.a.fus>=B.fuss.wurfImLauf?1:0))+(querWurf(r)?Math.max(0,Q.querAbzug-Math.max(0,s-1)):0)}
// Rausrollen: der QB verlässt die Pocket nach links (-1) oder rechts (1) und wird unterwegs neu gefragt
function rollAus(seite){
 const qb=G.pl[0],Q=B.lauf;
 qb.roll={x:clamp(qb.x+seite*Q.weit,1-G.off,20-G.off),y:G.los+Q.tiefe,seite,ab:G.t};qb.stepUp=null;G.hurried=false;
 say(`${qb.name} rollt nach ${seite<0?"links":"rechts"} raus.`);go()}
// weg vom nächsten freien Rusher, bei Gleichstand zur breiteren Seite
const rollSeite=()=>{const qb=G.pl[0],r=nearest(qb,team(1).filter(d=>d.rush&&!d.down));return r&&Math.abs(r.x-qb.x)>.3?(r.x<qb.x?1:-1):qb.x+G.off<10.5?1:-1};
// Quick Release: kürzer ausholen, Druck verzieht den Ball weniger, und der QB merkt ihn früher
const quick=()=>skillStufe(G.pl[0],"quick");
// Scramble: die beste Lücke an der Line of Scrimmage, nicht zu weit weg. platz = Abstand zum nächsten Verteidiger dort
function gasse(){
 const qb=G.pl[0],S=B.scramble,l=team(1).filter(d=>!d.down);let best={x:qb.x,platz:0,wert:-99};
 for(let x=qb.x-S.breit;x<=qb.x+S.breit;x+=.75){
  if(x<1.5-G.off||x>19.5-G.off)continue;
  // der Weg dorthin zählt auch: geblockte Verteidiger stören weniger
  let platz=9;for(const t of[.45,1]){const q={x:qb.x+(x-qb.x)*t,y:qb.y+(G.los-1-qb.y)*t};for(const d of l)platz=Math.min(platz,dist(d,q)+(d.eng?S.geblockt:0))}
  const wert=Math.min(platz,S.genug)-Math.abs(x-qb.x)*S.umweg;if(wert>best.wert)best={x,platz,wert}}
 return best}
// der QB behält den Ball und läuft durch die beste Lücke
function qbLaeuft(){G.carrier=G.pl[0];G.run=true;G.caught=G.t;G.gap=gasse().x;say("Der QB läuft!")}
