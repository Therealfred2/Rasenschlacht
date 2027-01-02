// BLOCKEN: Pass Rush, Blockduelle und das Schieben.

// ---------- Pass Rush ----------
function pickMove(d,not){
 const w=d.edge?{speed:d.a.spd+d.a.agi,bull:d.a.str+2,inside:d.a.pas+2}:{bull:d.a.str*2,inside:d.a.pas+d.a.agi};delete w[not];
 let r=rnd()*Object.values(w).reduce((a,b)=>a+b,0);
 for(const[k,v]of Object.entries(w))if((r-=v)<=0)return k;
 return"bull"}
// wohin ein Pass Rusher gerade will
function aim(d){const qb=G.pl[0],side=d.x<qb.x?-1:1;
 // der Bogen zielt auf die Tiefe des Drops, auch wenn der QB inzwischen nach vorn gerückt ist
 const tiefe=qb.stepUp?qb.tiefe:qb.y;
 // Blitzer, den niemand blockt: ohne Antäuschen dicht am Tackle vorbei zum QB
 if(!d.edge&&d.pos!="DL"&&!d.eng)return blitzWeg(d,qb,side);
 if(d.move=="speed"){if(d.y>tiefe-1.2)d.turned=true;return d.turned?qb:{x:clamp(qb.x+side*B.rush.bogen,1-G.off,20-G.off),y:tiefe-.3}}
 if(d.move=="inside")return d.since<B.rush.insideNach?{x:clamp(d.x+side*3,1-G.off,20-G.off),y:d.y+3}:{x:qb.x+side*.8,y:qb.y};
 return qb}
function blitzWeg(d,qb,side){
 const ol=team(0).filter(o=>o.pos=="OL"&&!o.down&&!o.stun),tackle=ol.reduce((a,o)=>!a||(o.x-a.x)*side>0?o:a,null);
 // innen oder schon an ihm vorbei: geradeaus
 if(!tackle||(d.x-tackle.x)*side<0||d.y>tackle.y)return qb;
 return{x:clamp(tackle.x+side*B.blitzweg.neben,1-G.off,20-G.off),y:Math.min(tackle.y+.5,qb.y)}}
// ---------- Blockduelle ----------
// Masse: wer im Verhältnis deutlich schwerer ist als sein Gegenüber, drückt ihn leichter weg (das Gegenstück zum Hebel)
const masse=(p,gegen)=>{const M=B.masse;return clamp((p.gewicht/gegen.gewicht-M.ab)*M.faktor,0,M.hoechst)};
const koerperBonus=(p,gegen)=>hebel(p,gegen)+masse(p,gegen);
// Hebel: wer kleiner ist als sein Gegenüber, kommt leichter darunter. Get Low macht mehr daraus, auch ohne Größenunterschied
function hebel(p,gegen){
 const H=B.hebel,kleiner=Math.max(0,gegen.groesse-p.groesse),s=skillStufe(p,"getlow");
 return Math.min(H.hoechst,kleiner*H.jeCm)+s*(H.getLow+Math.min(H.getLowDeckel,kleiner*H.getLowJeCm))}
function engage(o,d){o.eng=d;d.eng=o;o.next=G.t+4}
function release(o,d){o.eng=d.eng=null}
const protecting=()=>G.pass&&!G.run;
// Helfer in der Nähe bringen einen Teil ihres Blockwerts ein
const blockHelp=(o,d,radius,attr)=>team(0).filter(h=>h!=o&&free(h)&&dist(h,d)<radius).map(h=>h.a[attr]>>2).sort((a,b)=>b-a).slice(0,2).reduce((a,b)=>a+b,0);
// Bewegung eines Paares pro Tick
function drive(o){
 const d=o.eng,qb=G.pl[0],R=B.rush;
 const push=(p,dx,dy)=>{p.x=runX(p.x+dx);p.y=runY(p.y+dy)};
 if(!protecting()){ // Lauf: der Stärkere arbeitet sich langsam durch
  const L=B.laufblock,v=clamp((o.a.rbk+o.a.str-d.a.rst-d.a.str)*L.schubJePunkt*B.werte.laufblock+(o.gewicht-d.gewicht)*L.schubJeKg+(hebel(o,d)-hebel(d,o))*L.schubJeHebel+skillStufe(o,"drive")*B.wirkung.driveSchub,L.maxZurueck,L.maxVor),dx=d.x-o.x,dy=d.y-o.y,l=Math.hypot(dx,dy)||1;
  push(o,dx/l*v,dy/l*v);push(d,dx/l*v,dy/l*v);return}
 d.since++;
 if(d.since==R.insideNach&&d.move=="inside"&&d10()+d.a.pas>d10()+o.a.pas+1){
  release(o,d);d.beat=o;o.stun=6;d.cool=G.t+6;fx(d,"shed");say(`${d.label} geht innen vorbei!`);return}
 if(d.since>R.moveWechselNach){d.move=pickMove(d,d.move);d.since=0;d.turned=false}
 let v=d.move=="speed"?d.sp*(R.speedFaktor+(d.a.spd+d.a.agi-o.a.fus-o.a.pbk)*R.speedJePunkt)
  :d.move=="bull"?R.bullBasis+(d.gewicht-o.gewicht)*R.bullJeKg+(d.a.str-o.a.str)*R.bullJeKraft+(d.a.prs-o.a.pbk)*R.bullJeRush+(hebel(d,o)-hebel(o,d))*R.bullJeHebel:R.insideTempo;
 v=clamp(v,R.minTempo,R.maxTempo);
 if(d.boost>0){v*=1.8;d.boost--}else if(d.boost<0){v=0;d.boost++}
 const t=aim(d),dx=t.x-d.x,dy=t.y-d.y,l=Math.hypot(dx,dy)||1;
 if(dist(d,qb)>1.4)push(d,dx/l*v,dy/l*v); // näher kommt er erst, wenn er sich löst
 const qx=qb.x-d.x,qy=qb.y-d.y,q=Math.hypot(qx,qy)||1;
 gleite(o,{x:d.x+qx/q*.85,y:d.y+qy/q*.85},d,B.gleiten.am);
 if(dist(o,d)>R.abgehaengtAb){release(o,d);d.beat=o;o.stun=5;d.cool=G.t+6;d.turned=true;fx(d,"shed");say(`${d.label} ist außen herum!`)}}
// Würfelwurf eines Duells
function contest(o){if(protecting())passContest(o);else runContest(o)}
function passContest(o){
 const d=o.eng,P=B.passblock,help=blockHelp(o,d,1.6,"pbk"),k=waehleAktion(d,o),A=AKTIONEN[k],c=waehleKonter(o,d,k);
 anstrengen(d,B.muede.technik[A.gruppe]);anstrengen(o,B.muede.technik[KONTER[c].gruppe]);
 if(c=="cut"){o.next=G.t+P.abstandWurf;return cutBlock(o,d)}
 // beim Bull Rush geht es ums Drücken, da zählt auch der Hebel
 const drueckt=d.move=="bull",x=d10()+o.a.pbk+help+konterBonus(o,d,k,c)+(drueckt?koerperBonus(o,d):0),y=d10()+d.a.prs+aktionsBonus(d,k)+vorteil(d,o,k)+B.skills.ausgleich+(drueckt?koerperBonus(d,o):0),m=x-y;o.next=G.t+P.abstandWurf;fx(d,k);
 if(m<=P.durchbruch+A.durch*B.skills.leichter){release(o,d);d.beat=o;o.stun=P.betaeubtNachDurchbruch;d.cool=G.t+P.betaeubtNachDurchbruch;d.turned=true;say(`${d.label} ist mit ${A.name} durch!`)}
 else if(m<=P.druck+A.druck*B.skills.leichter)d.boost=5;
 else if(m>=P.pancake-A.kipp*B.skills.leichter){release(o,d);umwerfen(d,"pancake");inc(o,"Pancakes");fx(o,"pancake");say(`Pancake! ${o.label} legt ${d.label} flach.`)}
 else if(m>=P.anker){d.boost=-A.halt;schieben(d,0,-.35)}}
function runContest(o){
 const d=o.eng,L=B.laufblock,help=blockHelp(o,d,1.4,"rbk");
 const x=d10()+blockValue(o.a.rbk)+help+(o.pulled?skillStufe(o,"pull")*B.wirkung.pull:0)+koerperBonus(o,d),y=d10()+blockValue(d.a.rst)+skillStufe(d,"shed")*B.wirkung.shed+koerperBonus(d,o)+(G.schwer?L.erwartet:0),m=Math.abs(x-y),win=x>y?o:d,lose=x>y?d:o;
 o.next=G.t+L.abstandWurf;
 if(m<L.patt)return;
 if(m>=L.pancake-(win==o?skillStufe(o,"flach")*B.wirkung.flach:0)){release(o,d);umwerfen(lose,"pancake");inc(win,"Pancakes");fx(win,"pancake");say(`Pancake! ${win.label} legt ${lose.label} flach (${roll(x)}:${roll(y)}).`);return}
 if(win==d){release(o,d);o.stun=L.betaeubtNachNiederlage;d.cool=G.t+L.betaeubtNachNiederlage;return}
 if(weiterZumLinebacker(o,d))return;
 const k=(1+(win==o?skillStufe(o,"drive")*B.wirkung.drive:0))*(m<L.grossAb?L.schiebenKlein:L.schiebenGross)*clamp(1+(win.a.str-lose.a.str)*.1*B.werte.laufblock+(win.gewicht-lose.gewicht)*L.kJeKg,.5,1.6),dx=d.x-o.x,dy=d.y-o.y,l=Math.hypot(dx,dy)||1;
 for(const p of[o,d])schieben(p,dx/l*k,dy/l*k)}
// Second Level: der Blocker lässt den gewonnenen Gegner stehen und nimmt sich einen Linebacker vor
function weiterZumLinebacker(o,d){
 const s=skillStufe(o,"second");if(!s||o.zweite||d.pos!="DL"||rnd()>=s*B.wirkung.second)return false;
 const lb=nearest(o,team(1).filter(x=>x.pos=="LB"&&free(x)&&dist(o,x)<B.wirkung.secondWeite));if(!lb)return false;
 o.zweite=true;release(o,d);d.stun=B.wirkung.secondHalt;d.cool=G.t+B.wirkung.secondHalt+3;o.target=o.keep=lb;fx(o,"second");say(`${o.label} klettert zum Linebacker ${lb.label}.`);return true}
// ---------- Schieben ----------
// Wer weggeschoben wird, rutscht Stück für Stück (höchstens B.schub.jeTick), statt zu springen
function schieben(p,x,y){const s=p.schub||={x:0,y:0};s.x+=x;s.y+=y;const l=Math.hypot(s.x,s.y),k=l>B.schub.max?B.schub.max/l:1;s.x*=k;s.y*=k}
function rutschen(p){const s=p.schub;if(!s)return;const l=Math.hypot(s.x,s.y),k=Math.min(1,B.schub.jeTick/(l||1));
 p.x=runX(p.x+s.x*k);p.y=runY(p.y+s.y*k);s.x*=1-k;s.y*=1-k;if(Math.hypot(s.x,s.y)<.01)p.schub=null}
