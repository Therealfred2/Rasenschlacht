// TRIPLE OPTION: der QB liest einen ungeblockten Verteidiger (Read) und übergibt dem Fullback oder zieht den Ball.
// Läuft er nach außen, kann er selbst weiterlaufen oder zum mitlaufenden Back pitchen. Zahlen in B.option.
// G.option: {s: Seite (-1/1), key: Read-Verteidiger, pitch: Back für den Pitch, stufe: "mesh", "lauf" oder "aus", ab, fragen}
function startOption(los){
 const s=G.gap<10.5?-1:1,vorn=d=>d.y>los-2.5,aussen=(a,b)=>(b.x-a.x)*s;
 const l=team(1).filter(d=>d.pos!="DB"&&!d.spy&&(d.x-10.5)*s>1).sort(aussen);
 G.option={s,key:l.find(vorn)||l[0]||null,pitch:team(0).filter(p=>p.pos=="RB"&&p!=G.runner).sort(aussen).pop()||null,stufe:"mesh",ab:0,fragen:0}}
// den Read-Verteidiger blockt niemand, solange der QB ihn liest
const ungeblockt=d=>!!G.option&&G.option.key==d&&(G.option.stufe=="mesh"||G.t<G.option.ab+B.option.frei);
// liest der QB die Bewegung des Verteidigers richtig?
const liest=()=>rnd()<clamp(B.option.lesen+G.pl[0].a.run*B.option.jeAwareness,0,.95);
// worauf ein Verteidiger des Computers geht; wenig Disziplin: eher auf den ersten, der ihm den Ball zeigt
const beisst=d=>rnd()<clamp(B.option.beisst+(B.skala.mitteIntern-d.a.dis)*B.option.jeDisziplin+(d.aggressive?.15:0),.15,.85);
const gebunden=(d,ticks)=>{d.stun=Math.max(d.stun,ticks)};
// Wege von QB und Pitch-Back; true, wenn der Spieler hier gezogen wurde
function optionWeg(p){
 const o=G.option,O=B.option,qb=G.pl[0];if(!o||o.stufe=="aus")return false;
 if(p==qb){
  if(o.stufe=="mesh"){moveTo(p,{x:10.5+o.s*.7,y:G.los+1.7},.8);return true}
  // ist der Weg nach vorn offen, biegt er sofort ab; der Back bleibt für den Pitch neben ihm
  if((p.x-10.5)*o.s>O.biegt&&!team(1).some(d=>free(d)&&!d.stun&&dist(d,{x:p.x+o.s*.5,y:p.y-1.8})<O.offen))return false;
  // er wartet kurz auf den Back, damit der Pitch möglich bleibt
  const da=!o.pitch||o.pitch.down||(o.pitch.x-p.x)*o.s>=O.aussen;moveTo(p,{x:fit(10.5+o.s*O.weit),y:G.los+1},da?1:O.warten);
  if((p.x-10.5)*o.s>O.wende)o.stufe="aus"; // außen angekommen: ab hier läuft er frei
  return true}
 if(p==o.pitch){const qx=o.stufe=="mesh"?10.5-o.s*1:qb.x+o.s*O.abstand;moveTo(p,{x:clamp(qx,1-G.off,20-G.off),y:Math.max(qb.y+O.dahinter,G.los+2.5)},O.motion);return true}
 return false}
// der Read-Verteidiger wartet ab, wohin der Ball geht
const optionWartet=d=>G.option?.stufe=="mesh"&&d==G.option.key&&(moveTo(d,{x:G.gap+G.option.s*1.7,y:G.los-.2},.7),true);
// je Takt; true, wenn eine Entscheidung fiel oder offen ist
function optionTakt(){
 const o=G.option,O=B.option,qb=G.pl[0];if(!o||G.lose)return false;o.frage=null;
 if(o.stufe=="mesh"){if(G.t<O.mesh)return false;optionRead();return true}
 if(G.carrier!=qb||!o.pitch||o.pitch.down||o.pitch.eng||o.fragen>=O.fragen||G.t<o.naechste||qb.y<G.los-O.pitchBis)return false;
 const d=nearest(qb,team(1).filter(d=>free(d)&&!d.stun&&d.y<qb.y+1.5)),l=dist(qb,o.pitch);
 if(!d||dist(d,qb)>O.stellen||l>O.pitchWeit||o.pitch.y<qb.y-.1||(o.pitch.x-qb.x)*o.s<O.aussen)return false;
 o.fragen++;o.naechste=G.t+O.pause;optionPitch(d);return true}
// erste Entscheidung: Übergabe an den Fullback oder ziehen
function optionRead(){
 const o=G.option,k=o.key,geben=dive=>{
  const r=G.runner,O=B.option,qb=G.pl[0];o.ab=G.t;o.naechste=G.t+O.pitchFrueh;if(k)k.rush=true;
  if(!dive&&r){G.carrier=G.ball=r;G.run=true;o.stufe="aus";if(k&&o.wahl=="qb")gebunden(k,O.draussen);say(`Übergabe an ${r.label}.`)}
  else{G.carrier=G.ball=qb;G.run=true;G.gap=null;o.stufe="lauf";say(`${qb.label} zieht den Ball!`);
   if(k&&o.wahl=="dive")gebunden(k,O.drinnen);
   // wer wenig Disziplin hat, geht auch auf den Fullback
   for(const d of team(1))if(d!=k&&d.pos=="LB"&&!d.eng&&beisst(d))gebunden(d,O.lb)}
  go()};
 if(!k)return geben(true);
 o.frage=k;
 defCtl().optionKey(k,"read",w=>{o.wahl=w=="erster"?"dive":"qb";offCtl().option(k,"read",liest()?o.wahl:null,zieht=>geben(zieht))})}
// zweite Entscheidung: selbst laufen oder Pitch
function optionPitch(d){
 const o=G.option,O=B.option,qb=G.pl[0],b=o.pitch;o.frage=d;
 defCtl().optionKey(d,"pitch",w=>{const wahl=w=="erster"?"qb":"pitch";offCtl().option(d,"pitch",liest()?wahl:null,pitch=>{
  if(!pitch){if(wahl=="pitch")gebunden(d,O.gebunden);o.stufe="aus";say(`${qb.label} läuft selbst!`);return go()}
  o.stufe="aus";o.fragen=O.fragen;
  const eng=dist(d,qb)<O.druckAb?O.druck:0;
  if(d10()+(qb.a.kon+b.a.kon)/2<=O.fumbleBis+eng){fumble(b,"Der Pitch misslingt!");return go()}
  G.carrier=G.ball=b;G.gap=b.y>G.los-1?fit(10.5+o.s*Math.max(O.pitchZiel,(b.x-10.5)*o.s)):null;if(wahl=="qb")gebunden(d,O.gebunden);b.antritt=O.antritt;
  say(`Pitch auf ${b.label}!`);go()})})}
// ---------- Fragen ----------
const optionGesehen=(d,art,sieht)=>{const wer=`#${d.nr} ${d.name}`;return!sieht?`${wer} ist schwer zu lesen.`:art=="read"?sieht=="dive"?`${wer} schießt nach innen auf den Fullback.`:`${wer} bleibt außen und wartet auf den QB.`:sieht=="qb"?`${wer} geht auf den QB.`:`${wer} deckt den Pitch.`};
Object.assign(HUMAN_OFF,{option(d,art,sieht,then){
 const r=art=="read"?G.runner:G.option.pitch,uebergabe=[art=="read"?`Übergabe an ${r.label}`:`Pitch auf ${r.label}`,()=>then(art!="read")],selbst=[art=="read"?"Ziehen und nach außen laufen":"Selbst weiterlaufen",()=>then(art=="read")];
 ask(optionGesehen(d,art,sieht),[uebergabe,selbst])}});
Object.assign(CPU_OFF,{option(d,art,sieht,then){
 const weg=sieht?sieht==(art=="read"?"dive":"qb"):rnd()<.5; // der Verteidiger geht auf den, der den Ball gerade hat oder zuerst bekäme
 then(weg)}});
Object.assign(HUMAN_DEF,{optionKey(d,art,then){
 const wer=`#${d.nr} ${d.name}`,pb=G.option.pitch;
 ask(art=="read"?`Option! ${wer} steht frei. Wen nimmt er?`:`${wer} stellt den QB. Hinter ihm wartet ${pb.label} auf den Pitch.`,
  art=="read"?[["Nach innen: den Fullback stoppen",()=>then("erster")],["Außen bleiben: auf den QB warten",()=>then("zweiter")]]:[["Auf den QB",()=>then("erster")],["Den Pitch decken",()=>then("zweiter")]])}});
Object.assign(CPU_DEF,{optionKey(d,art,then){then(beisst(d)?"erster":"zweiter")}});
