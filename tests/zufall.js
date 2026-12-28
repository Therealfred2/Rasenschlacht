// Gleicher Startwert + gleiche Eingaben = gleiches Spiel, auch mit und ohne Zeichnen?
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),err=[];
const lauf=async(zeichnen,start)=>{const p=await b.newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.resolve(__dirname,'../index.html'));
 const out=await p.evaluate(([zeichnen,start])=>{window.setInterval=()=>1;window.clearInterval=()=>{};if(!zeichnen)window.render=()=>{};
  const log=[];let k=0;const wahl=n=>(k++*7+3)%n; // feste "Eingaben"
  startwert(start);
  for(const mode of["off","def","drill"]){setMode(mode);
   for(let i=0;i<40;i++){if(G.phase=="over")setMode(mode);if(G.phase=="post"){if(mode=="drill")drillNext("huddle");else next()}if(G.phase=="over")setMode(mode);
    if(mode!="def"){G.set=false;choose(PLAYS[wahl(PLAYS.length)].id);lineUp();if(zeichnen)render()}
    snap();let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")G.options[wahl(G.options.length)][1]();else{tick();if(zeichnen&&t%5==0)render(true)}}
    log.push(mode+" "+document.getElementById("msg").textContent+" "+G.pl.map(q=>q.x.toFixed(3)+","+q.y.toFixed(3)).join(";"))}}
  return log},[zeichnen,start]);await p.close();return out};
const a=await lauf(false,42),c=await lauf(true,42),d=await lauf(false,43);
const diff=a.findIndex((x,i)=>x!==c[i]);
console.log(a.length+' Spielzüge, gleicher Startwert: '+(diff<0?'identisch':'ABWEICHUNG ab Spielzug '+diff),'| anderer Startwert:',a.join()===d.join()?'GLEICH (Fehler)':'anders','Fehler:',JSON.stringify(err.slice(0,3)));
await b.close();process.exit(diff>=0||err.length||a.join()===d.join()?1:0)})();
