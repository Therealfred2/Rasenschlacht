// Spielt jede Defense-Karte viele Male mit zufälligen Entscheidungen.
const {chromium}=require('playwright'),path=require('path');
(async()=>{const N=+process.argv[2]||300,b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const r=await p.evaluate(N=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};
 let seed=99;Math.random=()=>{seed=(seed*48271)%2147483647;return seed/2147483647};
 const out=[],asked={};let hang=0;
 for(const card of DPLAYS){setMode("def");let y=0,to=0,sk=0,n=0;
  for(let i=0;i<N;i++){G.n=30;G.fd=26;G.dn=1;setupDefense();G.dpid=card.id;G.dbluff=[null,null,"show","shell","hidden"][i%5];pickCard(card.id);
   const before=G.dstat.turnovers,s=G.dstat.sacks;snap();let k=0;
   while((G.phase=="live"||G.phase=="ask")&&k++<600){if(G.phase=="ask"){const q=document.getElementById("msg").textContent.split(" ")[0];asked[q]=(asked[q]||0)+1;G.options[Math.random()*G.options.length|0][1]()}else tick()}
   if(G.phase!="post")hang++;else{n++;y+=G.gain||0;to+=G.dstat.turnovers-before;sk+=G.dstat.sacks-s}}
  out.push(`${card.name.padEnd(12)} ${(y/n).toFixed(1)} Yards, Sacks ${Math.round(sk/n*100)}%, Turnovers ${Math.round(to/n*100)}%`)}
 return{out,asked,hang}},N);
console.log(r.out.join("\n"));console.log("Fragen",JSON.stringify(r.asked),"Hänger",r.hang,JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||r.hang?1:0)})();
