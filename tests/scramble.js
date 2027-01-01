// Der QB läuft selbst: er nimmt die Lücke, ein beweglicher läuft öfter und weiter, und hinter der Line darf er ausweichen.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const fehler=await p.evaluate(()=>{still();computerSpielt();startwert(6);const f=[],soll=(ok,t)=>{if(!ok)f.push(t)};
 const werte=(spd,agi)=>{TEAMS_O.probe={name:"Probe",kicker:"K1",punter:"P1",mod:{},kader:{QB:{...OFFP.QB,a:{...OFFP.QB.a,spd,agi}}}};let n=0,l=0,y=0;const pl=PLAYS.filter(q=>q.type=="pass"&&q.form<12);
  for(let i=0;i<500;i++){newGame();G.teamO="probe";G.teamD="liga";setup();choose(pl[i*37%pl.length].id);lineUp();snap();let lief=false;soll(ablaufen(undefined,()=>{if(G.carrier==G.pl[0])lief=true}),"hängt");n++;if(lief){l++;y+=G.gain||0}}return{anteil:l/n,schnitt:y/l}};
 const lahm=werte(3,4),flink=werte(13,12);soll(flink.anteil>lahm.anteil*1.8,"beweglicher QB läuft nicht öfter: "+JSON.stringify([lahm,flink]));soll(flink.schnitt>1.5,"Läufe bringen zu wenig: "+flink.schnitt);
 // Lücke: rechts steht alles voll, links ist frei
 newGame();setup();choose(PLAYS.find(q=>q.type=="pass"&&q.form==7).id);lineUp();snap();team(1).forEach((d,i)=>{d.eng=null;d.down=false;d.x=i<8?10+i*1.1:18;d.y=G.los-1});soll(gasse().x<9,"läuft in die volle Seite: "+gasse().x);
 // mit dem Ball in der Hand zählt ein Tackle hinter der Line weiter als Sack, der Move ist aber erlaubt
 qbLaeuft();G.phase="live";const qb=G.pl[0],d=team(1)[0];Object.assign(d,{x:qb.x,y:qb.y-.5,stun:0,cool:0});let gefragt=false;const alt=HUMAN_OFF.move;HUMAN_OFF.move=(a,c,then)=>{gefragt=true;then(null)};tackleAttempts(qb,qb);HUMAN_OFF.move=alt;soll(gefragt,"hinter der Line kein Move");
 return f});
console.log(fehler.join("\n")||"Scramble in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(fehler.length||err.length?1:0)})();
