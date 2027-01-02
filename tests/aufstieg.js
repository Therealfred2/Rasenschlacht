// Laufbahn-Modus: gründen, spielen, Erfahrung bekommen, befördern, speichern; danach sind die normalen Teams wieder eingestellt.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite('index.html',{viewport:{width:390,height:760}});
const teil1=await p.evaluate(()=>{const f=new Set,soll=(ok,t)=>{if(!ok)f.add(t)};startwert(9);window.setInterval=()=>1;
 soll(!laufteam&&!TEAMS_O.laufbahn,"Team ohne Gründung");for(const pos in LERNBAR)for(const k of LERNBAR[pos])soll(SKILLTEXT[k],"kein Text für "+k);
 laufbahnAuf();soll(!$("laufbahn").hidden&&laufSicht=="neu","Startansicht");laufteamGruenden("Kesselhof <b>");soll(laufteam.name=="Kesselhof b","Name nicht gesäubert: "+laufteam.name);
 const l=laufLeute();soll(l.length==43&&l.every(x=>x.s.grad==1&&x.s.ep==0),"nicht 43 Anwärter");soll(new Set(l.map(x=>x.name)).size==43,"Namen doppelt");
 for(const a of NAMEN.Elf[0])for(const e of[...NAMEN.Elf[1],"wald"])soll(!/^(Birkenau|Buchenwald)$/i.test(a+e),"Name geht nicht: "+a+e);
 computerSpielt();spielSetup.myO="rammer";laufspielStarten("gleich");soll(laufspiel&&G.teamO=="laufbahn"&&$("laufbahn").hidden,"Spiel startet nicht");soll(G.pl.some(q=>q.laufbahn),"Laufbahn fehlt am Spieler");
 G.sel=G.pl[0];render();soll(/K 1/.test($("info").textContent),"Grad fehlt im Profil");G.sel=null;
 const r=render;render=()=>{};kickoffGame();let i=0;
 while(G.phase!="over"&&i++<1500){if(G.phase=="pre"){if(G.kickingOff)kickoff();else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);else{if(G.poss=="h"){choose(cpuPlay().id);lineUp()}snap()}ablaufen(x=>x[0])}else{$("ctl").innerHTML="";knoepfe();document.querySelector("#ctl .btn").click()}}
 render=r;render();soll(G.phase=="over","Spiel endet nicht");const k=[...document.querySelectorAll("#ctl .btn")];soll(k.length==1&&/Auswertung/.test(k[0].textContent),"Knopf zur Auswertung");k[0].click();
 soll(laufteam.spiele==1&&laufSicht=="liste","Auswertung");soll(!laufspiel&&spielSetup.myO=="rammer"&&!TEAMS_O.laufgegner&&TEAMS_O[G.teamO],"alte Einstellung nicht zurück");
 const ep=id=>laufteam.kader[id].s.ep;soll(Object.keys(PLATZ).every(id=>ep(id)>=5&&ep(id)<=65),"Erfahrung außerhalb 5 bis 65");soll(ep("QB")>ep("QB2")&&ep("OL3")>25,"Einsatz zählt nicht");
 // Beförderung im Dialog
 laufteam.kader.WR2.s.ep=95;laufteam.kader.LB2.s.ep=200;laufGehe("liste");soll(document.querySelectorAll(".kandidat").length==2,"Kandidaten");
 laufBefoerdern("WR2");const s=laufteam.kader.WR2.s;soll(laufWahl.skill&&SKILL[laufWahl.skill],"kein Vorschlag");laufGehe("werte");laufWahl.werte=werteVorschlag(s);laufZeichnen();
 const vor=s.grad;[...document.querySelectorAll(".lauffuss .btn")][0].click();soll(s.grad==vor+1&&s.ep==95-80&&laufSicht=="urkunde","Beförderung");soll(/Nächster/.test($("laufbahn").textContent),"nächster Spieler");
 const n=alleBefoerdern();soll(n.length==1&&laufteam.kader.LB2.s.grad==3&&laufteam.kader.LB2.s.ep==10,"alle befördern");laufSpeichern();
 for(const sicht of["team","liste"]){laufGehe(sicht);soll($("laufbahn").scrollWidth<=$("laufbahn").clientWidth,sicht+" zu breit")}
 return[...f]});
await p.evaluate(()=>{laufteam.kader.WR1.name="Birkenau";laufSpeichern()});await p.reload();
const teil2=await p.evaluate(()=>{const f=[];if(Object.values(laufteam.kader).some(x=>/^Birken/.test(x.name)))f.push("alter Name bleibt");if(laufteam?.spiele!=1||laufteam.kader.LB2.s.grad!=3||!TEAMS_O.laufbahn)f.push("nicht gespeichert");laufteam=null;laufSpeichern();if(TEAMS_O.laufbahn||localStorage.getItem("rs-laufbahn"))f.push("nicht gelöscht");return f});
const fehler=[...teil1,...teil2];console.log(fehler.join("\n")||"Aufstieg in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(fehler.length||err.length?1:0)})();
