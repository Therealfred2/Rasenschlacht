// Misst den durchschnittlichen Raumgewinn der Läufe je Team-Paarung (1. & 10, zufällige Entscheidungen).
// Aufruf: node tests/balance.js [Versuche je Spielzug] [JS, das vorher im Spiel läuft] [pass]
const {chromium}=require('playwright'),path=require('path');
(async()=>{const N=+process.argv[2]||300,setup=process.argv[3]||'',type=process.argv[4]||'run';
const b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const res=await p.evaluate(({N,setup,type})=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};
startwert(4711);let seed=4711;Math.random=()=>{seed=(seed*48271)%2147483647;return seed/2147483647};eval(setup);
const pairs=[["falken","liga"],["falken","mauer"],["falken","jaeger"],["rammer","liga"],["rammer","mauer"],["sturm","liga"],["sturm","mauer"]];
return pairs.map(([o,d])=>{const row={paar:o+"-"+d};
 for(const pl of PLAYS.filter(pl=>(pl.type=="pass")==(type=="pass"))){let y=0;
  for(let k=0;k<N;k++){newGame();G.teamO=o;G.teamD=d;if(pl.gaps)G.dirs[pl.id]=k%pl.gaps.length;setup_();
   function setup_(){window.setup();choose(pl.id);lineUp();snap()}
   let i=0;while((G.phase=="live"||G.phase=="ask")&&i++<600){if(G.phase=="ask")G.options[Math.random()*G.options.length|0][1]();else tick()}
   y+=G.gain||0}
  row[pl.id]=+(y/N).toFixed(1)}
 return row})},{N,setup,type});
for(const r of res){const v=Object.entries(r).slice(1);console.log(r.paar.padEnd(14),v.map(([k,x])=>k+" "+x).join(", "),"| Schnitt",(v.reduce((a,[,x])=>a+x,0)/v.length).toFixed(1))}
if(err.length)console.log(err);await b.close()})();
