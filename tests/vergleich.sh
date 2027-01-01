#!/usr/bin/env bash
# Verhält und zeigt sich das Spiel wie in einem früheren Stand? Aufruf: bash tests/vergleich.sh [Commit] (sonst HEAD)
cd "$(dirname "$0")/.." || exit 1
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
tmp=$(mktemp -d); stand=${1:-HEAD}
mkdir "$tmp/alt" && git archive "$stand" | tar -x -C "$tmp/alt" || exit 1
python3 "$tmp/alt/build.py" "$tmp/alt.html" >/dev/null && python3 build.py "$tmp/neu.html" >/dev/null || exit 1
node tests/verhalten.js "$tmp/alt.html" >"$tmp/alt.txt" && node tests/verhalten.js "$tmp/neu.html" >"$tmp/neu.txt" || exit 1
echo "Spielverhalten: $(diff "$tmp/alt.txt" "$tmp/neu.txt" | grep -c '^>') abweichende Spielzüge"
node tests/anzeige.js "$tmp/alt.html" "$tmp/neu.html"
