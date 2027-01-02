// SCHNITTSTELLE zwischen Spiellogik und Anzeige. Die Regeln rufen nur das hier auf und kennen weder Seite noch Zeitgeber.
// anzeige.js hängt sich in BILD ein; ohne Anzeige (tests/kern.js) tut BILD nichts, und das Spiel rechnet trotzdem.
let G; // der Spielstand
const BILD={
 meldung(text){},    // der Text über dem Feld hat sich geändert (steht in G.msg)
 zeichne(ticking){}, // neu zeichnen; ticking: nur ein Schritt im laufenden Spielzug
 farben(mine){},     // wer in der Offense steht: mine = du
 starte(){},         // der Spielzug läuft: regelmäßig takt()() und render(true) aufrufen
 halte(){}};         // anhalten
function say(text){G.msg=text;BILD.meldung(text)}
function render(ticking){BILD.zeichne(ticking)}
// Zeichen am Spieler, das kurz nach einer Aktion zu sehen ist
const fx=(p,k)=>p.fx={k,until:(G.t||0)+9};
