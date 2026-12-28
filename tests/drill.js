// Spielt viele Two-Minute Drills mit zufälligen Entscheidungen. Aufruf: node tests/drill.js [Anzahl]
const {chromium}=require('playwright'),path=require('path');
(async()=>{const N=+process.argv[2]||200,b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const out=await p.evaluate(N=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};
 startwert(3);let seed=3;Math.random=()=>{seed=(seed*48271)%2147483647;return seed/2147483647};
 const res={},pick=l=>l[Math.random()*l.length|0];let hang=0;
 for(const aim of["aus","normal","innen"]){const r=res[aim]={drills:N,spielzuege:0,mitBall:0,aus:0,yards:0,gewonnen:0,ausgleich:0};
  for(let i=0;i<N;i++){setMode("drill");let steps=0;
   while(G.phase!="over"&&steps++<200){
    if(G.phase=="pre"){G.aim=aim;const form=playById(G.pid).form;choose(pick(PLAYS.filter(q=>(G.huddle||q.form==form))).id);
     if(G.n<=18&&(G.dn==4||G.clock<10))kick();else{lineUp();snap();let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else tick()}
      if(t>=900)hang++;r.spielzuege++;r.yards+=G.gain||0;if(G.carrier){r.mitBall++;if(/ins Aus/.test($("msg").textContent))r.aus++}}}
    else if(G.phase=="post"){if(!G.running)drillNext("huddle");else{const c=pick(["hurry","hurry","huddle","timeout","spike"]);
      if(c=="spike"&&G.dn<4)spike();else drillNext(c=="timeout"&&!G.timeouts||c=="spike"?"hurry":c)}}}
   if(G.phase!="over"||G.clock<0)hang++;if(/Gewonnen/.test(G.result))r.gewonnen++;if(/Ausgleich/.test(G.result))r.ausgleich++}
  r.ausAnteil=(r.aus/r.mitBall*100).toFixed(0)+"%";r.yards=(r.yards/r.spielzuege).toFixed(1);r.spielzuege=(r.spielzuege/N).toFixed(1)}
 return{res,hang}},N);
console.log(JSON.stringify(out),JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||out.hang?1:0)})();
