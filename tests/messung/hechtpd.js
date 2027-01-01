// Messung: Diving PD an und aus. Completion nach Weite, Sprünge je Passversuch, Wirkung, Yards nach dem Fang.
// Aufruf: node tests/messung/hechtpd.js [. [Versuche je Spielzug] [cpuAb]]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(([N,cpuAb])=>{still();computerSpielt();if(cpuAb)B.hechtpd.cpuAb=cpuAb;const an=B.hechtpd.cpuAb,out=[];let c;
 const th=window.throwTo;window.throwTo=function(q,k){c.weite=wurfweite(q);return th(q,k)};
 const ar=window.arrive;window.arrive=function(){const h=team(1).find(d=>d.hechtPD),vor=h&&(G.st[h.key]?.Abgewehrt||0);if(h){c.sprung=true;c.chance=h.hechtPD}ar.apply(this,arguments);
  if(h&&(G.st[h.key]?.Abgewehrt||0)>vor)c.weg=true;else if(h&&G.carrier)c.vorbei=true};
 const gf=window.gefangen;window.gefangen=function(q){c.fang=q.y;return gf.apply(this,arguments)};
 for(const mit of[false,true]){B.hechtpd.cpuAb=mit?an:2;
  const neu=()=>({wurf:0,komp:0,yds:0}),g={alle:neu(),"kurz (<10)":neu(),"mittel (10-20)":neu(),"tief (20+)":neu()},s={sprung:0,weg:0,vorbei:0,chance:0,yacVorbei:0,yac:0,nYac:0,int:0,td:0};
  PLAYS.filter(pl=>pl.type=="pass").forEach(pl=>{const h=[...pl.id].reduce((a,x)=>a*31+x.charCodeAt(0)|0,7)>>>0;for(let i=0;i<N;i++){startwert(h%100000+i);newGame();setup();choose(pl.id);lineUp();snap();c={};
    if(!ablaufen(x=>x[0])||c.weite==null)continue;const komp=G.pl.some(q=>G.st[q.key]?.["Pässe komplett"]);
    for(const k of["alle",c.weite<10?"kurz (<10)":c.weite<20?"mittel (10-20)":"tief (20+)"]){g[k].wurf++;if(komp){g[k].komp++;g[k].yds+=G.gain||0}else g[k].yds+=0}
    if(G.ausgang.interception)s.int++;if(G.ausgang.td)s.td++;
    if(c.sprung){s.sprung++;s.chance+=c.chance}if(c.weg)s.weg++;
    if(c.fang!=null&&komp){const yac=(c.fang-ENDZONE-(G.ausgang.td?0:G.n))*2.5;if(c.vorbei){s.vorbei++;s.yacVorbei+=yac}else{s.nYac++;s.yac+=yac}}}});
  const pc=(a,b)=>b?(a/b*100).toFixed(2)+"%":"-";
  out.push(`${mit?"mit":"ohne"} Diving PD: ${Object.entries(g).map(([k,v])=>`${k} ${pc(v.komp,v.wurf)} (n=${v.wurf})`).join(", ")} | Yds/Wurf ${(g.alle.yds/g.alle.wurf).toFixed(2)} INT ${pc(s.int,g.alle.wurf)}`,
   `   Sprünge je Wurf ${pc(s.sprung,g.alle.wurf)}, mittlere Chance ${s.sprung?(s.chance/s.sprung*100).toFixed(0):"-"}%, abgewehrt je Sprung ${pc(s.weg,s.sprung)}, vorbei und Fang ${s.vorbei} | YAC ${(s.yac/s.nYac).toFixed(2)} sonst, ${s.vorbei?(s.yacVorbei/s.vorbei).toFixed(2):"-"} nach Fehlsprung`)}
 return out.join("\n")},[+process.argv[3]||100,+process.argv[4]||0]),JSON.stringify(err.slice(0,3)));await b.close()})();
