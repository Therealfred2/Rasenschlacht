// Spielt viele Punts mit zufälligen Entscheidungen. Aufruf: node tests/special.js [Anzahl je Variante]
const {seite}=require('./helfer');
(async()=>{const N=+process.argv[2]||150,{b,p,err}=await seite();
const out=await p.evaluate(N=>{still();startwert(9);
 const pick=l=>l[rnd()*l.length|0];let hang=0;const rows=[];
 for(const role of["punt","return"])for(const v of role=="punt"?Object.keys(KICKS):Object.keys(FRONTS_ST)){
  const r={n:0,punt:0,punts:0,ret:0,rets:0,netto:0,block:0,touchback:0,fair:0,muff:0,td:0};
  for(let i=0;i<N;i++){Object.assign(stSetup,{role,spot:pick([32,26,20])},role=="punt"?{kick:v}:{front:v});setMode("st");snapPunt(false);
   ablaufen(pick);
   if(G.phase!="post"){hang++;continue}if(G.pl.some(q=>!isFinite(q.x+q.y))){hang++;continue}const m=document.getElementById("msg").textContent;r.n++;
   if(/blockt/.test(m))r.block++;else if(G.play!="fake"){r.punts++;r.punt+=G.punt.yards}
   if(/Return [\d,-]+ Yards/.test(m)){r.rets++;r.ret+=parseFloat(m.match(/Return (-?[\d,]+) Yards/)[1].replace(",","."))}
   if(/Touchback/.test(m))r.touchback++;if(/Fair Catch/.test(m))r.fair++;if(/Muff/.test(m))r.muff++;if(/TOUCHDOWN/.test(m))r.td++}
  const pc=x=>Math.round(x/r.n*100)+"%";
  rows.push(`${role} ${v}: Punt ${(r.punt/r.punts).toFixed(1)}, Returns ${pc(r.rets)} Ø ${(r.ret/(r.rets||1)).toFixed(1)}, Block ${pc(r.block)}, Touchback ${pc(r.touchback)}, Fair ${pc(r.fair)}, Muff ${pc(r.muff)}, TD ${pc(r.td)}`)}
 // Punts hintereinander über „Nächster Punt“, ohne den Modus neu zu starten
 const spiele=()=>{ablaufen(pick);};
 for(const role of["punt","return"]){stSetup.role=role;setMode("st");
  for(let i=0;i<N;i++){snapPunt(false);spiele();if(G.phase!="post"||G.pl.some(q=>!isFinite(q.x+q.y))){hang++;break}newPunt()}}
 // Punter-Statistik: Netto = Brutto minus Return minus 20 je Touchback (ohne Blocks)
 const statfehler=[];stSetup.role="punt";setMode("st");stSetup.kick="weit";
 for(let i=0;i<N;i++){snapPunt(false);spiele();
  const s=G.st["0P1"],r=G.st[stPlayer("RET").key]||{},v=k=>s?.[k]||0;
  if(s&&!v("Geblockt")&&G.play!="fake"){const soll=v("Punt Yards")-(r["Return Yards"]||0)-20*v("Touchbacks");if(Math.abs(soll-v("Netto Yards"))>1.5){statfehler.push([i,soll,v("Netto Yards"),document.getElementById("msg").textContent]);break}}
  if(v("Inside 20")+v("Touchbacks")>v("Punts")){statfehler.push("zu viele");break}newPunt()}
 return{rows,hang,statfehler}},N);
console.log(out.rows.join("\n"));console.log("Hänger",out.hang,JSON.stringify(err.slice(0,3)),"Statistikfehler",JSON.stringify(out.statfehler));await b.close();process.exit(err.length||out.hang||out.statfehler.length?1:0)})();
