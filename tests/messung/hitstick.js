// Messung: Hit Stick. Aufruf: node tests/messung/hitstick.js . [Versuche] [Stufe] [run|pass]
// Stufe 0 bis 3 bekommen alle Linebacker und Defensive Backs; "kader" lässt die Skills, wie sie sind
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(([N,L,art])=>{still();computerSpielt();const g={n:0,y:0,td:0,ff:0,weg:0,tfl:0};
 PLAYS.filter(pl=>pl.type==art).forEach(pl=>{const h=[...pl.id].reduce((a,x)=>a*31+x.charCodeAt(0)|0,7)>>>0;for(let i=0;i<N;i++){startwert(h%100000+i);newGame();setup();choose(pl.id);lineUp();
   if(L!="kader")for(const d of team(1))if(d.pos!="DL")d.skills={...d.skills,hitstick:+L};snap();if(!ablaufen(x=>x[0]))continue;
   g.n++;g.y+=G.gain||0;const a=G.ausgang;if(a.td)g.td++;for(const q of team(1)){g.ff+=G.st[q.key]?.FF||0}if(a.fumble)g.weg++}});
 const pc=x=>(x/g.n*100).toFixed(2)+"%";
 return`${art} Stufe ${L}: n=${g.n} Yds ${(g.y/g.n).toFixed(2)} TD ${pc(g.td)} Fumble erzwungen ${pc(g.ff)} Ball verloren ${pc(g.weg)}`},[+process.argv[3]||150,process.argv[4]||"kader",process.argv[5]||"run"]),JSON.stringify(err.slice(0,3)));await b.close()})();
