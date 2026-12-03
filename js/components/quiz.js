/* Quiz: tipi multipla, verofalso, associa, clicca.
   Domande e opzioni mescolate, correzione immediata con spiegazione, punteggio, "ripeti solo le sbagliate". */
(function () {
  'use strict';

  var U = window.ANATOMIA.util;
  var ETICHETTE_TIPO = { multipla: 'Risposta multipla', verofalso: 'Vero o falso', associa: 'Abbina', clicca: 'Indica sullo schema' };

  /* opzioni: { indici: [..] sottoinsieme da proporre, registra: false per non aggiornare il punteggio migliore,
               completo: true/false per dire se il sottoinsieme vale come quiz completo } */
  function crea(contenitore, argomento, opzioni) {
    opzioni = opzioni || {};
    var tutte = argomento.quiz;
    var radice = U.el('div', 'quiz');
    contenitore.appendChild(radice);

    var ordine = [], pos = 0, giuste = 0, errate = [], completo = true;

    function avvia(indici, eCompleto) {
      ordine = U.mescola(indici);
      pos = 0; giuste = 0; errate = []; completo = eCompleto;
      mostra();
    }

    function mostra() {
      radice.innerHTML = '';
      if (pos >= ordine.length) { fine(); return; }
      var q = tutte[ordine[pos]];

      var testa = U.el('div', 'quiz-testa');
      testa.appendChild(U.el('span', 'quiz-contatore', 'Domanda ' + (pos + 1) + ' di ' + ordine.length));
      testa.appendChild(U.el('span', 'pillola', ETICHETTE_TIPO[q.tipo] || q.tipo));
      if (argomento.integrazioni) testa.insertAdjacentHTML('beforeend', U.badgeFonte(argomento, q));
      radice.appendChild(testa);
      radice.appendChild(window.Progresso.barra(Math.round((pos / ordine.length) * 100), 'Avanzamento quiz'));

      var card = U.el('div', 'card quiz-card entra');
      card.appendChild(U.el('h3', 'quiz-domanda', U.fmt(q.domanda)));
      var corpo = U.el('div', 'quiz-corpo');
      card.appendChild(corpo);
      var esito = U.el('div', 'quiz-esito');
      esito.setAttribute('aria-live', 'polite');
      card.appendChild(esito);
      radice.appendChild(card);

      var rispondi = function (ok) {
        if (ok) giuste++; else errate.push(ordine[pos]);
        window.Progresso.segnaRisposta(argomento.id, ordine[pos], ok);
        esito.innerHTML = '';
        var fb = U.el('div', 'feedback ' + (ok ? 'ok' : 'ko'));
        fb.innerHTML = '<strong class="feedback-titolo">' + (ok ? '✓ Esatto!' : '✗ Non è corretto') + '</strong><p>' + U.fmt(q.spiegazione || '') + '</p>';
        esito.appendChild(fb);
        var avanti = U.el('button', 'btn btn-primario', pos + 1 < ordine.length ? 'Avanti →' : 'Vedi il risultato');
        avanti.type = 'button';
        avanti.addEventListener('click', function () { pos++; mostra(); });
        esito.appendChild(avanti);
        avanti.focus({ preventScroll: true });
        fb.scrollIntoView({ block: 'nearest', behavior: U.movimentoRidotto() ? 'auto' : 'smooth' });
      };

      var render = { multipla: multipla, verofalso: verofalso, associa: associa, clicca: clicca }[q.tipo];
      if (render) render(q, corpo, rispondi);
      else corpo.appendChild(U.el('p', 'avviso', 'Tipo di domanda sconosciuto: ' + U.escape(q.tipo)));
    }

    /* ---------- tipi ---------- */

    function multipla(q, corpo, rispondi) {
      var lista = U.el('div', 'opzioni');
      var indici = U.mescola(q.opzioni.map(function (_, i) { return i; }));
      var bottoni = [];
      indici.forEach(function (i) {
        var b = U.el('button', 'opzione', U.fmt(q.opzioni[i]));
        b.type = 'button';
        b.dataset.indice = i;
        b.addEventListener('click', function () {
          bottoni.forEach(function (x) {
            x.disabled = true;
            if (+x.dataset.indice === q.corretta) x.classList.add('giusta');
          });
          var ok = i === q.corretta;
          if (!ok) b.classList.add('sbagliata');
          rispondi(ok);
        });
        bottoni.push(b);
        lista.appendChild(b);
      });
      corpo.appendChild(lista);
    }

    function verofalso(q, corpo, rispondi) {
      var lista = U.el('div', 'opzioni opzioni-vf');
      var bottoni = [];
      [true, false].forEach(function (val) {
        var b = U.el('button', 'opzione', val ? 'Vero' : 'Falso');
        b.type = 'button';
        b.addEventListener('click', function () {
          bottoni.forEach(function (x, k) {
            x.disabled = true;
            if ((k === 0) === !!q.vero) x.classList.add('giusta');
          });
          var ok = val === !!q.vero;
          if (!ok) b.classList.add('sbagliata');
          rispondi(ok);
        });
        bottoni.push(b);
        lista.appendChild(b);
      });
      corpo.appendChild(lista);
    }

    function associa(q, corpo, rispondi) {
      corpo.appendChild(U.el('p', 'suggerimento', 'Tocca un elemento a sinistra, poi quello che gli corrisponde a destra. Tocca di nuovo per annullare.'));
      var griglia = U.el('div', 'associa');
      var colSx = U.el('div', 'associa-colonna');
      var colDx = U.el('div', 'associa-colonna');
      griglia.appendChild(colSx); griglia.appendChild(colDx);
      corpo.appendChild(griglia);

      var sx = U.mescola(q.coppie.map(function (_, i) { return i; }));
      var dx = U.mescola(q.coppie.map(function (_, i) { return i; }));
      var abbinati = {};   // indice sinistra → indice destra
      var attivo = null;
      var bSx = {}, bDx = {};
      var finito = false;

      function numeroDi(iSx) { return sx.indexOf(iSx) + 1; }

      function ridisegna() {
        sx.forEach(function (i) {
          var b = bSx[i];
          b.classList.toggle('attivo', attivo === i);
          b.classList.toggle('abbinato', abbinati[i] != null);
          b.querySelector('.associa-num').textContent = abbinati[i] != null ? numeroDi(i) : '';
        });
        dx.forEach(function (j) {
          var b = bDx[j];
          var da = null;
          Object.keys(abbinati).forEach(function (k) { if (abbinati[k] === j) da = +k; });
          b.classList.toggle('abbinato', da !== null);
          b.querySelector('.associa-num').textContent = da !== null ? numeroDi(da) : '';
        });
        verifica.disabled = Object.keys(abbinati).length !== q.coppie.length;
      }

      sx.forEach(function (i) {
        var b = U.el('button', 'associa-voce', '<span class="associa-num" aria-hidden="true"></span><span>' + U.fmt(q.coppie[i].sinistra) + '</span>');
        b.type = 'button';
        b.addEventListener('click', function () {
          if (finito) return;
          if (abbinati[i] != null) { delete abbinati[i]; attivo = null; }
          else attivo = attivo === i ? null : i;
          ridisegna();
        });
        bSx[i] = b; colSx.appendChild(b);
      });
      dx.forEach(function (j) {
        var b = U.el('button', 'associa-voce', '<span class="associa-num" aria-hidden="true"></span><span>' + U.fmt(q.coppie[j].destra) + '</span>');
        b.type = 'button';
        b.addEventListener('click', function () {
          if (finito) return;
          // se già abbinata, la libero
          Object.keys(abbinati).forEach(function (k) { if (abbinati[k] === j) delete abbinati[k]; });
          if (attivo !== null) { abbinati[attivo] = j; attivo = null; }
          ridisegna();
        });
        bDx[j] = b; colDx.appendChild(b);
      });

      var verifica = U.el('button', 'btn btn-primario', 'Verifica');
      verifica.type = 'button';
      verifica.addEventListener('click', function () {
        finito = true;
        verifica.disabled = true;
        var tutteOk = true;
        sx.forEach(function (i) {
          var ok = abbinati[i] === i;
          if (!ok) tutteOk = false;
          bSx[i].classList.add(ok ? 'giusta' : 'sbagliata');
          bDx[abbinati[i]].classList.add(ok ? 'giusta' : 'sbagliata');
          if (!ok) bSx[i].appendChild(U.el('span', 'associa-correzione', '→ ' + U.fmt(q.coppie[i].destra)));
          bSx[i].disabled = true; bDx[abbinati[i]].disabled = true;
        });
        rispondi(tutteOk);
      });
      corpo.appendChild(verifica);
      ridisegna();
    }

    function clicca(q, corpo, rispondi) {
      var schema = null;
      argomento.schemi.forEach(function (s) { if (s.id === q.schema) schema = s; });
      if (!schema) { corpo.appendChild(U.el('p', 'avviso', 'Schema "' + U.escape(q.schema) + '" non trovato.')); return; }
      corpo.appendChild(U.el('p', 'suggerimento', 'Tocca la struttura sullo schema.'));
      var api = window.Diagramma.crea(corpo, schema, {
        modalita: 'quiz',
        onScelta: function (scelta) {
          api.blocca();
          api.marca(q.parte, 'giusta');
          var ok = scelta === q.parte;
          if (!ok) api.marca(scelta, 'sbagliata');
          api.mostraEtichette();
          rispondi(ok);
        }
      });
    }

    /* ---------- fine ---------- */

    function fine() {
      var n = ordine.length;
      var perc = Math.round((giuste / n) * 100);
      if (completo && opzioni.registra !== false) window.Progresso.registraQuiz(argomento.id, giuste / n);

      var card = U.el('div', 'card quiz-fine entra');
      card.appendChild(U.el('h3', '', completo ? 'Quiz completato' : 'Ripasso completato'));
      card.appendChild(U.el('p', 'quiz-punteggio', '<strong>' + giuste + '</strong> su ' + n + ' corrette (' + perc + '%)'));
      card.appendChild(window.Progresso.barra(perc, 'Punteggio'));
      card.appendChild(U.el('p', '', perc === 100 ? 'Perfetto: tutte giuste.' : perc >= 60 ? 'Buon lavoro. Ripassa le domande sbagliate.' : 'Rileggi la teoria e riprova.'));
      var azioni = U.el('div', 'azioni');
      if (errate.length) {
        var bErr = U.el('button', 'btn btn-primario', 'Ripeti solo le sbagliate (' + errate.length + ')');
        bErr.type = 'button';
        var daRipetere = errate.slice();
        bErr.addEventListener('click', function () { avvia(daRipetere, false); });
        azioni.appendChild(bErr);
      }
      var bTutto = U.el('button', 'btn', opzioni.indici ? 'Ripeti da capo' : 'Ripeti tutto il quiz');
      bTutto.type = 'button';
      bTutto.addEventListener('click', function () { avvia(iniziali, completoIniziale); });
      azioni.appendChild(bTutto);
      card.appendChild(azioni);
      radice.innerHTML = '';
      radice.appendChild(card);
    }

    var iniziali = opzioni.indici ? opzioni.indici.slice() : tutte.map(function (_, i) { return i; });
    var completoIniziale = opzioni.completo != null ? opzioni.completo : !opzioni.indici;
    avvia(iniziali, completoIniziale);
  }

  window.Quiz = { crea: crea };
})();
