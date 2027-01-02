// Messung: Verteilung der Raumgewinne bei Läufen und Fängen, wie oft bleibt es bei einem großen Spielzug?
// Aufruf: node tests/messung/lauf.js '{"heute":"","Variante":"Code"}' [lauf,pass] [Spielzüge je Block]
const{verteilt}=require('../kern');
function block({seed,art,code,n}){eval(code);still();computerSpielt();window.draw=()=>{};startwert(seed);setMode("def");const z={n:0,y:0,neg:0,v4:0,v10:0,v20:0,v40:0,td:0,brech:0,zug:0,t15:0,t15w:0,hinten:0};
 const tk=tackleAttempts,tw=tackle;tackle=function(d,c,...r){const c0=c;if(c0==G.carrier){z.zug++}const e=tw(d,c,...r);if(!e&&c0==G.carrier&&!c0.down)z.brech++;return e};
 const pool=PLAYS.filter(p=>p.form<12&&(art=="lauf"?p.type!="pass"&&!p.reverse:p.type=="pass"));
 for(let i=0;i<n;i++){const pl=pool[(i*7+seed)%pool.length];G.teamO="falken";G.teamD="liga";G.dn=1;G.n=32;G.fd=28;G.nextOff=0;G.newDrive=false;const alt=cpuPlay;cpuPlay=()=>pl;setupDefense();cpuPlay=alt;
  const s=coachDefense()[i%3]||["43","c3","none"];pickDefense({front:s[0],cover:s[1],pressure:s[2]});snap();let m15=false;
  ablaufen(undefined,()=>{const c=G.carrier;if(c&&!m15&&yd(G.los-c.y)>=15){m15=true;z.t15++;if(!team(1).some(d=>free(d)&&d.y<c.y))z.hinten++}});
  if(art!="lauf"&&!(G.thrower&&G.carrier&&G.carrier!=G.pl[0]&&!G.ausgang.interception))continue;
  const y=G.gain||0;z.n++;z.y+=y;if(y<=0)z.neg++;if(y>=4)z.v4++;if(y>=10)z.v10++;if(y>=20){z.v20++}if(y>=40)z.v40++;if(G.ausgang.td)z.td++}
 return z}
(async()=>{const V=JSON.parse(process.argv[2]),J=[],E={};for(const k in V)for(const art of(process.argv[3]||"lauf").split(","))for(let i=0;i<8;i++)J.push({k,art,code:V[k],seed:i+1,n:+process.argv[4]||500});
 const{err}=await verteilt(J,block,{fertig(s,j){const e=E[j.k+" "+j.art]||={};for(const q in s)e[q]=(e[q]||0)+s[q]}});
 for(const k in E){const e=E[k],p=q=>(100*e[q]/e.n).toFixed(1);console.log(k.padEnd(22),"Ø",(e.y/e.n).toFixed(2),"<=0",p("neg"),"4+",p("v4"),"10+",p("v10"),"20+",p("v20"),"40+",p("v40"),"TD",p("td"),"| Tackles gebrochen",(100*e.brech/e.zug).toFixed(0)+"%","| 15 Yds erreicht",p("t15"),"davon niemand davor",(100*e.hinten/(e.t15||1)).toFixed(0)+"%","n",e.n)}console.log(JSON.stringify(err.slice(0,2)))})()
