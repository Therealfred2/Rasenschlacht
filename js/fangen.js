// FANGEN: das Duell um den Ball in der Luft und die Deflections an der Line.
// Wer kommt höher an den Ball: Sprungkraft und Größe im Vergleich
const luftVorteil=(p,d)=>{const F=B.fangen;return clamp((p.a.spr-d.a.spr)*F.jeSprung+(p.groesse-d.groesse)*F.jeCm,-F.luftMax,F.luftMax)};
// Zu- oder Abschlag für den Receiver: mit Körperkontakt zählt Catch in Traffic, sonst High Point
const fangDuell=(p,d)=>luftVorteil(p,d)+aktionsBonus(p,dist(p,d)<B.fangen.koerper?"traffic":"highpoint");
// Ein Rusher in der Wurfbahn bekommt die Hände an den Ball, auch wenn er geblockt wird
function deflection(p){
 const qb=G.pl[0],F=B.fangen,lx=p.x-qb.x,ly=p.y-qb.y,l=Math.hypot(lx,ly)||1;
 return team(1).find(d=>{
  if(!d.rush||d.down)return false;
  const vor=((d.x-qb.x)*lx+(d.y-qb.y)*ly)/l,seit=Math.abs((d.x-qb.x)*ly-(d.y-qb.y)*lx)/l;
  if(vor<.3||vor>F.deflWeit||seit>F.deflBreit)return false;
  return rnd()<clamp(F.deflBasis+(d.a.spr-6)*F.deflJeSprung+(d.groesse-192)*F.deflJeCm+aktionsBonus(d,"deflect")*F.deflJeStufe,0,F.deflMax)})}
// Meist fällt der Ball zu Boden, selten fängt ihn ein anderer Verteidiger in der Nähe
function abgefaelscht(d){
 const F=B.fangen,m=nearest(d,team(1).filter(o=>o!=d&&free(o)));G.thrower=null;fx(d,"deflect");inc(d,"Abgewehrt");
 if(m&&dist(m,d)<F.abprallWeit&&rnd()<F.deflInt&&d10()+m.a.cat>=B.ball.fangInt)return interception(m,`${d.label} fälscht ab, ${m.label} fängt den Ball!`);
 finish(`${d.label} fälscht den Pass an der Line ab.`,G.n)}
