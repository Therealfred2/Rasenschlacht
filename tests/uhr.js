// Computer und Uhr (Timeouts vor der Halbzeit und am Spielende), Reihenfolge der Huddle-Knöpfe, Ortsangabe beim Punt. Aufruf: node tests/uhr.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const out=await p.evaluate(()=>{window.setInterval=()=>1;window.clearInterval=()=>{};startwert(3);const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)};
 // Ballbesitz, Viertel, Uhr, Versuch, Ort, Punkte des Computers minus deine
 const lage=(poss,quarter,clock,dn,n,vorn=0)=>{setMode("game");kickoffGame();startPossession({poss,n},"");Object.assign(G,{quarter,clock,dn,n,fd:Math.max(0,n-2),running:true,warned:quarter,phase:"post",pts:vorn<0?{h:-vorn,a:0}:{h:0,a:vorn}});render()};
 let ohne=0;const probe=(text,nimmt,choice,...l)=>{lage(...l);const vor=G.clock;ohne=noHuddleZeit();gameNext(choice);soll((G.to.a==2)==nimmt,text);soll(G.to.h==3,text+": dein Timeout verbraucht");if(nimmt){soll(G.clock==vor&&!G.running,text+": Uhr läuft weiter");soll($("msg").textContent.includes("noch 2"),text+": Meldung")}return vor-G.clock};
 probe("Halbzeit, sein Ball, 50 s",true,"huddle","a",2,50,2,18);
 soll(probe("Halbzeit, sein Ball, 100 s",false,"huddle","a",2,100,2,18)==ohne,"kein No Huddle vor der Halbzeit");
 soll(probe("Halbzeit, tief in seiner Hälfte",false,"huddle","a",2,100,2,37)==B.uhr.huddle,"riskiert tief in der eigenen Hälfte zu viel");
 probe("Halbzeit, tief, 50 s",false,"huddle","a",2,50,2,37);
 probe("Halbzeit, vor dem Punt",false,"huddle","a",2,50,4,30);
 probe("Halbzeit, dein 3. Versuch",true,"huddle","h",2,100,3,30);
 probe("Halbzeit, dein 1. Versuch",false,"huddle","h",2,100,1,30);
 probe("Halbzeit, du hast es selbst eilig",false,"hurry","h",2,100,3,30);
 probe("Halbzeit, kaum noch Zeit",false,"huddle","h",2,35,3,30);
 probe("Halbzeit, du bist nah dran",false,"huddle","h",2,100,3,10);
 probe("Ende, Rückstand, dein Ball",true,"huddle","h",4,100,1,30,-3);
 probe("Ende, Führung, dein Ball",false,"huddle","h",4,100,1,30,3);
 probe("Ende, Rückstand, sein Ball",true,"huddle","a",4,50,2,30,-3);
 probe("Ende, Führung, sein Ball",false,"huddle","a",4,50,2,30,3);
 probe("1. Viertel",false,"huddle","a",1,50,2,18);probe("3. Viertel",false,"huddle","h",3,50,3,30,-7);
 lage("a",2,50,2,18);G.to.a=0;gameNext("huddle");soll(G.to.a==0,"mehr als drei Timeouts");
 // Huddle steht oben
 lage("h",1,200,2,30);let k=[...document.querySelectorAll("#ctl .btn")];soll(k[0].textContent.startsWith("Huddle")&&k[0].classList.contains("go")&&k[1].textContent.startsWith("No Huddle"),"Reihenfolge: "+k.map(x=>x.textContent));
 // Punt aus beiden Hälften
 const punt=(poss,n)=>{lage(poss,1,200,4,n);startPunt();return $("msg").textContent};
 soll(punt("a",16).includes("von deiner 40."),"Gegner an deiner 40: "+punt("a",16));soll(punt("a",24).includes("von seiner 40."),"Gegner an seiner 40");soll(punt("a",20).includes("von der Mittellinie."),"Gegner an der Mittellinie");
 soll(punt("h",24).includes("eigenen 40."),"du an der eigenen 40");soll(punt("h",16).includes("gegnerischen 40."),"du an der gegnerischen 40");
 return fehler});
console.log("Fehler:",JSON.stringify(out),JSON.stringify(err));await b.close();process.exit(out.length||err.length?1:0)})();
