#!/usr/bin/env bash
# Avvia una pubblicazione del sito appena passata la mezzanotte italiana del
# 1° gennaio. Lo chiama check-allerta.yml, che parte ogni 5 minuti: fuori da
# quella notte esce subito. ADESSO=«2027-01-01 00:01» finge l'ora di Roma e
# PROVA=1 mostra che cosa farebbe senza avviare nulla.
set -u
export TZ=Europe/Rome
ADESSO=${ADESSO:-$(date '+%Y-%m-%d %H:%M')}
if [[ ! "$ADESSO" =~ ^[0-9]{4}-01-01\ 0[0-5]: ]]; then
  echo "Non è la notte di Capodanno: nessuna pubblicazione da avviare."
  exit 0
fi
# mezzanotte di Roma, scritta in UTC (31 dicembre alle 23:00)
MEZZANOTTE=$(date -u -d "@$(date -d "${ADESSO%% *} 00:00" +%s)" +%Y-%m-%dT%H:%M:%SZ)
FATTI=$(gh api "repos/${GITHUB_REPOSITORY:-SviluppoItaliaDigitale/sito-pc-genzano}/actions/workflows/deploy.yml/runs?per_page=20&created=%3E%3D$MEZZANOTTE" \
  --jq '[.workflow_runs[] | select(.status != "completed" or .conclusion == "success")] | length')
if [[ ! "$FATTI" =~ ^[0-9]+$ ]]; then
  echo "::warning::Elenco delle pubblicazioni non leggibile: avvio lo stesso."
  FATTI=0
fi
if [ "$FATTI" -gt 0 ]; then
  echo "Dopo la mezzanotte c'è già una pubblicazione riuscita o in corso ($FATTI)."
  exit 0
fi
if [ -n "${PROVA:-}" ]; then
  echo "PROVA: avvierei deploy.yml (nessuna pubblicazione dopo $MEZZANOTTE)."
  exit 0
fi
for t in 1 2 3; do
  gh workflow run deploy.yml --ref main -f priority=urgent && { echo "Pubblicazione di Capodanno avviata."; exit 0; }
  echo "::warning::Avvio della pubblicazione fallito (tentativo $t)"; sleep 10
done
exit 0   # riprova il giro dopo, fra 5 minuti; l'allerta non si ferma per questo
