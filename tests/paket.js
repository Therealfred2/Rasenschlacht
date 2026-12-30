// Positions-Skills: YAC Attack, Pocket Presence, Shed, Wrap Up. Aufruf: node tests/paket.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const r=await p.evaluate(()=>{still();startwert(21);computerSpielt();const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)},z={yac:0,pocket:0};
 soll(["yac","pocket","shed","wrap"].every(k=>SKILL[k]&&SYM[k]),"Skills und Zeichen");
 const gf=window.gefangen;window.gefangen=(...x)=>{gf(...x);if(x[0].antritt)z.yac++};
 const ew=window.entwischt;window.entwischt=(q,d)=>{const e=ew(q,d);if(e)z.pocket++;return e};
 for(let i=0;i<30;i++)for(const pl of PLAYS){newGame();setup();choose(pl.id);lineUp();snap();soll(ablaufen(),"hängt")}
 soll(z.yac>0,"YAC kommt nie vor");soll(z.pocket>0,"Pocket kommt nie vor");
 return{fehler:[...new Set(fehler)],...z}});
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
