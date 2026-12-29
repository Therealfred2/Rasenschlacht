// Viele Kicks je Weite und Kicker, hintereinander über „Nächster Kick“. Aufruf: node tests/fieldgoal.js [Anzahl]
const {chromium}=require('playwright'),path=require('path');
(async()=>{const N=+process.argv[2]||600,b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const out=await p.evaluate(N=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};startwert(13);
 const rows=[];let hang=0,daneben=0;setMode("fg");
 const spiele=()=>{let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")G.options[rnd()*G.options.length|0][1]();else if(G.play=="fake")tick();else fgTick()}
  if(G.phase!="post"||G.pl.some(q=>!isFinite(q.x+q.y)))hang++};
 for(const id of["K1","K2","K3"]){const z=[];for(const[n]of FG_DIST){Object.assign(fgSetup,{role:"kick",kicker:id,n,hash:0});let gut=0,block=0,chance=0;
   for(let i=0;i<N;i++){newFg();chance=fgChance(kicker());snapFg(false);spiele();const m=document.getElementById("msg").textContent;if(/ist gut/.test(m))gut++;if(/blockt/.test(m))block++}
   const q=Math.round(gut/(N-block)*100);if(Math.abs(q-chance)>7)daneben++;z.push(`${kickYards()}: ${q}% (angezeigt ${chance}), Block ${Math.round(block/N*100)}%`)}
  rows.push(OFFP[id].name+" | "+z.join(" | "))}
 for(const front of Object.keys(FG_FRONTS)){Object.assign(fgSetup,{role:"block",front,kicker:"K1",n:11.2});let block=0,fake=0;
  for(let i=0;i<N;i++){newFg();snapFg(false);spiele();const m=document.getElementById("msg").textContent;if(/blockt/.test(m))block++;if(/Fake/.test(m))fake++}
  rows.push(`Du blockst, ${front}: Block ${Math.round(block/N*100)}%, Fakes ${Math.round(fake/N*100)}%`)}
 for(let i=0;i<N;i++){Object.assign(fgSetup,{role:"kick",n:8.4});newFg();snapFg(true);spiele()}
 return{rows,hang,daneben}},N);
console.log(out.rows.join("\n"));console.log("Hänger",out.hang,"Chance daneben",out.daneben,JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||out.hang||out.daneben?1:0)})();
