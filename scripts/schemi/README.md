# Schemi per i controlli

- `CAP-v1.2.xsd` — schema ufficiale del Common Alerting Protocol 1.2 (OASIS),
  copiato il 07/12/2026 da https://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2.xsd
  (sha256 b7798ef25868b068c97b268bda02d067c7d4ba9373adc5638bf37105804ee723).
  Lo usa `validate-pr.yml` per controllare `/allerta-cap.xml` della build.
  Non si modifica: se OASIS pubblica una revisione, si sostituisce il file e
  si aggiornano data e impronta qui sopra.
