// Spielt der Kern in Node genau wie die Seite im Browser? Und kommt die Spiellogik ohne Seite aus?
const{seite}=require('./helfer'),{kern,dateien}=require('./kern'),fs=require('fs'),path=require('path');
const block=()=>{still();computerSpielt();const z=[],r=v=>typeof v=="number"?Math.round(v*1000)/1000:v,zeile=(...a)=>z.push(a.map(r).join(" | "));
 // einzelne Spielzüge aus allen Formationen
 startwert(77);setMode("off");const o=Object.keys(TEAMS_O),d=Object.keys(TEAMS_D);
 PLAYS.forEach((pl,k)=>{newGame();G.teamO=o[k%o.length];G.teamD=d[k%d.length];if(pl.gaps)G.dirs[pl.id]=k%pl.gaps.length;setup();choose(pl.id);lineUp();snap();ablaufen();zeile(pl.id,G.call,G.t,G.gain,G.msg)});
 // Defense, Drill und Special Teams
 for(const[modus,los]of[["def",()=>snap()],["st",()=>snapPunt(false)],["ko",()=>kickoff()],["fg",()=>snapFg(false)]])for(let k=0;k<25;k++){startwert(500+k);setMode(modus);los();ablaufen();zeile(modus,k,G.t,G.gain,G.msg)}
 // ganze Spiele, mit und ohne Trainer
 for(let k=0;k<6;k++){startwert(900+k);spielSetup.trainer={h:k%2?"falken":null,a:k%3?"rammer":null};setMode("game");kickoffGame();let i=0;
  while(G.phase!="over"&&i++<1500){if(G.phase=="pre"){if(G.kickingOff)kickoff();else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);else{if(G.poss=="h"){choose(cpuPlay().id);lineUp()}snap()}ablaufen(x=>x[0]);zeile(k,G.poss,G.n,G.dn,G.clock,G.pts.h,G.pts.a,G.msg)}else if(!weiter())break}
  zeile("Ende",k,G.phase,G.pts.h,G.pts.a)}
 return z};
(async()=>{const fehler=[];
 // in den Dateien des Kerns darf oben nichts nach der Seite greifen, und die reinen Regeln nirgends
 const MIT_FENSTER=["teams","aufstieg","bedienung"]; // enthalten neben der Logik eigene Ansichten
 for(const f of dateien())if(!MIT_FENSTER.includes(f)){const s=fs.readFileSync(path.join(__dirname,'../js',f+'.js'),'utf8').replace(/\/\/.*$/gm,'');const t=s.match(/document\.|\$\("|setInterval|clearInterval|createElement|getContext/);if(t)fehler.push(`js/${f}.js greift auf die Anzeige zu: ${t[0]}`)}
 const k=await kern();let t=Date.now();const a=await k.p.evaluate(block),tn=Date.now()-t;
 const{b,p,err}=await seite();t=Date.now();const c=await p.evaluate(block),tb=Date.now()-t;await b.close();
 const ab=a.map((x,i)=>x==c[i]?-1:i).filter(i=>i>=0);if(a.length!=c.length||ab.length)fehler.push(`${ab.length} von ${c.length} Zeilen weichen ab, zuerst:\n Node    ${a[ab[0]]}\n Browser ${c[ab[0]]}`);
 console.log(`${a.length} Spielzüge verglichen, Node ${tn} ms, Browser ${tb} ms`);console.log("Fehler",fehler.join("\n")||"[]",JSON.stringify(err));process.exit(fehler.length||err.length?1:0)})();
