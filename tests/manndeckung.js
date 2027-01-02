// Manndeckung: wer einen anderen deckt, merkt den Fang erst nach manRuecken Takten; der Manndecker des Fängers sofort.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 startwert(4);newGame();setMode("def");pickDefense({front:"42",cover:"c1",pressure:"none"});snap();
 const manner=team(1).filter(d=>d.man),r=manner[0].man,eigen=manner[0],fremd=manner[1];
 const ziel=d=>{let x=null;const alt=window.pursue;window.pursue=()=>{x=true};d.x=r.x+6;d.y=r.y-6;defense(d);window.pursue=alt;return!!x};
 G.pass=true;G.run=true;G.carrier=G.ball=r;G.t=100;G.caught=90;
 soll(ziel(eigen),"Manndecker des Fängers verfolgt nicht");soll(!ziel(fremd),"abgewandter Verteidiger verfolgt sofort");
 G.t=100+B.reaktion.manRuecken;soll(ziel(fremd),"abgewandter Verteidiger verfolgt nie");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Manndeckung in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
