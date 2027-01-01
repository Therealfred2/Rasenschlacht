// Werden Spieler im Spiel müde, erholen sie sich, und bleibt das Üben davon unberührt? Aufruf: node tests/ausdauer.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const out=await p.evaluate(()=>{window.setInterval=()=>1;window.clearInterval=()=>{};startwert(8);const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)};
 const spiel=()=>{ablaufen(l=>l[0])},rb=()=>G.pl.find(q=>q.id=="OL1"),summe=()=>Object.values(G.muede||{}).reduce((a,v)=>a+v,0);
 setMode("off");lineUp();snap();spiel();soll(summe()==0,"Üben macht nicht müde");
 setMode("game");kickoffGame();spiel();startPossession({poss:"h",n:30},"");lineUp();snap();spiel();soll(summe()>0,"im Spiel wird man müde");
 let vor=summe();G.plan=null;G.running=false;gameNext("hurry");const nachHurry=summe();G.muede=Object.fromEntries(Object.entries(G.muede).map(([k])=>[k,50]));
 vor=summe();gameNext("huddle");const huddle=vor-summe();vor=summe();gameNext("hurry");soll(huddle>vor-summe()&&vor-summe()>0,"No Huddle erholt weniger");
 // müde Spieler sind langsamer und schwächer, die angezeigten Werte bleiben
 const frisch=(()=>{G.muede={};setup();return rb()})(),key=frisch.key;G.muede={[key]:100};setup();const muede=rb();
 soll(muede.sp<frisch.sp&&muede.a.str<frisch.a.str,"Abzug wirkt");soll(muede.zeigen.str==frisch.zeigen.str,"Profil zeigt ausgeruhte Werte");
 // Tackle und Move kosten Kraft, die Spezialität am meisten
 G.muede={};setMode("off");setup();lineUp();snap();const d=team(1)[0],c=G.pl[1];
 const kosten=move=>{c.arbeit=d.arbeit=0;G.carrier=G.ball=c;const g=window.go;window.go=()=>{};tackle(d,c,move);window.go=g;return[c.arbeit,d.arbeit]};
 const[j,td]=kosten("juke"),[w]=kosten("wirbel");soll(td>0&&j>0&&w>j,"Moves kosten Kraft");
 return fehler});
console.log("Fehler:",JSON.stringify(out),JSON.stringify(err));await b.close();process.exit(out.length||err.length?1:0)})();
