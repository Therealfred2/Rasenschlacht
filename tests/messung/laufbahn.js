// Messung: Werte und Skills je Besoldungsgrad, und wie Teams verschiedener Grade gegeneinander abschneiden.
// Aufruf: node tests/messung/laufbahn.js [Spiele je Paarung] [Paarungen wie k1:k5,liga:k10] [Code, der vorher in der Seite läuft]
// Jede Paarung spielt zur Hälfte mit vertauschten Seiten, beide wählen ihre Spielzüge wie der Computer; je 10 Spiele ein neuer Kader.
const {chromium,path,inDerSeite}=require('../helfer'),os=require('os');
const N=+process.argv[2]||200,PAARE=(process.argv[3]||"k1:k1,k1:k3,k1:k5,k5:k10,k1:k10,k1:liga,liga:liga,alt:liga").split(",").map(x=>x.split(":")),VOR=process.argv[4]||"";
function block({a,b,seed,anzahl}){
 still();computerSpielt();startwert(seed);window.draw=()=>{};
 const bau=(key,art)=>{if(art=="alt")return;teamErzeugen(key,key,art=="liga"?ligaGrade():+art.slice(1))};
 bau("x",a);bau("y",b);const s={sieg:0,remis:0,px:0,py:0,n:0,ab:0,yx:0,yy:0};
 for(let g=0;g<anzahl;g++){const t=g%2,X=a=="alt"?["falken","liga"]:["x","x"],Y=b=="alt"?["falken","liga"]:["y","y"],[H,A]=t?[Y,X]:[X,Y];
  Object.assign(spielSetup,{myO:H[0],myD:H[1],cpuO:A[0],cpuD:A[1]});setMode("game");kickoffGame();let i=0;
  while(G.phase!="over"&&i++<1500){
   if(G.phase=="pre"){
    if(G.kickingOff){if(G.poss=="h")koSetup.kick="tief";kickoff()}else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);
    else{if(G.poss=="h"){if(G.dn==4&&!G.two&&yd(G.n-G.fd)>1.5){if(G.n>16&&!(G.quarter==4&&lead("h")<0)){startPunt();continue}if(G.n<=16){startKick();continue}}
      const form=playById(G.pid).form;let pl=cpuPlay();if(!G.huddle){const l=PLAYS.filter(q=>q.form==form);pl=l[rnd()*l.length|0]}choose(pl.id);lineUp()}
     else{const c=coachDefense()[0];if(c)pickDefense({front:c[0],cover:c[1],pressure:c[2]})}snap()}
    ablaufen(l=>l[0])}
   else{knoepfe();const l=[...document.querySelectorAll('#ctl .btn')];document.getElementById("ctl").innerHTML="";if(!l.length)break;l[0].click()}}
  if(G.phase!="over"){s.ab++;continue}
  const[px,py]=t?[G.pts.a,G.pts.h]:[G.pts.h,G.pts.a];s.n++;s.px+=px;s.py+=py;if(px>py)s.sieg++;else if(px==py)s.remis++}
 return s}
(async()=>{const b=await chromium.launch(),err=[];const neu=async()=>{const p=await b.newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.resolve(__dirname,'../../index.html'));await p.evaluate(inDerSeite);if(VOR)await p.evaluate(VOR);return p};
 const p0=await neu();console.log(await p0.evaluate(()=>{startwert(1);const z=[];for(const g of[1,3,5,7,10]){let out=`K ${g}`.padEnd(6);for(const pos in GRUND){if(pos=="K"||pos=="P")continue;let w=0,m=0,sk=0,n=300;for(let i=0;i<n;i++){const s=spielerAufGrad(pos,g),v=Object.entries(s.a).filter(([k])=>!(pos=="DL"&&k=="cov")).map(x=>x[1]);w+=v.reduce((a,b)=>a+b)/v.length;m+=Math.max(...v);sk+=Object.values(s.skills).reduce((a,b)=>a+b,0)}out+=`${pos} ${(w/n).toFixed(1)}/${(m/n).toFixed(1)}  `;if(pos=="S")out+=`Skill-Stufen ${(sk/n).toFixed(1)}`}z.push(out)}return"Schnitt/bester Wert je Position\n"+z.join("\n")}));await p0.close();
 const jobs=PAARE.flatMap(([a,c],k)=>Array.from({length:Math.ceil(N/10)},(_,i)=>({a,b:c,seed:k*1000+i+1,anzahl:10}))),erg={};
 await Promise.all(Array.from({length:os.cpus().length},async()=>{let j;while(j=jobs.shift()){const p=await neu(),s=await p.evaluate(block,j).catch(e=>(err.push(e.message.slice(0,300)),null));await p.close();if(!s)continue;const e=erg[j.a+":"+j.b]||={};for(const k in s)e[k]=(e[k]||0)+s[k]}}));
 for(const[a,c]of PAARE){const e=erg[a+":"+c];if(!e)continue;const q=(e.sieg+e.remis/2)/e.n;console.log(`${a.padEnd(5)} gegen ${c.padEnd(5)} gewinnt ${(q*100).toFixed(0)} % ±${(196*Math.sqrt(q*(1-q)/e.n)).toFixed(0)}   Punkte ${(e.px/e.n).toFixed(1)} : ${(e.py/e.n).toFixed(1)}   n=${e.n}${e.ab?`, abgebrochen ${e.ab}`:""}`)}
 console.log(JSON.stringify(err.slice(0,3)));await b.close()})();
