// Trainerprofile: gültige Namen, erkennbar verschiedene Stile, Gedächtnis gegen ein Laufteam, Auswahl beim Spielstart.
// Dazu die Blockzuteilung: gegen mehr Rusher als Linemen bleibt der am weitesten entfernte frei.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const out=await p.evaluate(()=>{still();computerSpielt();startwert(4);const f=[],z=[],soll=(ok,t)=>{if(!ok&&!f.includes(t))f.push(t)};
 for(const[k,T]of Object.entries(TRAINER)){soll(PLAYBOOKS[k],k+": kein Playbook");for(const c in T.konzepte)soll(CONCEPTS[c],k+": Konzept "+c);for(const x in T.formen)soll(PLAYBOOKS[k].off.includes(+x),k+": Formation "+x+" nicht im Buch");for(const c in T.calls)soll(CALL_SPEC[c]&&CALLS[c]&&MISREAD[c],k+": Deckung "+c);for(const c in T.blitze)soll(PRESSURES[c]?.blitz,k+": Blitz "+c);for(const c in T.mann||{})soll(COVERS[c],k+": Manndeckung "+c);soll(T.name&&T.spruch&&T.stil,k+": Text fehlt");soll(!T.tempo||T.tempo[0]<=T.tempo[1]&&T.tempo[0]>=B.uhr.noHuddle&&T.tempo[1]<=40,k+": Tempo")}
 soll(Object.keys(PLAYBOOKS).every(k=>TRAINER[k]),"ein Team hat keinen Trainer");
 const spiel=(o,d)=>{Object.assign(spielSetup,{trainer:{h:null,a:null}});setMode("game");spielSetup.trainer={h:d,a:o};kickoffGame();startPossession({poss:"a",n:28},"");G.quarter=1};
 const mix=(k,lage)=>{spiel(k,null);Object.assign(G,lage);let l=0,t=0,n=500;for(let i=0;i<n;i++){const pl=cpuPlay();if(k)soll(PLAYBOOKS[k].off.includes(pl.form),k+" verlässt sein Buch");if(pl.cat=="Lauf")l++;if(pl.cat=="Tiefer Pass")t++}return{l:l/n,t:t/n}};
 const erst={dn:1,n:28,fd:24},lang={dn:3,n:28,fd:22.5},gr=mix("rammer",erst),tr=mix("falken",erst),ne=mix(null,erst),grl=mix("rammer",lang),trl=mix("falken",lang);
 z.push(`Läufe bei 1. & 10: Grobe ${Math.round(gr.l*100)} %, Trott ${Math.round(tr.l*100)} %, neutral ${Math.round(ne.l*100)} %; bei 3. & lang: ${Math.round(grl.l*100)} % und ${Math.round(trl.l*100)} %`);
 soll(gr.l>ne.l*1.8&&gr.l>tr.l*2,"Grobe läuft nicht deutlich öfter");soll(grl.l>.2&&trl.l<.2,"Sturheit bei 3. und lang");soll(tr.t<ne.t*.6,"Trott wirft zu oft tief");
 // 4. Versuch: Grobe spielt 4. & 2 aus, Trott nicht
 spiel("rammer",null);Object.assign(G,{dn:4,n:22,fd:21.2});soll(cpuFourth()=="go","Grobe puntet bei 4. & 2");spiel("falken",null);Object.assign(G,{dn:4,n:22,fd:21.2});soll(cpuFourth()!="go","Trott spielt 4. & 2 aus");
 // Gedächtnis: gegen viele Läufe ruft Trott öfter Run Fit, Grobe bleibt stur
 const calls=(d,laeufe)=>{spiel(null,d);Object.assign(G,erst);coachVergessen();for(let i=0;i<14;i++){G.playdef=playById(laeufe?"0.zone":"7.slant");coachMerke(4)}let n=0;for(let i=0;i<600;i++)if(pickCall()=="runfit")n++;return n/600};
 const tl=calls("falken",true),tp=calls("falken",false),gl=calls("rammer",true),gp=calls("rammer",false);z.push(`Run Fit nach 14 Läufen und nach 14 Pässen: Trott ${Math.round(tl*100)} und ${Math.round(tp*100)} %, Grobe ${Math.round(gl*100)} und ${Math.round(gp*100)} %`);
 soll(tl>tp*2+.05,"Trott lernt nicht");soll(Math.abs(gl-gp)<.08,"Grobe ist nicht stur");
 // ohne Trainer gilt der des Team-Playbooks, mit Wahl der gewählte; die Auswahl steht beim Spielstart
 spielSetup.trainer={h:null,a:null};spielSetup.cpuO="rammer";setMode("game");kickoffGame();startPossession({poss:"a",n:28},"");soll(trainerVon("off")==TRAINER.rammer&&!trainerVon("def"),"Trainer des Teams");spielSetup.cpuO="falken";
 const zeigen=()=>{$("ctl").innerHTML="";knoepfe()};setMode("game");zeigen();const k=[...document.querySelectorAll("#ctl button")].find(x=>x.textContent=="Mutter Grobe");soll(k,"Auswahl fehlt");k?.click();zeigen();soll(spielSetup.trainer.a=="rammer"&&/Seite eins/.test($("ctl").textContent),"Auswahl wirkt nicht");spielSetup.trainer.a=null;
 // Tempo: Lauterbach lässt bei Führung mehr Zeit laufen als bei Rückstand, und die Uhr zeigt es
 const uhr=(k,ich,er)=>{spiel(k,null);Object.assign(G,{pts:{h:ich,a:er},clock:110,running:true,plan:null,phase:"post"});G.quarter=1;const v=G.clock;gameNext("huddle");return v-G.clock};
 soll(uhr("mauer",0,7)==40&&uhr("mauer",7,0)==32,"Tempo Lauterbach");soll(uhr(null,0,7)==B.uhr.huddle,"Tempo ohne Trainer");
 // Täuschung: die Schatten tarnen meistens, Zapf fast nie, Zink tarnt keinen Blitz
 const anteil=(k,call)=>{let n=0;for(let i=0;i<500;i++)if(trainerBluff(TRAINER[k],call))n++;return n/500};soll(anteil("schatten","c4")>.5&&anteil("amt","c3")<.1&&!anteil("jaeger","blitz")&&anteil("gold","blitz")>.5,"Täuschung");
 // nach dem Spiel
 spielSetup.trainer.a="schatten";soll(/nie passiert/.test(trainerDanach()),"Spruch nach dem Spiel");spielSetup.trainer.a="rammer";soll(!trainerDanach(),"Spruch ohne Grund");
 // Blockzuteilung
 setMode("def");let n=0;for(let i=0;i<200;i++){G.teamO="falken";G.teamD="liga";G.dn=1;G.n=28;G.fd=24;const pl=PLAYS.find(q=>q.form==7&&q.concept=="zone"),alt=cpuPlay,au=cpuAudible;cpuPlay=()=>pl;cpuAudible=()=>{};setupDefense();cpuPlay=alt;pickDefense({front:"42",cover:"c1",pressure:"agap"});snap();cpuAudible=au;
  const rush=team(1).filter(d=>d.rush),frei=rush.filter(d=>!team(0).some(o=>o.target==d)).map(d=>Math.abs(d.x-G.gap));if(rush.length<6)continue;n++;soll(frei.every(x=>x>=Math.max(...rush.map(d=>Math.abs(d.x-G.gap)))-.01),"der Falsche bleibt frei");
  const back=G.runner,m=team(1).find(d=>d.man==back);if(m)for(let t=0;t<7;t++){takt()();if(G.phase!="live")break;if(!G.carrier)soll(m.y<G.los,"Manndecker läuft vor der Übergabe durch die Line")}}
 soll(n>100,"zu wenige Blitze im Test");
 return{f,z}});
console.log(out.z.join("\n"));console.log("Fehler",JSON.stringify(out.f),JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.f.length||err.length?1:0)})();
