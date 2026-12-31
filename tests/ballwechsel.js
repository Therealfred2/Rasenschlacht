// Liegt der Ball nach einem gescheiterten 4. Versuch dort, wo der Spielzug endete (für den Gegner gespiegelt)? Aufruf: node tests/ballwechsel.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const r=await p.evaluate(()=>{still();startwert(11);computerSpielt();const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)},z={downs:0,links:0,rechts:0,fake:0,ueben:0};
 const laeufe=PLAYS.filter(q=>q.gaps),soller=()=>{const c=G.carrier;return-clamp(c.x+G.off-10.5,-HASH,HASH)};
 // im ganzen Spiel
 for(let i=0;i<500;i++){
  setMode("game");kickoffGame();ablaufen();G.kickingOff=false;startPossession({poss:i%4<2?"h":"a",n:30,off:[-HASH,0,HASH][i%3]},"");
  if(G.poss=="h"){choose(laeufe[i%laeufe.length].id);G.dn=4;G.fd=5;lineUp()}else{G.dn=4;G.fd=5}
  snap();soll(ablaufen(),"hängt");
  if(!/Turnover on Downs/.test($("msg").textContent)||!G.carrier)continue;
  const wer=other(G.poss),off=soller();z.downs++;if(off<-.5)z.links++;if(off>.5)z.rechts++;
  if(!G.plan||G.plan.poss!=wer){soll(!G.clock||G.quarter>1,"kein Ballwechsel");continue}
  soll(Math.abs(G.plan.off-off)<1e-9,`Ball bei ${G.plan.off} statt ${off}`);
  gameNext();soll(G.poss==wer&&Math.abs(G.off-off)<1e-9,"die nächste Aufstellung steht falsch")}
 // gescheiterter Fake Punt
 for(let i=0;i<120;i++){
  setMode("game");kickoffGame();ablaufen();G.kickingOff=false;startPossession({poss:"h",n:30},"");Object.assign(G,{dn:4,fd:5});startPunt();snapPunt(true);soll(ablaufen(),"Fake hängt");
  const x=G.puntResult;if(!x?.fake||x.first||x.td||x.safety||!G.carrier||G.turnSpot!=null||!G.plan)continue;
  z.fake++;soll(Math.abs(G.plan.off-soller())<1e-9,`Fake: Ball bei ${G.plan.off} statt ${soller()}`)}
 // beim Üben beginnt ein neuer Drive weiter in der Mitte
 for(let i=0;i<60;i++){setMode("off");choose(laeufe[i%laeufe.length].id);G.dn=4;G.fd=5;lineUp();snap();ablaufen();
  if(G.newDrive){z.ueben++;next();soll(G.off==0,"neuer Drive beim Üben nicht in der Mitte")}}
 for(const k in z)soll(z[k]>0,"nie vorgekommen: "+k);
 return{fehler:[...new Set(fehler)].slice(0,6),...z}});
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
