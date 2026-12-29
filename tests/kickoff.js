// Viele Kickoffs hintereinander. Aufruf: node tests/kickoff.js [Anzahl je Variante]
const {chromium}=require('playwright'),path=require('path');
(async()=>{const N=+process.argv[2]||200,b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const out=await p.evaluate(N=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};startwert(17);
 const rows=[];let hang=0;setMode("ko");
 for(const[role,kick,front]of[["punt","tief","return"],["punt","kurz","return"],["punt","onside","return"],["return","tief","return"],["return","tief","hands"]]){
  Object.assign(koSetup,{role,kick,front,kicker:"K1"});const r={start:0,ret:0,rets:0,tb:0,fair:0,aus:0,td:0,wir:0};
  for(let i=0;i<N;i++){newKo();kickoff();let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")G.options[rnd()*G.options.length|0][1]();else if(G.flipped)tick();else koTick()}
   if(G.phase!="post"||G.pl.some(q=>!isFinite(q.x+q.y))){hang++;continue}const m=document.getElementById("msg").textContent,x=G.puntResult;
   if(!x.td&&!x.behalten&&!x.fumble)r.start+=(40-x.n)*2.5,r.n=(r.n||0)+1;
   const z=m.match(/Return (-?[\d,]+) Yards/);if(z){r.rets++;r.ret+=parseFloat(z[1].replace(",","."))}
   if(/Touchback/.test(m))r.tb++;if(/Fair Catch/.test(m))r.fair++;if(/ins Aus\. Das Return/.test(m))r.aus++;if(x.td)r.td++;if(x.behalten)r.wir++}
  const pc=v=>Math.round(v/N*100)+"%";
  rows.push(`${role=="punt"?"Du kickst":"Du returnst"} ${kick}/${front}: Start Ø eigene ${(r.start/r.n).toFixed(1)}, Returns ${pc(r.rets)} Ø ${(r.ret/(r.rets||1)).toFixed(1)}, Touchback ${pc(r.tb)}, Fair ${pc(r.fair)}, Aus ${pc(r.aus)}, TD ${pc(r.td)}, Kickteam behält ${pc(r.wir)}`)}
 return{rows,hang}},N);
console.log(out.rows.join("\n"));console.log("Hänger",out.hang,JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||out.hang?1:0)})();
