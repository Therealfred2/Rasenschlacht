// Freier Ball: Fumble, Gerangel, Rücklauf, Ballbesitz. Aufruf: node tests/lose.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const r=await p.evaluate(()=>{still();startwert(31);computerSpielt();const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)},z={n:0,offense:0,defense:0,aufgehoben:0,defTD:0,aus:0,ticks:0};
 // jeder Ballträger verliert den Ball in einem zufälligen Moment
 for(let i=0;i<25;i++)for(const pl of PLAYS){newGame();setup();choose(pl.id);lineUp();snap();let wann=8+(rnd()*20|0),war=null,start=0;
  soll(ablaufen(undefined,()=>{const c=G.carrier;if(!war&&c&&c.side==0&&G.t>=wann&&!G.lose&&!G.air&&G.phase=="live"){war=c;start=G.t;umwerfen(c,"tackle");fumble(c,"Test.");z.n++}
   for(const q of G.pl)soll(isFinite(q.x+q.y),"Position ungültig");if(G.zurueck&&war&&!war.zz){war.zz=1;z.aufgehoben++}}),"hängt");
  if(!war)continue;const t=$("msg").textContent;soll(!G.lose&&!G.zurueck,"Ball bleibt frei: "+t);
  if(/Touchdown für die Defense/.test(t))z.defTD++;
  if(/Fumble!/.test(t)){z.defense++;soll(G.newDrive&&G.turnSpot!=null,"Wechsel ohne Ort: "+t)}else{z.offense++;if(/ins Aus/.test(t))z.aus++}
  z.ticks+=G.t-start}
 // im ganzen Spiel: nach verlorenem Fumble hat der andere den Ball an der richtigen Stelle
 let wechsel=0;for(let i=0;i<60;i++){setMode("game");kickoffGame();startPossession({poss:"h",n:20},"");choose(PLAYS.find(q=>q.cat=="Lauf").id);lineUp();snap();const vor=G.pts.a;
  G.carrier=G.ball=G.runner;fumble(G.runner,"Test.");const q=team(1)[0];G.lose.x=q.x;G.lose.y=q.y;G.lose.vx=G.lose.vy=0;ablaufen();
  const t=$("msg").textContent;if(/Touchdown für die Defense/.test(t))soll(G.pts.a==vor+6&&G.try=="a","Defense-Touchdown zählt nicht");
  else if(/Fumble!/.test(t)){wechsel++;soll(G.plan?.poss=="a"&&G.plan.n>0&&G.plan.n<40,"falscher Ballbesitz: "+JSON.stringify(G.plan))}}
 // schlechter Snap und Fumble beim normalen Tackle kommen vor
 let snaps=0,tackles=0;for(let i=0;i<40;i++)for(const pl of PLAYS){newGame();setup();choose(pl.id);lineUp();snap();const s=!!G.lose;if(s)snaps++;ablaufen(undefined,()=>{});if(!s&&/Fumble/.test($("msg").textContent))tackles++}
 soll(snaps>0,"kein schlechter Snap");soll(tackles>0,"kein Fumble beim Tackle");z.snaps=snaps;z.tackles=tackles;
 soll(z.offense>0&&z.defense>0,"immer dieselbe Seite");soll(z.aufgehoben>0,"nie ein Rücklauf");soll(wechsel>0,"kein Wechsel im Spiel");
 z.ticks=(z.ticks/z.n|0);return{fehler:[...new Set(fehler)].slice(0,6),wechsel,...z}});
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
