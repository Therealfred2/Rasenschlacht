// Messung: Wirkung der Special-Teams-Skills. Aufruf: node tests/messung/special.js [. [Versuche]]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(N=>{still();computerSpielt();const out=[];
 const alle=[...Object.values(OFFP),...Object.values(DEFP)],orig=alle.map(q=>q.skills),ST=["ice","coffin","retace","gunner","blockart"];
 const setze=(welche,stufe)=>alle.forEach((q,i)=>{const s={...(orig[i]||{})};for(const k of ST){if(!s[k])continue;if(!welche.includes(k))delete s[k];else s[k]=stufe}q.skills=s});
 const log=()=>document.getElementById("msg").textContent;
 const punt=()=>{const x={n:0,netto:0,in20:0,in5:0,tb:0,blk:0,ret:0,retY:0,td:0};
  for(const kick of["weit","hoch","aus"])for(const spot of[32,26,20,16])for(let i=0;i<N;i++){startwert(kick.length*100000+spot*1000+i);newGame();G.mode="st";Object.assign(stSetup,{role:"punt",kick,spot,punter:"P1"});startSpecial();snapPunt(false);ablaufen(l=>l[0]);const s=G.st,v=k=>Object.values(s).reduce((a,q)=>a+(q[k]||0),0);
   x.n++;x.netto+=v("Netto Yards");x.in20+=v("Inside 20");x.tb+=v("Touchbacks");x.blk+=v("Geblockt");if(v("Returns")){x.ret++;x.retY+=v("Return Yards")}if(G.puntResult?.td)x.td++;if(!G.puntResult?.behalten&&!v("Geblockt")&&G.puntResult&&40-G.puntResult.n<=2&&!v("Touchbacks"))x.in5++}
  const pc=a=>(a/x.n*100).toFixed(1);return`Punt n=${x.n} netto ${(x.netto/x.n).toFixed(2)} in20 ${pc(x.in20)} in5 ${pc(x.in5)} TB ${pc(x.tb)} geblockt ${pc(x.blk)} Returns ${pc(x.ret)} à ${(x.retY/x.ret).toFixed(2)} TD ${pc(x.td)}`};
 const ko=()=>{let n=0,r=0,y=0,td=0;for(let i=0;i<N*8;i++){startwert(7000000+i);newGame();G.mode="ko";Object.assign(koSetup,{role:"punt",kick:i%2?"tief":"kurz",kicker:"K1"});startKo();kickoff();ablaufen(l=>l[0]);const v=k=>Object.values(G.st).reduce((a,q)=>a+(q[k]||0),0);n++;if(v("KO Returns")){r++;y+=v("KO Return Yards")}if(G.puntResult?.td)td++}return`Kickoff n=${n} Returns ${(r/n*100).toFixed(1)} à ${(y/r).toFixed(2)} TD ${(td/n*100).toFixed(2)}`};
 const fg=()=>{const o=[];for(const d of[false,true]){let n=0,gut=0,blk=0;for(const dist of[8.4,11.2,14])for(let i=0;i<N*4;i++){startwert(9000000+i+dist*10000|0);newGame();G.mode="fg";Object.assign(fgSetup,{role:"kick",n:dist,kicker:"K1",hash:0});startFg();G.druck=d;snapFg(false);ablaufen(l=>l[0]);n++;if(G.fg?.gut)gut++;if(G.fg?.geblockt)blk++}o.push(`${d?"unter Druck":"ohne Druck"} gut ${(gut/n*100).toFixed(1)} geblockt ${(blk/n*100).toFixed(1)}`)}return"FG "+o.join(" | ")};
 for(const stufe of[1,3]){for(const[name,w]of[["ohne",[]],["coffin",["coffin"]],["gunner",["gunner"]],["retace",["retace"]],["blockart",["blockart"]],["ice",["ice"]],["alle",ST]]){if(stufe==3&&name=="ohne")continue;setze(w,stufe);
   const teile=[];if(name!="ice")teile.push(punt());if(["ohne","gunner","retace","alle"].includes(name))teile.push(ko());if(["ohne","ice","blockart","alle"].includes(name))teile.push(fg());out.push(`Stufe ${stufe} ${name}: ${teile.join(" || ")}`)}}
 return out.join("\n")},+process.argv[3]||300),JSON.stringify(err.slice(0,3)));await b.close()})();
