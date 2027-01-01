// Messung: QB-Läufe mit und ohne Slide. Der Computer-QB läuft hier bei jeder ersten Passfrage selbst.
// Aufruf: node tests/messung/slide.js [. [Versuche] [weit in Yards]]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(([N,weit])=>{still();if(weit)B.slide.weit=weit;computerSpielt();const out=[],regel=slideLieber;let traeger;const fi=window.finish;window.finish=function(){traeger=G.carrier;return fi.apply(this,arguments)};
 const du=window.duel;window.duel=function(d,c){if(c==G.pl[0]&&c.y<G.los)lief=true;return du.apply(this,arguments)};let lief;
 const td=window.touchdown;window.touchdown=function(){traeger=G.carrier;return td.apply(this,arguments)};
 for(const art of["normal","immer laufen"])for(const mit of[false,true]){
  window.slideLieber=mit?regel:()=>false;const cp=window.cpuPass;
  if(art=="immer laufen")window.cpuPass=()=>{G.carrier=G.pl[0];G.run=true;G.caught=G.t-12;go()};
  const g={n:0,laeufe:0,y:0,ff:0,weg:0,slide:0,first:0};
  PLAYS.filter(pl=>pl.type=="pass").forEach(pl=>{const h=[...pl.id].reduce((a,x)=>a*31+x.charCodeAt(0)|0,7)>>>0;for(let i=0;i<N;i++){startwert(h%100000+i);newGame();setup();choose(pl.id);lineUp();snap();traeger=null;lief=false;if(!ablaufen(x=>x[0]))continue;
    g.n++;if(!lief&&traeger!=G.pl[0]||G.ausgang.sack)continue;g.laeufe++;g.y+=G.gain||0;const a=G.ausgang;if(a.slide)g.slide++;if(a.fumble)g.weg++;if(a.first||a.td)g.first++;g.ff+=team(1).reduce((s,q)=>s+(G.st[q.key]?.FF||0),0)}});
  window.cpuPass=cp;const pc=x=>(x/g.laeufe*100).toFixed(2)+"%";
  out.push(`${art}, ${mit?"mit":"ohne"} Slide: QB-Läufe ${g.laeufe} von ${g.n} | Yds ${(g.y/g.laeufe).toFixed(2)} First/TD ${pc(g.first)} | Slide ${pc(g.slide)} | Fumble ${pc(g.ff)} Ball verloren ${pc(g.weg)}`)}
 return out.join("\n")},[+process.argv[3]||100,+process.argv[4]||0]),JSON.stringify(err.slice(0,3)));await b.close()})();
