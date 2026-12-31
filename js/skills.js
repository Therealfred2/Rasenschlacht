// SKILLS: alle Techniken mit Zeichen und Gruppe, höchstens 3 Stufen. Ein neuer Skill braucht nur hier einen Eintrag (und seine Wirkung).
// grund: kann jeder. technik: jeder, aber ohne Skill mit Abzug. spezial: nur mit Skill.
const GRUPPEN_NAME={grund:"Grundaktion",technik:"Technik",spezial:"Spezialität"};
// vorteil: welche Werte sich messen [Rusher, Blocker]; durch/druck: erleichtert Durchbruch oder Druck;
// preis: was ein klar verlorener Versuch kostet (kipp: Pancake schon früher, halt: so viele Ticks festgehalten)
const AKTIONEN={
 rip:{sym:"↑",name:"Rip",gruppe:"grund",vorteil:["str","str"],durch:0,druck:0,kipp:0,halt:4},
 swim:{sym:"≈",name:"Swim",gruppe:"technik",vorteil:["agi","agi"],durch:1,druck:0,kipp:2,halt:4},
 club:{sym:"✚",name:"Club",gruppe:"technik",vorteil:["str","pbk"],durch:0,druck:1,kipp:0,halt:9},
 spin:{sym:"⟳",name:"Spin",gruppe:"spezial",vorteil:["agi","pas"],durch:2,druck:0,kipp:5,halt:7}};
// Konter der Blocker im Passschutz; gegen: Handtechnik oder Laufweg, gegen den der Konter passt
const KONTER={
 anchor:{sym:"⚓",name:"Anchor",gruppe:"grund",gegen:["rip","bull"]},
 punch:{sym:"●",name:"Punch",gruppe:"technik",gegen:["swim","club"]},
 mirror:{sym:"⇆",name:"Mirror",gruppe:"technik",gegen:["spin","speed","inside"]},
 cut:{sym:"✂",name:"Cut Block",gruppe:"spezial",gegen:[]}};
// Moves der Ballträger; wert: womit gewürfelt wird
const LAUFMOVES={
 juke:{sym:"↝",name:"Juke",gruppe:"grund",wert:c=>c.a.agi+1,info:"leichter"},
 truck:{sym:"▲",name:"Truck",gruppe:"grund",wert:c=>c.a.str,info:"bei Misserfolg noch ein halber Yard"},
 stiff:{sym:"✋",name:"Stiff Arm",gruppe:"technik",wert:c=>c.a.str+1,info:"Kraft, Ball nur in einem Arm"},
 wirbel:{sym:"↻",name:"Spin Move",gruppe:"spezial",wert:c=>c.a.agi+2,info:"am schwersten zu fassen, sonst Raumverlust"}};
// Wurftechniken des QB: spiral, wie oft der Ball als enge Spirale fliegt; quick, wie viel kürzer er ausholt;
// onrun, wie wenig ihn das Werfen in der Bewegung stört
const WURF={spiral:{sym:"✦",name:"Tight Spiral",gruppe:"technik"},
 quick:{sym:"↯",name:"Quick Release",gruppe:"technik"},
 onrun:{sym:"⇝",name:"On the Run",gruppe:"technik"}};
// Fang-Techniken der Receiver, sie greifen von selbst
const FANG={
 traffic:{sym:"⁂",name:"Catch in Traffic",gruppe:"technik"},
 toetap:{sym:"⊥",name:"Toe Tap",gruppe:"technik"},
 highpoint:{sym:"⤒",name:"High Point",gruppe:"technik"},
 diving:{sym:"⤓",name:"Diving Catch",gruppe:"spezial"},
 onehand:{sym:"☝\uFE0E",name:"Einhand-Fang",gruppe:"spezial"}};
// Passverteidigung: swat und loose sind Entscheidungen, der Rest greift von selbst
const PASSD={
 swat:{sym:"✖",name:"Swat",gruppe:"technik"},
 loose:{sym:"✴\uFE0E",name:"Knock Loose",gruppe:"technik"},
 deflect:{sym:"Ψ",name:"Deflection",gruppe:"technik"},
 ballhawk:{sym:"◎",name:"Ballhawk",gruppe:"spezial"},
 lockdown:{sym:"▣",name:"Lockdown",gruppe:"spezial"}};
// Hit Stick (Linebacker und Safeties): wer ihn hat, trifft hart, ohne dafür schwerer zu fassen zu bekommen
const HARTTREFFEN={hitstick:{sym:"✺",name:"Hit Stick",gruppe:"technik"}};
// Skills einzelner Positionen. Ohne den Skill ändert sich nichts, jede Stufe wirkt (B.wirkung)
const POSITION={
 yac:{sym:"➟",name:"YAC Attack",gruppe:"technik"},
 pocket:{sym:"◇",name:"Pocket Presence",gruppe:"spezial"},
 shed:{sym:"⤴\uFE0E",name:"Shed",gruppe:"technik"},
 wrap:{sym:"∩",name:"Wrap Up",gruppe:"technik"}};
// Laufblock, wirkt wie die Positions-Skills nur mit Stufe (B.wirkung)
const LAUFBLOCK={
 drive:{sym:"⇧",name:"Drive Block",gruppe:"technik"},
 pull:{sym:"➠",name:"Pull Lead",gruppe:"technik"},
 second:{sym:"⇈",name:"Second Level",gruppe:"technik"},
 flach:{sym:"▬",name:"Pancake",gruppe:"spezial"},
 getlow:{sym:"▽",name:"Get Low",gruppe:"technik"}};
// Hechten nach einem Ballträger, der gerade außer Reichweite vorbeizieht (B.dive)
const HECHT={hecht:{sym:"⤵\uFE0E",name:"Diving Tackle",gruppe:"technik"}};
// Situations-Skills: nur mit Skill, und nur solange die Lage passt (leuchtendes Zeichen). Je Stufe +B.lage.jeStufe auf
// die Werte in LAGE_WERTE, zusammen höchstens B.lage.hoechst. seite: 0 nur Offense, 1 nur Defense
const knapp=()=>Math.abs(gameMode()?lead("h"):G.score-drillDeficit)<=B.lage.knapp;
const LAGE={
 clutch:{sym:"♛",name:"Clutch",gruppe:"spezial",wann:()=>knapp()&&(drillMode()||gameMode()&&G.quarter==4)},
 third:{sym:"③",name:"Third Down",gruppe:"spezial",wann:()=>G.dn>=3},
 redzone:{sym:"◈",name:"Red Zone",gruppe:"spezial",seite:0,wann:()=>yd(G.n)<=B.lage.redZone},
 goalline:{sym:"⊓",name:"Goal Line Stand",gruppe:"spezial",seite:1,wann:()=>yd(G.n)<=B.lage.goalLine},
 twomin:{sym:"◷",name:"Two-Minute",gruppe:"spezial",wann:()=>drillMode()||gameMode()&&lastTwo()},
 comeback:{sym:"↺",name:"Comeback Kid",gruppe:"spezial",seite:0,wann:()=>drillMode()?G.score<drillDeficit:gameMode()&&G.quarter>=3&&lead(G.poss)<0}};
const LAGE_WERTE=["agi","fus","str","run","pas","kon","rbk","pbk","prs","rst","tck","cat","rte","cov","acc","acm","acd","arm"];
// welche seiner Situations-Skills gerade wirken; in Special Teams keine
const lagenAktiv=(skills,side)=>stMode()?[]:Object.keys(skills||{}).filter(k=>LAGE[k]&&(LAGE[k].seite??side)==side&&LAGE[k].wann());
const lagenBonus=(skills,aktiv)=>Math.min(B.lage.hoechst,aktiv.reduce((s,k)=>s+skills[k]*B.lage.jeStufe,0));
// Allgemeine Skills, für jede Position (B.allgemein). Vom Kapitän zählt je Aufstellung nur der höchste, solange er spielt
const ALLGEMEIN={
 lunge:{sym:"♥",name:"Eisenlunge",gruppe:"spezial"},
 aufsteher:{sym:"↟",name:"Stehaufmännchen",gruppe:"spezial"},
 haende:{sym:"◍",name:"Sichere Hände",gruppe:"spezial"},
 kapitaen:{sym:"Ⓒ",name:"Kapitän",gruppe:"spezial"}};
// der Kapitän hebt die Mentalität aller, die mit ihm auf dem Feld stehen
function kapitaen(leute){
 const stufe=Math.max(0,...leute.map(p=>skillStufe(p,"kapitaen"))),K=B.allgemein.kapitaen;if(!stufe)return;
 for(const p of leute){p.kapitaen=stufe*K;for(const k of["run","pas","kon","dis"])p.a[k]=clamp(p.a[k]+p.kapitaen*B.skala.schritt,1,10)}}
// Special Teams, nur mit Skill (B.spezial)
const SPEZIAL={
 ice:{sym:"❄\uFE0E",name:"Ice in the Veins",gruppe:"spezial"},
 coffin:{sym:"⚰\uFE0E",name:"Coffin Corner",gruppe:"spezial"},
 retace:{sym:"★",name:"Return Ace",gruppe:"spezial"},
 gunner:{sym:"➹",name:"Gunner",gruppe:"spezial"},
 blockart:{sym:"⛊\uFE0E",name:"Block Artist",gruppe:"spezial"}};
const SKILL={...SPEZIAL,...ALLGEMEIN,...LAGE,...AKTIONEN,...KONTER,...LAUFMOVES,...WURF,...FANG,...PASSD,...POSITION,...LAUFBLOCK,...HECHT,...HARTTREFFEN};
const armFrei=(p,k)=>p.halt!="fest"||!B.halten.ohneArm.includes(k);
const skillStufe=(p,k)=>p.skills?.[k]||0;
// wer den Ball fest in beiden Armen hat, hat keine Hand frei für Stiff Arm oder Spin Move
const kannAktion=(p,k)=>(SKILL[k].gruppe!="spezial"||skillStufe(p,k)>0)&&!(p.halt=="fest"&&B.halten.ohneArm.includes(k));
// Zu- oder Abschlag aufs Duell: ohne Skill kostet eine Technik, Stufe 1 hebt das auf, darüber gibt es Boni
function aktionsBonus(p,k){
 const s=skillStufe(p,k),g=SKILL[k].gruppe,S=B.skills;
 return g=="grund"?s*S.jeStufe:s?(s-1)*S.jeStufe:-S.ohne}
const vorteil=(d,o,k)=>{const[a,b]=AKTIONEN[k].vorteil;return clamp((d.a[a]-o.a[b])*B.skills.jeWert,-1,1)};
// der Rusher nimmt, was ihm gegen diesen Blocker am meisten verspricht; eine Vorgabe geht vor
function waehleAktion(d,o){
 const vor=G.technik?.[d.key];if(vor&&kannAktion(d,vor))return vor;
 const l=Object.keys(AKTIONEN).filter(k=>kannAktion(d,k)).map(k=>[k,Math.max(.1,1+aktionsBonus(d,k)+vorteil(d,o,k))**2]);
 let r=rnd()*l.reduce((a,x)=>a+x[1],0);
 for(const[k,w]of l)if((r-=w)<=0)return k;
 return"rip"}
// Der Blocker liest die Technik (Pass-Awareness) und nimmt den passenden Konter, sonst sein Bestes
function waehleKonter(o,d,k){
 const vor=G.technik?.[o.key];if(vor&&kannAktion(o,vor))return vor;
 if(kannAktion(o,"cut")&&d.a.prs>o.a.pbk&&rnd()<B.skills.cutQuote)return"cut";
 const l=Object.keys(KONTER).filter(c=>c!="cut"),liest=d10()+o.a.pas>=B.skills.lesen;
 const wert=c=>aktionsBonus(o,c)+(liest&&konterPasst(c,k,d)?B.skills.passt:0)+rnd()*.5;
 return l.map(c=>[c,wert(c)]).sort((a,b)=>b[1]-a[1])[0][0]}
const konterPasst=(c,k,d)=>KONTER[c].gegen.includes(k)||KONTER[c].gegen.includes(d.move);
const konterBonus=(o,d,k,c)=>aktionsBonus(o,c)+(konterPasst(c,k,d)?B.skills.passt:0);
// Cut Block: der Blocker wirft sich an die Beine. Klappt es, liegt der Rusher, sonst ist er frei durch
function cutBlock(o,d){
 const x=d10()+o.a.pbk+aktionsBonus(o,"cut"),y=d10()+d.a.agi;fx(o,"cut");release(o,d);
 if(x>=y){umwerfen(d,"tackle");say(`${o.label} holt ${d.label} mit einem Cut Block von den Beinen.`)}
 else{d.beat=o;d.turned=true;o.stun=B.passblock.betaeubtNachDurchbruch;d.cool=G.t+B.passblock.betaeubtNachDurchbruch;say(`Cut Block daneben, ${d.label} ist durch!`)}}
// Welche Techniken dieser Spieler im Passschutz oder Rush einsetzen kann
const technikenVon=p=>Object.keys(p.side?AKTIONEN:KONTER).filter(k=>kannAktion(p,k));
// Vorgabe für einen eigenen Spieler vor dem Snap: automatisch → erste Technik → ...
function naechsteTechnik(p){
 const t=G.technik||={},l=[null,...technikenVon(p)],n=l[(l.indexOf(t[p.key]||null)+1)%l.length];
 if(n)t[p.key]=n;else delete t[p.key];render()}
// der Computer nimmt den Move, der ihm am meisten verspricht
function besterMove(c){
 return Object.keys(LAUFMOVES).filter(k=>kannAktion(c,k)).map(k=>[k,LAUFMOVES[k].wert(c)+aktionsBonus(c,k)]).sort((a,b)=>b[1]-a[1])[0][0]}
const skillText=p=>Object.entries(p.skills||{}).map(([k,s])=>`${SYM[k]} ${SKILL[k].name} ${"I".repeat(s)} <small>(${GRUPPEN_NAME[SKILL[k].gruppe]})</small>`).join(", ");
