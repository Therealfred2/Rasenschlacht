// Prüft: Beim Snap springt niemand, und gespielt wird die echte Deckung.
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const r=await p.evaluate(()=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};
 const count={},fails={sprung:0,auftrag:0};let n=0,seen=0,bluffed=0,plain=0,seenPlain=0;
 for(const mode of["auto","show","hidden","shell"])for(let i=0;i<2000;i++){newGame();G.dcall=mode;G.pid=PLAYS[i%PLAYS.length].id;setup();lineUp();
  if(mode=="auto")count[G.bluff||"ehrlich"]=(count[G.bluff||"ehrlich"]||0)+1;
  if(G.bluff){bluffed++;seen+=G.read.guess==G.call}else{plain++;seenPlain+=G.read.guess==G.call}
  const before=team(1).map(d=>[d.x,d.y]),call=G.call,at=before.filter(([x,y])=>losY()-y<=1.5).length;
  dropDisguise();
  if(team(1).some((d,j)=>d.x!=before[j][0]||d.y!=before[j][1]))fails.sprung++;
  const lbRush=team(1).filter(d=>d.pos=="LB"&&d.rush).length;
  if((call=="blitz")!=(lbRush>0)&&team(1).some(d=>d.pos=="LB"))fails.auftrag++;
  snap();let k=0;while((G.phase=="live"||G.phase=="ask")&&k++<600){if(G.phase=="ask")G.options[Math.random()*G.options.length|0][1]();else tick()}
  if(G.phase=="live")fails.haengt=(fails.haengt||0)+1}
 return{auto:count,fails,readBeiBluff:Math.round(seen/bluffed*100)+"%",readEhrlich:Math.round(seenPlain/plain*100)+"%"}});
console.log(JSON.stringify(r),JSON.stringify(err));await b.close();process.exit(err.length||r.fails.sprung||r.fails.auftrag?1:0)})();
