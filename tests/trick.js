// Draw und Reverse: kommen die Übergaben an, was bringen sie? Aufruf: node tests/trick.js [Versuche]
const {chromium}=require('playwright'),path=require('path');
(async()=>{const N=+process.argv[2]||200,b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const out=await p.evaluate(N=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};startwert(3);const zeilen=[];let haenger=0;
 for(const k of["zone","toss","draw","reverse"])for(const d of["liga","jaeger"]){const l=PLAYS.filter(q=>q.concept==k);let y=0,neg=0,lang=0,uebergabe=0,fum=0,n=0;
  for(let i=0;i<N;i++){const pl=l[i%l.length];newGame();G.teamD=d;G.dirs[pl.id]=i%pl.gaps.length;setup();choose(pl.id);lineUp();snap();let t=0,wr=false;
   while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")G.options[rnd()*G.options.length|0][1]();else tick();if(G.carrier?.pos=="WR")wr=true}
   if(t>=900||G.pl.some(q=>!isFinite(q.x+q.y)))haenger++;const g=G.gain||0;n++;y+=g;if(g<0)neg++;if(g>=10)lang++;if(wr)uebergabe++;if(/Fumble/.test(document.getElementById("msg").textContent))fum++}
  const pc=v=>Math.round(100*v/n);zeilen.push(`${k.padEnd(8)} gegen ${d.padEnd(7)} Ø ${(y/n).toFixed(1)} Yards, Verlust ${pc(neg)}%, 10+ ${pc(lang)}%, Fumble ${pc(fum)}%${k=="reverse"?`, Receiver übernimmt ${pc(uebergabe)}%`:""}`)}
 return{zeilen,haenger}},N);
console.log(out.zeilen.join("\n"));console.log("Hänger",out.haenger,JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||out.haenger?1:0)})();
