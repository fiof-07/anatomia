/* Simulazione d'esame: scelta di argomenti e numero di domande, estrazione bilanciata,
   timer con pausa, nessuna correzione fino alla consegna, poi voto in trentesimi,
   risultato per argomento e revisione con spiegazione e link alla teoria. */
(function () {
  'use strict';

  var A = window.ANATOMIA, U = A.util;
  var SECONDI_PER_DOMANDA = 90;
  var NUMERI = [15, 30, 45];

  /* ---------- estrazione bilanciata ---------- */
  /* soloTesto: esclude le domande con fonte 'integrazione' */
  function disponibiliDi(a, soloTesto) { return U.indiciFiltrati(a, a.quiz, soloTesto); }
  function pesca(argomenti, n, soloTesto) {
    var quote = {}, pool = {}, restanti = n, attivi = argomenti.slice();
    argomenti.forEach(function (a) { quote[a.id] = 0; pool[a.id] = disponibiliDi(a, soloTesto); });
    // distribuisce a giro, saltando chi ha esaurito le domande
    while (restanti > 0 && attivi.length) {
      U.mescola(attivi).forEach(function (a) {
        if (restanti > 0 && quote[a.id] < pool[a.id].length) { quote[a.id]++; restanti--; }
      });
      attivi = attivi.filter(function (a) { return quote[a.id] < pool[a.id].length; });
    }
    var scelte = [];
    argomenti.forEach(function (a) {
      U.mescola(pool[a.id]).slice(0, quote[a.id]).forEach(function (i) {
        var q = a.quiz[i];
        scelte.push({
          arg: a, idx: i, q: q, risposta: null,
          ordine: q.tipo === 'multipla' ? U.mescola(q.opzioni.map(function (_, k) { return k; })) : null,
          ordineSx: q.tipo === 'associa' ? U.mescola(q.coppie.map(function (_, k) { return k; })) : null,
          ordineDx: q.tipo === 'associa' ? U.mescola(q.coppie.map(function (_, k) { return k; })) : null
        });
      });
    });
    return U.mescola(scelte);
  }

  function rispostaData(d) {
    if (d.risposta === null || d.risposta === undefined) return false;
    if (d.q.tipo === 'associa') return d.q.coppie.every(function (_, k) { return d.risposta[k] != null; });
    return true;
  }
  function giusta(d) {
    var q = d.q, r = d.risposta;
    if (!rispostaData(d)) return false;
    if (q.tipo === 'multipla') return r === q.corretta;
    if (q.tipo === 'verofalso') return r === !!q.vero;
    if (q.tipo === 'associa') return q.coppie.every(function (_, k) { return r[k] === k; });
    if (q.tipo === 'clicca') return r === q.parte;
    return false;
  }
  function schemaDi(d) { return d.arg.schemi.filter(function (s) { return s.id === d.q.schema; })[0]; }
  function testoRisposta(d, r) {
    var q = d.q;
    if (r === null || r === undefined) return '— nessuna risposta —';
    if (q.tipo === 'multipla') return q.opzioni[r];
    if (q.tipo === 'verofalso') return r ? 'Vero' : 'Falso';
    if (q.tipo === 'clicca') { var s = schemaDi(d); return (s && s.parti[r]) ? s.parti[r].nome : r; }
    if (q.tipo === 'associa') return q.coppie.map(function (c, k) {
      return c.sinistra + ' → ' + (r[k] != null ? q.coppie[r[k]].destra : '—');
    }).join('; ');
    return '';
  }
  function testoCorretto(d) {
    var q = d.q;
    if (q.tipo === 'multipla') return q.opzioni[q.corretta];
    if (q.tipo === 'verofalso') return q.vero ? 'Vero' : 'Falso';
    if (q.tipo === 'clicca') { var s = schemaDi(d); return (s && s.parti[q.parte]) ? s.parti[q.parte].nome : q.parte; }
    if (q.tipo === 'associa') return q.coppie.map(function (c) { return c.sinistra + ' → ' + c.destra; }).join('; ');
    return '';
  }
  function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }

  function crea(contenitore) {
    var radice = U.el('div', 'esame');
    contenitore.appendChild(radice);
    var domande = [], pos = 0, rimanente = 0, timer = null, inPausa = false, conferma = false;

    /* ---------- 1. configurazione ---------- */
    function configura() {
      fermaTimer();
      var disponibili = A.elenco().filter(function (a) { return a.quiz.length; });
      radice.innerHTML = '';
      var card = U.el('div', 'card esame-config entra');
      card.innerHTML = '<h2>Prepara la simulazione</h2><p class="sottotitolo">Le domande vengono pescate in modo <strong>bilanciato</strong> tra gli argomenti scelti. Non vedrai le correzioni fino alla consegna. Tempo: ' + (SECONDI_PER_DOMANDA / 60).toString().replace('.', ',') + ' minuti a domanda.</p>';
      var fs1 = U.el('fieldset', 'esame-gruppo');
      fs1.innerHTML = '<legend>Argomenti</legend>';
      disponibili.forEach(function (a) {
        var l = U.el('label', 'esame-scelta');
        l.style.setProperty('--accento', a.colore);
        var nTesto = disponibiliDi(a, true).length;
        l.innerHTML = '<input type="checkbox" name="arg" value="' + a.id + '" checked> <span>' + U.escape(a.numero + '. ' + a.titolo) + ' <small>(' + a.quiz.length + ' domande' +
          (a.integrazioni ? ', ' + nTesto + ' sul tuo testo' : '') + ')</small></span>';
        fs1.appendChild(l);
      });
      var conIntegrazioni = disponibili.some(function (a) { return a.integrazioni; });
      if (conIntegrazioni) {
        var li = U.el('label', 'esame-scelta esame-escludi');
        li.innerHTML = '<input type="checkbox" name="escludi"> <span><strong>Escludi le integrazioni ➕</strong> <small>(solo domande 📘 dal tuo testo)</small></span>';
        fs1.appendChild(li);
      }
      var fs2 = U.el('fieldset', 'esame-gruppo');
      fs2.innerHTML = '<legend>Numero di domande</legend>';
      NUMERI.forEach(function (n, i) {
        var l = U.el('label', 'esame-scelta esame-numero');
        l.innerHTML = '<input type="radio" name="numero" value="' + n + '"' + (i === 1 ? ' checked' : '') + '> <span><strong>' + n + '</strong> domande · ' + mmss(n * SECONDI_PER_DOMANDA) + ' min</span>';
        fs2.appendChild(l);
      });
      var avviso = U.el('p', 'avviso esame-avviso');
      avviso.setAttribute('aria-live', 'polite');
      var b = U.el('button', 'btn btn-primario btn-grande', 'Inizia la simulazione');
      b.type = 'button';
      b.addEventListener('click', function () {
        var ids = Array.prototype.map.call(card.querySelectorAll('input[name="arg"]:checked'), function (x) { return x.value; });
        if (!ids.length) { avviso.textContent = 'Scegli almeno un argomento.'; return; }
        var n = +card.querySelector('input[name="numero"]:checked').value;
        var scelti = disponibili.filter(function (a) { return ids.indexOf(a.id) >= 0; });
        var esc = card.querySelector('input[name="escludi"]');
        var soloTesto = !!(esc && esc.checked);
        var tot = scelti.reduce(function (s, a) { return s + disponibiliDi(a, soloTesto).length; }, 0);
        domande = pesca(scelti, Math.min(n, tot), soloTesto);
        pos = 0; conferma = false; inPausa = false;
        rimanente = domande.length * SECONDI_PER_DOMANDA;
        svolgi();
        avviaTimer();
      });
      card.appendChild(fs1); card.appendChild(fs2); card.appendChild(avviso); card.appendChild(b);
      radice.appendChild(card);

      var storico = window.Progresso.esami();
      if (storico.length) {
        var st = U.el('div', 'card esame-storico');
        st.innerHTML = '<h3>Ultime simulazioni</h3><ul class="lista">' + storico.slice(0, 5).map(function (e) {
          return '<li>' + U.escape(e.data) + ': <strong>' + U.escape(e.voto) + '</strong> (' + e.giuste + ' su ' + e.totale + ')</li>';
        }).join('') + '</ul>';
        radice.appendChild(st);
      }
    }

    /* ---------- 2. svolgimento ---------- */
    function avviaTimer() {
      fermaTimer();
      timer = setInterval(function () {
        if (!document.body.contains(radice)) { fermaTimer(); return; }
        if (inPausa) return;
        rimanente--;
        var t = radice.querySelector('.esame-timer');
        if (t) { t.textContent = '⏱ ' + mmss(rimanente); t.classList.toggle('poco-tempo', rimanente <= 60); }
        if (rimanente <= 0) { fermaTimer(); consegna(true); }
      }, 1000);
    }
    function fermaTimer() { if (timer) clearInterval(timer); timer = null; }

    function svolgi() {
      radice.innerHTML = '';
      var barra = U.el('div', 'esame-barra');
      var risposte = domande.filter(rispostaData).length;
      barra.innerHTML = '<span class="esame-timer" role="timer" aria-live="off">⏱ ' + mmss(rimanente) + '</span>' +
        '<span class="esame-conteggio">Risposte: <strong>' + risposte + '</strong> / ' + domande.length + '</span>';
      var bPausa = U.el('button', 'btn btn-piccolo', inPausa ? '▶ Riprendi' : '❚❚ Pausa');
      bPausa.type = 'button';
      bPausa.addEventListener('click', function () { inPausa = !inPausa; conferma = false; svolgi(); });
      var bConsegna = U.el('button', 'btn btn-primario btn-piccolo', 'Consegna');
      bConsegna.type = 'button';
      bConsegna.addEventListener('click', function () {
        var mancanti = domande.length - domande.filter(rispostaData).length;
        if (mancanti > 0 && !conferma) { conferma = true; svolgi(); return; }
        consegna(false);
      });
      barra.appendChild(bPausa); barra.appendChild(bConsegna);
      radice.appendChild(barra);

      if (conferma) {
        var mancanti = domande.length - domande.filter(rispostaData).length;
        radice.appendChild(U.el('p', 'card esame-conferma', 'Hai <strong>' + mancanti + '</strong> ' + (mancanti === 1 ? 'domanda' : 'domande') + ' senza risposta: ' + (mancanti === 1 ? 'vale' : 'valgono') + ' come ' + (mancanti === 1 ? 'sbagliata' : 'sbagliate') + '. Premi di nuovo <strong>Consegna</strong> per confermare.'));
      }

      if (inPausa) {
        radice.appendChild(U.el('div', 'card esame-pausa', '<h2>In pausa</h2><p>Il tempo è fermo e le domande sono nascoste. Premi <strong>Riprendi</strong> per continuare.</p>'));
        return;
      }

      var nav = U.el('nav', 'esame-navigatore');
      nav.setAttribute('aria-label', 'Vai alla domanda');
      domande.forEach(function (d, i) {
        var b = U.el('button', 'esame-num' + (i === pos ? ' attuale' : '') + (rispostaData(d) ? ' risposta' : ''), String(i + 1));
        b.type = 'button';
        b.setAttribute('aria-label', 'Domanda ' + (i + 1) + (rispostaData(d) ? ', risposta data' : ''));
        b.addEventListener('click', function () { pos = i; svolgi(); });
        nav.appendChild(b);
      });
      radice.appendChild(nav);

      var d = domande[pos];
      var card = U.el('div', 'card quiz-card esame-domanda');
      card.style.setProperty('--accento', d.arg.colore);
      card.appendChild(U.el('p', 'esame-meta', 'Domanda ' + (pos + 1) + ' di ' + domande.length + ' · <span class="pillola">' + U.escape(d.arg.titolo) + '</span> ' + U.badgeFonte(d.arg, d.q)));
      card.appendChild(U.el('h3', 'quiz-domanda', U.fmt(d.q.domanda)));
      var corpo = U.el('div', 'quiz-corpo');
      card.appendChild(corpo);
      ({ multipla: multipla, verofalso: verofalso, associa: associa, clicca: clicca })[d.q.tipo](d, corpo);
      radice.appendChild(card);

      var passi = U.el('div', 'azioni esame-passi');
      var bP = U.el('button', 'btn', '← Precedente'); bP.type = 'button'; bP.disabled = pos === 0;
      var bS = U.el('button', 'btn', 'Successiva →'); bS.type = 'button'; bS.disabled = pos === domande.length - 1;
      bP.addEventListener('click', function () { pos--; svolgi(); });
      bS.addEventListener('click', function () { pos++; svolgi(); });
      passi.appendChild(bP); passi.appendChild(bS);
      radice.appendChild(passi);
    }
    function aggiornaConteggio() {
      var c = radice.querySelector('.esame-conteggio strong');
      if (c) c.textContent = domande.filter(rispostaData).length;
      var b = radice.querySelectorAll('.esame-num')[pos];
      if (b) b.classList.toggle('risposta', rispostaData(domande[pos]));
      conferma = false;
      var conf = radice.querySelector('.esame-conferma');
      if (conf) conf.remove();
    }

    function multipla(d, corpo) {
      var lista = U.el('div', 'opzioni');
      d.ordine.forEach(function (k) {
        var b = U.el('button', 'opzione' + (d.risposta === k ? ' scelta' : ''), U.fmt(d.q.opzioni[k]));
        b.type = 'button';
        b.setAttribute('aria-pressed', String(d.risposta === k));
        b.addEventListener('click', function () {
          d.risposta = k;
          Array.prototype.forEach.call(lista.children, function (x) { x.classList.remove('scelta'); x.setAttribute('aria-pressed', 'false'); });
          b.classList.add('scelta'); b.setAttribute('aria-pressed', 'true');
          aggiornaConteggio();
        });
        lista.appendChild(b);
      });
      corpo.appendChild(lista);
    }
    function verofalso(d, corpo) {
      var lista = U.el('div', 'opzioni opzioni-vf');
      [true, false].forEach(function (v) {
        var b = U.el('button', 'opzione' + (d.risposta === v ? ' scelta' : ''), v ? 'Vero' : 'Falso');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(d.risposta === v));
        b.addEventListener('click', function () {
          d.risposta = v;
          Array.prototype.forEach.call(lista.children, function (x) { x.classList.remove('scelta'); x.setAttribute('aria-pressed', 'false'); });
          b.classList.add('scelta'); b.setAttribute('aria-pressed', 'true');
          aggiornaConteggio();
        });
        lista.appendChild(b);
      });
      corpo.appendChild(lista);
    }
    function associa(d, corpo) {
      if (!d.risposta) d.risposta = {};
      corpo.appendChild(U.el('p', 'suggerimento', 'Per ogni voce a sinistra scegli la corrispondente.'));
      var g = U.el('div', 'esame-associa');
      d.ordineSx.forEach(function (k) {
        var riga = U.el('label', 'esame-associa-riga');
        riga.appendChild(U.el('span', 'esame-associa-sx', U.fmt(d.q.coppie[k].sinistra)));
        var sel = document.createElement('select');
        sel.innerHTML = '<option value="">— scegli —</option>' + d.ordineDx.map(function (j) {
          return '<option value="' + j + '"' + (d.risposta[k] === j ? ' selected' : '') + '>' + U.escape(d.q.coppie[j].destra) + '</option>';
        }).join('');
        sel.addEventListener('change', function () {
          d.risposta[k] = sel.value === '' ? null : +sel.value;
          aggiornaConteggio();
        });
        riga.appendChild(sel);
        g.appendChild(riga);
      });
      corpo.appendChild(g);
    }
    function clicca(d, corpo) {
      var s = schemaDi(d);
      if (!s) { corpo.appendChild(U.el('p', 'avviso', 'Schema non trovato.')); return; }
      corpo.appendChild(U.el('p', 'suggerimento', 'Tocca la struttura sullo schema. Puoi cambiare scelta fino alla consegna.'));
      var info = U.el('p', 'esame-clicca-scelta');
      var api = window.Diagramma.crea(corpo, s, {
        modalita: 'quiz',
        onScelta: function (id) {
          d.risposta = id;
          Array.prototype.forEach.call(api.svg.querySelectorAll('.scelta'), function (n) { n.classList.remove('scelta'); });
          api.marca(id, 'scelta');
          info.textContent = 'Hai scelto una struttura.';
          aggiornaConteggio();
        }
      });
      if (d.risposta) { api.marca(d.risposta, 'scelta'); info.textContent = 'Hai scelto una struttura.'; }
      corpo.appendChild(info);
    }

    /* ---------- 3. consegna e risultati ---------- */
    function consegna(tempoScaduto) {
      fermaTimer();
      var giuste = 0, perArg = {};
      domande.forEach(function (d) {
        var ok = giusta(d);
        if (ok) giuste++;
        if (!perArg[d.arg.id]) perArg[d.arg.id] = { arg: d.arg, giuste: 0, totale: 0 };
        perArg[d.arg.id].totale++;
        if (ok) perArg[d.arg.id].giuste++;
        window.Progresso.segnaRisposta(d.arg.id, d.idx, ok);
      });
      var n = domande.length;
      var trentesimi = Math.round((giuste / n) * 30);
      var voto = giuste === n ? '30 e lode' : trentesimi + '/30';
      window.Progresso.salvaEsame({
        data: new Date().toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' }),
        voto: voto, giuste: giuste, totale: n
      });

      radice.innerHTML = '';
      var top = U.el('div', 'card esame-voto entra');
      var superato = trentesimi >= 18;
      top.innerHTML = (tempoScaduto ? '<p class="avviso">Tempo scaduto: la prova è stata consegnata automaticamente.</p>' : '') +
        '<p class="esame-voto-etichetta">Voto</p><p class="esame-voto-numero ' + (superato ? 'ok' : 'ko') + '">' + voto + '</p>' +
        '<p>' + giuste + ' risposte corrette su ' + n + '. ' + (superato ? 'Prova <strong>superata</strong>.' : 'Prova <strong>non superata</strong> (serve almeno 18/30).') + '</p>';
      top.appendChild(window.Progresso.barra(Math.round(giuste / n * 100), 'Percentuale di risposte corrette'));
      radice.appendChild(top);

      var pa = U.el('div', 'card esame-per-argomento');
      pa.appendChild(U.el('h3', '', 'Risultato per argomento'));
      Object.keys(perArg).forEach(function (k) {
        var r = perArg[k], perc = Math.round(r.giuste / r.totale * 100);
        var riga = U.el('div', 'esame-arg-riga');
        riga.style.setProperty('--accento', r.arg.colore);
        riga.appendChild(U.el('p', '', '<strong>' + U.escape(r.arg.titolo) + '</strong>: ' + r.giuste + ' su ' + r.totale + ' (' + perc + '%)'));
        riga.appendChild(window.Progresso.barra(perc, r.arg.titolo));
        pa.appendChild(riga);
      });
      radice.appendChild(pa);

      var azioni = U.el('div', 'azioni');
      var bN = U.el('button', 'btn btn-primario', 'Nuova simulazione'); bN.type = 'button';
      bN.addEventListener('click', configura);
      var aR = U.el('a', 'btn', 'Vai al ripasso mirato'); aR.href = '#/ripasso';
      azioni.appendChild(bN); azioni.appendChild(aR);
      radice.appendChild(azioni);

      var rev = U.el('section', 'esame-revisione');
      rev.appendChild(U.el('h2', '', 'Revisione delle domande'));
      domande.forEach(function (d, i) {
        var ok = giusta(d);
        var c = U.el('article', 'card esame-rev ' + (ok ? 'ok' : 'ko'));
        c.style.setProperty('--accento', d.arg.colore);
        var dove = window.Ricerca.capitoloPer(d.arg, d.q.spiegazione, d.q.domanda + ' ' + testoCorretto(d));
        var link = '#/' + d.arg.id + '/teoria/' + dove.cap + (dove.termine ? '?q=' + encodeURIComponent(dove.termine) : '');
        c.innerHTML =
          '<p class="esame-meta"><strong>' + (ok ? '✓' : '✗') + ' Domanda ' + (i + 1) + '</strong> · <span class="pillola">' + U.escape(d.arg.titolo) + '</span> ' + U.badgeFonte(d.arg, d.q) + '</p>' +
          '<h3 class="quiz-domanda">' + U.fmt(d.q.domanda) + '</h3>' +
          '<p><span class="box-etichetta">La tua risposta:</span> ' + U.fmt(testoRisposta(d, d.risposta)) + '</p>' +
          (ok ? '' : '<p><span class="box-etichetta">Risposta corretta:</span> ' + U.fmt(testoCorretto(d)) + '</p>') +
          '<div class="feedback ' + (ok ? 'ok' : 'ko') + '"><p>' + U.fmt(d.q.spiegazione) + '</p></div>' +
          '<p class="esame-link"><a href="' + link + '">Rivedi la teoria: ' + U.escape(d.arg.teoria[dove.cap] ? d.arg.teoria[dove.cap].titolo : 'teoria') + ' →</a></p>';
        rev.appendChild(c);
      });
      radice.appendChild(rev);
      window.scrollTo(0, 0);
    }

    configura();
  }

  window.Esame = { crea: crea, _pesca: pesca };
})();
