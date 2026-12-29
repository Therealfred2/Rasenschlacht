// SKILLS: Handtechniken im Pass Rush, in drei Gruppen mit höchstens 3 Stufen.
// grund: kann jeder. technik: jeder, aber ohne Skill mit Abzug. spezial: nur mit Skill.
const GRUPPEN_NAME={grund:"Grundaktion",technik:"Technik",spezial:"Spezialität"};
// vorteil: welche Werte sich messen [Rusher, Blocker]; durch/druck: erleichtert Durchbruch oder Druck;
// preis: was ein klar verlorener Versuch kostet (kipp: Pancake schon früher, halt: so viele Ticks festgehalten)
const AKTIONEN={
 rip:{name:"Rip",gruppe:"grund",vorteil:["str","str"],durch:0,druck:0,kipp:0,halt:4},
 swim:{name:"Swim",gruppe:"technik",vorteil:["agi","agi"],durch:1,druck:0,kipp:2,halt:4},
 club:{name:"Club",gruppe:"technik",vorteil:["str","pbk"],durch:0,druck:1,kipp:0,halt:9},
 spin:{name:"Spin",gruppe:"spezial",vorteil:["agi","pas"],durch:2,druck:0,kipp:5,halt:7}};
const skillStufe=(p,k)=>p.skills?.[k]||0;
const kannAktion=(p,k)=>AKTIONEN[k].gruppe!="spezial"||skillStufe(p,k)>0;
// Zu- oder Abschlag aufs Duell: ohne Skill kostet eine Technik, Stufe 1 hebt das auf, darüber gibt es Boni
function aktionsBonus(p,k){
 const s=skillStufe(p,k),g=AKTIONEN[k].gruppe,S=B.skills;
 return g=="grund"?s*S.jeStufe:s?(s-1)*S.jeStufe:-S.ohne}
const vorteil=(d,o,k)=>{const[a,b]=AKTIONEN[k].vorteil;return clamp((d.a[a]-o.a[b])*B.skills.jeWert,-1,1)};
// der Rusher nimmt, was ihm gegen diesen Blocker am meisten verspricht; eine Vorgabe geht vor
function waehleAktion(d,o){
 const vor=G.technik?.[d.key];if(vor&&kannAktion(d,vor))return vor;
 const l=Object.keys(AKTIONEN).filter(k=>kannAktion(d,k)).map(k=>[k,Math.max(.1,1+aktionsBonus(d,k)+vorteil(d,o,k))**2]);
 let r=rnd()*l.reduce((a,x)=>a+x[1],0);
 for(const[k,w]of l)if((r-=w)<=0)return k;
 return"rip"}
// Vorgabe für einen eigenen Rusher vor dem Snap: automatisch → Rip → Swim → ...
function naechsteTechnik(p){
 const t=G.technik||={},l=[null,...Object.keys(AKTIONEN).filter(k=>kannAktion(p,k))],n=l[(l.indexOf(t[p.key]||null)+1)%l.length];
 if(n)t[p.key]=n;else delete t[p.key];render()}
const skillText=p=>Object.entries(p.skills||{}).map(([k,s])=>`${SYM[k]} ${AKTIONEN[k].name} ${"I".repeat(s)} <small>(${GRUPPEN_NAME[AKTIONEN[k].gruppe]})</small>`).join(", ");
