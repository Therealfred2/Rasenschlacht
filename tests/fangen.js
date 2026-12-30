// Fang- und Defense-Skills: Duell, Wahl beim Pass, Deflections. Aufruf: node tests/fangen.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const r=await p.evaluate(()=>{still();startwert(8);const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)};
 const mk=(spr,groesse,skills={})=>({a:{spr},groesse,skills});
 soll(luftVorteil(mk(12,196),mk(6,180))==B.fangen.luftMax&&luftVorteil(mk(6,188),mk(6,188))==0,"Luftvorteil");
 soll(["traffic","highpoint","diving","onehand","swat","loose","deflect","ballhawk","lockdown"].every(k=>SKILL[k]&&SYM[k]),"Skills und Zeichen");
 // Ballqualität: kurz ohne Druck nie schlecht, Spirale nie bei schlechtem Wurf
 soll(BALL_TEXT.hoch&&SYM.spiral&&SYM.schlecht&&!spirale("schlecht"),"Ball-Zeichen");
 const zq={},bq=window.ballQualitaet;window.ballQualitaet=p=>{const q=bq(p);zq[q||"gut"]=(zq[q||"gut"]||0)+1;return q};
 // beide Seiten: du wählst, wenn ein Verteidiger dran ist
 const z={fang:0,ball:0,texte:{}};
 const waehle=l=>{const t=l.map(o=>o[0]).join("|");if(/Sicher fangen/.test(t))z.fang++;if(/Knock Loose/.test(t))z.ball++;return l[rnd()*l.length|0]};
 const merke=()=>{for(const[k,re]of Object.entries({ab:/an der Line ab|fälscht ab/,dive:/Diving Catch/,loose:/beim Fang heraus/,sichert:/sichert den Ball/}))if(re.test($("msg").textContent))z.texte[k]=(z.texte[k]||0)+1};
 // der Einhand-Fang steht nur kurz in der Meldung, deshalb direkt mitzählen
 const gf=window.gefangen;window.gefangen=(...x)=>{if(/einer Hand/.test(x[2]))z.texte.hand=(z.texte.hand||0)+1;return gf(...x)};
 const passes=PLAYS.filter(q=>q.type=="pass");
 for(let i=0;i<30;i++)for(const pl of passes){newGame();setup();choose(pl.id);lineUp();snap();soll(ablaufen(waehle),"hängt");merke()}
 setMode("def");for(let i=0;i<300;i++){G.n=30;G.fd=26;G.dn=1;setupDefense();snap();soll(ablaufen(waehle),"hängt (Defense)");merke()}
 soll(z.fang>0&&z.ball>0,"Wahl beim Pass");
 for(const k of["ab","dive","hand","loose","sichert"])soll(z.texte[k],"kommt nie vor: "+k);
 for(const k of["gut","hoch","niedrig","schlecht"])soll(zq[k],"Ball nie "+k);
 return{fehler:[...new Set(fehler)],...z,baelle:zq}});
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
