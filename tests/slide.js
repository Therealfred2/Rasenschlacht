// QB Slide: nur der QB jenseits der Line, kein Fumble, Spielzug endet am Ort; Regel des Computers.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const neu=()=>{startwert(5);newGame();setup();choose(PLAYS.find(x=>x.type=="pass").id);lineUp();snap();G.carrier=G.pl[0];G.run=true;return G.pl[0]};
 let qb=neu();qb.y=G.los+1;soll(!kannSlide(qb),"Slide hinter der Line");
 qb.y=G.los-2;soll(kannSlide(qb),"kein Slide jenseits der Line");soll(!kannSlide(team(0)[3]),"ein anderer rutscht");
 const lage=(dn,zurEndzone,zumFirst)=>{G.dn=dn;qb.y=ENDZONE+zurEndzone/2.5;G.fd=(zurEndzone-zumFirst)/2.5;G.los=qb.y+3;return slideLieber(qb)};
 soll(lage(1,40,-1),"rutscht nicht nach dem First Down");soll(lage(2,40,6),"rutscht nicht, obwohl unerreichbar");
 soll(!lage(2,40,2),"rutscht kurz vor dem First Down");soll(!lage(4,40,6),"rutscht beim 4. Versuch davor");
 soll(lage(4,40,-1),"rutscht beim 4. Versuch nach dem First Down nicht");soll(!lage(1,4,-1),"rutscht kurz vor der Endzone");
 qb=neu();qb.y=G.los-3;G.fd=0;const ort=qb.y,vor=G.n;G.phase="live";qbSlide(qb);
 soll(G.ausgang.slide&&!G.ausgang.fumble,"Ausgang falsch");soll(Math.abs(G.n-(ort-ENDZONE))<.05&&G.n<vor,"falscher Ort");
 soll(G.phase!="live","Spielzug läuft weiter");
 // du am Ball: Knopf nur beim QB jenseits der Line
 qb=neu();qb.y=G.los-2;const d=team(1)[0];G.mode="off";duel(d,qb);soll(G.options.some(o=>o[0].startsWith("Slide")),"Knopf fehlt");
 qb=neu();qb.y=G.los-2;G.mode="off";const r=team(0).find(x=>x.pos!="QB");G.carrier=r;duel(team(1)[0],r);soll(!G.options.some(o=>o[0].startsWith("Slide")),"Knopf bei anderem Läufer");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Slide in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
