// EIGENE TEAMS: als Tabelle (eine Zeile pro Spieler) exportieren, bearbeiten und wieder laden.
// Ein eigenes Team bringt alle 43 Spieler mit und steht in beiden Auswahllisten. Gespeichert wird im Browser.
const PLAETZE=["QB","QB2","RB","RB2","FB","TE1","TE2","TE3","WR1","WR2","WR3","WR4","WR5","WR6",
 "OL1","OL2","OL3","OL4","OL5","OL6","OL7","DL1","DL2","DL3","DL4","DL5","DL6","DL7",
 "LB1","LB2","LB3","LB4","LB5","DB1","DB2","DB3","DB4","DB5","DB6","DB7","DB8","K","P"];
// weitere Plätze für Teams, die ihre 43 anders aufteilen: höchste Nummer je Position
const PLATZ_MAX={QB:4,RB:5,FB:3,TE:6,WR:10,OL:12,DL:12,LB:10,DB:14};
const KADER_VOLL=43,MINDESTENS={QB:1,RB:1,TE:1,WR:4,OL:5,DL:5,LB:3,DB:6,K:1,P:1};
const platzGibtEs=id=>PLAETZE.includes(id)||(m=>!!m&&+m[2]>=2&&+m[2]<=PLATZ_MAX[m[1]])(id.match(/^(QB|RB|FB|TE|WR|OL|DL|LB|DB)([1-9]\d?)$/));
// welcher Spieler des Grundkaders für einen zusätzlichen Platz Pate steht (Körper, fehlende Werte)
const VORLAGE={QB:"QB2",RB:"RB2",FB:"FB",TE:"TE3",WR:"WR6",OL:"OL7",DL:"DL7",LB:"LB5",DB:"DB8"};
const vorlage=id=>OFFP[id]||DEFP[id]?id:VORLAGE[id.replace(/\d+/,"")];
const LAUF_KOPF=["Volk","Archetyp","Talent","Grad"];
const KOPF=["Platz","Nr","Name","Spitzname","Rolle","Größe","Gewicht",...LAUF_KOPF,...Object.values(ATTR),"Skills"];
const sauber=t=>String(t??"").replace(/[<>&\t\r\n]/g,"").trim().slice(0,24);
const skillListe=s=>Object.entries(s||{}).map(([k,v])=>`${SKILL[k].name} ${v}`).join(", ");
const grundSpieler=id=>OFFP[id]||DEFP[id];

// Reihenfolge in der Tabelle: wie PLAETZE, zusätzliche Plätze hinter ihrer Position
const platzRang=id=>{const i=PLAETZE.indexOf(id);if(i>=0)return i;const pos=id.replace(/\d+/,"");return PLAETZE.findLastIndex(k=>k.replace(/\d+/,"")==pos)+(+id.match(/\d+/)[0])/100};

// ---------- Export ----------
// Ein Team aus einer Offense und einer Defense als Zeilen. Die Abschläge je Position sind eingerechnet,
// das Niveau (der Aufschlag wie bei All-Stars) steht getrennt darüber.
function teamText(o,d,name){
 const O=TEAMS_O[o],D=TEAMS_D[d];
 const zeilen=[["Team",name||(O.eigen&&O.roh)||"Mein Team"],["Niveau Offense",O.alle||0],["Niveau Defense",D.alle||0],KOPF];
 const mehr=[O,D].flatMap((t,i)=>Object.keys(t.kader||{}).filter(id=>istDefense(id)==!!i&&!PLAETZE.includes(id)&&!/^[KP]\d/.test(id)));
 for(const platz of[...PLAETZE,...mehr].sort((a,b)=>platzRang(a)-platzRang(b))){
  const def=istDefense(platz),team=def?D:O,id=platz=="K"?O.kicker:platz=="P"?O.punter:platz;
  if(team.frei&&!team.kader[id])continue;
  const p=team.kader?.[id]||grundSpieler(id),mod=team.mod[platz.replace(/\d+/,"")]||{},[g,kg]=p.body||BODY[vorlage(id)],l=p.laufbahn;
  zeilen.push([platz,p.nr,p.name,p.spitz||"",p.role||"",g,kg+(mod.kg||0),...l?[l.volk,typVon(l).name,l.talent,l.grad]:["","","",""],
   ...Object.keys(ATTR).map(k=>p.a[k]==null?"":clamp(p.a[k]+(mod[k]||0),1,15)),skillListe(p.skills)])}
 return zeilen.map(z=>z.join("\t")).join("\n")}

// ---------- Import ----------
// Trennzeichen Tab (aus der Tabelle kopiert), Semikolon oder Komma (CSV-Datei)
function tabelle(text){
 const kopf=text.split("\n").find(z=>/^"?Platz"?([\t;,]|$)/i.test(z.trim()));
 if(!kopf)throw Error("Die Kopfzeile fehlt. Sie beginnt mit „Platz“.");
 const tr=kopf.trim().replace(/^"?Platz"?/i,"")[0]||"\t",zeilen=[];let z=[],feld="",quote=false;
 for(let i=0;i<text.length;i++){const c=text[i];
  if(quote){if(c=='"'){if(text[i+1]=='"'){feld+='"';i++}else quote=false}else feld+=c}
  else if(c=='"'&&!feld)quote=true;
  else if(c==tr){z.push(feld);feld=""}
  else if(c=="\n"){z.push(feld);zeilen.push(z);z=[];feld=""}
  else if(c!="\r")feld+=c}
 z.push(feld);zeilen.push(z);
 return zeilen.map(z=>z.map(f=>f.trim()))}
function zahl(wert,von,bis,was){
 const n=Number(wert);
 if(!Number.isInteger(n)||n<von||n>bis)throw Error(`${was}: „${wert}“ ist keine ganze Zahl von ${von} bis ${bis}.`);
 return n}
function skillsLesen(text,was){
 const l={};
 for(const teil of text.split(",").map(t=>t.trim()).filter(Boolean)){
  const[,name,stufe]=teil.match(/^(.*?)\s*(\d+)?$/);
  const k=Object.keys(SKILL).find(k=>[k,SKILL[k].name].some(n=>n.toLowerCase()==name.toLowerCase()));
  if(!k)throw Error(`${was}: Den Skill „${name}“ gibt es nicht.`);
  l[k]=zahl(stufe||1,1,3,`${was}, Stufe von ${SKILL[k].name}`)}
 return l}
// Liest ein Team. Leere Zellen, fehlende Spalten und fehlende Zeilen kommen aus dem Grundkader.
function teamLesen(text){
 const zeilen=tabelle(text),start=zeilen.findIndex(z=>/^platz$/i.test(z[0])),vor=zeilen.slice(0,start);
 const angabe=n=>vor.find(z=>z[0].toLowerCase()==n.toLowerCase())?.[1]||"";
 const name=sauber(angabe("Team"));if(!name)throw Error("Der Name fehlt: eine Zeile „Team“, daneben der Name.");
 const niveau=["Offense","Defense"].map(s=>zahl(angabe("Niveau "+s)||0,-5,5,"Niveau "+s));
 const spalte=Object.fromEntries(zeilen[start].map((h,i)=>[h.toLowerCase(),i]));
 const unbekannt=zeilen[start].filter(h=>h&&!KOPF.some(k=>k.toLowerCase()==h.toLowerCase()));
 if(unbekannt.length)throw Error(`Unbekannte Spalte „${unbekannt[0]}“.`);
 const kader={},offen=new Set(PLAETZE),schon=new Set;
 for(const z of zeilen.slice(start+1)){
  if(!z.some(Boolean))continue;
  const platz=z[0].toUpperCase();
  if(!platzGibtEs(platz))throw Error(`Den Platz „${z[0]}“ gibt es nicht.`);
  if(schon.has(platz))throw Error(`Platz ${platz} kommt zweimal vor.`);schon.add(platz);offen.delete(platz);
  const id=platz=="K"?"K1":platz=="P"?"P1":platz,pate=vorlage(id),basis=grundSpieler(pate),zelle=h=>z[spalte[h.toLowerCase()]]||"";
  const a={...basis.a};
  for(const[k,titel]of Object.entries(ATTR))if(zelle(titel))a[k]=zahl(zelle(titel),1,15,`${platz}, ${titel}`);
  const skills="skills"in spalte?skillsLesen(zelle("Skills"),platz):basis.skills,body=[zahl(zelle("Größe")||BODY[pate][0],120,230,`${platz}, Größe`),zahl(zelle("Gewicht")||BODY[pate][1],60,200,`${platz}, Gewicht`)];
  const rolle=sauber(zelle("Rolle")).slice(0,8);
  kader[id]={name:sauber(zelle("Name"))||basis.name,nr:zahl(zelle("Nr")||basis.nr,0,99,`${platz}, Nr`),a,
   role:rolle||(id==pate?basis.role:""),skills,art:"eigenes Team",body};
  const spitz=sauber(zelle("Spitzname")),laufbahn=laufbahnLesen(platz,rolle,LAUF_KOPF.map(zelle),{a,skills,body});
  if(spitz)kader[id].spitz=spitz;if(laufbahn)Object.assign(kader[id],{laufbahn,art:typVon(laufbahn).name})}
 // Mit allen 43 Spielern ist es ein eigener Kader: keiner kommt aus dem Grundkader, die Aufteilung ist frei
 const n=Object.keys(kader).length,frei=n>=KADER_VOLL;
 if(n>KADER_VOLL)throw Error(`Das sind ${n} Spieler, erlaubt sind ${KADER_VOLL}.`);
 if(frei)for(const[pos,min]of Object.entries(MINDESTENS)){const hat=Object.keys(kader).filter(id=>id.replace(/\d+/,"")==pos).length;if(hat<min)throw Error(`Zu wenige ${pos}: ${hat}, nötig sind mindestens ${min}.`)}
 return{name,niveau,kader,frei,fehlen:frei?[]:[...offen]}}
// Volk, Archetyp, Talent und Grad gehören zusammen: entweder alle vier oder keines
function laufbahnLesen(platz,rolle,[volk,typ,talent,grad],{a,skills,body}){
 if(![volk,typ,talent,grad].some(Boolean))return null;
 const pos=platz.replace(/\d+/,""),db=/^(SS|FS|S)$/.test(rolle)||!rolle&&["DB3","DB4","DB7"].includes(platz)?["S","CB"]:["CB","S"],gleich=(x,y)=>x.toLowerCase()==y.toLowerCase();
 if(!Object.keys(VOLK).some(v=>gleich(v,volk)))throw Error(`${platz}: Das Volk „${volk}“ gibt es nicht.`);
 for(const p of pos=="DB"?db:[pos]){const k=Object.keys(ARCHETYP[p]).find(k=>gleich(ARCHETYP[p][k].name,typ));
  if(k)return{pos:p,typ:k,volk:Object.keys(VOLK).find(v=>gleich(v,volk)),talent:zahl(talent,1,5,`${platz}, Talent`),grad:zahl(grad,1,MAX_GRAD,`${platz}, Grad`),rest:0,a,start:{...a},skills,body}}
 throw Error(`${platz}: Den Archetyp „${typ}“ gibt es für ${pos} nicht.`)}

// ---------- Anmelden und speichern ----------
const eigeneTeams={}; // Name -> Text, wie importiert
function teamAnmelden(text){
 const t=teamLesen(text),key="eigen:"+t.name;
 kaderAnmelden(key,`${t.name} (eigen)`,t.kader);
 for(const[liste,i]of[[TEAMS_O,0],[TEAMS_D,1]])Object.assign(liste[key],{roh:t.name,eigen:true,alle:t.niveau[i],frei:t.frei});
 eigeneTeams[t.name]=text;return t}
const teamsSichern=()=>{try{localStorage.setItem("rs-teams",JSON.stringify(Object.values(eigeneTeams)))}catch{}};
function teamLoeschen(name){
 const key="eigen:"+name;delete TEAMS_O[key];delete TEAMS_D[key];delete eigeneTeams[name];teamsSichern();
 // wer gerade damit spielt, bekommt wieder ein Grundteam
 let benutzt=false;
 for(const[obj,felder,ersatz]of[[G,["teamO"],"falken"],[G,["teamD"],"liga"],[spielSetup,["myO","cpuO"],"falken"],[spielSetup,["myD","cpuD"],"liga"]])
  for(const f of felder)if(obj[f]==key){obj[f]=ersatz;benutzt=true}
 return benutzt}

// ---------- Oberfläche ----------
// als Datei anbieten: in der veröffentlichten Seite über deren Download-Funktion, sonst als normaler Link
async function alsDatei(filename,data){
 const downloads=await window.claude?.use?.("downloads");
 if(downloads)return downloads.save({filename,data});
 const a=el("a",{href:URL.createObjectURL(new Blob([data],{type:"text/tab-separated-values"})),download:filename});
 document.body.append(a);a.click();a.remove()}
// Teamgrad nach dem Laden, wenn die Tabelle Grade hat
const gradText=key=>{const z=g=>g.toFixed(1).replace(".",","),o=TEAMS_O[key].grad,d=TEAMS_D[key].grad;return o&&d?` Teamgrad: Offense K ${z(o)}, Defense K ${z(d)}.`:""};
function teamsPanel(meldung="",inhalt=""){
 const box=$("teams");box.innerHTML="";
 const knopf=(text,f,ziel=box)=>{const b=el("button",{className:"btn",type:"button",textContent:text});b.onclick=f;ziel.append(b);return b};
 const wahl=(titel,id,liste,aktuell)=>{const l=el("label",{className:"pick",textContent:titel+" "}),s=el("select",{id});
  for(const k in liste)s.add(new Option(liste[k].name,k,false,k==aktuell));l.append(s);box.append(l);return s};
 box.append(el("h2",{textContent:"Teams exportieren und laden"}),el("p",{className:"hint",textContent:
  "Zum Bearbeiten: Team anzeigen, kopieren, in eine Tabelle einfügen (Excel, Google Tabellen), ändern, alles kopieren, unten einfügen und laden. Werte gehen von 1 bis 15. Mit 43 Spielern darfst du die Plätze frei aufteilen, zum Beispiel WR7 oder DB9 statt TE3. Das Niveau wird auf alle Werte aufgeschlagen (All-Stars 3, Amateure −3), für eigene Teams meist 0."}));
 const o=wahl("Offense von","exO",TEAMS_O,G.teamO),d=wahl("Defense von","exD",TEAMS_D,G.teamD);
 const feld=el("textarea",{id:"teamtext",value:inhalt,rows:8,spellcheck:false,ariaLabel:"Teamtabelle"}),status=el("p",{className:"hint",id:"teamstatus",textContent:meldung});
 status.setAttribute("aria-live","polite");
 knopf("Team anzeigen",()=>{feld.value=teamText(o.value,d.value);status.textContent=`${feld.value.trim().split("\n").length-4} Spieler. Mit „Kopieren“ in die Zwischenablage.`});
 box.append(feld);
 knopf("Kopieren",()=>{const hand=()=>{feld.select();status.textContent="Bitte von Hand kopieren, der Text ist markiert."};
  navigator.clipboard?navigator.clipboard.writeText(feld.value).then(()=>status.textContent="Kopiert.",hand):hand()});
 knopf("Als Datei speichern",()=>{if(!feld.value)return status.textContent="Erst ein Team anzeigen.";
  alsDatei("team.tsv",feld.value).catch(()=>status.textContent="Nicht gespeichert.")});
 const datei=el("input",{type:"file",id:"teamdatei",accept:".tsv,.csv,.txt",hidden:true});
 // Excel speichert CSV oft nicht als UTF-8
 datei.onchange=async()=>{const bytes=await datei.files[0].arrayBuffer();
  try{feld.value=new TextDecoder("utf-8",{fatal:true}).decode(bytes)}catch{feld.value=new TextDecoder("windows-1252").decode(bytes)}
  status.textContent="Datei gelesen. Jetzt „Team laden“."};
 box.append(datei);knopf("Datei wählen",()=>datei.click());
 knopf("Team laden",()=>{
  try{const t=teamAnmelden(feld.value);teamsSichern();render();
   teamsPanel(`${t.name} geladen und in den Teamlisten wählbar.${t.fehlen.length?` ${t.fehlen.length} fehlende Plätze kommen aus dem Grundkader.`:""}${gradText("eigen:"+t.name)}`,feld.value)}
  catch(e){status.textContent="Nicht geladen. "+e.message}}).classList.add("go");
 box.append(status);
 for(const name in eigeneTeams){const z=el("div",{className:"eigen"});z.append(el("span",{textContent:name}));
  knopf("Bearbeiten",()=>teamsPanel("",eigeneTeams[name]),z);
  const weg=knopf("Löschen",()=>{if(!weg.dataset.sicher){weg.dataset.sicher=1;weg.textContent="Wirklich löschen?";return}
   const benutzt=teamLoeschen(name);if(benutzt)setMode(G.mode||"off");else render();teamsPanel(`${name} gelöscht.`)},z);
  box.append(z)}}
function teamsUmschalten(){const box=$("teams");box.hidden=!box.hidden;if(!box.hidden){teamsPanel();box.scrollIntoView({block:"nearest"})}}
