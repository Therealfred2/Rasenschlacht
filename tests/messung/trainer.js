// Messung: Trainer gegeneinander mit gleichen Spielern (Falken gegen Liga), ganze Spiele. "neutral" ist der Coach ohne Profil.
// Echte Teams gegeneinander: liga_falken:liga_rammer
// Aufruf: node tests/messung/trainer.js [Spiele je Paarung] [Paarungen wie rammer:neutral,rammer:falken] [Code vorher]
const {verteilt}=require('../kern');
const N=+process.argv[2]||200,P=(process.argv[3]||"rammer:neutral,falken:neutral,rammer:falken").split(","),VOR=process.argv[4]||"";
function block({paar,seed,anzahl}){
 still();computerSpielt();startwert(seed);window.draw=()=>{};const huddle=B.uhr.huddle;const[x,y]=paar.split(":").map(k=>k=="neutral"?null:k);
 const s={sieg:0,n:0,ab:0,px:0,py:0,play:0,lauf:0,k:0,m:0,t:0,yd:0,yl:0,yp:0,blitz:0,bluff:0,def:0,vier:0,dlauf:0,d3:0,d3l:0};
 for(let g=0;g<anzahl;g++){const t=g%2;Object.assign(spielSetup,{myO:"falken",myD:"liga",cpuO:"falken",cpuD:"liga",trainer:t?{h:y,a:x}:{h:x,a:y}});
  // echte Teams der Liga bringen Kader, Playbook und Trainer selbst mit
  if(x?.startsWith("liga_")){const[H,A]=t?[y,x]:[x,y];Object.assign(spielSetup,{myO:H,myD:H,cpuO:A,cpuD:A,trainer:{h:null,a:null}})}const X=t?"a":"h";
  setMode("game");kickoffGame();let i=0;
  while(G.phase!="over"&&i++<1500){
   if(G.phase=="pre"){let pl=null;
    if(G.kickingOff)kickoff();else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);
    else{if(G.poss=="h"){if(G.dn==4&&!G.two){const T=trainerVon("off"),w=yd(G.n-G.fd);if(!(w<=(T?.mut??1.5)&&G.n<=(T?.mut>2?26:22)||G.quarter==4&&lead("h")<0&&G.clock<120)){if(G.n<=16)startKick();else startPunt();continue}}
      choose(cpuPlay().id);lineUp()}
     else{ // die Defense von h ruft wie der Computer
      const buch=buchVon("def"),front=buch?cpuFront(buch):"43",call=pickCall(),T=trainerVon("def"),q=T?trainerSpec(T,call):CALL_SPEC[call];const bl=T?trainerBluff(T,call):rnd()<B.bluff.chance?call=="blitz"?"hidden":rnd()<B.bluff.anteilShowBlitz?"show":"shell":null;G.dbluff=null;pickDefense({front,cover:q.cover=="man"?"c1":q.cover,pressure:q.pressure||"none"});if(bl&&bluffOk(bl,G.dsel))pickBluff(bl)}
     pl=playById(G.pid);const w=yd(G.n-G.fd);
     if(G.poss==X){s.play++;s[{Lauf:"lauf","Kurzer Pass":"k","Mittlerer Pass":"m","Tiefer Pass":"t"}[pl.cat]]++;if(G.dn==4)s.vier++;if(G.dn==3&&w>=8){s.d3++;if(pl.cat=="Lauf")s.d3l++}}
     else{s.def++;if(blitzing(G.spec))s.blitz++;if(G.bluff)s.bluff++}
     const eigen=G.poss==X;snap();ablaufen(l=>l[0]);if(eigen){const y=G.gain||0;s.yd+=y;if(pl.cat=="Lauf")s.yl+=y;else s.yp+=y}continue}
    ablaufen(l=>l[0])}
   else{B.uhr.huddle=G.poss=="h"?(B.uhr.huddle=huddle,huddleZeit()):huddle;const w=weiter();B.uhr.huddle=huddle;if(!w)break}}
  if(G.phase!="over"){s.ab++;continue}
  s.n++;const d=(t?-1:1)*(G.pts.h-G.pts.a);s.px+=t?G.pts.a:G.pts.h;s.py+=t?G.pts.h:G.pts.a;s.sieg+=d>0?1:d?0:.5}
 return s}
(async()=>{const jobs=P.flatMap((paar,k)=>Array.from({length:Math.ceil(N/10)},(_,i)=>({paar,seed:k*1000+i+1,anzahl:10}))),erg={};
 const{err}=await verteilt(jobs,block,{vor:VOR,fertig(s,j){const e=erg[j.paar]||={};for(const k in s)e[k]=(e[k]||0)+s[k]}});
 for(const k of P){const e=erg[k];if(!e?.n){console.log(k,"nichts");continue}const q=e.sieg/e.n,pc=(a,b)=>Math.round(100*a/b)+" %",sp=e.play;
  console.log(`${k.padEnd(18)} gewinnt ${pc(e.sieg,e.n)} ±${(196*Math.sqrt(q*(1-q)/e.n)).toFixed(0)}  ${(e.px/e.n).toFixed(1)} : ${(e.py/e.n).toFixed(1)}  n=${e.n} ab ${e.ab} | Lauf ${pc(e.lauf,sp)} kurz ${pc(e.k,sp)} mittel ${pc(e.m,sp)} tief ${pc(e.t,sp)} | je Spielzug ${(e.yd/sp).toFixed(1)}, Lauf ${(e.yl/e.lauf).toFixed(1)}, Pass ${(e.yp/(sp-e.lauf)).toFixed(1)} | 3. und lang Lauf ${pc(e.d3l,e.d3)} | 4. Versuch ${(e.vier/e.n).toFixed(1)} je Spiel | Blitz ${pc(e.blitz,e.def)} Täuschung ${pc(e.bluff,e.def)} | ${(e.play/e.n).toFixed(0)}:${(e.def/e.n).toFixed(0)} Spielzüge`)}
 console.log(JSON.stringify(err.slice(0,3)));})();
