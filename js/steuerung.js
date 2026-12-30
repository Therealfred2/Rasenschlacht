// STEUERUNG: wer die Entscheidungen einer Seite trifft, du oder der Computer.
// Die Spielregeln fragen nur offCtl() und defCtl() und kennen den Modus nicht.
const defMode=()=>spielart()=="fg"?fgSetup.role=="block":stMode()?stSetup.role==(G.flipped?"punt":"return"):G.mode=="def"||G.mode=="game"&&G.poss=="a";
const HUMAN_OFF={
 pass(list,why){
  const o=list.map(({p,k})=>[`${p.label} ${p.route}, ${Math.round(wurfweite(p))} Yards: ${k}+${clocked()&&(p.x+G.off<4||p.x+G.off>17)?" · an der Linie":""}`,()=>throwTo(p,k)]);
  if(G.t<G.playdef.first+B.pass.letzteFrage)o.push(["Warten",()=>go()]);
  if(G.hurried||G.t>=G.playdef.first+B.pass.letzteFrage)o.push(["Ball wegwerfen",()=>throwAway()]);
  o.push(["Selbst laufen",()=>{G.carrier=G.pl[0];G.run=true;G.caught=G.t-12;say("Der QB läuft!");go()}]);
  ask(why,o)},
 // fragt nach dem Move des Ballträgers und meldet die Wahl an den Verteidiger weiter
 move(d,c,then){ask(`${d.label} will ${c.label} tackeln!${G.moves?` ${G.moves==1?"Zweiter":"Weiterer"} Move: schwerer als der vorige.`:""}`,Object.entries(LAUFMOVES).filter(([k])=>kannAktion(c,k)).map(([k,m])=>[`${m.name}${skillStufe(c,k)?" "+"I".repeat(skillStufe(c,k)):m.gruppe=="technik"?" (ungeübt)":""}: ${m.info}`,()=>then(k)]))},
 catchWahl:()=>askCatch(),
 beforeSnap(){}};
const CPU_OFF={
 pass(list,why){cpuPass(list.filter(x=>!x.p.down),G.t>=G.playdef.first+B.pass.letzteFrage,why.startsWith("Druck"))},
 move(d,c,then){then(besterMove(c))},
 catchWahl:()=>cpuCatch(),
 beforeSnap(){cpuAudible()}};
const HUMAN_DEF={
 handOff:()=>askGap(),
 throwInAir:()=>askBall(),
 // then(style) führt den Tackle aus
 style(d,c,then){ask(`#${d.nr} ${d.name} stellt ${c.label}!`,[["Sicher umklammern",()=>then("wrap")],["Hart treffen: Fumble möglich, leichter zu verfehlen",()=>then("hit")]])},
 asksFirst:true};
const CPU_DEF={handOff:()=>false,throwInAir:()=>cpuBall(),style(d,c,then){then()},asksFirst:false};
const offCtl=()=>defMode()?CPU_OFF:HUMAN_OFF,defCtl=()=>defMode()?HUMAN_DEF:CPU_DEF;
// Ein Verteidiger stellt den Ballträger: beide Seiten wählen, dann wird gewürfelt
function duel(d,c){
 const run=(move,style)=>{if(!tackle(d,c,move,style))go()};
 if(defCtl().asksFirst)offCtl().move(d,c,move=>defCtl().style(d,c,style=>run(move,style)));
 else offCtl().move(d,c,move=>run(move))}
