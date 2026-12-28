// Spielt mit festem Zufall viele Spielzüge und gibt jeden Ausgang aus.
// Aufruf: node tests/verhalten.js [seite.html]
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(process.argv[2]||'index.html'));
const out=await p.evaluate(()=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};
startwert(12345);let seed=12345;Math.random=()=>{seed=(seed*48271)%2147483647;return seed/2147483647};
const lines=[],offs=Object.keys(TEAMS_O),defs=Object.keys(TEAMS_D);newGame();
for(let k=0;k<936;k++){if(G.phase=="over")newGame();if(G.phase=="post")next();if(G.phase=="over")newGame();
 const pl=PLAYS[k%PLAYS.length];G.teamO=offs[(k/13|0)%offs.length];G.teamD=defs[(k/39|0)%defs.length];G.n=30;G.fd=26;G.dn=1;
 if(pl.gaps)G.dirs[pl.id]=k%pl.gaps.length;setup();choose(pl.id);lineUp();snap();let i=0;
 while((G.phase=="live"||G.phase=="ask")&&i++<600){if(G.phase=="ask")G.options[Math.random()*G.options.length|0][1]();else tick()}
 lines.push([k,pl.id,G.call,G.t,G.gain,document.getElementById("msg").textContent].join(" | "))}
return lines.join("\n")});
console.log(out);if(err.length){console.error(err);process.exit(1)}await b.close()})();
