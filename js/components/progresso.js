/* Progresso: salvataggio in localStorage (sempre in try/catch) e calcolo percentuali. */
(function () {
  'use strict';

  var CHIAVE = 'anatomia-progresso-v1';
  var memoria = null; // copia in RAM: funziona anche se localStorage è bloccato

  function carica() {
    if (memoria) return memoria;
    memoria = {};
    try {
      var raw = window.localStorage.getItem(CHIAVE);
      if (raw) {
        var dati = JSON.parse(raw);
        if (dati && typeof dati === 'object') memoria = dati;
      }
    } catch (e) { /* storage non disponibile o JSON corrotto: si riparte da zero */ }
    return memoria;
  }

  function salva() {
    try { window.localStorage.setItem(CHIAVE, JSON.stringify(memoria)); } catch (e) { /* quota o privacy mode */ }
  }

  function stato(id) {
    var s = carica();
    if (!s[id]) s[id] = {};
    var a = s[id];
    ['teoria', 'flashcard', 'esame', 'schemi', 'errate', 'ripassare'].forEach(function (k) { if (!a[k] || typeof a[k] !== 'object') a[k] = {}; });
    if (!a.quiz || typeof a.quiz !== 'object') a.quiz = { migliore: 0 };
    return a;
  }

  /* Segna un elemento come fatto: sezione ∈ teoria|flashcard|esame; chiave = indice. */
  function segna(id, sezione, chiave, valore) {
    var a = stato(id);
    if (valore === false) delete a[sezione][chiave]; else a[sezione][chiave] = true;
    salva();
  }

  function segnaParte(id, schemaId, parte) {
    var a = stato(id);
    if (!a.schemi[schemaId]) a.schemi[schemaId] = {};
    if (a.schemi[schemaId][parte]) return;
    a.schemi[schemaId][parte] = true;
    salva();
  }

  function registraQuiz(id, frazione) {
    var a = stato(id);
    if (frazione > (a.quiz.migliore || 0)) { a.quiz.migliore = frazione; salva(); }
  }

  /* Domande sbagliate: una risposta giusta successiva toglie la domanda dal ripasso. */
  function segnaRisposta(id, indice, giusta) {
    var a = stato(id);
    if (giusta) delete a.errate[indice]; else a.errate[indice] = true;
    salva();
  }
  /* Flashcard "da ripassare": "Lo so" la toglie. */
  function segnaRipasso(id, indice, daRipassare) {
    var a = stato(id);
    if (daRipassare) a.ripassare[indice] = true; else delete a.ripassare[indice];
    salva();
  }
  function elenco(obj, max) {
    return Object.keys(obj || {}).filter(function (k) { return obj[k] && +k < max; }).map(Number).sort(function (x, y) { return x - y; });
  }
  function errate(arg) { return elenco(stato(arg.id).errate, arg.quiz.length); }
  function daRipassare(arg) { return elenco(stato(arg.id).ripassare, arg.flashcard.length); }

  /* Storico delle simulazioni d'esame (ultime 10). */
  function salvaEsame(risultato) {
    var s = carica();
    if (!Array.isArray(s._esami)) s._esami = [];
    s._esami.unshift(risultato);
    s._esami = s._esami.slice(0, 10);
    salva();
  }
  function esami() { var s = carica(); return Array.isArray(s._esami) ? s._esami : []; }

  function conta(obj, max) {
    var n = 0;
    Object.keys(obj || {}).forEach(function (k) { if (obj[k] && +k < max) n++; });
    return n;
  }

  /* Percentuale 0–100: media delle componenti che hanno contenuti. */
  function percentuale(arg) {
    var a = stato(arg.id);
    var parti = [];
    if (arg.teoria.length) parti.push(conta(a.teoria, arg.teoria.length) / arg.teoria.length);
    if (arg.flashcard.length) parti.push(conta(a.flashcard, arg.flashcard.length) / arg.flashcard.length);
    if (arg.domandeEsame.length) parti.push(conta(a.esame, arg.domandeEsame.length) / arg.domandeEsame.length);
    if (arg.quiz.length) parti.push(Math.min(1, a.quiz.migliore || 0));
    if (arg.schemi.length) {
      var tot = 0, viste = 0;
      arg.schemi.forEach(function (s) {
        var nomi = Object.keys(s.parti || {});
        tot += nomi.length;
        var esplorate = a.schemi[s.id] || {};
        nomi.forEach(function (p) { if (esplorate[p]) viste++; });
      });
      if (tot) parti.push(viste / tot);
    }
    if (!parti.length) return 0;
    var somma = parti.reduce(function (x, y) { return x + y; }, 0);
    return Math.round((somma / parti.length) * 100);
  }

  /* Barra animata: parte da 0 e si riempie al frame successivo. */
  function barra(valore, etichetta) {
    var wrap = document.createElement('div');
    wrap.className = 'barra';
    wrap.setAttribute('role', 'progressbar');
    wrap.setAttribute('aria-valuemin', '0');
    wrap.setAttribute('aria-valuemax', '100');
    wrap.setAttribute('aria-valuenow', String(valore));
    if (etichetta) wrap.setAttribute('aria-label', etichetta);
    var riemp = document.createElement('div');
    riemp.className = 'barra-riempimento';
    wrap.appendChild(riemp);
    aggiornaBarra(wrap, valore);
    return wrap;
  }

  function aggiornaBarra(wrap, valore) {
    var riemp = wrap.firstChild;
    wrap.setAttribute('aria-valuenow', String(valore));
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { riemp.style.width = Math.max(0, Math.min(100, valore)) + '%'; });
    });
  }

  function azzera(id) {
    var s = carica();
    delete s[id];
    salva();
  }

  window.Progresso = {
    stato: stato,
    segna: segna,
    segnaParte: segnaParte,
    registraQuiz: registraQuiz,
    percentuale: percentuale,
    barra: barra,
    aggiornaBarra: aggiornaBarra,
    azzera: azzera,
    segnaRisposta: segnaRisposta,
    segnaRipasso: segnaRipasso,
    errate: errate,
    daRipassare: daRipassare,
    salvaEsame: salvaEsame,
    esami: esami
  };
})();
