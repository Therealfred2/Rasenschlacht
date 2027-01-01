// Messung: Fänge an der Seitenlinie und Fußarbeit. Aufruf: node tests/messung/seite.js [. [Versuche]]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(N=>{still();computerSpielt();let c;const x={n:0,faenge:0,rand:0,aus:0},je={};
 const fd=window.fuesseDrin;window.fuesseDrin=function(q){const r=Math.min(q.x+G.off,21-G.off-q.x),ok=fd(q);x.faenge++;if(r<B.fuss.nah){x.rand++;const e=je[c]||=[0,0];e[0]++;if(!ok){x.aus++;e[1]++}}return ok};
 PLAYS.filter(pl=>pl.type=="pass").forEach(pl=>{for(let i=0;i<N;i++){startwert(pl.form*20000+i*3+pl.concept.length);newGame();setup();choose(pl.id);lineUp();snap();c=pl.concept;if(ablaufen(a=>a[0]))x.n++}});
 const pc=(a,b)=>(a/b*100).toFixed(2)+"%";
 return`Spielzüge ${x.n} | Fänge ${x.faenge} | davon an der Linie ${pc(x.rand,x.faenge)} | Füße im Aus ${x.aus} (${pc(x.aus,x.rand)} der Fänge an der Linie)\n häufigste: `+Object.entries(je).sort((a,b)=>b[1][0]-a[1][0]).slice(0,6).map(([k,e])=>`${k} ${e[0]}/${e[1]}`).join(", ")},+process.argv[3]||100),JSON.stringify(err.slice(0,3)));await b.close()})();
