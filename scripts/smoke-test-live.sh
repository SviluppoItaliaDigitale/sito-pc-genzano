#!/usr/bin/env bash
# Smoke test del sito live: verifica HTTP status e contenuti chiave
# delle pagine critiche dopo ogni deploy. Riproducibile.
#
# Uso:
#   bash scripts/smoke-test-live.sh
#   bash scripts/smoke-test-live.sh --base https://altro-host.it
#
# Exit code 0 se tutto OK, 1 se trova problemi.

set -u

BASE="${1:-}"
[ "$BASE" = "--base" ] && BASE="$2"
[ -z "$BASE" ] && BASE="https://www.protezionecivilegenzano.it"

ERRORS=0

ok()  { echo "✅ $1"; }
err() { echo "❌ $1"; ERRORS=$((ERRORS+1)); }

fetch() { curl -s --max-time 15 "$1" 2>/dev/null; }
status() { curl -s -o /dev/null -w "%{http_code}" --max-time 15 "$1" 2>/dev/null; }

echo "=== Smoke test live: $BASE ==="
echo ""

# 1. HTTP 200 sulle pagine principali
echo "## 1. Status HTTP pagine principali (scoperte dinamicamente da content/)"
# Scopre dinamicamente tutte le pagine di primo livello (_index.md in
# content/<sezione>/) escludendo le directory di lingua, articoli e
# materiali interni che non sono pagine pubbliche da verificare con
# uno smoke test (kit didattici, schede, articoli singoli).
# allerta-stato: sezione SENZA output HTML per scelta (outputs: ["JSON"]) —
#   espone solo /allerta-stato/index.json per le notifiche browser (idea #2).
#   Va esclusa: l'URL HTML /allerta-stato/ restituisce 403 by design.
EXCLUDED_DIRS="english deutsch espanol francais portugues romana esperanto comunicazioni archivio-storico allerta-stato"
PAGES_DYNAMIC=""
if [ -d content ]; then
  for idx in content/*/_index.md; do
    [ -f "$idx" ] || continue
    sezione=$(basename "$(dirname "$idx")")
    skip=false
    for ex in $EXCLUDED_DIRS; do
      [ "$sezione" = "$ex" ] && { skip=true; break; }
    done
    [ "$skip" = "true" ] && continue
    PAGES_DYNAMIC="$PAGES_DYNAMIC /$sezione/"
  done
  # Aggiungi anche la home e le mini-app statiche con index.html
  PAGES_DYNAMIC="/ /comunicazioni/ $PAGES_DYNAMIC"
  for d in static/*/index.html; do
    sezione=$(basename "$(dirname "$d")")
    PAGES_DYNAMIC="$PAGES_DYNAMIC /$sezione/"
  done
fi
# Fallback se eseguito fuori dal repo
if [ -z "$PAGES_DYNAMIC" ]; then
  PAGES_DYNAMIC="/ /cartografia/ /quizpc/ /giochi/ /assistente/ \
                 /comunicazioni/ /cosa-fare-adesso/ /numeri-utili/ \
                 /contatti/ /formazionepc/ /abili-a-proteggere/ \
                 /cerca/ /area-download/ /formazione/ /faq/ \
                 /rischi-prevenzione/ /diventa-volontario/ \
                 /piano-emergenza/ /piano-familiare/ /glossario/"
fi
for path in $PAGES_DYNAMIC; do
  s=$(status "$BASE$path")
  if [ "$s" = "200" ]; then
    ok "$path → $s"
  else
    err "$path → $s"
  fi
done

# 1b. Articoli con data ≤ oggi (verifica i 5 più recenti pubblicati)
echo ""
echo "## 1b. Articoli pubblicati più recenti (5)"
if [ -d content/comunicazioni ]; then
  TODAY=$(date -u +%Y-%m-%d)
  RECENT=$(for art in content/comunicazioni/*.md; do
    D=$(awk '/^---$/{c++; next} c==1 && /^date:/ {sub(/^date:[[:space:]]*"?/,""); sub(/"?[[:space:]]*$/,""); print; exit}' "$art" 2>/dev/null)
    DRAFT=$(awk '/^---$/{c++; next} c==1 && /^draft:/ {sub(/^draft:[[:space:]]*/,""); print; exit}' "$art" 2>/dev/null)
    [ -z "$D" ] && continue
    [ "$DRAFT" = "true" ] && continue
    [ "$D" \> "$TODAY" ] && continue
    slug=$(basename "$art" .md)
    echo "$D $slug"
  done | sort -r | head -5)
  while IFS= read -r line; do
    [ -z "$line" ] && continue
    slug=$(echo "$line" | cut -d' ' -f2)
    s=$(status "$BASE/comunicazioni/$slug/")
    [ "$s" = "200" ] && ok "/comunicazioni/$slug/ → $s" || err "/comunicazioni/$slug/ → $s"
  done <<< "$RECENT"
fi

# 2. Lingue (7 traduzioni)
echo ""
echo "## 2. Pagine di lingua"
for lang in en de es fr pt ro eo; do
  s=$(status "$BASE/$lang/")
  [ "$s" = "200" ] && ok "/$lang/ → $s" || err "/$lang/ → $s"
done

# 3. Mini-app statiche (sub-routes)
echo ""
echo "## 3. Mini-app statiche"
for path in "/giochi/infanzia/tartaruga-saggia/" "/giochi/primaria/" \
            "/giochi/ragazzi/" "/abili-a-proteggere/chiama-112/" \
            "/formazione/schede-stampabili/" "/formazione/kit-scuola-infanzia/"; do
  s=$(status "$BASE$path")
  [ "$s" = "200" ] && ok "$path → $s" || err "$path → $s"
done

# 4. Marker JS/HTML chiave (contenuti specifici)
echo ""
echo "## 4. Marker JS/HTML chiave"

HTML=$(fetch "$BASE/assistente/")
[ "$(echo "$HTML" | grep -c 'assistente-app')" -ge 1 ] && ok "Assistente: container app presente" || err "Assistente: manca container"
[ "$(echo "$HTML" | grep -oE "Sento una scossa|Vedo fumo|odore di gas|allerta meteo attiva|allagamento|diventare volontario|numero utile|IT-alert" | sort -u | wc -l)" = "8" ] && ok "Assistente: tutti gli 8 percorsi presenti" || err "Assistente: percorsi mancanti"

HTML=$(fetch "$BASE/cartografia/")
[ "$(echo "$HTML" | grep -c 'leaflet')" -ge 1 ] && ok "Cartografia: Leaflet caricato" || err "Cartografia: Leaflet mancante"
[ "$(echo "$HTML" | grep -c 'dati-aree-emergenza')" -ge 1 ] && ok "Cartografia: dati aree JSON presenti" || err "Cartografia: dati JSON mancanti"

HTML=$(fetch "$BASE/numeri-utili/")
[ "$(echo "$HTML" | grep -oE '\b112\b' | wc -l)" -ge 1 ] && ok "Numeri utili: 112 presente" || err "Numeri utili: 112 mancante"
[ "$(echo "$HTML" | grep -ciE 'chiama[rt]?e? il (115|118|1515)')" = "0" ] && ok "Numeri utili: nessun 115/118/1515 imperativo" || err "Numeri utili: c'è 115/118/1515 da chiamare"

HTML=$(fetch "$BASE/area-download/")
[ "$(echo "$HTML" | grep -c 'Piano_AIB_Lazio.pdf')" -ge 1 ] && ok "Area download: link Piano AIB presente" || err "Area download: link Piano AIB mancante"
[ "$(echo "$HTML" | grep -c 'Piano_Emergenza_Comunale_PC_Genzano.pdf')" -ge 1 ] && ok "Area download: Piano Emergenza Comunale presente" || err "Area download: Piano Emergenza mancante"

# Endpoint JSON dello stato di allerta (idea #2): alimenta le notifiche
# browser. La pagina HTML /allerta-stato/ NON esiste by design (vedi
# EXCLUDED_DIRS sopra): qui verifichiamo che esista il JSON.
[ "$(status "$BASE/allerta-stato/index.json")" = "200" ] && ok "Allerta JSON: endpoint /allerta-stato/index.json risponde" || err "Allerta JSON: endpoint /allerta-stato/index.json non risponde"

HTML=$(fetch "$BASE/quizpc/")
echo "$HTML" | grep -q "Quiz Formativo" && ok "Quiz: H1 presente" || err "Quiz: H1 mancante"

HTML=$(fetch "$BASE/formazionepc/")
echo "$HTML" | grep -q "Piattaforma Formativa" && ok "Formazione PC: H1 presente" || err "Formazione PC: H1 mancante"

HTML=$(fetch "$BASE/abili-a-proteggere/")
echo "$HTML" | grep -q "Abili a Proteggere" && ok "Abili a Proteggere: H1 presente" || err "Abili a Proteggere: H1 mancante"

# 4-bis. Indirizzi scritti a intuito (07/10/2026). Un audit esterno ha trovato
# /volontariato/ in 404: nessun controllo provava gli indirizzi che un
# cittadino scrive a mano, solo quelli linkati. Ognuno deve portare con un
# 301 alla pagina giusta (RedirectMatch in .htaccess). Su GitHub Pages
# .htaccess non vale: lì il controllo non ha senso e si salta.
echo ""
echo "## 4-bis. Indirizzi scritti a intuito"
if echo "$BASE" | grep -q "protezionecivilegenzano.it"; then
  for coppia in volontariato:diventa-volontario volontari:diventa-volontario \
      piano-di-emergenza:piano-emergenza allerta:allerte-meteo meteo:allerte-meteo \
      emergenze:emergenza contatto:contatti numeri:numeri-utili \
      112:emergenza terremoto:rischi-prevenzione/rischio-sismico incendi:rischi-prevenzione/rischio-incendio \
      alluvione:rischi-prevenzione/rischio-idrogeologico kit:rischi-prevenzione/kit-emergenza \
      rischi:rischi-prevenzione dati-aperti:open-data comunicati:sala-stampa/comunicati; do
    da="${coppia%%:*}"; a_="${coppia#*:}"
    loc=$(curl -s -o /dev/null -w "%{http_code} %{redirect_url}" --max-time 15 "$BASE/$da/" 2>/dev/null)
    [ "$loc" = "301 $BASE/$a_/" ] && ok "/$da/ → /$a_/" || err "/$da/ non porta a /$a_/ ($loc)"
  done
else
  ok "Saltato fuori da Aruba (.htaccess non attivo)"
fi

# 5. Header sicurezza
echo ""
echo "## 5. Header HTTP sicurezza"
HEADERS=$(curl -sI --max-time 10 "$BASE/" 2>/dev/null)
echo "$HEADERS" | grep -qi "permissions-policy" && ok "Permissions-Policy presente" || err "Permissions-Policy mancante"
echo "$HEADERS" | grep -qi "x-content-type-options" && ok "X-Content-Type-Options presente" || err "X-Content-Type-Options mancante"

# Esito
echo ""
echo "=================================="
if [ "$ERRORS" = "0" ]; then
  echo "✅ Smoke test PASSATO. Tutti i controlli OK."
  exit 0
else
  echo "❌ Smoke test FALLITO. $ERRORS errori trovati."
  exit 1
fi
