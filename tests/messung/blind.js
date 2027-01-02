// Messung: Sacks und Fumbles beim Pass, getrennt nach der Seite, von der der Rusher kommt; dazu schwacher und starker Left Tackle.
// Aufruf: node tests/messung/blind.js [. [Versuche je Spielzug]]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(N=>{still();computerSpielt();const out=[];let c,lt;
 const zb=window.zuBoden;window.zuBoden=function(d,q){const hinten=q==G.pl[0]&&q.y>G.los&&!G.carrier;
  if(hinten){c.seite=d.x<q.x?"links":"rechts";c.blind=typeof blindTreffer!="undefined"&&blindTreffer(d,q)}return zb.apply(this,arguments)};
 const fu=window.fumble;window.fumble=function(q){if(c.seite&&q==G.pl[0])c.fumble=true;return fu.apply(this,arguments)};
 for(const[name,pbk,pas]of[["normal"],["LT schwach (Pass Block -2)",-2],["LT stark (Pass Block +2)",2],["QB unaufmerksam (Pass Awareness -3)",0,-3],["QB aufmerksam (Pass Awareness +3)",0,3]]){
  const g={n:0,links:0,rechts:0,fl:0,fr:0,blind:0,ltSack:0,komp:0,yds:0};
  PLAYS.filter(pl=>pl.type=="pass").forEach(pl=>{const h=[...pl.id].reduce((a,x)=>a*31+x.charCodeAt(0)|0,7)>>>0;for(let i=0;i<N;i++){startwert(h%100000+i);newGame();setup();choose(pl.id);lineUp();snap();c={};
    lt=team(0).find(q=>q.tag=="LT");if(pbk&&lt)lt.a.pbk+=pbk;if(pas)G.pl[0].a.pas+=pas;
    if(!ablaufen(x=>x[0]))continue;g.n++;g.yds+=G.gain||0;if(G.pl.some(q=>G.st[q.key]?.["Pässe komplett"]))g.komp++;
    if(c.seite){g[c.seite]++;if(c.fumble)g[c.seite=="links"?"fl":"fr"]++;if(c.blind)g.blind++}
    if(lt&&G.st[lt.key]?.["Sacks zugelassen"])g.ltSack++}});
  const pc=(a,b=g.n)=>b?(a/b*100).toFixed(2)+"%":"-";
  out.push(`${name}: n=${g.n} | Sack von links ${pc(g.links)}, von rechts ${pc(g.rechts)} | Fumble je Sack links ${pc(g.fl,g.links)}, rechts ${pc(g.fr,g.rechts)} | davon Blindside ${pc(g.blind,g.links+g.rechts)} | dem LT angekreidet ${pc(g.ltSack)} | komplett ${pc(g.komp)}, Yds ${(g.yds/g.n).toFixed(2)}`)}
 return out.join("\n")},+process.argv[3]||150),JSON.stringify(err.slice(0,3)));await b.close()})();
