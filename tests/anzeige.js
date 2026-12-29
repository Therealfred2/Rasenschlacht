// Vergleicht das Aussehen zweier Stände Pixel für Pixel, bei festem Zufall.
// Aufruf: node tests/anzeige.js alt.html neu.html
const {chromium}=require('playwright'),path=require('path');
async function shots(b,file){
 const p=await b.newPage({viewport:{width:420,height:1800}}),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.addInitScript(()=>{window.setInterval=()=>1;let seed=7;Math.random=()=>{seed=(seed*48271)%2147483647;return seed/2147483647}});
 await p.goto('file://'+path.resolve(file));
 await p.evaluate(()=>{startwert(7);newGame()});
 const out=[],snapshot=async name=>out.push([name,await p.screenshot(),await p.evaluate(()=>document.querySelector('main').innerText)]);
 await snapshot('start');
 for(const id of ['0.power','0.toss','10.mesh','4.pa']){
  await p.evaluate(id=>{newGame();choose(id)},id);await snapshot(id+' Auswahl');
  await p.evaluate(()=>lineUp());await snapshot(id+' aufgestellt');
  await p.evaluate(()=>{G.sel=G.pl[1];render()});await snapshot(id+' Profil');
  await p.evaluate(()=>{snap();for(let i=0;i<12&&G.phase=="live";i++)tick();render()});await snapshot(id+' läuft');
 }
 for(const m of['game','off','def','drill','st','fg','ko']){await p.evaluate(m=>{startwert(21);setMode(m)},m);await snapshot(m+' Start')}
 for(const[m,f]of[['st',()=>snapPunt(false)],['fg',()=>snapFg(false)],['ko',()=>kickoff()],['def',()=>snap()],['game',()=>kickoffGame()]]){
  await p.evaluate(([m,f])=>{startwert(22);setMode(m);eval('('+f+')()');for(let i=0;i<200&&G.phase=="live";i++){if(G.flipped||!(G.punting||G.kicking||G.kickingOff||m=="st"||m=="fg"||m=="ko"))tick();else if(m=="ko"||G.kickingOff)koTick();else if(m=="fg")fgTick();else puntTick()}render()},[m,f.toString()]);await snapshot(m+' nach dem Snap')}
 await p.close();return{out,err}}
(async()=>{const b=await chromium.launch(),a=await shots(b,process.argv[2]),n=await shots(b,process.argv[3]);
 const diff=a.out.filter(([name,png,text],i)=>!png.equals(n.out[i][1])||text!==n.out[i][2]).map(x=>x[0]);
 console.log(a.out.length+' Ansichten, abweichend: '+(diff.join(', ')||'keine'),'Fehler:',JSON.stringify(n.err));
 await b.close();process.exit(diff.length||n.err.length?1:0)})();
