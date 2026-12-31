// Misst Fumble-Rückläufe: Gedränge, Weite, Touchdowns. Der Ball geht dafür absichtlich verloren. Aufruf: node tests/ruecklauf.js [Durchgänge]
const {seite}=require('./helfer');
(async()=>{const N=+process.argv[2]||4,{b,p,err}=await seite();
const r=await p.evaluate(N=>{still();startwert(77);computerSpielt();const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)};
 const z={ticks:0,eng:0,sehrEng:0,nah:0,abstand:0},phase={"Tick 0-5":[0,0,0,0],"Tick 6-15":[0,0,0,0],"ab Tick 16":[0,0,0,0]},weiten=[],dauer=[];let td=0,aus=0,fumbles=0;
 for(let n=0;n<N;n++)for(const pl of PLAYS){newGame();setup();choose(pl.id);if(pl.gaps)G.dirs[pl.id]=n%pl.gaps.length;lineUp();snap();
  const wann=10+(rnd()*25|0);let war=null,start=null,t0=0,t=-1;
  soll(ablaufen(undefined,()=>{const c=G.carrier;
   if(!war&&c&&c.side==0&&G.t>=wann&&!G.lose&&!G.air&&G.phase=="live"){war=c;fumbles++;umwerfen(c,"tackle");fumble(c,"Test.")}
   if(!G.zurueck||G.t==t)return;t=G.t;if(start==null){start=G.zurueck.start;t0=G.t}
   const l=G.pl.filter(q=>!q.down);let m=9;z.ticks++;const f=phase[G.t-t0<6?"Tick 0-5":G.t-t0<16?"Tick 6-15":"ab Tick 16"];f[0]++;
   for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const d=dist(l[i],l[j]);if(d<.8){z.eng++;f[l[i].side!=l[j].side?3:l[i].side==c.side?1:2]++}if(d<.5)z.sehrEng++;if(d<m)m=d}
   z.abstand+=m;z.nah+=l.filter(q=>q!=c&&dist(q,c)<2).length}),"hängt");
  if(start==null)continue;soll(!G.zurueck,"Rücklauf endet nicht");
  const text=$("msg").textContent;weiten.push(Math.max(0,yd((G.turnSpot??start)-start+ENDZONE)));dauer.push(t-t0);
  if(/Touchdown für die Defense/.test(text))td++;if(/geht ins Aus/.test(text))aus++}
 const n=weiten.length,m=l=>+(l.reduce((a,b)=>a+b,0)/l.length).toFixed(2),f=v=>+(v/z.ticks).toFixed(2),s=[...weiten].sort((a,b)=>a-b),q=x=>s[x*(n-1)|0];
 soll(n>0,"kein Rücklauf");const spaet=phase["ab Tick 16"];soll((spaet[1]+spaet[2]+spaet[3])/spaet[0]<5,"lange Rückläufe laufen wieder im Knäuel");
 return{fehler:[...new Set(fehler)].slice(0,6),fumbles,ruecklaeufe:n,ticks:z.ticks,"Paare<0,8":f(z.eng),"Paare<0,5":f(z.sehrEng),"näher als 2 am Träger":f(z.nah),"kleinster Abstand":f(z.abstand),
  phasen:Object.fromEntries(Object.entries(phase).map(([k,[n,a,b,c]])=>[k,`${((a+b+c)/n).toFixed(2)} (Mitspieler ${(a/n).toFixed(2)}, Verfolger ${(b/n).toFixed(2)}, gemischt ${(c/n).toFixed(2)})`])),"Weite Schnitt":m(weiten),"Weite Median":q(.5),"Weite 90%":q(.9),"Dauer":m(dauer),"TD %":+(td/n*100).toFixed(1),"ins Aus %":+(aus/n*100).toFixed(1)}},N);
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
