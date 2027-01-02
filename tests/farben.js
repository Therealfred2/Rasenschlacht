// Trikots: jede Paarung der Liga ist zu unterscheiden, auch bei Rot-Grün-Schwäche, und gespielt wird in den richtigen Farben.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const out=await p.evaluate(()=>{const f=[],soll=(ok,t)=>{if(!ok&&!f.includes(t))f.push(t)},K=Object.keys(TEAMFARBEN);let haupt=0;
 soll(K.length==8&&K.every(k=>PLAYBOOKS[k]),"Teams");
 for(const h of[...K,""])for(const a of[...K,""]){const w=trikots(h,a),was=h+" gegen "+a;soll(w.team>=.16,was+": zu ähnlich "+w.team.toFixed(2));
  for(const[k,t]of[[h,w.h],[a,w.a]])if(k)soll(TEAMFARBEN[k].includes(t[0]),was+": fremde Farbe");if(h&&a&&w.h[0]==TEAMFARBEN[h][0]&&w.a[0]==TEAMFARBEN[a][0])haupt++;
  const kon=(x,y)=>{const[p,q]=[helligkeit(x),helligkeit(y)].sort((m,n)=>n-m);return(p+.05)/(q+.05)};
  for(const t of[w.h,w.a]){soll(kon(t[0],schriftAuf(t[0]))>=3.5,was+": Nummer schlecht lesbar");soll(kon(aufgehellt(t[0]),"#101a13")>=4.5,was+": Spielstand schlecht lesbar");soll(farbAbstand(randFuer(t[0],t[1]),RASEN[0])>=.13||aufRasen(t[0])>=.2,was+": geht im Rasen unter")}}
 soll(haupt>=40,"zu selten beide in Hauptfarbe: "+haupt);
 // im Spiel, mit Seitenwechsel und danach ohne Ligateams
 const css=n=>document.documentElement.style.getPropertyValue(n);
 Object.assign(spielSetup,{myO:"liga_falken",myD:"liga_falken",cpuO:"liga_rammer",cpuD:"liga_rammer"});setMode("game");kickoffGame();startPossession({poss:"h",n:28},"");
 soll(COLOR.offense=="#1f3a7a"&&COLOR.defense=="#b23c1c"&&css("--du")=="#1f3a7a"&&css("--er")=="#b23c1c","Falken gegen Rammböcke: "+COLOR.offense+" "+COLOR.defense);
 startPossession({poss:"a",n:28},"");soll(COLOR.offense=="#b23c1c"&&COLOR.defense=="#1f3a7a"&&css("--du")=="#1f3a7a","Seitenwechsel");
 Object.assign(spielSetup,{myO:"falken",myD:"liga",cpuO:"falken",cpuD:"liga"});setMode("game");soll(COLOR.offense=="#f28c28"&&COLOR.defense=="#4b3fa8","ohne Ligateams");
 G.teamO="liga_gold";setMode("off");soll(TEAMFARBEN.gold.includes(COLOR.offense),"Übung mit Ligateam: "+COLOR.offense);
 G.teamO="liga_gold";G.teamD="liga";setMode("def");G.teamD="liga_mauer";G.teamO="liga_rammer";setupDefense();soll(COLOR.defense==TRIKOT.h.farbe&&TEAMFARBEN.mauer.includes(COLOR.defense)&&TEAMFARBEN.rammer.includes(COLOR.offense),"Defense üben: "+COLOR.defense+" "+COLOR.offense);
 return{f,haupt}});
console.log(`beide in Hauptfarbe: ${out.haupt} von 64`);console.log("Fehler",JSON.stringify(out.f),JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.f.length||err.length?1:0)})();
