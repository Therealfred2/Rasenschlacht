// Messung: Was bringt ein Star auf jeder Position? Ein Team ganz auf K 5 gegen ein gleiches, dessen Gruppe auf K 10 steht, ohne Ausgleich.
// Aufruf: node tests/messung/positionen.js [Spiele je Gruppe] [Gruppen wie QB,RB,OL1+OL2] [Grad] [Code, der vorher in der Seite läuft]
const {chromium,path,inDerSeite}=require('../helfer'),os=require('os');
const N=+process.argv[2]||400,GRUPPEN=(process.argv[3]||"nichts,QB,RB,FB,TE1,TE2,WR1,WR2,WR3,WR4,OL1+OL2+OL3+OL4+OL5,DL1+DL4,DL2+DL3,LB1,LB2,LB3,DB1+DB2,DB3+DB4,DB5,K1,P1").split(","),GRAD=+process.argv[4]||10,VOR=process.argv[5]||"";
function block({gruppe,grad,seed,anzahl}){
 still();computerSpielt();startwert(seed);window.draw=()=>{};B.staerke.jeGrad=0;
 const g=Object.fromEntries(Object.keys(PLATZ).map(p=>[p,5]));teamErzeugen("y","y",{...g});for(const p of gruppe.split("+"))if(p in g)g[p]=grad;teamErzeugen("x","x",g);
 const s={sieg:0,diff:0,quad:0,n:0,ab:0};
 for(let g=0;g<anzahl;g++){const t=g%2,[H,A]=t?["y","x"]:["x","y"];
  Object.assign(spielSetup,{myO:H,myD:H,cpuO:A,cpuD:A});setMode("game");kickoffGame();let i=0;
  while(G.phase!="over"&&i++<1500){
   if(G.phase=="pre"){
    if(G.kickingOff){if(G.poss=="h")koSetup.kick="tief";kickoff()}else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);
    else{if(G.poss=="h"){if(G.dn==4&&!G.two&&yd(G.n-G.fd)>1.5){if(G.n>16&&!(G.quarter==4&&lead("h")<0)){startPunt();continue}if(G.n<=16){startKick();continue}}
      const form=playById(G.pid).form;let pl=cpuPlay();if(!G.huddle){const l=PLAYS.filter(q=>q.form==form);pl=l[rnd()*l.length|0]}choose(pl.id);lineUp()}
     else{const c=coachDefense()[0];if(c)pickDefense({front:c[0],cover:c[1],pressure:c[2]})}snap()}
    ablaufen(l=>l[0])}
   else{knoepfe();const l=[...document.querySelectorAll('#ctl .btn')];document.getElementById("ctl").innerHTML="";if(!l.length)break;l[0].click()}}
  if(G.phase!="over"){s.ab++;continue}
  const d=(t?-1:1)*(G.pts.h-G.pts.a);s.n++;s.diff+=d;s.quad+=d*d;s.sieg+=d>0?1:d?0:.5}
 return s}
(async()=>{const b=await chromium.launch(),err=[],jobs=GRUPPEN.flatMap((gruppe,k)=>Array.from({length:Math.ceil(N/10)},(_,i)=>({gruppe,grad:GRAD,seed:k*1000+i+1,anzahl:10}))),erg={};
 const zeile=g=>{const e=erg[g],q=e.sieg/e.n,m=e.diff/e.n;return`${g.padEnd(22)} gewinnt ${(q*100).toFixed(0).padStart(3)} % ±${(196*Math.sqrt(q*(1-q)/e.n)).toFixed(0)}   Punkte ${m>=0?"+":""}${m.toFixed(1)} ±${(1.96*Math.sqrt((e.quad/e.n-m*m)/e.n)).toFixed(1)}   n=${e.n}${e.ab?" abgebrochen "+e.ab:""}`};
 const offen=Object.fromEntries(GRUPPEN.map(g=>[g,Math.ceil(N/10)]));
 await Promise.all(Array.from({length:os.cpus().length},async()=>{let j;while(j=jobs.shift()){const p=await b.newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.resolve(__dirname,'../../index.html'));await p.evaluate(inDerSeite);if(VOR)await p.evaluate(VOR);
  const s=await p.evaluate(block,j).catch(e=>(err.push(e.message.slice(0,300)),null));await p.close();const e=erg[j.gruppe]||={};for(const k in s||{})e[k]=(e[k]||0)+s[k];if(!--offen[j.gruppe]&&e.n)console.log(zeile(j.gruppe))}}));
 console.log("fertig",JSON.stringify(err.slice(0,3)));await b.close()})();
