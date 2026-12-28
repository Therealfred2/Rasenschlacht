// Prüft für jeden Spieler und mehrere Bildschirmbreiten, dass sein Profil ihn nicht verdeckt.
// Aufruf: node tests/profil.js [seite.html]
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0,all=0;
for(const width of[320,390,420,900]){const p=await b.newPage({viewport:{width,height:800}});
 await p.goto('file://'+path.resolve(process.argv[2]||'index.html'));
 const r=await p.evaluate(()=>{let bad=0,all=0;
  for(const pl of PLAYS.filter((p,i)=>i%9==0))for(const set of[false,true]){newGame();choose(pl.id);if(set)lineUp();
   for(const q of G.pl){G.sel=q;render();const box=document.getElementById("info");if(box.hidden)continue;all++;
    const c=document.getElementById("cv").getBoundingClientRect(),t=box.getBoundingClientRect(),s=c.width/21,x=c.left+q.x*s,y=c.top+(q.y-cam)*s,m=s*.6;
    if(x+m>t.left&&x-m<t.right&&y+m>t.top&&y-m<t.bottom)bad++}}
  return{bad,all}});
 bad+=r.bad;all+=r.all;console.log("Breite "+width+": verdeckt "+r.bad+" von "+r.all);await p.close()}
await b.close();process.exit(bad?1:0)})();
