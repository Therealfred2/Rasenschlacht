// Stimmen Reihenfolge, YAC, Drops und die zugelassenen Catches? Aufruf: node tests/statistik.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const r=await p.evaluate(()=>{still();startwert(21);const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)};
 Object.assign(HUMAN_OFF,{pass:CPU_OFF.pass,move:CPU_OFF.move,catchWahl:CPU_OFF.catchWahl});
 soll(STATS.map(c=>c[0]).join()=="Passing,Rushing,Receiving,Blocking,Defense,Kickoffs,Kicking,Punting,Kickoff Returns,Punt Returns","Reihenfolge");
 const z={ziele:0,fang:0,drops:0,targets:0,zugelassen:0,yards:0,yac:0};
 for(let i=0;i<12;i++)for(const pl of PLAYS.filter(q=>q.type=="pass")){newGame();setup();choose(pl.id);lineUp();snap();ablaufen();
  for(const s of Object.values(G.st)){z.ziele+=s["Ziele"]||0;z.fang+=s["Fänge"]||0;z.drops+=s["Drops"]||0;z.targets+=s["Targets"]||0;z.zugelassen+=s["Catches allowed"]||0;z.yards+=s["Receiving Yards"]||0;z.yac+=s["YAC"]||0;
   soll((s["Catches allowed"]||0)<=(s["Targets"]||0),"mehr zugelassen als Targets");soll((s["Fänge"]||0)+(s["Drops"]||0)<=(s["Ziele"]||0),"Fänge und Drops über Targets")}}
 soll(z.targets<=z.ziele&&z.zugelassen<=z.fang,"Defense zählt mehr als die Receiver");soll(z.drops>0,"keine Drops");
 statsPanel();return{fehler,zugeordnet:(100*z.targets/z.ziele).toFixed(0),drops:(100*z.drops/z.ziele).toFixed(1),yacJeFang:(z.yac/z.fang).toFixed(1),yardsJeFang:(z.yards/z.fang).toFixed(1)}});
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
