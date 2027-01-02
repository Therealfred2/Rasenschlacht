// Die acht Teams der Liga: vollständige Kader, Playbook und Trainer, Auswahl beim Spielstart, Spiele laufen durch.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
await p.click('text=Ganzes Spiel');
const f=await p.evaluate(()=>{const f=[],soll=(ok,t)=>{if(!ok)f.push(t)},L=Object.keys(TEAMS_O).filter(istLiga);
 soll(L.length==8&&L.every(k=>TEAMS_D[k]),"acht Teams: "+L);
 for(const k of L){const t=TEAMS_O[k],alle={...TEAMS_O[k].kader,...TEAMS_D[k].kader};soll(PLAYBOOKS[t.buch]&&TRAINER[t.buch],k+": Playbook oder Trainer");soll(Object.keys(alle).length==43,k+": "+Object.keys(alle).length+" Spieler");const nr=Object.values(alle).map(s=>s.nr);soll(new Set(nr).size==43,k+": Nummer doppelt")}
 // Voreinstellung und Wechsel
 soll(spielSetup.myO=="liga_falken"&&spielSetup.myD=="liga_falken"&&spielSetup.cpuO=="liga_rammer","Voreinstellung");soll(/Mutter Grobe/.test($("ctl").textContent),"Trainer fehlt");
 const sel=()=>[...document.querySelectorAll("#ctl .teamwahl select")],w=(i,v)=>{const s=sel()[i];s.value=v;s.onchange()};
 soll(sel()[0].options.length==8,"Auswahl: "+sel()[0].options.length);w(1,"liga_gold");soll(spielSetup.cpuO=="liga_gold"&&spielSetup.cpuD=="liga_gold"&&/Quill/.test($("ctl").textContent),"Gegner wechseln");
 spielSetup.cpuD="liga_mauer";startGame();soll(sel()[1].value==""&&/gemischt/.test(sel()[1].textContent),"gemischt");soll(document.querySelector("#ctl optgroup[label=Testteams]"),"Testteams fehlen");
 // ein Spiel je Team
 still();computerSpielt();startwert(5);draw=()=>{};
 L.forEach((k,n)=>{const g=L[(n+3)%8];Object.assign(spielSetup,{qlen:180,myO:k,myD:k,cpuO:g,cpuD:g});setMode("game");kickoffGame();let i=0;
  while(G.phase!="over"&&i++<1500){if(G.phase=="pre"){if(G.kickingOff)kickoff();else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);else{if(G.poss=="h"){choose(cpuPlay().id);lineUp()}snap()}ablaufen(x=>x[0])}else if(!weiter())break}
  soll(G.phase=="over",k+" gegen "+g+" hängt: "+G.phase)});
 return f});
console.log("Fehler",JSON.stringify(f),JSON.stringify(err.slice(0,3)));await b.close();process.exit(f.length||err.length?1:0)})();
