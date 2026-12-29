// Prüft, dass jedes Feld in G eingeordnet ist: je Spielzug (js/spielzug.js) oder bleibend (Liste unten).
// Aufruf: node tests/spielzug.js
const {chromium}=require('playwright'),path=require('path');
const BLEIBT=`mode pl ball phase set sel hover closed pid play routes dirs oform ofilter tipOff noEdges note
 n dn fd los off nextOff newDrive aim score drive st book runs teamO teamD
 pts to quarter clock running huddle plan poss first two try timeouts result
 dstat dsel dbluff dcall call spec look lookSpec`.split(/\s+/);
(async()=>{const b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const fehlt=await p.evaluate(BLEIBT=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};startwert(11);
 const felder=new Set(),pick=l=>l[rnd()*l.length|0];
 const spiele=()=>{let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else if(G.punting||G.mode=="st")(G.flipped||G.play=="fake"?tick:puntTick)();else tick()}};
 const merke=()=>Object.keys(G).forEach(k=>felder.add(k));
 for(let i=0;i<60;i++){
  setMode("off");choose(pick(PLAYS).id);lineUp();snap();spiele();merke();
  setMode("def");snap();spiele();merke();
  setMode("drill");choose(pick(PLAYS).id);lineUp();snap();spiele();merke();
  setMode("st");snapPunt(false);spiele();merke();
  setMode("ko");kickoff();for(let t=0;(G.phase=="live"||G.phase=="ask")&&t<200;t++){if(G.phase=="ask")G.options[0][1]();else(G.flipped?tick:koTick)()}merke();
  setMode("fg");snapFg(false);for(let t=0;G.phase=="live"&&t<100;t++)fgTick();merke();
  setMode("game");kickoffGame();startPunt();snapPunt(false);spiele();merke()}
 return[...felder].filter(k=>!(k in SPIELZUG())&&!BLEIBT.includes(k))},BLEIBT);
console.log("Nicht eingeordnet:",JSON.stringify(fehlt),JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||fehlt.length?1:0)})();
