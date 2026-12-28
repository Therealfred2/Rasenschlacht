// Spielt jede Kombination aus Front, Deckung und Druck mit zufälligen Entscheidungen.
// Aufruf: node tests/defense.js [Versuche je Kombination]
const {chromium}=require('playwright'),path=require('path');
(async()=>{const N=+process.argv[2]||12,b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const r=await p.evaluate(N=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};
 startwert(99);let seed=99;Math.random=()=>{seed=(seed*48271)%2147483647;return seed/2147483647};
 setMode("def");const groups={},bad={hang:0,spieler:0,verdeckt:0,auftrag:0};let combos=0,i=0;
 for(const front in FRONTS)for(const cover in COVERS)for(const pressure in PRESSURES){combos++;
  for(let k=0;k<N;k++,i++){G.n=30;G.fd=26;G.dn=1;setupDefense();
   G.dbluff=[null,null,"show","shell","hidden"][i%5];pickDefense({front,cover,pressure});
   const d=team(1);if(d.length!=11)bad.spieler++;
   if(d.some((a,j)=>d.slice(j+1).some(c=>dist(a,c)<.5)))bad.verdeckt++;
   const before=G.dstat.turnovers,sacks=G.dstat.sacks;snap();
   if(team(1).some(v=>!v.rush&&!v.man&&!v.zone&&!v.spy))bad.auftrag++;
   let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<600){if(G.phase=="ask")G.options[Math.random()*G.options.length|0][1]();else tick()}
   if(G.phase!="post"){bad.hang++;continue}
   for(const key of["Front "+FRONTS[front].name,"Deckung "+COVERS[cover][0],"Druck "+PRESSURES[pressure].name]){
    const g=groups[key]||={n:0,y:0,to:0,s:0};g.n++;g.y+=G.gain||0;g.to+=G.dstat.turnovers-before;g.s+=G.dstat.sacks-sacks}}}
 return{combos,bad,out:Object.entries(groups).map(([k,g])=>k.padEnd(22)+(g.y/g.n).toFixed(1)+" Yards, Sacks "+Math.round(g.s/g.n*100)+"%, TO "+Math.round(g.to/g.n*100)+"%")}},N);
console.log(r.out.join("\n"));console.log("Kombinationen",r.combos,JSON.stringify(r.bad),JSON.stringify(err.slice(0,3)));
await b.close();process.exit(err.length||r.bad.hang||r.bad.spieler||r.bad.auftrag?1:0)})();
