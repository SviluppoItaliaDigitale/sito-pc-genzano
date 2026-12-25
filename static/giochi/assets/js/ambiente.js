/* Ambiente dei giochi: mette le classi di ambiente.css prima che la pagina compaia e sistema pochi elementi
   («Consigli» nella barra, riquadro LIM in fondo, illustrazioni negli indici). Va in <head>, senza defer.
   Solo presentazione, JavaScript per le lavagne meno recenti (niente sintassi moderna). */
(function () {
  'use strict';
  var h = document.documentElement, s = document.currentScript, dove = (s && s.getAttribute('data-copertina')) || 'img/copertina.jpg',
    tipo = (s && s.getAttribute('data-tipo')) || 'copertina', a = document.createElement('a');
  a.href = dove;
  h.className += ' amb ' + (tipo === 'arena' ? 'amb-arena' : tipo === 'vetrina' ? 'amb-vetrina' : 'amb-gioco' + (tipo === 'copertina' ? ' amb-cop' : ''));
  if (h.style.setProperty) h.style.setProperty('--copertina', 'url("' + a.href + '")');

  function consigli() {
    var b = document.querySelector('.coach-trigger'), c = document.getElementById('gioco-comandi');
    if (!b || !c) return false;
    b.className = 'coach-trigger amb-consigli';
    b.innerHTML = '<i class="bi bi-lightbulb" aria-hidden="true"></i><span class="gioco-esci-label">Consigli</span>';
    b.setAttribute('aria-label', 'Consigli per giocare');
    c.insertBefore(b, c.firstChild);
    return true;
  }
  function lim() {
    var l = document.querySelector('main .lim-pronto'), v, c;
    if (!l) return false;
    v = l.parentNode;
    c = document.querySelector('main > .container.py-4, main > .container.py-5') || document.querySelector('main');
    c.appendChild(l);
    if (v !== c && v.className === 'container mt-3' && !v.children.length) v.parentNode.removeChild(v);
    return true;
  }
  // Copertina senza «Inizia»: le scelte stanno sotto, un pulsante ci porta.
  function invito() {
    var cop = document.querySelector('.vg-copertina:not(.vg-bassa)'), f = cop && cop.querySelector('.vg-cop-fascia'), b;
    if (!f || f.querySelector('.vg-cop-btn')) return;
    b = document.createElement('button');
    b.type = 'button'; b.className = 'btn vg-cop-btn'; b.innerHTML = 'Scegli e gioca <i class="bi bi-arrow-down" aria-hidden="true"></i>';
    b.addEventListener('click', function (e) {
      var barra = document.getElementById('gioco-barra'), primo;
      e.stopPropagation();
      window.scrollTo(0, cop.getBoundingClientRect().bottom + (window.pageYOffset || 0) - (barra ? barra.offsetHeight : 0) - 8);
      primo = cop.parentNode.querySelector('button:not(.vg-cop-btn), input, a[href]');
      if (primo) { try { primo.focus({ preventScroll: true }); } catch (x) { primo.focus(); } }
    });
    f.appendChild(b);
  }
  // La copertina parte sotto il percorso, qualunque margine abbia il gioco sopra di lei.
  function accosta() {
    var cop = document.querySelector('.vg-copertina'), sopra = null, su, c, i;
    if (!cop || !cop.offsetWidth) return;
    c = [document.querySelector('.app-page-hero'), document.querySelector('.inf-main > nav'), document.getElementById('gioco-barra')];
    for (i = 0; i < c.length && !sopra; i++) if (c[i] && c[i].offsetHeight) sopra = c[i];
    if (!sopra) return;
    cop.style.marginTop = '0px';
    su = cop.getBoundingClientRect().top - sopra.getBoundingClientRect().bottom;
    cop.style.marginTop = -Math.max(0, Math.round(su)) + 'px';
  }
  function schede() {
    var q = document.querySelectorAll('a.gioco-card'), i, ico, d, m;
    for (i = 0; i < q.length; i++) {
      ico = q[i].querySelector('.gioco-card-icon');
      if (!ico) continue;
      d = document.createElement('div'); d.className = 'amb-scheda-img';
      m = document.createElement('img'); m.alt = ''; m.width = 640; m.height = 360; m.setAttribute('loading', 'lazy');
      m.src = q[i].getAttribute('href').replace(/index\.html$/, '') + 'img/scheda.jpg';
      d.appendChild(m); q[i].replaceChild(d, ico);
    }
  }
  document.addEventListener('DOMContentLoaded', function () {
    var n = 0, fatto = false, spostato = false, t;
    if (tipo === 'arena') return;
    if (tipo === 'vetrina') { schede(); return; }
    if (tipo === 'copertina') invito();
    accosta();
    t = setInterval(function () {
      fatto = fatto || consigli(); spostato = spostato || lim();
      accosta();
      if (++n > 50) clearInterval(t);
    }, 100);
    window.addEventListener('resize', accosta);
    window.addEventListener('load', accosta);
    document.addEventListener('click', function () { setTimeout(accosta, 60); });
  });
})();
