// kurze Texte für die Knöpfe: Wie schwer der Move ist, zeigt die Chance
const MOVEINFO={juke:"",truck:"Sonst noch ½ Yard",stiff:"Ball nur in einem Arm",wirbel:"Sonst Raumverlust"};
// STEUERUNG: wer die Entscheidungen einer Seite trifft, du oder der Computer.
// Die Spielregeln fragen nur offCtl() und defCtl() und kennen den Modus nicht.
const defMode=()=>spielart()=="fg"?fgSetup.role=="block":stMode()?stSetup.role==(G.flipped?"punt":"return"):G.mode=="def"||G.mode=="game"&&G.poss=="a";
// ein Ziel zur Auswahl: als Text und mit den Angaben für die Knöpfe
function passKnopf(p,k){
 const yards=Math.round(wurfweite(p)),linie=anDerLinie(p)||clocked()&&(p.x+G.off<4||p.x+G.off>17),quer=querWurf(p),rueck=nachHinten(p,G.pl[0].y);
 const w=nebenBlick(p),blickt=!p.read?"":p==aktuellerRead()?"im Blick":w<=0?"":w<=B.blick.rand?"am Rand des Blicks":"weit aus dem Blick";
 const text=`${p.label} ${p.route}, ${yards} Yards: ${k}+${blickt?" · "+blickt:""}${linie?" · an der Linie":""}${quer?" · quer":""}${rueck?" · Rückpass!":""}`;
 const info=`${p.route}, ${yards} Yards${blickt?", "+blickt:""}${linie?", an der Linie":""}${quer?", gegen die Laufrichtung":""}${rueck?". Rückpass!":""}`;
 return[text,()=>throwTo(p,k),{chance:(11-k)/10,wurf:k+"+",titel:p.read?`${p.read}. ${p.label}`:p.label,info}]}
const HUMAN_OFF={
 pass(list,why){
  // der aktuelle Read steht oben, der Rest nach Schwierigkeit
  const z=aktuellerRead(),o=[...list].sort((a,b)=>(b.p==z)-(a.p==z)).map(({p,k})=>passKnopf(p,k));
  if(!G.pl[0].roll&&!G.playdef.screen)for(const[seite,wohin]of[[-1,"links"],[1,"rechts"]])o.push([`Nach ${wohin} rausrollen`,()=>rollAus(seite)]);
  if(G.t<G.playdef.first+B.pass.letzteFrage)o.push([z&&z.read<G.reads.length&&!G.playdef.screen&&!G.playdef.bubble?"Warten: Blick geht weiter":"Warten",()=>go()]);
  if(G.hurried||G.t>=G.playdef.first+B.pass.letzteFrage)o.push(["Ball wegwerfen",()=>throwAway()]);
  o.push(["Selbst laufen",()=>{qbLaeuft();go()}]);
  const frage=z?`${why} Blick auf Read ${z.read}.`:why;
  ask(mitZip()?`${frage} Der QB steht im Step-up: Der Ball kommt mit mehr Zip.`:frage,o)},
 // fragt nach dem Move des Ballträgers und meldet die Wahl an den Verteidiger weiter
 move(d,c,then){ask(`${d.label} will ${c.label} tackeln! Ball: ${HALTUNG[haltungVon(c)]}.${G.moves?` ${G.moves==1?"Zweiter":"Weiterer"} Move: schwerer als der vorige.`:""}`,Object.entries(LAUFMOVES).filter(([k])=>kannAktion(c,k)).map(([k,m])=>[`${m.name}${skillStufe(c,k)?" "+"I".repeat(skillStufe(c,k)):m.gruppe=="technik"?" (ungeübt)":""}: ${m.info}`,()=>then(k),{chance:1-tackleChance(d,c,k),info:MOVEINFO[k]}]).concat([["Ball sichern: kein Move, kaum Fumble, etwas langsamer",()=>then("sichern"),{chance:1-tackleChance(d,c,null),info:"Kaum Fumble, langsamer"}]],kannSlide(c)?[["Slide: Spielzug endet hier, kein Tackle, kein Fumble",()=>then("slide")]]:[]))},
 catchWahl:()=>askCatch(),
 beforeSnap(){}};
const CPU_OFF={
 pass(list,why){cpuPass(list.filter(x=>!x.p.down),G.t>=G.playdef.first+B.pass.letzteFrage,why.startsWith("Druck"))},
 // mit Führung im letzten Viertel geht der Ball vor Raumgewinn
 move(d,c,then){then(slideLieber(c)?"slide":gameMode()&&G.quarter==4&&lead(G.poss)>0?"sichern":besterMove(c))},
 catchWahl:()=>cpuCatch(),
 beforeSnap(){cpuAudible()}};
const HUMAN_DEF={
 handOff:()=>askGap(),
 throwInAir:()=>askBall(),
 hechtPD:()=>askHechtPD(),
 // then(style) führt den Tackle aus
 style(d,c,then){ask(`#${d.nr} ${d.name} stellt ${c.label}!`,[["Sicher umklammern",()=>then("wrap")],[skillStufe(d,"hitstick")?`Hit Stick ${"I".repeat(skillStufe(d,"hitstick"))}: Fumble wahrscheinlicher, kein Fallen nach vorn`:"Hart treffen: Fumble möglich, leichter zu verfehlen",()=>then("hit")]])},
 // Diving Tackle; true, wenn das Spiel wartet oder der Spielzug vorbei ist
 dive(d,c,los){d.gehechtet=true;ask(`${c.label} zieht an #${d.nr} ${d.name} vorbei!`,[[`Hechten${skillStufe(d,"hecht")?" "+"I".repeat(skillStufe(d,"hecht")):" (ungeübt)"}: letzte Chance, daneben liegst du`,()=>{if(!los())go()},{chance:tackleChance(d,c,null,null,true)}],["Dranbleiben",()=>go()]]);return true}};
const CPU_DEF={handOff:()=>false,throwInAir:()=>cpuBall(),hechtPD:()=>cpuHechtPD(),style(d,c,then){then(selbstStil(d))},
 dive(d,c,los){return(skillStufe(d,"hecht")||!team(1).some(x=>x!=d&&free(x)&&x.y<c.y-1))&&los()}};
const offCtl=()=>defMode()?CPU_OFF:HUMAN_OFF,defCtl=()=>defMode()?HUMAN_DEF:CPU_DEF;
// Ein Verteidiger stellt den Ballträger: beide Seiten wählen, dann wird gewürfelt
function duel(d,c){
 const run=(move,style)=>{if(move=="sichern"){c.sichert=true;c.halt="fest";move=null}if(!tackle(d,c,move,style))go()};
 // beim Slide gibt es nichts mehr zu stellen
 offCtl().move(d,c,move=>move=="slide"?qbSlide(c):defCtl().style(d,c,style=>run(move,style)))}
