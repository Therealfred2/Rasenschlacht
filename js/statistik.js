// STATISTIK: was je Spieler gezählt wird, nach Kategorien geordnet.

const hoch=(p,k,v)=>{const s=G.st[p.key]||={};s[k]=Math.max(s[k]??v,v)};
const n=(s,k)=>s[k]||0;
const schnitt=(y,c)=>c?fmt(y/c):"–";
// Passer Rating nach NFL-Formel
function rating(s){
 const a=n(s,"Passversuche");if(!a)return"–";
 const teil=v=>clamp(v,0,2.375);
 return fmt((teil((n(s,"Pässe komplett")/a-.3)*5)+teil((n(s,"Passing Yards")/a-3)*.25)+teil(n(s,"Pass TD")/a*20)+teil(2.375-n(s,"INT geworfen")/a*25))/6*100)}
// [Titel, Seite, hat Werte?, Rangfolge, [Spaltenkopf, Wert]...]
const STATS=[
 ["Passing",0,s=>s["Passversuche"]||s["Sacks kassiert"],s=>n(s,"Passing Yards"),[
  ["Komp/Vers",s=>`${n(s,"Pässe komplett")}/${n(s,"Passversuche")}`],["Yards",s=>fmt(n(s,"Passing Yards"))],["Ø",s=>schnitt(n(s,"Passing Yards"),n(s,"Passversuche"))],
  ["TD",s=>n(s,"Pass TD")],["INT",s=>n(s,"INT geworfen")],["Sacks",s=>n(s,"Sacks kassiert")],["Lang",s=>s["Pass Lang"]!=null?fmt(s["Pass Lang"]):"–"],["Rating",rating]]],
 ["Rushing",0,s=>s["Carries"],s=>n(s,"Rushing Yards"),[
  ["Läufe",s=>n(s,"Carries")],["Yards",s=>fmt(n(s,"Rushing Yards"))],["Ø",s=>schnitt(n(s,"Rushing Yards"),n(s,"Carries"))],
  ["TD",s=>n(s,"Rush TD")],["Lang",s=>s["Lauf Lang"]!=null?fmt(s["Lauf Lang"]):"–"],["Fumbles",s=>n(s,"Fumbles")]]],
 ["Receiving",0,s=>s["Ziele"],s=>n(s,"Receiving Yards")*100+n(s,"Ziele"),[
  ["Targets",s=>n(s,"Ziele")],["Catches",s=>n(s,"Fänge")],["Drops",s=>n(s,"Drops")],["Yards",s=>fmt(n(s,"Receiving Yards"))],["Ø",s=>schnitt(n(s,"Receiving Yards"),n(s,"Fänge"))],
  ["YAC",s=>fmt(n(s,"YAC"))],["TD",s=>n(s,"Rec TD")],["Lang",s=>s["Fang Lang"]!=null?fmt(s["Fang Lang"]):"–"]]],
 ["Blocking",0,s=>s["Pancakes"]||s["Sacks zugelassen"],s=>n(s,"Pancakes")*10-n(s,"Sacks zugelassen"),[
  ["Pancakes",s=>n(s,"Pancakes")],["Sacks zugelassen",s=>n(s,"Sacks zugelassen")]]],
 ["Defense",1,s=>["Targets","Tackles","Sacks","Interceptions","Abgewehrt","FF","FR","Pancakes"].some(k=>s[k]),s=>n(s,"Tackles")+n(s,"Sacks")*3+n(s,"Interceptions")*5+n(s,"Abgewehrt"),[
  ["Tackles",s=>n(s,"Tackles")],["for Loss",s=>n(s,"TFL")],["Sacks",s=>n(s,"Sacks")],["INT",s=>n(s,"Interceptions")],["Targets",s=>n(s,"Targets")],["Catches allowed",s=>n(s,"Catches allowed")],["Abgewehrt",s=>n(s,"Abgewehrt")],["FF",s=>n(s,"FF")],["FR",s=>n(s,"FR")],["Def TD",s=>n(s,"Def TD")],["Pancakes",s=>n(s,"Pancakes")]]],
 ["Kickoffs",0,s=>s["Kickoffs"],s=>n(s,"Kickoffs"),[["Kicks",s=>n(s,"Kickoffs")],["Touchbacks",s=>n(s,"KO Touchbacks")],["Onside geholt",s=>n(s,"Onside geholt")]]],
 ["Kicking",0,s=>s["FG Versuche"]||s["PAT Versuche"],s=>n(s,"FG gut")*3+n(s,"PAT gut"),[
  ["FG",s=>`${n(s,"FG gut")}/${n(s,"FG Versuche")}`],["Lang",s=>s["FG Lang"]!=null?String(s["FG Lang"]):"–"],["PAT",s=>`${n(s,"PAT gut")}/${n(s,"PAT Versuche")}`],["Geblockt",s=>n(s,"Geblockt")]]],
 ["Punting",0,s=>s["Punts"],s=>n(s,"Punt Yards"),[
  ["Punts",s=>n(s,"Punts")],["Yards",s=>fmt(n(s,"Punt Yards"))],["Ø",s=>schnitt(n(s,"Punt Yards"),n(s,"Punts"))],
  ["Netto",s=>fmt(n(s,"Netto Yards"))],["Netto Ø",s=>schnitt(n(s,"Netto Yards"),n(s,"Punts"))],["Lang",s=>s["Punt Lang"]!=null?fmt(s["Punt Lang"]):"–"],
  ["Inside 20",s=>n(s,"Inside 20")],["Touchbacks",s=>n(s,"Touchbacks")],["Geblockt",s=>n(s,"Geblockt")]]],
 ["Kickoff Returns",null,s=>s["KO Returns"],s=>n(s,"KO Return Yards"),[["Returns",s=>n(s,"KO Returns")],["Yards",s=>fmt(n(s,"KO Return Yards"))],["Ø",s=>schnitt(n(s,"KO Return Yards"),n(s,"KO Returns"))],["TD",s=>n(s,"Return TD")]]],
 ["Punt Returns",null,s=>s["Returns"],s=>n(s,"Return Yards"),[["Returns",s=>n(s,"Returns")],["Yards",s=>fmt(n(s,"Return Yards"))],["Ø",s=>schnitt(n(s,"Return Yards"),n(s,"Returns"))],["TD",s=>n(s,"Return TD")]]]];
// alle Spieler einer Kategorie, die besten zuerst
const statRows=([,side,has,rank],club)=>Object.entries(G.st).filter(([key,s])=>(side==null||+key[0]==side)&&(key.split("|")[1]||"")==club&&has(s))
 .sort((a,b)=>rank(b[1])-rank(a[1])).map(([key,s])=>({player:spielerDaten(key.slice(1).split("|")[0],club),s}));
// am Handy passen vier Spalten: die wichtigsten je Kategorie; ein Tipp auf den Namen zeigt den Rest
const HAUPT={Passing:["Komp/Vers","Yards","TD","INT"],Rushing:["Läufe","Yards","Ø","TD"],Receiving:["Catches","Yards","Ø","TD"],Blocking:["Pancakes","Sacks zugelassen"],Defense:["Tackles","Sacks","INT","FF"],Punting:["Punts","Ø","Netto Ø","Inside 20"]};
const statOffen=new Set;let statSeite="h";
function statTable(titel,cols,rows){
 const haupt=cols.filter(([h],i)=>HAUPT[titel]?HAUPT[titel].includes(h):i<4),mehr=cols.length>haupt.length;
 return`<table><thead><tr><th>Spieler</th>${haupt.map(([h])=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(({player,s})=>{
  const name=`${player.nr} ${player.name}`,id=titel+name,auf=statOffen.has(id);
  return`<tr><th>${mehr?`<button type="button" data-id="${id}" aria-expanded="${auf}">${name}</button>`:name}</th>${haupt.map(([,f])=>`<td>${f(s)}</td>`).join("")}</tr>`+
   (mehr?`<tr class="mehr"${auf?"":" hidden"}><td colspan="${haupt.length+1}"><dl>${cols.filter(c=>!haupt.includes(c)).map(([h,f])=>`<div><dt>${h}</dt><dd>${f(s)}</dd></div>`).join("")}</dl></td></tr>`:"")}).join("")}</tbody></table>`}
function statsPanel(){
 const box=$("statsBody"),teil=club=>STATS.map(cat=>{const rows=statRows(cat,club);return rows.length?`<h3>${cat[0]}</h3>`+statTable(cat[0],cat[4],rows):""}).join("");
 const wahl=gameMode()?`<div class="reiter">${[["h","Dein Team"],["a","Gegner"]].map(([c,name])=>`<button type="button" data-seite="${c}" aria-pressed="${c==statSeite}">${name}</button>`).join("")}</div>`:"";
 const html=teil(gameMode()?statSeite:"");
 box.innerHTML=wahl+(html?html+"<p>Tippe auf einen Namen für alle Werte.</p>":"<p>Noch keine Statistik.</p>");
 box.onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.seite)statSeite=b.dataset.seite;else if(!statOffen.delete(b.dataset.id))statOffen.add(b.dataset.id);
  const wieder=b.dataset.seite?`[data-seite="${b.dataset.seite}"]`:`[data-id="${CSS.escape(b.dataset.id)}"]`;statsPanel();box.querySelector(wieder)?.focus({preventScroll:true})}}
// im Spielerprofil: nur die eigenen Kategorien
function statLine(p){
 const s=G.st[p.key];
 const html=s?STATS.filter(c=>(c[1]==null||c[1]==+p.key[0])&&c[2](s)).map(([name,,,,cols])=>`<h3>${name}</h3><dl>${cols.map(([h,f])=>`<dt>${h}</dt><dd>${f(s)}</dd>`).join("")}</dl>`).join(""):"";
 return html||"<p>Noch keine Statistik.</p>"}
