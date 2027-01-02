// Prüft, dass jedes Feld in G eingeordnet ist: je Spielzug (js/spielzug.js) oder bleibend (Liste unten).
// Aufruf: node tests/spielzug.js
const {seite}=require('./helfer');
const BLEIBT=`msg mode pl ball phase set sel hover closed pid play routes dirs oform ofilter tipOff noEdges front note
 n dn fd los off nextOff newDrive aim score drive st book runs teamO teamD
 pts to quarter clock running warned warnung muede ruht hand technik huddle plan poss first two try timeouts result
 spiegel cpuSpiegel cpuDefSpiegel dstat dsel dbluff dcall call spec look lookSpec`.split(/\s+/);
(async()=>{const {b,p,err}=await seite();
const fehlt=await p.evaluate(BLEIBT=>{still();startwert(11);
 const felder=new Set(),pick=l=>l[rnd()*l.length|0];
 const spiele=()=>ablaufen(pick);
 const merke=()=>Object.keys(G).forEach(k=>felder.add(k));
 for(let i=0;i<60;i++){
  setMode("off");choose(pick(PLAYS).id);lineUp();snap();spiele();merke();
  setMode("def");snap();spiele();merke();
  setMode("drill");choose(pick(PLAYS).id);lineUp();snap();spiele();merke();
  setMode("st");snapPunt(false);spiele();merke();
  setMode("ko");kickoff();ablaufen(l=>l[0]);merke();
  setMode("fg");snapFg(false);ablaufen(l=>l[0]);merke();
  setMode("game");kickoffGame();startPunt();snapPunt(false);spiele();merke()}
 return[...felder].filter(k=>!(k in SPIELZUG())&&!BLEIBT.includes(k))},BLEIBT);
console.log("Nicht eingeordnet:",JSON.stringify(fehlt),JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||fehlt.length?1:0)})();
