// Messung: Wie viel Erfahrung bekommt jede Position je Spiel, aus Einsatz und Bonus? Dazu die Rohwerte für die Gewichte.
// Aufruf: node tests/messung/erfahrung.js [Spiele] [Code, der vorher in der Seite läuft]
const {chromium,path,inDerSeite}=require('../helfer'),os=require('os');
const N=+process.argv[2]||80,VOR=process.argv[3]||"";
function block({a,b,seed,anzahl}){
 still();computerSpielt();startwert(seed);window.draw=()=>{};
 const bau=(key,art)=>{if(art=="alt")return;teamErzeugen(key,key,art=="liga"?ligaGrade():+art.slice(1))};
 bau("x",a);bau("y",b);const sp={};const s={sp,sieg:0,remis:0,px:0,py:0,n:0,ab:0,yx:0,yy:0};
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
  for(const seite of["h","a"])for(const def of[0,1]){const ids=Object.keys(PLATZ).filter(x=>istDefense(x)==!!def),max=Math.max(...ids.map(x=>G.st[def+x+"|"+seite]?.["Einsätze"]||0));
   for(const x of ids){const st=G.st[def+x+"|"+seite]||{},n=(st["Einsätze"]||0)/max,pos=PLATZ[x][0],gr=ERSATZ.includes(x)?pos+" Ersatz":pos,e=sp[gr]||={n:0,ep:0,ant:0,bonus:0,st:{}};const ep=erfahrung(pos,st,n);e.n++;e.ep+=ep;e.ant+=n;e.bonus+=ep-5-35*Math.min(1,(pos=="K"||pos=="P"?.7:n)/(ERFAHRUNG.vollPos[pos]||ERFAHRUNG.voll));for(const k in ERFAHRUNG.bonus)if(st[k])e.st[k]=(e.st[k]||0)+st[k]}}
  const[px,py]=t?[G.pts.a,G.pts.h]:[G.pts.h,G.pts.a];s.n++;s.px+=px;s.py+=py;if(px>py)s.sieg++;else if(px==py)s.remis++}
 return s}
(async()=>{const b=await chromium.launch(),err=[],jobs=Array.from({length:Math.ceil(N/8)},(_,i)=>({a:"k"+[1,4,7][i%3],b:"k"+[1,4,7][i%3],seed:i+1,anzahl:8})),sum={};
 await Promise.all(Array.from({length:os.cpus().length},async()=>{let j;while(j=jobs.shift()){const p=await b.newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.resolve(__dirname,'../../index.html'));await p.evaluate(inDerSeite);if(VOR)await p.evaluate(VOR);
  const s=await p.evaluate(block,j).catch(e=>(err.push(e.message.slice(0,300)),null));await p.close();if(s)for(const[g,e]of Object.entries(s.sp)){const z=sum[g]||={n:0,ep:0,ant:0,bonus:0,st:{}};for(const k of["n","ep","ant","bonus"])z[k]+=e[k];for(const k in e.st)z.st[k]=(z.st[k]||0)+e.st[k]}}}));
 for(const[g,z]of Object.entries(sum))console.log(`${g.padEnd(10)} EP ${(z.ep/z.n).toFixed(1).padStart(5)}  Einsatz ${(z.ant/z.n*100).toFixed(0).padStart(3)} %  Bonus ${(z.bonus/z.n).toFixed(1).padStart(5)}   ${Object.entries(z.st).map(([k,v])=>k+" "+(v/z.n).toFixed(2)).join(", ")}`);
 console.log(JSON.stringify(err.slice(0,3)));await b.close()})();
