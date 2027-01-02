// Messung: jeder Druck gegen Läufe und Pässe aus schweren und weiten Formationen, 1. und 10. Aufruf: node tests/messung/druck.js [Spielzüge je Zeile] [Code vorher]
const {seite}=require('../helfer');(async()=>{const{b,p,err}=await seite();if(process.argv[3])await p.evaluate(process.argv[3]);console.log(await p.evaluate(N=>{still();computerSpielt();const out=[];setMode("def");
const GR={schwer:[0,1,2],weit:[7,8,10]};
for(const[pressure,cover]of[["none","c3"],["none","c1"],["lb","c1"],["agap","c1"],["edge","c1"],["cb","c1"],["safety","c1"],["zblitz","c3"]]){const r=[];
 for(const[gr,formen]of Object.entries(GR))for(const art of["run","pass"]){const pool=PLAYS.filter(q=>formen.includes(q.form)&&q.type==art&&q.cat!="Tiefer Pass"&&!q.reverse||formen.includes(q.form)&&art=="run"&&q.type=="toss");startwert(5);let n=0,y=0,neg=0,zehn=0;
  for(let i=0;i<N;i++){G.teamO="falken";G.teamD="liga";G.dn=1;G.n=28;G.fd=24;G.nextOff=0;const alt=cpuPlay;cpuPlay=()=>pool[(i*7)%pool.length];setupDefense();cpuPlay=alt;pickDefense({front:gr=="schwer"?"43":"42",cover,pressure});snap();ablaufen();const g=G.gain||0;n++;y+=g;if(g<0)neg++;if(g>=10)zehn++}
  r.push(`${gr} ${art=="run"?"Lauf":"Pass"} ${(y/n).toFixed(1).padStart(5)} (${Math.round(100*neg/n)}/${Math.round(100*zehn/n)})`)}
 out.push(`${PRESSURES[pressure].name.padEnd(13)} ${COVERS[cover][0].padEnd(8)} ${r.join("   ")}`)}
return"Ø Yards (% Verlust / % 10+)\n"+out.join("\n")},+process.argv[2]||300),JSON.stringify(err.slice(0,3)));await b.close()})();
