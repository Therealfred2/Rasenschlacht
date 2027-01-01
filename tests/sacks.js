// Zählt „Defense üben“ jeden Sack genau einmal, auch wenn dabei der Ball verloren geht? Aufruf: node tests/sacks.js [Spielzüge]
const {seite}=require('./helfer');
(async()=>{const N=+process.argv[2]||600,{b,p,err}=await seite();
const r=await p.evaluate(N=>{still();startwert(7);computerSpielt();const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)},z={spielzuege:0,sacks:0,mitFumble:0,ohneGegner:0};
 const fumble0=B.fumble.tackle;setMode("def");
 // jeder kassierte Sack steht beim Quarterback, mit oder ohne Verteidiger; Fumbles kommen hier absichtlich oft vor
 const summe=k=>Object.values(G.st).reduce((a,s)=>a+(s[k]||0),0);
 for(const oft of[1,20]){B.fumble.tackle=fumble0*oft;
  for(let i=0;i<N;i++){if(G.phase!="pre")next();
   const vor=[summe("Sacks kassiert"),summe("Sacks"),G.dstat.sacks,summe("Fumbles")];snap();soll(ablaufen(),"hängt");z.spielzuege++;
   const s=summe("Sacks kassiert")-vor[0];soll(G.dstat.sacks-vor[2]==s,"Zähler falsch: "+$("msg").textContent);
   z.sacks+=s;if(s&&summe("Fumbles")>vor[3])z.mitFumble++;if(s&&summe("Sacks")==vor[1])z.ohneGegner++}}
 B.fumble.tackle=fumble0;soll(z.sacks>0,"kein Sack");soll(z.mitFumble>0,"kein Sack mit Fumble");
 return{fehler:[...new Set(fehler)].slice(0,6),...z}},N);
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
