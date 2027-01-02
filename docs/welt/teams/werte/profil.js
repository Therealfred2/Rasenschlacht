// Gemeinsames für werte.js und liga.js: Profil lesen und daraus mit der Laufbahn des Spiels einen Kader bauen
const fs=require('fs');
const laden=(team,ort=__dirname)=>{const roh=fs.readFileSync(`${ort}/${team}.tsv`,'utf8').trim().split('\n').map(z=>z.split('\t')),kopf=roh[1];
 return{name:roh[0][1],wurf:+(roh[0][3]||0),profile:roh.slice(2).map(z=>Object.fromEntries(kopf.map((k,i)=>[k,z[i]||""])))}};
// läuft in der Seite
function vorbereiten(){
 const liste=(t,o)=>t.split(",").map(x=>x.trim()).filter(Boolean).map(n=>{const k=Object.keys(o).find(k=>(o[k].name||o[k])==n);if(!k)throw Error("unbekannt: "+n);return k});
 window.posVon=p=>{const r=p.Rolle;return({LT:"OL",LG:"OL",C:"OL",RG:"OL",RT:"OL",OT:"OL",OG:"OL",DE:"DL",DT:"DL",NT:"DL",WILL:"LB",MIKE:"LB",SAM:"LB",OLB:"LB",SS:"S",FS:"S",Nickel:"CB"})[r]||r};
 window.bauen=(p,{wuensche=true,r=rnd}={})=>{
  const pos=posVon(p),typ=Object.keys(ARCHETYP[pos]).find(k=>ARCHETYP[pos][k].name==p.Archetyp);if(!typ)throw Error(p.Name+": Archetyp "+p.Archetyp);
  const s=anwaerter(pos,{typ,volk:p.Volk,talent:+p.Talent,r}),offen=liste(p["Wunsch-Skills"],SKILL),stark=liste(p.Stark,ATTR),schwach=liste(p.Schwach,ATTR);
  for(const k of offen)if(!LERNBAR[pos].includes(k))throw Error(`${p.Name}: ${SKILL[k].name} kann ${pos} nicht lernen`);
  for(const k of[...stark,...schwach])if(!(k in s.a))throw Error(`${p.Name}: ${ATTR[k]} fehlt bei ${pos}`);
  while(s.grad<+p.Grad){
   if(!wuensche){befoerdern(s,vorschlag(s,r));continue}
   const i=offen.findIndex(k=>darfSkill(s,k)),skill=i<0?null:offen.splice(i,1)[0],werte={};let da=AUFSTIEG.punkte+(s.rest||0);
   for(let n=0;n<20&&da>0;n++){const l=Object.keys(s.a).filter(k=>!schwach.includes(k)&&s.a[k]+(werte[k]||0)<grenze(s,k)&&preis(s,k)<=da&&!(pos=="DL"&&k=="cov"));if(!l.length)break;
    const k=ziehe(l,k=>stark.includes(k)?10:typVon(s).stark.includes(k)?5:1,r);werte[k]=(werte[k]||0)+1;da-=preis(s,k)}
   befoerdern(s,{skill,werte})}
  s.uebrig=offen.map(k=>SKILL[k].name);s.stark=stark;s.schwach=schwach;return s};
 // der typischste von vielen Würfen: am nächsten am Durchschnitt aller Werte. So bekommt kein Team im fertigen Spiel Würfelpech
 // wurf: so viele Punkte je Wert über (+) oder unter (−) dem Durchschnitt liegt das Ziel, zum Abstimmen der Teams
 window.typisch=(p,wurf=0,n=300)=>{const l=Array.from({length:n},()=>bauen(p)),k=Object.keys(l[0].a),m=Object.fromEntries(k.map(k=>[k,l.reduce((a,s)=>a+s.a[k],0)/n+wurf])),kg=l.reduce((a,s)=>a+s.body[1],0)/n;
  const weit=s=>k.reduce((a,k)=>a+(s.a[k]-m[k])**2,0)+((s.body[1]-kg)/4)**2;return l.reduce((a,s)=>weit(s)<weit(a)?s:a)};
 // mit allen 43 Spielern gilt der Kader als frei: niemand kommt aus dem Grundkader
 window.anlegen=(key,profile,opt)=>{const k={};for(const p of profile){const id=p.Platz=="K"?"K1":p.Platz=="P"?"P1":p.Platz,s=opt?.typisch?typisch(p,opt.wurf):bauen(p,opt);k[id]={name:p.Name,spitz:p.Spitzname,nr:+p.Nr,role:p.Rolle,a:s.a,skills:s.skills,body:s.body,art:p.Archetyp,laufbahn:s}}
  kaderAnmelden(key,key,k);TEAMS_O[key].frei=TEAMS_D[key].frei=true;return[TEAMS_O[key].grad,TEAMS_D[key].grad]}}
module.exports={laden,vorbereiten};
