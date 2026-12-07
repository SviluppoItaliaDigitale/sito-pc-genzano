/* Schede stampabili delle aree di attesa: «Stampa la scheda AAn» stampa solo
   quella scheda, «Stampa tutte le schede» solo le schede (senza l'introduzione
   della pagina). Le classi su <body> valgono solo durante la stampa. */
(function () {
  'use strict';
  function pulisci() {
    document.body.classList.remove('sa-stampa-una', 'sa-stampa-tutte');
    var marcate = document.querySelectorAll('.sa-scheda.sa-da-stampare');
    for (var i = 0; i < marcate.length; i++) marcate[i].classList.remove('sa-da-stampare');
  }
  window.addEventListener('afterprint', pulisci);
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-sa-stampa]') : null;
    if (!btn) return;
    pulisci();
    var quale = btn.getAttribute('data-sa-stampa');
    if (quale === 'tutte') {
      document.body.classList.add('sa-stampa-tutte');
    } else {
      var scheda = document.getElementById(quale);
      if (!scheda) return;
      scheda.classList.add('sa-da-stampare');
      document.body.classList.add('sa-stampa-una');
    }
    window.print();
  });
})();
