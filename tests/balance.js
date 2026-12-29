// Misst den durchschnittlichen Raumgewinn der Läufe je Team-Paarung (1. & 10, zufällige Entscheidungen).
// Aufruf: node tests/balance.js [Versuche je Spielzug] [JS, das vorher im Spiel läuft] [pass]
const {seite}=require('./helfer');
(async()=>{const N=+process.argv[2]||300,setup=process.argv[3]||'',type=process.argv[4]||'run';
const {b,p,err}=await seite();
const res=await p.evaluate(({N,setup,type})=>{still();
startwert(4711);let seed=4711;Math.random=()=>{seed=(seed*48271)%2147483647;return seed/2147483647};eval(setup);
const pairs=[["falken","liga"],["falken","mauer"],["falken","jaeger"],["rammer","liga"],["rammer","mauer"],["sturm","liga"],["sturm","mauer"]];
return pairs.map(([o,d])=>{const row={paar:o+"-"+d};
 for(const pl of PLAYS.filter(pl=>(pl.type=="pass")==(type=="pass"))){let y=0;
  for(let k=0;k<N;k++){newGame();G.teamO=o;G.teamD=d;if(pl.gaps)G.dirs[pl.id]=k%pl.gaps.length;setup_();
   function setup_(){window.setup();choose(pl.id);lineUp();snap()}
   ablaufen(l=>l[Math.random()*l.length|0]);
   y+=G.gain||0}
  row[pl.id]=+(y/N).toFixed(1)}
 return row})},{N,setup,type});
for(const r of res){const v=Object.entries(r).slice(1);console.log(r.paar.padEnd(14),v.map(([k,x])=>k+" "+x).join(", "),"| Schnitt",(v.reduce((a,[,x])=>a+x,0)/v.length).toFixed(1))}
if(err.length)console.log(err);await b.close()})();
