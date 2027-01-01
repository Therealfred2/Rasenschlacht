// Messung: Timeouts des Computers je Viertel und Punkte im 2. und 4. Viertel, mit und ohne die Timeouts vor der Halbzeit.
// Aufruf: node tests/messung/timeouts.js [Spiele]
const {chromium,path,inDerSeite}=require('../helfer'),os=require('os');
const N=+process.argv[2]||200;
function block({alt,seed,anzahl}){
 still();computerSpielt();startwert(seed);window.draw=()=>{};if(alt)Object.assign(B.spiel,{eilig:0,tief:0,rest:999});
 const s={n:0,ab:0,q2a:0,q2h:0,q4a:0,q4h:0,sieg:0,to1:0,to2:0,to3:0,to4:0,mit2:0,ball:0,ende2a:0,ende2h:0};
 const echt=gameNext;gameNext=c=>{const v=G.to.a,q=G.quarter,mein=G.poss=="h";echt(c);if(G.to.a<v){s["to"+q]++;if(q==2){s.hat=1;if(mein)s.ball++}}};
 for(let g=0;g<anzahl;g++){Object.assign(spielSetup,{myO:"falken",myD:"liga",cpuO:"falken",cpuD:"liga"});setMode("game");kickoffGame();let i=0,q=1,vor={h:0,a:0},spaet=null;s.hat=0;
  while(G.phase!="over"&&i++<1500){
   if(G.phase=="pre"){
    if(G.kickingOff){if(G.poss=="h")koSetup.kick="tief";kickoff()}else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);
    else{if(G.poss=="h"){if(G.dn==4&&!G.two&&yd(G.n-G.fd)>1.5){if(G.n>16&&!(G.quarter==4&&lead("h")<0)){startPunt();continue}if(G.n<=16){startKick();continue}}
      const form=playById(G.pid).form;let pl=cpuPlay();if(!G.huddle){const l=PLAYS.filter(q=>q.form==form);pl=l[rnd()*l.length|0]}choose(pl.id);lineUp()}
     else{const c=coachDefense()[0];if(c)pickDefense({front:c[0],cover:c[1],pressure:c[2]})}snap()}
    ablaufen(l=>l[0])}
   else{knoepfe();const l=[...document.querySelectorAll('#ctl .btn')];document.getElementById("ctl").innerHTML="";if(!l.length)break;l[0].click()}
   if(!spaet&&G.quarter==2&&G.clock<=120)spaet={...G.pts};
   if(G.quarter!=q){if(q==2){s.q2a+=G.pts.a-vor.a;s.q2h+=G.pts.h-vor.h;if(spaet){s.ende2a+=G.pts.a-spaet.a;s.ende2h+=G.pts.h-spaet.h}}vor={...G.pts};q=G.quarter}}
  if(G.phase!="over"){s.ab++;continue}
  s.n++;s.mit2+=s.hat;s.q4a+=G.pts.a-vor.a;s.q4h+=G.pts.h-vor.h;s.sieg+=G.pts.a>G.pts.h?1:G.pts.a==G.pts.h?.5:0}
 delete s.hat;return s}
(async()=>{const b=await chromium.launch(),err=[];const neu=async()=>{const p=await b.newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.resolve(__dirname,'../../index.html'));await p.evaluate(inDerSeite);return p};
 const jobs=[true,false].flatMap(alt=>Array.from({length:Math.ceil(N/10)},(_,i)=>({alt,seed:i+1,anzahl:10}))),erg={true:{},false:{}};
 await Promise.all(Array.from({length:os.cpus().length},async()=>{let j;while(j=jobs.shift()){const p=await neu(),s=await p.evaluate(block,j).catch(e=>(err.push(e.message.slice(0,300)),null));await p.close();for(const k in s||{})erg[j.alt][k]=(erg[j.alt][k]||0)+s[k]}}));
 for(const alt of[true,false]){const e=erg[alt],m=k=>(e[k]/e.n).toFixed(2);console.log(`${alt?"vorher ":"nachher"} n=${e.n} abgebrochen ${e.ab}  Timeouts je Spiel Q1 ${m("to1")} Q2 ${m("to2")} (davon dein Ball ${m("ball")}) Q3 ${m("to3")} Q4 ${m("to4")}  Spiele mit Timeout in Q2 ${(e.mit2/e.n*100).toFixed(0)} %  letzte 2 min vor der Halbzeit ${m("ende2h")} : ${m("ende2a")}  Q2 ${m("q2h")} : ${m("q2a")}  Q4 ${m("q4h")} : ${m("q4a")}  Computer gewinnt ${(e.sieg/e.n*100).toFixed(0)} %`)}
 console.log(JSON.stringify(err.slice(0,3)));await b.close()})();
