// Fußarbeit: Fänge an der Seitenlinie mit Toe Tap, Richtungswechsel, Werfen im Laufen, altes Team ohne die Spalte.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 newGame();setup();choose(PLAYS.find(pl=>pl.concept=="hitch"&&pl.form==8).id);lineUp();snap();
 soll(ATTR.fus=="Fußarbeit"&&G.pl.every(q=>q.a.fus>=1&&q.a.fus<=10),"Attribut fehlt");
 const quote=(x,fus,stufe)=>{let n=0;const q={x,a:{fus},skills:stufe?{toetap:stufe}:{},key:"t"};for(let i=0;i<4000;i++){G.thrower=G.pl[0];if(fuesseDrin(q))n++}return n/4000};
 soll(quote(10,1)==1,"mitten im Feld");const rand=.4-G.off+.5;
 soll(quote(rand,3)<quote(rand,9),"Fußarbeit zählt nicht");soll(quote(rand,5,2)>quote(rand,5),"Toe Tap hilft nicht");soll(quote(.4-G.off,6)<quote(rand,6),"direkt auf der Linie nicht schwerer");
 // weit aus der Pocket: nur schwache Füße kostet es
 const qb=G.pl[0];qb.x=G.qbStart.x+5;qb.a.fus=3;const schlecht=imLauf();qb.a.fus=9;soll(schlecht&&!imLauf(),"Werfen im Laufen");
 // ein Team-Export ohne die Spalte Fußarbeit übernimmt den Grundwert
 const t=teamLesen("Team\tAlt\nPlatz\tName\tAgilität\nQB\tSolo\t9");soll(t.kader.QB.a.fus==OFFP.QB.a.fus,"Import ohne Spalte");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Fußarbeit in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
