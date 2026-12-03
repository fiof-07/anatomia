/* Registro dei dati + piccole utilità condivise. Caricato per primo. */
(function () {
  'use strict';

  var A = window.ANATOMIA = window.ANATOMIA || {};
  A.argomenti = A.argomenti || {};

  var CAMPI_LISTA = ['teoria', 'schemi', 'flashcard', 'quiz', 'domandeEsame', 'trappole'];

  A.registra = function (dati) {
    if (!dati || !dati.id) { console.warn('ANATOMIA.registra: manca id'); return; }
    CAMPI_LISTA.forEach(function (c) { if (!Array.isArray(dati[c])) dati[c] = []; });
    A.argomenti[dati.id] = dati;
  };

  A.elenco = function () {
    return Object.keys(A.argomenti)
      .map(function (k) { return A.argomenti[k]; })
      .sort(function (a, b) { return (a.numero || 99) - (b.numero || 99); });
  };


  /* ---------- helper per comporre gli SVG nei file dati ---------- */
  A.svgUtil = {
    svg: function (viewBox, titolo, corpo) {
      return '<svg viewBox="' + viewBox + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + titolo + '">' + corpo + '</svg>';
    },
    /* Etichetta: "|" = a capo. opz: { per: data-part, ancora: 'start'|'middle'|'end' } */
    et: function (x, y, testo, opz) {
      opz = opz || {};
      var righe = testo.split('|');
      var attr = ' x="' + x + '" y="' + y + '"' +
        (opz.ancora && opz.ancora !== 'start' ? ' text-anchor="' + opz.ancora + '"' : '') +
        (opz.per ? ' data-label-for="' + opz.per + '"' : '');
      if (righe.length === 1) return '<text' + attr + '>' + testo + '</text>';
      return '<text' + attr + '>' + righe.map(function (r, i) {
        return '<tspan x="' + x + '"' + (i ? ' dy="24"' : '') + '>' + r + '</tspan>';
      }).join('') + '</text>';
    },
    guida: function (punti) { return '<polyline points="' + punti + '"/>'; },
    etichette: function (contenuto) { return '<g class="etichette">' + contenuto + '</g>'; },
    puntini: function (punti, r) {
      return punti.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '"/>'; }).join('');
    }
  };

  /* ---------- utilità ---------- */
  var U = A.util = {};

  U.escape = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  /* Testo dei dati → HTML sicuro, con **grassetto**. */
  U.fmt = function (s) {
    return U.escape(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  };

  U.mescola = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  U.el = function (tag, classe, html) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (html != null) e.innerHTML = html;
    return e;
  };

  /* ---------- fonte dei contenuti (solo per le sezioni con integrazioni: true) ----------
     Ogni blocco di teoria, flashcard, domanda o trappola può avere fonte: 'integrazione';
     senza il campo vale 'testo' (cioè viene dal materiale del corso). */
  U.eIntegrazione = function (x, predefinita) {
    return ((x && x.fonte) || predefinita || 'testo') === 'integrazione';
  };
  U.badgeFonte = function (arg, x, predefinita) {
    if (!arg || !arg.integrazioni) return '';
    return U.eIntegrazione(x, predefinita)
      ? '<span class="badge-fonte badge-integrazione" title="Argomento preso da altre fonti affidabili">➕ Integrazione</span>'
      : '<span class="badge-fonte badge-testo" title="Argomento del tuo materiale">📘 Dal tuo testo</span>';
  };
  /* Filtro "solo il mio testo", ricordato per sezione. */
  U.soloTesto = function (arg) {
    if (!arg || !arg.integrazioni) return false;
    try { return localStorage.getItem('anatomia-filtro-' + arg.id) === 'testo'; } catch (e) { return false; }
  };
  U.impostaSoloTesto = function (arg, valore) {
    try { localStorage.setItem('anatomia-filtro-' + arg.id, valore ? 'testo' : 'tutto'); } catch (e) { /* niente */ }
  };
  /* Indici degli elementi di una lista che rispettano il filtro. */
  U.indiciFiltrati = function (arg, lista, soloTesto) {
    var out = [];
    lista.forEach(function (x, i) { if (!soloTesto || !U.eIntegrazione(x)) out.push(i); });
    return out;
  };

  U.movimentoRidotto = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };
})();
