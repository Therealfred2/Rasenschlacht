// Messung: Punt und Kickoff Returns. Aufruf: node tests/messung/returns.js '{"heute":"","Variante":"Code"}' [Kicks je Block]
const{verteilt}=require('../kern');
function block({seed,art,code,n}){eval(code);still();computerSpielt();window.draw=()=>{};startwert(seed);const z={n:0,y:0,r20:0,r40:0,td:0,fc:0,alle:0,fum:0,start:0};
 for(let i=0;i<n;i++){z.alle++;if(art=="punt"){setMode("st");stSetup.role=i%2?"punt":"return";stSetup.spot=29;newPunt();snapPunt(false)}else{setMode("ko");koSetup.role=i%2?"punt":"return";koSetup.kick="kurz";newKo();kickoff()}
  ablaufen();if(!G.flipped||!G.carrier){z.fc++;continue}const y=G.ausgang.td?yd(G.returnStart-ENDZONE):yd(G.returnStart-G.carrier.y);z.n++;z.y+=y;if(y>=20)z.r20++;if(y>=40)z.r40++;if(G.ausgang.td)z.td++;if(G.ausgang.fumble)z.fum++}
 return z}
(async()=>{const V=JSON.parse(process.argv[2]),J=[],E={};for(const k in V)for(const art of["punt","kick"])for(let i=0;i<8;i++)J.push({k,art,code:V[k],seed:i+1,n:+process.argv[3]||150});
 const{err}=await verteilt(J,block,{fertig(s,j){const e=E[j.k+" "+j.art]||={};for(const q in s)e[q]=(e[q]||0)+s[q]}});
 for(const k in E){const e=E[k],p=q=>(100*e[q]/e.n).toFixed(1);console.log(k.padEnd(20),"Return Ø",(e.y/e.n).toFixed(1),"20+",p("r20"),"40+",p("r40"),"TD",p("td"),"n",e.n,"von",e.alle)}console.log(JSON.stringify(err.slice(0,2)))})()
