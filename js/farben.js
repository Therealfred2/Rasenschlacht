// FARBEN: die Trikots der acht Teams (docs/welt/uniformen.md auf dem Branch welt) und wer gegen wen was trägt.
// Regel der Welt: Hauptfarbe, bei ähnlichen Farben trägt der Gast die Zweitfarbe. Ähnlich heißt hier auch: bei Rot-Grün-Schwäche
// schlecht zu unterscheiden. Ohne Ligateam bleibt es bei Orange und Violett.
const TEAMFARBEN={falken:["#1f3a7a","#f3f1ea"],rammer:["#b23c1c","#2a2523"],sturm:["#86c5ec","#f2cf63"],mauer:["#9b9ea3","#7a4a3a"],
 jaeger:["#d08a1c","#3a2416"],schatten:["#1b1a22","#6c6f85"],gold:["#7b35b0","#c6e03a"],amt:["#efe4c6","#22406b"]};
const GRUNDFARBEN={h:["#f28c28","#1c1003"],a:["#4b3fa8","#ffffff"]},RASEN=["#3f7d46","#46894e"],ABSTAND={team:.18,rasen:.13};
const linear=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
const helligkeit=hex=>{const[r,g,b]=linear(hex);return .2126*r+.7152*g+.0722*b};
// normales Sehen, Rotblindheit und Grünblindheit (Viénot 1999), auf linearen Werten
const SEHEN=[v=>v,([r,g,b])=>[.1124*r+.8876*g,.1124*r+.8876*g,.004*r-.004*g+b],([r,g,b])=>[.2928*r+.7072*g,.2928*r+.7072*g,-.0223*r+.0223*g+b]];
function oklab([r,g,b]){
 const l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);
 return[.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s]}
// kleinster wahrgenommener Abstand über alle drei Arten zu sehen (0 = gleich, 1 = Schwarz und Weiß)
const farbAbstand=(a,b,arten=SEHEN)=>Math.min(...arten.map(f=>{const p=oklab(f(linear(a)).map(v=>Math.max(0,v))),q=oklab(f(linear(b)).map(v=>Math.max(0,v)));return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])}));
// gegen den Rasen hilft bei Rot-Grün-Schwäche der Rand am Helm, hier zählt deshalb nur normales Sehen
const aufRasen=f=>Math.min(...RASEN.map(r=>farbAbstand(f,r,[SEHEN[0]])));
// Rand am Helm: die Farbe mit der größten Helligkeit gegen Trikot und Rasen zugleich
const randFuer=(f,besatz)=>[besatz,"#ffffff","#15130f"].map(r=>[r,Math.min(Math.abs(oklab(linear(r))[0]-oklab(linear(f))[0]),Math.abs(oklab(linear(r))[0]-oklab(linear(RASEN[0]))[0]))]).sort((x,y)=>y[1]-x[1])[0][0];
// beide Trikots: [Farbe, Besatz]. h ist dein Team, a der Gegner; buch ist der Schlüssel in TEAMFARBEN oder leer
function trikots(h,a){
 const satz=(k,w)=>TEAMFARBEN[k]?[TEAMFARBEN[k],[...TEAMFARBEN[k]].reverse()]:[GRUNDFARBEN[w]],H=satz(h,"h"),A=satz(a,"a");
 // der Reihe nach: beide Hauptfarbe, Gast wechselt, du wechselst, beide wechseln
 const wahl=[[0,0],[0,1],[1,0],[1,1]].filter(([i,j])=>H[i]&&A[j]).map(([i,j])=>({h:H[i],a:A[j],team:farbAbstand(H[i][0],A[j][0]),rasen:Math.min(aufRasen(H[i][0]),aufRasen(A[j][0]))}));
 return wahl.find(w=>w.team>=ABSTAND.team&&w.rasen>=ABSTAND.rasen)||wahl.sort((x,y)=>Math.min(y.team/ABSTAND.team,y.rasen/ABSTAND.rasen)-Math.min(x.team/ABSTAND.team,x.rasen/ABSTAND.rasen))[0]}
const schriftAuf=f=>helligkeit(f)>.2?"#15130f":"#ffffff";
// für Zahlen auf dem dunklen Kopf: so weit aufhellen, bis es lesbar ist
function aufgehellt(f){
 const v=[1,3,5].map(i=>parseInt(f.slice(i,i+2),16));let hex=f;
 for(let k=0;k<=1&&(helligkeit(hex)+.05)/(helligkeit("#101a13")+.05)<5.5;k+=.05)hex="#"+v.map(x=>Math.round(x+(255-x)*k).toString(16).padStart(2,"0")).join("");
 return hex}
// Trikots für die Teams, die gerade spielen. In js/anzeige.js und style.css (--du, --er) benutzt
const TRIKOT={h:null,a:null};let trikotStand="";
function trikotsSetzen(){
 const buch=k=>k?.startsWith("liga_")?k.slice(5):"",o=buch(G.teamO),d=buch(G.teamD),mode=G.mode||"off";
 const[h,a]=gameMode()?[buch(spielSetup.myO),buch(spielSetup.cpuO)]:mode=="off"||mode=="drill"?[o,d]:mode=="def"?[d,o]:["",""];
 if(trikotStand==h+"|"+a)return;trikotStand=h+"|"+a;
 const t=trikots(h,a),stil=document.documentElement.style;
 for(const[k,name]of[["h","du"],["a","er"]]){const[f,besatz]=t[k];TRIKOT[k]={farbe:f,schrift:schriftAuf(f),rand:randFuer(f,besatz)};
  stil.setProperty("--"+name,f);stil.setProperty(`--${name}-schrift`,schriftAuf(f));stil.setProperty(`--${name}-hell`,aufgehellt(f))}}
