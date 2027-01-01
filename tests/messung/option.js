// Messung: Triple Option gegen verschiedene Defenses, wer den Ball trägt und was es bringt, neben Inside Zone und Toss.
// Aufruf: node tests/messung/option.js [Versuche je Defense] [Code, der vorher in der Seite läuft]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();if(process.argv[3])await p.evaluate(process.argv[3]);
console.log(await p.evaluate(N=>{still();computerSpielt();const out=[],LAUF=[["option",20],["zone",20],["zone",0],["ozone",0],["toss",0]];
 const zeile=(n,g)=>{const pc=(a,b=g.n)=>Math.round(100*a/(b||1))+" %";return`${n.padEnd(26)} n=${g.n}  Ø ${(g.y/g.n).toFixed(1)}  <=0 ${pc(g.neg)}  4+ ${pc(g.vier)}  10+ ${pc(g.zehn)}  20+ ${pc(g.zw)}  Fumble ${pc(g.fum)}`};
 const neu=()=>({n:0,y:0,neg:0,vier:0,zehn:0,zw:0,fum:0}),dazu=(g,y)=>{g.n++;g.y+=y;if(y<=0)g.neg++;if(y>=4)g.vier++;if(y>=10)g.zehn++;if(y>=20)g.zw++;if(G.ausgang.fumble||/Fumble|misslingt|wackelt/.test(G.letzter||""))g.fum++};
 for(const[k,form]of LAUF){startwert(11);const alle=neu(),wer={},keys={},pl=PLAYS.find(q=>q.concept==k&&q.form==form);
  for(const d of["43","43o","42","34","goal","335"]){const g=neu();buchWahl.def="alle";
   for(let i=0;i<N;i++){setMode("off");G.teamO="falken";G.teamD="liga";newGame();G.dirs[pl.id]=i%pl.gaps.length;setup();choose(pl.id);
    const alt=lineUp;PLAYBOOKS.mess={name:"m",off:FORM[0].map((_,i)=>i),def:[d]};buchWahl.off=buchWahl.def="mess";lineUp();buchWahl.off=buchWahl.def="team";delete PLAYBOOKS.mess;
    snap();let haelt=null,frei=false;ablaufen(undefined,()=>{if(G.carrier)haelt=G.carrier;if(G.lose)frei=true});G.letzter=frei?"Fumble":"";
    const y=G.gain||0;dazu(g,y);dazu(alle,y);if(k=="option"&&haelt){const art=haelt.pos=="FB"?"Übergabe":haelt.pos=="QB"?"QB läuft":"Pitch";dazu(wer[art]||=neu(),y)}}
   if(k=="option")out.push("  gegen "+zeile(FRONTS[d].name.slice(0,18),g))}
  out.push(zeile(pl.name+", "+FORM[0][form][0],alle));for(const a in wer)out.push("  "+zeile(a+" "+Math.round(100*wer[a].n/alle.n)+" %",wer[a]))}
 return out.join("\n")},+process.argv[2]||150),JSON.stringify(err.slice(0,3)));await b.close()})();
