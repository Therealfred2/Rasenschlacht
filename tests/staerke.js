// Wie verändern sich die Werte mit starken und schwachen Teams? Jeder Spielzug N-mal (1. & 10, zufällige Entscheidungen),
// dazu ganze Spiele. Aufruf: node tests/staerke.js [Versuche je Spielzug] [Spiele]
const {chromium}=require('playwright'),path=require('path');
const PAARE=[["falken","liga"],["stars_kraft","liga"],["stars_tempo","liga"],["falken","stars_kraft"],["falken","stars_tempo"],["stars_kraft","stars_tempo"],["stars_tempo","stars_kraft"],["amateure","liga"],["falken","amateure"]];
(async()=>{const N=+process.argv[2]||20,SPIELE=+process.argv[3]||30,b=await chromium.launch(),err=[];
const out=await Promise.all(PAARE.map(async([o,d])=>{const p=await b.newPage();p.on('pageerror',e=>err.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));
 return p.evaluate(({o,d,N,SPIELE})=>{window.setInterval=()=>1;window.clearInterval=()=>{};const zeichnen=window.render;window.render=()=>{};startwert(99);
  const pick=l=>l[rnd()*l.length|0],r={run:0,runs:0,stuff:0,big:0,pass:0,att:0,comp:0,sack:0,int:0,fum:0,td:0,plays:0};
  const play=()=>{let i=0;while((G.phase=="live"||G.phase=="ask")&&i++<900){if(G.phase=="ask")pick(G.options)[1]();else tick()}};
  const summe=k=>Object.values(G.st||{}).reduce((a,v)=>a+(v[k]||0),0);
  for(const pl of PLAYS)for(let n=0;n<N;n++){newGame();G.teamO=o;G.teamD=d;if(pl.gaps)G.dirs[pl.id]=n%pl.gaps.length;setup();choose(pl.id);lineUp();
   const vor={};for(const k of["Passversuche","Pässe komplett","Passing Yards","Sacks kassiert","Interceptions","Fumbles","Rushing Yards","Carries"])vor[k]=summe(k);
   snap();play();const neu=k=>summe(k)-vor[k];r.plays++;
   r.att+=neu("Passversuche");r.comp+=neu("Pässe komplett");r.pass+=neu("Passing Yards");r.sack+=neu("Sacks kassiert");r.int+=neu("Interceptions");r.fum+=neu("Fumbles");
   if(/TOUCHDOWN/.test(document.getElementById("msg").textContent))r.td++;
   if(pl.type!="pass"){const y=G.gain||0;r.runs++;r.run+=y;if(y<=0)r.stuff++;if(y>=10)r.big++}}
  // ganze Spiele: beide Seiten mit derselben Paarung, gezählt werden die Punkte je Team
  window.render=zeichnen;let punkte=0;
  Object.assign(spielSetup,{myO:o,cpuD:d,cpuO:o,myD:d});
  for(let g=0;g<SPIELE;g++){setMode("game");kickoffGame();let s=0;
   while(G.phase!="over"&&s++<2000){
    if(G.kickingOff&&G.phase=="pre"){kickoff();let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else if(G.flipped)tick();else koTick()}}
    else if(G.kicking&&G.phase=="pre"){snapFg(false);let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else if(G.play=="fake")tick();else fgTick()}}
    else if(G.punting&&G.phase=="pre"){snapPunt(false);let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else if(G.flipped||G.play=="fake")tick();else puntTick()}}
    else if(G.phase=="pre"){
     if(G.poss=="h"){const form=playById(G.pid).form;choose(pick(PLAYS.filter(q=>G.huddle||q.form==form)).id);
      if(G.dn==4&&G.n>16&&G.quarter<4){startPunt();continue}if(G.dn==4&&G.n<=16){startKick();continue}lineUp()}
     snap();play()}
    else{const l=[...document.querySelectorAll('#ctl .btn')];if(!l.length)break;pick(l).click()}}
   punkte+=(G.pts.h+G.pts.a)/2}
  const f=(v,n=1)=>(v).toFixed(n).replace(".",",");
  return{paar:o+" vs "+d,lauf:f(r.run/r.runs),stuff:f(100*r.stuff/r.runs,0),big:f(100*r.big/r.runs,0),comp:f(100*r.comp/r.att,0),ya:f(r.pass/r.att),
   sack:f(100*r.sack/(r.plays-r.runs)),int:f(100*r.int/r.att),fum:f(100*r.fum/r.plays),td:f(100*r.td/r.plays),punkte:f(punkte/SPIELE)}},{o,d,N,SPIELE})}));
console.log("Offense vs Defense | Lauf Yds | Stopp<=0 % | 10+ % | Pass comp % | Yds/Versuch | Sack % | INT % | Fumble % | TD % | Punkte je Team");
for(const r of out)console.log([r.paar,r.lauf,r.stuff,r.big,r.comp,r.ya,r.sack,r.int,r.fum,r.td,r.punkte].join(" | "));
if(err.length)console.log(err.slice(0,3));await b.close()})();
