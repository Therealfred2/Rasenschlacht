// Spielt mit festem Zufall viele Spielzüge und danach alle Modi über ihre Knöpfe und gibt jeden Ausgang aus.
// Aufruf: node tests/verhalten.js [seite.html] [Faktor für mehr Durchgänge]
const path=require('path'),{seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite(path.resolve(process.argv[2]||'index.html'));
const out=await p.evaluate(()=>{still();
startwert(12345);let seed=12345;Math.random=()=>{seed=(seed*48271)%2147483647;return seed/2147483647};
const lines=[],offs=Object.keys(TEAMS_O),defs=Object.keys(TEAMS_D);newGame();
for(let k=0;k<936;k++){if(G.phase=="over")newGame();if(G.phase=="post")next();if(G.phase=="over")newGame();
 const pl=PLAYS[k%PLAYS.length];G.teamO=offs[(k/13|0)%offs.length];G.teamD=defs[(k/39|0)%defs.length];G.n=30;G.fd=26;G.dn=1;
 if(pl.gaps)G.dirs[pl.id]=k%pl.gaps.length;setup();choose(pl.id);lineUp();snap();
 ablaufen(l=>l[Math.random()*l.length|0]);
 lines.push([k,pl.id,G.call,G.t,G.gain,document.getElementById("msg").textContent].join(" | "))}
return lines.join("\n")});
// alle Modi: zufällig Knöpfe drücken, nach jedem Schritt den Spielstand festhalten
const q=await b.newPage();q.on('pageerror',e=>err.push(e.message));await q.goto('file://'+path.resolve(process.argv[2]||'index.html'));
const alle=await q.evaluate(X=>{draw=()=>{};sketch=dsketch=()=>document.createElement("i"); // nichts zeichnen, nur rechnen
 window.setInterval=()=>1;window.clearInterval=()=>{};const lines=[],r=v=>typeof v=="number"?Math.round(v*1000)/1000:v;
 for(const[modus,mal]of[["game",25],["drill",60],["def",25],["st",25],["ko",25],["fg",25]])for(let k=0;k<mal*X;k++){
  startwert(1000+k);let seed=4711+k;const zufall=()=>(seed=(seed*48271)%2147483647)/2147483647;setMode(modus);
  for(let i=0;i<(modus=="game"?260:40)&&G.phase!="over";i++){
   const knoepfe=[...document.querySelectorAll("#ctl .btn")].filter(x=>!x.disabled);if(!knoepfe.length)break;
   const gross=knoepfe.filter(x=>x.classList.contains("go")),l=zufall()<.6&&gross.length?gross:knoepfe;l[zufall()*l.length|0].click();
   let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")G.options[zufall()*G.options.length|0][1]();else takt()()}
   if(t>=900){lines.push(modus+" hängt");break}
   lines.push([modus,k,i,G.phase,G.poss,r(G.n),G.dn,r(G.fd),r(G.nextOff),r(G.off),r(G.clock),G.quarter,G.running,JSON.stringify(G.pts),G.score,G.try,JSON.stringify(G.plan),JSON.stringify(G.dstat),$("msg").textContent].join(" | "))}}
 return lines.join("\n")},+process.argv[3]||1);
console.log(out);console.log(alle);if(err.length){console.error(err);process.exit(1)}await b.close()})();
