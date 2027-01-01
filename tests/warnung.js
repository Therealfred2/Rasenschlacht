// Kommt die Two-Minute Warning je einmal im 2. und 4. Viertel, mit stehender Uhr und Banner? Aufruf: node tests/warnung.js [bild.png]
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const out=await p.evaluate(()=>{window.setInterval=()=>1;window.clearInterval=()=>{};startwert(3);const banner=()=>!document.getElementById("warnung").hidden,fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)};
 const neu=(quarter,clock,running)=>{setMode("game");kickoffGame();startPossession({poss:"h",n:30},"");Object.assign(G,{quarter,clock,running,warned:0});render()};
 // zwischen zwei Spielzügen
 neu(2,135,true);gameNext("huddle");soll(G.clock==120&&!G.running&&banner(),"Huddle: Uhr steht bei 2:00 mit Banner");
 soll(document.getElementById("msg").textContent.includes("Two-Minute Warning"),"Meldung");soll(document.getElementById("s").classList.contains("schluss"),"rote Zeile");
 // nur einmal je Viertel
 G.running=true;gameNext("huddle");soll(G.clock==90&&!banner(),"keine zweite Warnung");
 // während eines Spielzugs
 neu(4,122,false);lineUp();snap();soll(!banner(),"kein Banner beim Snap");ablaufen(l=>l[0]);
 soll(G.clock<120&&G.warned==4&&!G.running&&banner(),"Spielzug über 2:00: danach steht die Uhr ("+G.clock+")");
 // nicht im 1. oder 3. Viertel
 neu(1,135,true);gameNext("huddle");soll(G.clock==105&&!banner(),"1. Viertel ohne Warnung");
 neu(4,135,true);gameNext("huddle");return fehler});
if(process.argv[2]){await p.setViewportSize({width:420,height:860});await p.screenshot({path:process.argv[2]})}
console.log("Fehler:",JSON.stringify(out),JSON.stringify(err));await b.close();process.exit(out.length||err.length?1:0)})();
