// Messung: kleine, leichte Linemen im Block, mit und ohne Masse. Aufruf: node tests/messung/zwerge.js [. [Versuche]]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(([N,teil])=>{still();computerSpielt();const out=[],body={...BODY},M0={...B.masse},orig={};for(const[k,q]of Object.entries({...OFFP,...DEFP}))orig[k]=q.skills;
 const fall=(name,pos,cm,kg,stufe)=>{for(const[k,q]of Object.entries({...OFFP,...DEFP}))q.skills=stufe&&k.startsWith(pos)?{...orig[k],getlow:stufe}:orig[k];
  for(const k in BODY)BODY[k]=pos&&k.startsWith(pos)?[cm,kg]:body[k];
  const g={run:{n:0,y:0,f:0},pass:{n:0,y:0,s:0}};
  PLAYS.forEach(pl=>{for(let i=0;i<N;i++){startwert(pl.form*30000+i*5+pl.concept.length);newGame();setup();choose(pl.id);lineUp();snap();if(!ablaufen(a=>a[0]))continue;const t=pl.type=="pass"?"pass":"run",x=g[t];x.n++;x.y+=G.gain||0;if(t=="run"&&(G.ausgang.first||G.ausgang.td))x.f++;if(G.ausgang.sack)x.s++}});
  out.push(name.padEnd(34)+`Lauf ${(g.run.y/g.run.n).toFixed(2)} Yds, First ${(g.run.f/g.run.n*100).toFixed(1)}% | Pass ${(g.pass.y/g.pass.n).toFixed(2)} Yds, Sack ${(g.pass.s/g.pass.n*100).toFixed(2)}%`)};
 for(const[titel,m]of[["ohne Masse",{faktor:0}],["Masse mild",{ab:1.35,faktor:3,hoechst:1.2}],["Masse (Spiel)",{ab:1.35,faktor:5,hoechst:2}]].filter((x,i)=>teil<0||i==teil)){Object.assign(B.masse,M0,m);out.push("== "+titel);
  fall("normal","",0,0);
  for(const pos of["OL","DL"])for(const[kg,s]of[[140,0],[90,0],[90,2],[70,0],[70,2]])fall(`${pos} 135 cm ${kg} kg${s?", Get Low II":""}`,pos,135,kg,s)}
 return out.join("\n")},[+process.argv[3]||50,process.argv[4]==null?-1:+process.argv[4]]),JSON.stringify(err.slice(0,3)));await b.close()})();
