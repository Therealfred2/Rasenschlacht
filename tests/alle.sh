#!/usr/bin/env bash
# Lässt alle schnellen Tests laufen. Aufruf: bash tests/alle.sh [Ordner für die Ausgaben]
cd "$(dirname "$0")/.." || exit 1
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
out="${1:-$(mktemp -d)}"; mkdir -p "$out"; rm -f "$out/fehler"
# so viele Tests gleichzeitig wie Prozessorkerne (ändern mit JOBS=n)
JOBS="${JOBS:-$(nproc 2>/dev/null || echo 2)}"
lauf(){ while [ "$(jobs -rp | wc -l)" -ge "$JOBS" ]; do wait -n; done
 { name=$1; shift
  if timeout 500 node "tests/$name.js" "$@" >"$out/$name.txt" 2>&1; then echo "ok      $name"; else echo "FEHLER  $name"; : >"$out/fehler"; fi; } & }
lauf spiel 30;  lauf special 100;  lauf kickoff 100;  lauf fieldgoal 200;  lauf drill 60;  lauf defense 3;  lauf ruecklauf 12
lauf spielzug;  lauf bluff;  lauf coach;  lauf trick 100;  lauf profil index.html;  lauf zufall;  lauf koerper;  lauf warnung;  lauf uhr;  lauf ausdauer;  lauf wechsel;  lauf skills;  lauf fangen;  lauf paket;  lauf paket2;  lauf lose;  lauf endzone;  lauf pursuit;  lauf spiegeln;  lauf bewegung;  lauf halten;  lauf ballwechsel;  lauf sacks;  lauf kader;  lauf lage;  lauf allgemein;  lauf fangregel;  lauf stepup;  lauf spezial;  lauf fussarbeit;  lauf hebel;  lauf quick;  lauf rausrollen;  lauf symbole;  lauf hitstick;  lauf slide;  lauf hechtpd;  lauf stellung;  lauf playbook;  lauf option;  lauf scramble;  lauf trainer;  lauf node;  lauf laufbahn;  lauf aufstieg;  lauf teams;  lauf liga;  lauf farben;  lauf statistik;  lauf blind;  lauf blitz;  lauf blick;  lauf routen;  lauf manndeckung;  lauf nfl 10
wait
echo "Ausgaben: $out"; [ ! -e "$out/fehler" ]
