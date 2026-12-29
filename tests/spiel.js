// Spielt ganze Spiele mit zufälligen Entscheidungen. Aufruf: node tests/spiel.js [Anzahl]
const {chromium}=require('playwright'),path=require('path');
(async()=>{const N=+process.argv[2]||40,b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const out=await p.evaluate(N=>{window.setInterval=()=>1;window.clearInterval=()=>{};
 startwert(5);const r={kickoffs:0,kicks:0,fg:0,fgGut:0,pat:0,patGut:0,punts:0,zweier:0,spiele:N,spielzuege:0,besitz:0,heim:0,gast:0,haenger:0,statfehler:0},ends={},pick=l=>l[rnd()*l.length|0];
 const click=label=>[...document.querySelectorAll('#ctl .btn')].find(x=>x.textContent.startsWith(label));
 for(let g=0;g<N;g++){setMode("game");let steps=0,last=null;kickoffGame();
  while(G.phase!="over"&&steps++<2000){
   if(G.poss!=last){r.besitz++;last=G.poss}
   if(G.kickingOff&&G.phase=="pre"){r.kickoffs++;if(G.poss=="h")koSetup.kick=pick(Object.keys(KO_KICKS));else koSetup.front=pick(Object.keys(KO_FRONTS));
    kickoff();let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else if(G.flipped)tick();else koTick()}
    if(t>=900||G.pl.some(q=>!isFinite(q.x+q.y))||!G.plan&&!G.try&&G.phase!="over")r.haenger++}
   else if(G.kicking&&G.phase=="pre"){r.kicks++;const pat=G.pat;snapFg(G.poss=="h"&&!pat&&rnd()<.05);
    let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else if(G.play=="fake")tick();else fgTick()}
    const m=$("msg").textContent;if(G.play!="fake"){if(pat){r.pat++;if(/ist gut/.test(m))r.patGut++}else{r.fg++;if(/ist gut/.test(m))r.fgGut++}}
    if(t>=900||G.pl.some(q=>!isFinite(q.x+q.y))||!G.plan&&!G.try&&G.phase!="over")r.haenger++}
   else if(G.punting&&G.phase=="pre"){r.punts++;snapPunt(G.poss=="h"&&rnd()<.05);
    let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else if(G.flipped||G.play=="fake")tick();else puntTick()}
    if(t>=900||G.pl.some(q=>!isFinite(q.x+q.y)))r.haenger++;
    if(!G.plan&&!G.try&&G.phase!="over")r.haenger++}
   else if(G.phase=="pre"){
    if(G.two)r.zweier++;
    if(G.poss=="h"){const form=playById(G.pid).form;choose(pick(PLAYS.filter(q=>G.huddle||q.form==form)).id);
     if(G.dn==4&&G.n>16&&G.quarter<4){startPunt();continue}
     if(G.dn==4&&G.n<=16){startKick();continue}
     lineUp()}
    snap();let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else tick()}
    if(t>=900)r.haenger++;r.spielzuege++}
   else if(G.phase=="post"){
    const m=$("msg").textContent,k=(m.match(/TOUCHDOWN|Field Goal ist gut|Field Goal vorbei|Punt|Interception|Fumble|Turnover on Downs|Safety/)||[])[0];if(k&&G.plan)ends[k]=(ends[k]||0)+1;
    const b=[...document.querySelectorAll('#ctl .btn')];if(!b.length){r.haenger++;break}pick(b).click()}
   else{r.haenger++;break}}
  if(G.phase!="over")r.haenger++;r.heim+=G.pts.h;r.gast+=G.pts.a;
  const sum=(k,c)=>Object.entries(G.st).filter(([key])=>key.endsWith("|"+c)).reduce((a,[,v])=>a+(v[k]||0),0);
  for(const c of["h","a"])if(Math.abs(sum("Passing Yards",c)-sum("Receiving Yards",c))>.01)r.statfehler++}
 for(const k of["kickoffs","kicks","fg","fgGut","pat","patGut","punts","spielzuege","besitz","heim","gast"])r[k]=+(r[k]/N).toFixed(1);
 return{r,ends}},N);
console.log(JSON.stringify(out),JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||out.r.haenger?1:0)})();
