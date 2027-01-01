// Diving Tackle und Laufblock-Skills. Aufruf: node tests/paket2.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const r=await p.evaluate(()=>{still();startwert(22);computerSpielt();const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)},z={hecht:0,getroffen:0,second:0,zuege:0};
 soll(["hecht","drive","pull","second","flach"].every(k=>SKILL[k]&&SYM[k]),"Skills und Zeichen");
 const tk=window.tackle;window.tackle=(d,c,m,s,h)=>{const e=tk(d,c,m,s,h);if(h){z.hecht++;if(c.down)z.getroffen++;soll(c.down||d.down,"Verteidiger bleibt nach Fehlschlag stehen")}return e};
 const w=window.weiterZumLinebacker;window.weiterZumLinebacker=(o,d)=>{const e=w(o,d);if(e)z.second++;return e};
 for(let i=0;i<30;i++)for(const pl of PLAYS){newGame();setup();choose(pl.id);lineUp();snap();z.zuege++;soll(ablaufen(),"hängt")}
 soll(z.getroffen>0&&z.getroffen<z.hecht,"Hechten trifft nie oder immer");soll(z.second>0,"Second Level kommt nie vor");
 return{fehler:[...new Set(fehler)],...z}});
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
