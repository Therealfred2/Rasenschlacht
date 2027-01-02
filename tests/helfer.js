// Gemeinsames für alle Tests: Seite öffnen und in der Seite Spielzüge ablaufen lassen.
const {chromium}=require('playwright'),path=require('path');

// läuft in der Seite
function inDerSeite(){
 // Uhr anhalten und nicht zeichnen
 // Entscheidungen im Spielzug trifft auch für deine Seite die Computerlogik
 window.computerSpielt=()=>Object.assign(HUMAN_OFF,{pass:CPU_OFF.pass,move:CPU_OFF.move,catchWahl:CPU_OFF.catchWahl,option:CPU_OFF.option});
 window.still=()=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{}};
 // den nr-ten großen Knopf drücken, den es gerade gibt (im Kern ohne Browser ersetzt tests/kern.js das)
 window.weiter=(nr=0)=>{$("ctl").innerHTML="";knoepfe();const k=document.querySelectorAll("#ctl .btn")[nr];if(!k)return false;k.click();return true};
 // Spielzug bis zum Ende rechnen. waehle: Antwort auf Zwischenfragen, je: nach jedem Schritt. false = hängt
 window.ablaufen=(waehle=l=>l[rnd()*l.length|0],je)=>{let t=0;
  while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")waehle(G.options)[1]();else(typeof takt=="function"?takt():tick)();je?.()}
  return G.phase!="live"&&G.phase!="ask"}}

// datei: relativ zum Projektordner oder absolut
async function seite(datei='index.html',opts){
 const b=await chromium.launch(),p=await b.newPage(opts),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'..',datei));await p.evaluate(inDerSeite);
 return{b,p,err}}
module.exports={seite,inDerSeite,chromium,path};
