// Eigene Teams: Export und Import ergeben dasselbe Spiel, Fehler werden gemeldet, die Bedienung geht.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const spiele=(o,d)=>{const l=[];for(let k=0;k<150;k++){startwert(500+k);newGame();G.teamO=o;G.teamD=d;const pl=PLAYS[k%PLAYS.length];setup();choose(pl.id);lineUp();snap();
   l.push(ablaufen(x=>x[0])&&document.getElementById("msg").textContent)}return l};
 const gleich=(a,b)=>a.filter((z,i)=>z==b[i]).length;
 // Rundlauf: ein exportiertes Grundteam spielt genauso wie das Original
 teamAnmelden(teamText("falken","liga","Kopie"));
 const n=gleich(spiele("falken","liga"),spiele("eigen:Kopie","eigen:Kopie"));soll(n==150,`Rundlauf falken/liga ${n}/150`);
 // jedes Grundteam lässt sich exportieren und wieder lesen
 for(const o in TEAMS_O)for(const d in TEAMS_D)if(!TEAMS_O[o].eigen&&!TEAMS_D[d].eigen&&(o==d||!TEAMS_O[o].frei&&!TEAMS_D[d].frei))try{const t=teamLesen(teamText(o,d,"x"));soll(!t.fehlen.length&&Object.keys(t.kader).length==43,"unvollständig "+o+d)}catch(e){f.push(o+d+": "+e.message)}
 const namen=Object.values(SKILL).map(s=>s.name);soll(new Set(namen).size==namen.length,"Skillnamen doppelt");
 // Änderungen wirken: Name, Wert, Skill, Gewicht; als CSV mit Semikolon und mit Komma
 const zeilen=teamText("falken","liga","Test").split("\n").map(z=>z.split("\t")),kopf=zeilen[3],rb=zeilen.find(z=>z[0]=="RB"),sp=n=>kopf.indexOf(n);
 rb[sp("Name")]="Neuling";rb[sp("Schnelligkeit")]="4";rb[sp("Gewicht")]="120";rb[sp("Skills")]="Juke 2, cut block";
 for(const tr of["\t",";",","]){const t=teamLesen(zeilen.map(z=>z.map(c=>c.includes(tr)?`"${c}"`:c).join(tr)).join("\r\n")),r=t.kader.RB;
  soll(r.name=="Neuling"&&r.a.spd==4&&r.body[1]==120&&r.skills.juke==2&&r.skills.cut==1,"Änderung mit Trennzeichen "+JSON.stringify(tr))}
 // Teilteam: nur eine Zeile, der Rest kommt aus dem Grundkader
 const teil=teamLesen("Team\tMini\nPlatz\tName\nQB\tSolo");soll(teil.fehlen.length==42&&teil.kader.QB.a.arm==OFFP.QB.a.arm,"Teilteam");
 // Fehler werden verständlich gemeldet, Markup wird entfernt
 for(const[text,wort]of[["hallo","Kopfzeile"],["Platz\tName\nQB\tA","Name fehlt"],["Team\tA\nPlatz\nXY","gibt es nicht"],["Team\tA\nPlatz\nQB\nQB","zweimal"],
   ["Team\tA\nPlatz\tKraft\nQB\t99","von 1 bis 15"],["Team\tA\nPlatz\tSkills\nQB\tFliegen","gibt es nicht"],["Team\tA\nPlatz\tZauber\nQB\t1","Unbekannte Spalte"]]){
  try{teamLesen(text);f.push("kein Fehler: "+wort)}catch(e){soll(e.message.includes(wort),wort+" -> "+e.message)}}
 soll(teamLesen("Team\t<img>A\nPlatz\nQB").name=="imgA","Markup im Namen");
 // ganzes Spiel mit eigenem Team
 setMode("game");Object.assign(spielSetup,{myO:"eigen:Kopie",myD:"eigen:Kopie"});startGame();kickoffGame();ablaufen();startPossession({poss:"h",n:30},"");lineUp();snap();soll(ablaufen(),"ganzes Spiel");
 soll(teamLoeschen("Kopie")&&spielSetup.myO=="falken"&&!TEAMS_D["eigen:Kopie"],"Löschen");
 return f});
// Bedienung: anzeigen, umbenennen, laden, nach Neuladen noch da
await p.reload();const q=sel=>p.locator(sel);
await q("#mode button:has-text('Teams')").click();await q("#teams button:has-text('Team anzeigen')").click();
const text=(await q("#teamtext").inputValue()).replace("Mein Team","Wölfe");
await q("#teamtext").fill(text);await q("#teams button:has-text('Team laden')").click();
const meldung=await q("#teamstatus").textContent();
await p.setViewportSize({width:400,height:900});await p.screenshot({path:process.argv[2]||require('os').tmpdir()+"/teams.png"});
await p.reload();const da=await p.evaluate(()=>!!TEAMS_O["eigen:Wölfe"]);
if(!/Wölfe geladen/.test(meldung))out.push("Meldung: "+meldung);if(!da)out.push("nach Neuladen weg");
console.log(out.length?"Fehler: "+out.join("; "):"Teams in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
