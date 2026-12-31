// Messung: alle Passspielzüge (Yards, First Down, Sacks, Interceptions, Step-up). Aufruf: node tests/messung/pass.js [. [Versuche]]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(N=>{still();computerSpielt();const grp={};let c;
 const s=window.stepUp;if(s)window.stepUp=function(q){const vor=q.stepUp;s(q);if(!vor&&q.stepUp)c.step=true};
 const ch=window.chip;if(ch)window.chip=function(q){ch(q);if(!q.chip)c.los=q};
 const rf=window.rueckpassFrei;window.rueckpassFrei=function(){c.rueck=true;return rf.apply(this,arguments)};
 const th=window.throwTo;window.throwTo=function(q,k){c.ziel=q;if(q.y>G.pl[0].y+.25)c.hinten=true;return th(q,k)};
 PLAYS.filter(pl=>pl.type=="pass").forEach(pl=>{const h=[...pl.id].reduce((a,x)=>a*31+x.charCodeAt(0)|0,7)>>>0;for(let i=0;i<N;i++){startwert(h%100000+i);newGame();setup();choose(pl.id);lineUp();snap();c={};
   if(!ablaufen(x=>x[0]))continue;const chipPlay=pl.concept.startsWith("chip");
   const keys=[chipPlay?"Chip-Spielzüge":"bisherige Spielzüge"];if(c.step)keys.push("  davon mit Step-up");
   for(const key of keys){const g=grp[key]||=({n:0,y:0,fd:0,sack:0,int:0,komp:0,hinten:0,rueck:0,anRB:0,step:0});g.n++;g.y+=G.gain||0;const a=G.ausgang;if(a.first||a.td)g.fd++;if(a.sack)g.sack++;if(a.interception)g.int++;if(G.pl.some(q=>G.st[q.key]?.["Pässe komplett"]))g.komp++;if(c.hinten)g.hinten++;if(c.rueck)g.rueck++;if(c.ziel&&c.ziel==c.los)g.anRB++;if(c.step)g.step++}}});
 const pc=(a,b)=>(a/b*100).toFixed(2)+"%";
 return Object.entries(grp).map(([k,g])=>`${k}: n=${g.n} Yds ${(g.y/g.n).toFixed(2)} First/TD ${pc(g.fd,g.n)} Sack ${pc(g.sack,g.n)} INT ${pc(g.int,g.n)} komplett ${pc(g.komp,g.n)} Step-up ${pc(g.step,g.n)} Wurf an Chip-RB ${pc(g.anRB,g.n)} Wurf nach hinten ${pc(g.hinten,g.n)} frei ${pc(g.rueck,g.n)}`).join("\n")},+process.argv[3]||150),JSON.stringify(err.slice(0,3)));await b.close()})();
