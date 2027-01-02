// Der Spielkern ohne Browser: lädt die Spiellogik aus js/ in Node. Für Messungen: gleich schnell wie eine Seite, aber ohne Playwright.
// kern() hat dieselbe Form wie seite() in helfer.js: const{b,p,err}=await kern(); p.evaluate(fn,wert); b.close()
// verteilt(jobs,fn,{vor,fertig}) rechnet fn(job) auf allen Prozessorkernen. vor: Code, der vorher im Spiel läuft.
const vm=require('vm'),fs=require('fs'),path=require('path'),os=require('os'),{Worker,isMainThread,parentPort,workerData}=require('worker_threads');
const wurzel=path.resolve(__dirname,'..');
// nur Anzeige; alles andere in index.html gehört zum Kern und darf beim Laden keine Seite brauchen
const ANZEIGE=["farben","statistik","profil","abzeichen","menue","auswahl","anzeige"];
const dateien=(ordner=wurzel)=>[...fs.readFileSync(path.join(ordner,'index.html'),'utf8').matchAll(/<script src="js\/([^"]+)\.js"/g)].map(m=>m[1]).filter(f=>!ANZEIGE.includes(f));
// Ersatz für die Bedienung: Knöpfe werden nur gesammelt
const ERSATZ=`globalThis.window=globalThis;let KNOEPFE=[];
function btn(text,fn){KNOEPFE.push([text,fn])}
function chips(){}function klappe(){}function vereinswahl(){}function hinweis(){}function teamwahl(){}function entscheidungen(){}function preSnapControls(){}function defenseControls(){}function leisteNachUnten(){}function menueZu(){}function menueAuf(){}`;
// läuft im Kern und (aus helfer.js) in der Seite: den nr-ten Knopf drücken, den es gerade gibt; false = keiner da
const WEITER=`window.weiter=(nr=0)=>{KNOEPFE=[];knoepfe();const k=KNOEPFE[nr];if(!k)return false;k[1]();return true}`;
function laden(ordner=wurzel){
 const{inDerSeite}=require('./helfer'),c=vm.createContext(vm.constants?.DONT_CONTEXTIFY??{}); // ohne abgefangene Zugriffe, sonst dreimal so langsam
 c.console=console;
 for(const f of dateien(ordner))vm.runInContext(fs.readFileSync(path.join(ordner,'js',f+'.js'),'utf8'),c,{filename:f+'.js'});
 vm.runInContext(ERSATZ,c);vm.runInContext(`(${inDerSeite})()`,c);vm.runInContext(WEITER+';newGame()',c);
 const kopie=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
 return(fn,wert)=>kopie(vm.runInContext(typeof fn=="function"?`(${fn})(${JSON.stringify(wert)??""})`:fn,c))}
async function kern(ordner){const rechne=laden(ordner);return{b:{close(){}},p:{evaluate:async(fn,wert)=>rechne(fn,wert)},err:[]}}
// für Messskripte: ohne Angabe der Kern in Node, mit einer gebauten Seite (zum Vergleich alter Stände) der Browser
const spiel=datei=>!datei||['.','index.html'].includes(datei)?kern():require('./helfer').seite(datei);
async function verteilt(jobs,fn,{vor="",fertig=()=>{}}={}){
 const offen=jobs.map((job,i)=>({job,i})),erg=Array(jobs.length),err=[];
 await Promise.all(Array.from({length:Math.min(os.cpus().length,jobs.length)},()=>new Promise(ende=>{
  const w=new Worker(__filename,{workerData:{fn:String(fn),vor}}),naechster=()=>{const o=offen.shift();if(o)w.postMessage(o);else{w.terminate();ende()}};
  w.on('message',({i,wert,fehler})=>{if(fehler)err.push(fehler);else{erg[i]=wert;fertig(wert,jobs[i])}naechster()});
  w.on('error',e=>{err.push(String(e.stack||e).slice(0,400));ende()});naechster()})));
 return{erg,err}}
if(!isMainThread&&workerData?.fn)parentPort.on('message',({job,i})=>{ // jeder Auftrag bekommt ein frisches Spiel
 try{const r=laden();if(workerData.vor)r(workerData.vor);parentPort.postMessage({i,wert:r(`(${workerData.fn})(${JSON.stringify(job)})`)})}
 catch(e){parentPort.postMessage({i,fehler:String(e.stack||e).slice(0,400)})}});
module.exports={kern,spiel,verteilt,dateien,ANZEIGE};
