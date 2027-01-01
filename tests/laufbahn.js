// Laufbahn: Archetypen sind vollständig, Beförderungen halten die Regeln ein, erzeugte Kader sind spielbar und lassen sich exportieren.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const fehler=await p.evaluate(()=>{still();computerSpielt();startwert(5);const f=new Set,soll=(ok,t)=>{if(!ok)f.add(t)},wirft=(fn,t)=>{try{fn();f.add(t)}catch{}};
 for(const[pos,typen]of Object.entries(ARCHETYP)){soll(GRUND[pos]&&KOERPER[pos]&&LERNBAR[pos],pos+": unvollständig");soll(LERNBAR[pos].every(k=>SKILL[k]),pos+": unbekannter Skill "+LERNBAR[pos].find(k=>!SKILL[k]));
  for(const[k,t]of Object.entries(typen)){soll(Object.keys({...t.plus,...t.minus}).concat(t.stark).every(x=>x in GRUND[pos]),pos+" "+k+": unbekannter Wert");soll(t.skills.every(x=>LERNBAR[pos].includes(x)),pos+" "+k+": Empfehlung nicht lernbar");
   for(const volk in VOLK)for(let i=0;i<8;i++){const s=anwaerter(pos,{typ:k,volk});soll(Object.values(s.a).every(v=>Number.isInteger(v)&&v>=1&&v<=12),pos+": Startwert");
    while(s.grad<10){const v=vorschlag(s);befoerdern(s,v)}
    soll(Object.entries(s.a).every(([x,v])=>v<=grenze(s,x)&&v>=s.start[x]),pos+": Grenze");soll(Object.values(s.skills).every(n=>n<=3),pos+": Skill-Stufe");soll(pos=="K"||pos=="P"||Object.values(s.skills).reduce((a,n)=>a+n,0)==10,pos+": nicht zehn Skill-Stufen");
    soll(s.body[0]>=120&&s.body[0]<=230&&s.body[1]>=60&&s.body[1]<=200,pos+" "+volk+": Körper "+s.body)}}}
 const s=anwaerter("WR",{typ:"sprinter",talent:3});
 wirft(()=>befoerdern(s,{skill:"yac"}),"Stufe II vor K 3");wirft(()=>befoerdern(s,{skill:"kapitaen"}),"Kapitän vor K 5");wirft(()=>befoerdern(s,{skill:"anchor"}),"fremder Skill");
 wirft(()=>befoerdern(s,{werte:{cat:4}}),"zu viele Punkte");wirft(()=>befoerdern(s,{werte:{rte:2}}),"Nebenwert kostet doppelt");
 const c=s.a.rte;befoerdern(s,{skill:"traffic",werte:{rte:1}});soll(s.a.rte==c+1&&s.rest==1&&s.grad==2&&s.skills.traffic==1,"freie Wahl");
 for(const g of[1,10,ligaGrade()]){teamErzeugen("probe","Probe",g);soll(Object.keys(TEAMS_O.probe.kader).length+Object.keys(TEAMS_D.probe.kader).length==43,"Kader nicht 43");
  const t=teamLesen(teamText("probe","probe","x"));soll(!t.fehlen.length,"Export");
  for(let i=0;i<40;i++){newGame();G.teamO=G.teamD="probe";setup();choose(PLAYS[i*7%PLAYS.length].id);lineUp();snap();soll(ablaufen(),"hängt")}}
 teamErzeugen("a","a",1);teamErzeugen("b","b",5);G.teamO="a";G.teamD="b";soll(staerkePlus(0)>0&&Math.abs(staerkePlus(0)+staerkePlus(1))<1e-9,"Dämpfung");G.teamO="falken";G.teamD="liga";soll(staerkePlus(0)==0,"Grundteams unverändert");
 return[...f].slice(0,12)});
console.log(fehler.join("\n")||"Laufbahn in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(fehler.length||err.length?1:0)})();
