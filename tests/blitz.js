// Blitz und Zone Blitz: kurze Zonen über die ganze Breite, Überraschung beim Zone Blitz, heißer Wurf nach Pass Awareness.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const lage=(pressure,cover="c3")=>{startwert(4);newGame();setMode("def");pickDefense({front:"42",cover,pressure});snap();return G.pl[0]};
 let qb=lage("zblitz");const zonen=team(1).filter(d=>d.zone&&!d.deep).map(d=>d.zone.x).sort((a,b)=>a-b);
 soll(zonen.length==3,"nicht drei kurze Zonen: "+zonen.length);soll(zonen.at(-1)-zonen[0]>9,"kurze Zonen nicht über die Breite: "+zonen.map(x=>x.toFixed(1)));
 soll(team(1).filter(d=>d.rush).length==5,"nicht fünf Rusher");soll(team(1).some(d=>d.pos=="DL"&&!d.rush&&d.zone),"kein End in der Zone");
 // Überraschung: nur wer nicht liest, braucht mehr
 const r=team(0).find(o=>o.pos=="WR"),d=team(1).find(d=>d.zone&&!d.deep);d.x=r.x+1;d.y=r.y;
 qb.liest=true;const gelesen=need(r);qb.liest=false;const blind=need(r);soll(blind>gelesen||blind==B.pass.max,`keine Überraschung (${gelesen} ${blind})`);
 qb=lage("none");soll(team(1).filter(d=>d.zone&&!d.deep).length==4,"ohne Druck nicht vier kurze Zonen");
 // Computer-QB gegen den Blitz: je Spielzug einmal, nach Pass Awareness
 for(const[pas,heiss]of[[15,true],[1,false]]){qb=lage("lb","c1");qb.a.pas=pas;const t=window.throwTo,g=window.go;window.throwTo=()=>{};window.go=()=>{};cpuPass([],false,false);window.throwTo=t;window.go=g;soll(qb.heiss===heiss,`Pass Awareness ${pas}: heiss=${qb.heiss}`)}
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Blitz in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
