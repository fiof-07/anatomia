/* App: router a hash e rendering delle pagine. Caricato per ultimo.
   Rotte: #/  ·  #/<id>  ·  #/<id>/<scheda>  ·  #/<id>/teoria/<capitolo>?q=<termine>  ·  #/<id>/flashcard/<indice>
          #/esame  ·  #/ripasso  ·  #/cerca/<termine>  ·  #/glossario  ·  #/note */
(function () {
  'use strict';

  var A = window.ANATOMIA;
  var U = A.util;
  var main = document.getElementById('contenuto');
  var listaSidebar = document.getElementById('sidebar-lista');

  var SCHEDE = [
    { id: 'teoria', nome: 'Teoria', campo: 'teoria' },
    { id: 'schemi', nome: 'Schemi', campo: 'schemi' },
    { id: 'flashcard', nome: 'Flashcard', campo: 'flashcard' },
    { id: 'quiz', nome: 'Quiz', campo: 'quiz' },
    { id: 'esame', nome: "Domande d'esame", campo: 'domandeEsame' },
    { id: 'trappole', nome: 'Trappole', campo: 'trappole' }
  ];

  /* ---------- menu mobile ---------- */
  var btnMenu = document.getElementById('btn-menu');
  var velo = document.getElementById('velo');
  function apriMenu(apri) {
    document.body.classList.toggle('menu-aperto', apri);
    btnMenu.setAttribute('aria-expanded', String(apri));
    btnMenu.setAttribute('aria-label', apri ? 'Chiudi il menu' : 'Apri il menu');
    velo.hidden = !apri;
  }
  btnMenu.addEventListener('click', function () { apriMenu(!document.body.classList.contains('menu-aperto')); });
  velo.addEventListener('click', function () { apriMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') apriMenu(false); });

  /* ---------- ricerca nella barra in alto ---------- */
  var formRicerca = document.getElementById('form-ricerca');
  var campoRicerca = document.getElementById('campo-ricerca');
  formRicerca.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = campoRicerca.value.trim();
    if (q.length < 2) { campoRicerca.focus(); return; }
    location.hash = '#/cerca/' + encodeURIComponent(q);
  });

  var PAGINE = {
    esame: { nome: 'Simulazione d\'esame', icona: '⏱' },
    ripasso: { nome: 'Ripasso mirato', icona: '↺' },
    glossario: { nome: 'Glossario A–Z', icona: 'Az' },
    note: { nome: 'Note del prof', icona: '⚠' }
  };

  /* ---------- sidebar ---------- */
  function disegnaSidebar(rotta) {
    var inHome = !rotta.argomento && !rotta.pagina;
    var html = '<li><a href="#/" class="sidebar-voce' + (inHome ? ' attiva' : '') + '"' + (inHome ? ' aria-current="page"' : '') + '>' +
      '<span class="sidebar-icona" aria-hidden="true">⌂</span><span>Home</span></a></li>';
    A.elenco().forEach(function (arg) {
      var attivo = rotta.argomento === arg.id;
      html += '<li><a href="#/' + arg.id + '" class="sidebar-voce' + (attivo ? ' attiva' : '') + '"' + (attivo ? ' aria-current="page"' : '') +
        ' style="--accento:' + arg.colore + '">' +
        '<span class="sidebar-icona" aria-hidden="true">' + arg.icona + '</span>' +
        '<span>' + U.escape(arg.numero + '. ' + arg.titolo) + '</span>' +
        '<span class="sidebar-perc">' + window.Progresso.percentuale(arg) + '%</span></a></li>';
    });
    html += '<li class="sidebar-separatore" role="presentation">Strumenti</li>';
    Object.keys(PAGINE).forEach(function (k) {
      var attivo = rotta.pagina === k;
      html += '<li><a href="#/' + k + '" class="sidebar-voce' + (attivo ? ' attiva' : '') + '"' + (attivo ? ' aria-current="page"' : '') + '>' +
        '<span class="sidebar-icona sidebar-icona-testo" aria-hidden="true">' + PAGINE[k].icona + '</span><span>' + U.escape(PAGINE[k].nome) + '</span></a></li>';
    });
    listaSidebar.innerHTML = html;
  }

  /* ---------- router ---------- */
  function leggiRotta() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var q = '';
    var iq = h.indexOf('?');
    if (iq >= 0) {
      var m = /(?:^|&)q=([^&]*)/.exec(h.slice(iq + 1));
      if (m) { try { q = decodeURIComponent(m[1]); } catch (e) { q = m[1]; } }
      h = h.slice(0, iq);
    }
    var pezzi = h.split('/').filter(Boolean);
    if (pezzi[0] === 'cerca') {
      var t = pezzi.slice(1).join('/');
      try { t = decodeURIComponent(t); } catch (e) { /* lascia com'è */ }
      return { pagina: 'cerca', q: t };
    }
    if (pezzi[0] && PAGINE[pezzi[0]]) return { pagina: pezzi[0] };
    return { argomento: pezzi[0] || null, scheda: pezzi[1] || 'teoria', extra: pezzi[2], q: q };
  }

  var dopoRender = null;

  function naviga() {
    var rotta = leggiRotta();
    apriMenu(false);
    disegnaSidebar(rotta);
    main.innerHTML = '';
    main.style.removeProperty('--accento');

    dopoRender = null;
    campoRicerca.value = rotta.pagina === 'cerca' ? rotta.q : '';
    var arg = rotta.argomento ? A.argomenti[rotta.argomento] : null;
    if (rotta.pagina) {
      ({ esame: paginaEsame, ripasso: paginaRipasso, cerca: paginaCerca, glossario: paginaGlossario, note: paginaNote })[rotta.pagina](rotta);
    } else if (rotta.argomento && !arg) {
      paginaNonTrovata();
    } else if (!arg) {
      home();
    } else {
      var scheda = SCHEDE.filter(function (s) { return s.id === rotta.scheda; })[0];
      if (!scheda) paginaNonTrovata(); else paginaArgomento(arg, scheda, rotta);
    }

    window.scrollTo(0, 0);
    try { main.focus({ preventScroll: true }); } catch (e) { main.focus(); }
    attivaRivela();
    if (dopoRender) dopoRender();
  }

  /* ---------- home ---------- */
  function home() {
    document.title = 'Parziale di Anatomia';
    var sez = U.el('section', 'home');
    sez.appendChild(U.el('h1', 'titolo-pagina', 'Parziale di Anatomia'));
    sez.appendChild(U.el('p', 'sottotitolo', 'Scegli un argomento. Per ognuno trovi teoria, schemi interattivi, flashcard, quiz, domande d\'esame e trappole.'));

    var griglia = U.el('div', 'griglia-argomenti');
    A.elenco().forEach(function (arg) {
      var perc = window.Progresso.percentuale(arg);
      var card = U.el('a', 'card card-argomento rivela');
      card.href = '#/' + arg.id;
      card.style.setProperty('--accento', arg.colore);
      card.innerHTML =
        '<span class="card-argomento-icona" aria-hidden="true">' + arg.icona + '</span>' +
        '<span class="card-argomento-num">' + arg.numero + '</span>' +
        '<span class="card-argomento-titolo">' + U.escape(arg.titolo) + '</span>' +
        '<span class="card-argomento-perc">' + perc + '% completato</span>';
      card.appendChild(window.Progresso.barra(perc, 'Completamento ' + arg.titolo));
      griglia.appendChild(card);
    });
    sez.appendChild(griglia);

    var sim = U.el('div', 'simulazione rivela');
    var bSim = U.el('a', 'btn btn-primario btn-grande', '⏱ Simulazione d\'esame');
    bSim.href = '#/esame';
    sim.appendChild(bSim);
    sim.appendChild(U.el('p', 'nota', 'Domande da tutte le sezioni, timer e voto in trentesimi.'));
    sez.appendChild(sim);

    var strumenti = U.el('div', 'griglia-strumenti');
    [['ripasso', 'Le domande sbagliate e le flashcard da ripassare.'],
     ['glossario', 'Tutti i termini chiave dalla A alla Z.'],
     ['note', 'I punti in cui il PDF diverge dai libri.']].forEach(function (x) {
      var a = U.el('a', 'card card-strumento rivela');
      a.href = '#/' + x[0];
      a.innerHTML = '<span class="card-strumento-icona" aria-hidden="true">' + PAGINE[x[0]].icona + '</span><span class="card-argomento-titolo">' + U.escape(PAGINE[x[0]].nome) + '</span><span class="nota">' + x[1] + '</span>';
      strumenti.appendChild(a);
    });
    sez.appendChild(strumenti);

    main.appendChild(sez);
  }

  function paginaNonTrovata() {
    document.title = 'Pagina non trovata — Parziale di Anatomia';
    main.appendChild(U.el('section', 'card', '<h1>Pagina non trovata</h1><p>L\'indirizzo non corrisponde a nessuna sezione.</p><p><a class="btn btn-primario" href="#/">Torna alla home</a></p>'));
  }

  /* ---------- pagina argomento ---------- */
  function paginaArgomento(arg, scheda, rotta) {
    document.title = scheda.nome + ' · ' + arg.titolo + ' — Parziale di Anatomia';
    main.style.setProperty('--accento', arg.colore);

    var testa = U.el('header', 'testa-argomento');
    testa.innerHTML =
      '<span class="testa-icona" aria-hidden="true">' + arg.icona + '</span>' +
      '<div class="testa-testi"><p class="testa-num">Sezione ' + arg.numero + '</p><h1 class="titolo-pagina">' + U.escape(arg.titolo) + '</h1></div>';
    var perc = window.Progresso.percentuale(arg);
    var prog = U.el('div', 'testa-progresso');
    prog.appendChild(U.el('span', 'testa-perc', perc + '%'));
    prog.appendChild(window.Progresso.barra(perc, 'Completamento argomento'));
    testa.appendChild(prog);
    main.appendChild(testa);

    var nav = U.el('nav', 'schede');
    nav.setAttribute('aria-label', 'Schede dell\'argomento');
    SCHEDE.forEach(function (s) {
      var a = U.el('a', 'scheda' + (s.id === scheda.id ? ' attiva' : ''), U.escape(s.nome));
      a.href = '#/' + arg.id + '/' + s.id;
      var n = arg[s.campo].length;
      if (n) a.appendChild(U.el('span', 'scheda-n', String(n)));
      if (s.id === scheda.id) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    main.appendChild(nav);

    var solo = U.soloTesto(arg);
    if (arg.integrazioni && ['teoria', 'flashcard', 'quiz', 'esame', 'trappole'].indexOf(scheda.id) >= 0) {
      var filtro = U.el('div', 'filtro-fonte');
      filtro.setAttribute('role', 'group');
      filtro.setAttribute('aria-label', 'Che cosa vuoi vedere');
      filtro.appendChild(U.el('span', 'filtro-etichetta', 'Mostra:'));
      [[false, 'Tutto (📘 + ➕)'], [true, '📘 Solo il mio testo']].forEach(function (x) {
        var b = U.el('button', 'btn btn-piccolo' + (solo === x[0] ? ' btn-primario' : ''), x[1]);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(solo === x[0]));
        b.addEventListener('click', function () {
          if (solo === x[0]) return;
          U.impostaSoloTesto(arg, x[0]);
          naviga();
        });
        filtro.appendChild(b);
      });
      main.appendChild(filtro);
    }

    var corpo = U.el('section', 'corpo-scheda');
    corpo.setAttribute('aria-label', scheda.nome);
    main.appendChild(corpo);
    // la scheda attiva visibile anche su telefono (barra scorrevole)
    var attiva = nav.querySelector('.attiva');
    if (attiva && attiva.scrollIntoView) attiva.scrollIntoView({ block: 'nearest', inline: 'center' });

    if (!arg[scheda.campo].length) {
      corpo.appendChild(U.el('div', 'card vuoto', '<p><strong>Contenuti in arrivo.</strong></p><p>Questa scheda verrà riempita con il materiale del PDF.</p>'));
      return;
    }

    ({
      teoria: teoria, schemi: schemi, flashcard: flashcard, quiz: quiz, esame: esame, trappole: trappole
    })[scheda.id](arg, corpo, rotta || {});
  }

  function aggiornaProgressoTesta(arg) {
    var perc = window.Progresso.percentuale(arg);
    var t = main.querySelector('.testa-perc');
    var b = main.querySelector('.testa-progresso .barra');
    if (t) t.textContent = perc + '%';
    if (b) window.Progresso.aggiornaBarra(b, perc);
    disegnaSidebar(leggiRotta());
  }

  /* ---------- schede ---------- */
  function blocco(b) {
    switch (b.tipo) {
      case 'p': return U.el('p', '', U.fmt(b.testo));
      case 'sottotitolo': return U.el('h3', 'sottotitolo-capitolo', U.fmt(b.testo));
      case 'lista': {
        var l = U.el(b.ordinata ? 'ol' : 'ul', 'lista');
        (b.voci || []).forEach(function (v) { l.appendChild(U.el('li', '', U.fmt(v))); });
        return l;
      }
      case 'ricorda':
        return U.el('aside', 'box box-ricorda', '<p class="box-titolo">💡 Ricorda</p><p>' + U.fmt(b.testo) + '</p>');
      case 'tabella': {
        var wrap = U.el('div', 'tabella-wrap');
        var t = '<table class="tabella">' + (b.titolo ? '<caption>' + U.fmt(b.titolo) + '</caption>' : '') +
          '<thead><tr>' + b.intestazioni.map(function (h) { return '<th scope="col">' + U.fmt(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          b.righe.map(function (r) {
            return '<tr>' + r.map(function (c, k) { return '<td data-l="' + U.escape(String(b.intestazioni[k]).replace(/\*\*/g, '')) + '">' + U.fmt(c) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table>';
        wrap.innerHTML = t;
        return wrap;
      }
      case 'collegamento':
        return U.el('aside', 'box box-collegamento',
          '<p class="box-titolo">🔗 Collegamento</p><p>' + U.fmt(b.testo) + '</p>' +
          '<p><a href="#/' + U.escape(b.link) + '">' + U.escape(b.etichetta || 'Vai →') + ' →</a></p>');
      case 'verifica':
        return U.el('aside', 'box box-verifica',
          '<p class="box-titolo">⚠️ Da verificare sul libro</p>' +
          '<p><span class="box-etichetta">Dispensa:</span> ' + U.fmt(b.testo) + '</p>' +
          (b.testi ? '<p><span class="box-etichetta">Testi standard:</span> ' + U.fmt(b.testi) + '</p>' : ''));
      default:
        return U.el('p', 'avviso', 'Blocco sconosciuto: ' + U.escape(b.tipo));
    }
  }

  function teoria(arg, corpo, rotta) {
    var stato = window.Progresso.stato(arg.id);
    // salto a un capitolo (#/<id>/teoria/<n>) ed evidenziazione di un termine (?q=)
    if (rotta.extra != null || rotta.q) {
      dopoRender = function () {
        var cap = rotta.extra != null ? document.getElementById('cap-' + rotta.extra) : null;
        var radiceEv = cap || corpo;
        var primo = rotta.q ? window.Ricerca.evidenzia(radiceEv, rotta.q) : null;
        if (!primo && rotta.q && cap) primo = window.Ricerca.evidenzia(corpo, rotta.q);
        Array.prototype.forEach.call(corpo.querySelectorAll('.rivela'), function (n) { n.classList.add('visibile'); });
        var bersaglio = primo || cap;
        if (cap) cap.classList.add('capitolo-evidenziato');
        if (bersaglio) setTimeout(function () {
          bersaglio.scrollIntoView({ block: primo ? 'center' : 'start', behavior: U.movimentoRidotto() ? 'auto' : 'smooth' });
        }, 60);
      };
    }
    var solo = U.soloTesto(arg);
    function visibile(cap) {
      return !solo || (cap.blocchi || []).some(function (b) { return !U.eIntegrazione(b, cap.fonte); });
    }
    if (arg.teoria.length > 1) {
      var indice = U.el('nav', 'indice card rivela');
      indice.setAttribute('aria-label', 'Indice dei capitoli');
      var ol = U.el('ol');
      arg.teoria.forEach(function (cap, i) {
        if (!visibile(cap)) return;
        var li = U.el('li');
        li.value = i + 1;
        var a = U.el('a', '', U.escape(cap.titolo));
        a.href = '#/' + arg.id + '/teoria';
        a.addEventListener('click', function (e) {
          e.preventDefault();
          var dest = document.getElementById('cap-' + i);
          if (dest) dest.scrollIntoView({ behavior: U.movimentoRidotto() ? 'auto' : 'smooth' });
        });
        li.appendChild(a); ol.appendChild(li);
      });
      indice.appendChild(U.el('p', 'box-titolo', 'Capitoli'));
      indice.appendChild(ol);
      corpo.appendChild(indice);
    }

    arg.teoria.forEach(function (cap, i) {
      if (!visibile(cap)) return;
      var art = U.el('article', 'card capitolo rivela');
      art.id = 'cap-' + i;
      art.appendChild(U.el('h2', '', '<span class="capitolo-num">' + (i + 1) + '</span>' + U.escape(cap.titolo)));
      if (!arg.integrazioni) {
        (cap.blocchi || []).forEach(function (b) { art.appendChild(blocco(b)); });
      } else {
        // blocchi consecutivi con la stessa fonte stanno in un gruppo con un solo badge
        var gruppo = null, fonteGruppo = null;
        (cap.blocchi || []).forEach(function (b) {
          var integ = U.eIntegrazione(b, cap.fonte);
          if (solo && integ) return;
          if (!gruppo || fonteGruppo !== integ) {
            fonteGruppo = integ;
            gruppo = U.el('div', 'gruppo-fonte ' + (integ ? 'gruppo-integrazione' : 'gruppo-testo'));
            gruppo.innerHTML = U.badgeFonte(arg, b, cap.fonte);
            art.appendChild(gruppo);
          }
          gruppo.appendChild(blocco(b));
        });
      }

      var letto = !!stato.teoria[i];
      var btn = U.el('button', 'btn btn-letto' + (letto ? ' fatto' : ''), letto ? '✓ Letto' : 'Segna come letto');
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(letto));
      btn.addEventListener('click', function () {
        letto = !letto;
        window.Progresso.segna(arg.id, 'teoria', i, letto);
        btn.classList.toggle('fatto', letto);
        btn.textContent = letto ? '✓ Letto' : 'Segna come letto';
        btn.setAttribute('aria-pressed', String(letto));
        aggiornaProgressoTesta(arg);
      });
      art.appendChild(btn);
      corpo.appendChild(art);
    });
  }

  function schemi(arg, corpo) {
    arg.schemi.forEach(function (s) {
      var card = U.el('article', 'card schema rivela');
      card.appendChild(U.el('h2', '', U.escape(s.titolo)));
      if (s.descrizione) card.appendChild(U.el('p', 'sottotitolo', U.fmt(s.descrizione)));
      corpo.appendChild(card);
      window.Diagramma.crea(card, s, { argomentoId: arg.id });
      card.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('[data-part]')) aggiornaProgressoTesta(arg);
      });
    });
  }

  function flashcard(arg, corpo, rotta) {
    var inizio = rotta.extra != null && !isNaN(+rotta.extra) ? +rotta.extra : null;
    var indici = U.soloTesto(arg) ? U.indiciFiltrati(arg, arg.flashcard, true) : null;
    if (indici && inizio != null && indici.indexOf(inizio) < 0) inizio = null;
    window.Flashcard.crea(corpo, arg, { inizio: inizio, indici: indici });
    corpo.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.btn')) aggiornaProgressoTesta(arg);
    });
  }

  function quiz(arg, corpo) {
    var indici = U.soloTesto(arg) ? U.indiciFiltrati(arg, arg.quiz, true) : null;
    window.Quiz.crea(corpo, arg, indici ? { indici: indici, completo: false } : null);
    if (indici) corpo.insertBefore(U.el('p', 'nota', 'Stai vedendo solo le domande sul tuo testo: il punteggio migliore si salva solo con il quiz completo.'), corpo.firstChild);
    corpo.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.btn')) aggiornaProgressoTesta(arg);
    });
  }

  function esame(arg, corpo) {
    var stato = window.Progresso.stato(arg.id);
    corpo.appendChild(U.el('p', 'sottotitolo', 'Rispondi a voce o per iscritto, poi confronta con la risposta modello e controlla di aver citato i punti chiave.'));
    var soloE = U.soloTesto(arg);
    arg.domandeEsame.forEach(function (d, i) {
      if (soloE && U.eIntegrazione(d)) return;
      var card = U.el('article', 'card domanda-esame rivela');
      if (arg.integrazioni) card.appendChild(U.el('div', 'riga-badge', U.badgeFonte(arg, d)));
      card.appendChild(U.el('h2', '', '<span class="capitolo-num">' + (i + 1) + '</span>' + U.fmt(d.domanda)));
      var risposta = U.el('div', 'risposta-modello');
      risposta.id = 'risposta-' + i;
      risposta.hidden = true;
      risposta.innerHTML = '<p class="box-titolo">Risposta modello</p><p>' + U.fmt(d.risposta) + '</p>' +
        ((d.puntiChiave && d.puntiChiave.length) ? '<p class="box-titolo">Punti chiave da citare</p><ul class="lista punti-chiave">' +
          d.puntiChiave.map(function (p) { return '<li>' + U.fmt(p) + '</li>'; }).join('') + '</ul>' : '');
      var btn = U.el('button', 'btn btn-primario', 'Mostra risposta modello');
      btn.type = 'button';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', risposta.id);
      btn.addEventListener('click', function () {
        var apri = risposta.hidden;
        risposta.hidden = !apri;
        if (apri) { risposta.classList.remove('entra'); void risposta.offsetWidth; risposta.classList.add('entra'); }
        btn.textContent = apri ? 'Nascondi risposta' : 'Mostra risposta modello';
        btn.setAttribute('aria-expanded', String(apri));
        if (apri && !stato.esame[i]) { window.Progresso.segna(arg.id, 'esame', i, true); aggiornaProgressoTesta(arg); }
      });
      card.appendChild(btn);
      card.appendChild(risposta);
      corpo.appendChild(card);
    });
  }

  function trappole(arg, corpo) {
    corpo.appendChild(U.el('p', 'sottotitolo', 'Coppie di concetti che all\'esame si confondono facilmente.'));
    var soloT = U.soloTesto(arg);
    arg.trappole.forEach(function (t) {
      if (soloT && U.eIntegrazione(t)) return;
      var termini = t.termini || [t.a, t.b];
      var card = U.el('article', 'card trappola rivela');
      card.innerHTML = (arg.integrazioni ? '<div class="riga-badge">' + U.badgeFonte(arg, t) + '</div>' : '') +
        '<div class="trappola-coppia">' +
        termini.map(function (x) { return '<span class="trappola-termine">' + U.fmt(x) + '</span>'; })
          .join('<span class="trappola-vs" aria-label="contro">vs</span>') +
        '</div><p>' + U.fmt(t.differenza) + '</p>';
      corpo.appendChild(card);
    });
  }

  /* ---------- pagine trasversali ---------- */
  function testaPagina(titolo, sottotitolo) {
    document.title = titolo + ' — Parziale di Anatomia';
    var h = U.el('header', 'testa-pagina');
    h.appendChild(U.el('h1', 'titolo-pagina', U.escape(titolo)));
    if (sottotitolo) h.appendChild(U.el('p', 'sottotitolo', sottotitolo));
    main.appendChild(h);
  }
  function badge(arg) {
    return '<span class="pillola" style="--accento:' + arg.colore + '">' + U.escape(arg.numero + '. ' + arg.titolo) + '</span>';
  }

  function paginaEsame() {
    testaPagina('Simulazione d\'esame', 'Scegli argomenti e numero di domande. Il voto arriva solo alla consegna.');
    window.Esame.crea(main);
  }

  function paginaRipasso() {
    testaPagina('Ripasso mirato', 'Qui si raccolgono le domande che hai sbagliato (nei quiz e nelle simulazioni) e le flashcard segnate "Da ripassare". Quando rispondi giusto o premi "Lo so", spariscono.');
    var vuoto = true;
    A.elenco().forEach(function (arg) {
      var err = window.Progresso.errate(arg), rip = window.Progresso.daRipassare(arg);
      if (!err.length && !rip.length) return;
      vuoto = false;
      var card = U.el('section', 'card ripasso-sezione rivela');
      card.style.setProperty('--accento', arg.colore);
      card.appendChild(U.el('h2', '', badge(arg)));
      var area = U.el('div', 'ripasso-area');
      if (err.length) {
        card.appendChild(U.el('h3', 'sottotitolo-capitolo', err.length + (err.length === 1 ? ' domanda sbagliata' : ' domande sbagliate')));
        card.appendChild(U.el('ul', 'lista ripasso-lista', err.map(function (i) { return '<li>' + U.fmt(arg.quiz[i].domanda) + ' ' + U.badgeFonte(arg, arg.quiz[i]) + '</li>'; }).join('')));
        var bq = U.el('button', 'btn btn-primario', 'Rifai queste domande');
        bq.type = 'button';
        bq.addEventListener('click', function () {
          area.innerHTML = '';
          window.Quiz.crea(area, arg, { indici: err, registra: false });
          area.scrollIntoView({ block: 'start', behavior: U.movimentoRidotto() ? 'auto' : 'smooth' });
        });
        card.appendChild(bq);
      }
      if (rip.length) {
        card.appendChild(U.el('h3', 'sottotitolo-capitolo', rip.length + ' flashcard da ripassare'));
        card.appendChild(U.el('ul', 'lista ripasso-lista', rip.map(function (i) { return '<li>' + U.fmt(arg.flashcard[i].fronte) + ' ' + U.badgeFonte(arg, arg.flashcard[i]) + '</li>'; }).join('')));
        var bf = U.el('button', 'btn', 'Ripassa queste carte');
        bf.type = 'button';
        bf.addEventListener('click', function () {
          area.innerHTML = '';
          window.Flashcard.crea(area, arg, { indici: rip });
          area.scrollIntoView({ block: 'start', behavior: U.movimentoRidotto() ? 'auto' : 'smooth' });
        });
        card.appendChild(bf);
      }
      card.appendChild(area);
      main.appendChild(card);
    });
    if (vuoto) main.appendChild(U.el('div', 'card vuoto', '<p><strong>Niente da ripassare.</strong></p><p>Fai qualche quiz, una simulazione d\'esame o il mazzo di flashcard: gli errori compariranno qui.</p><p><a class="btn btn-primario" href="#/esame">Fai una simulazione</a></p>'));
  }

  function paginaCerca(rotta) {
    var q = rotta.q || '';
    testaPagina('Risultati per "' + q + '"');
    var r = window.Ricerca.cerca(q);
    var tot = r.glossario.length + r.teoria.length + r.flashcard.length + r.schemi.length;
    if (!tot) {
      main.appendChild(U.el('div', 'card vuoto', '<p>Nessun risultato. Prova con un termine più breve o senza accenti (es. "wharton", "surfattante").</p><p><a href="#/glossario">Sfoglia il glossario A–Z</a></p>'));
      return;
    }
    var qs = '?q=' + encodeURIComponent(q);
    function gruppo(titolo, elementi) {
      if (!elementi.length) return;
      var sez = U.el('section', 'card risultati rivela');
      sez.appendChild(U.el('h2', '', U.escape(titolo) + ' <span class="scheda-n">' + elementi.length + '</span>'));
      var ul = U.el('ul', 'risultati-lista');
      elementi.forEach(function (html) { ul.appendChild(U.el('li', '', html)); });
      sez.appendChild(ul);
      main.appendChild(sez);
      window.Ricerca.evidenzia(ul, q);
    }
    gruppo('Glossario', r.glossario.slice(0, 20).map(function (g) {
      return '<a href="#/' + g.arg.id + '/teoria/' + g.cap + '?q=' + encodeURIComponent(g.termine) + '"><strong>' + U.escape(g.termine) + '</strong></a> ' + badge(g.arg) + '<p>' + U.escape(g.definizione) + '</p>';
    }));
    gruppo('Teoria', r.teoria.map(function (t) {
      return '<a href="#/' + t.arg.id + '/teoria/' + t.cap + qs + '"><strong>' + U.escape(t.titolo) + '</strong></a> ' + badge(t.arg) +
        ' <span class="nota">' + t.occorrenze + (t.occorrenze === 1 ? ' occorrenza' : ' occorrenze') + '</span><p>' + U.escape(t.estratto) + '</p>';
    }));
    gruppo('Flashcard', r.flashcard.map(function (f) {
      return '<a href="#/' + f.arg.id + '/flashcard/' + f.idx + '"><strong>' + U.escape(f.fronte) + '</strong></a> ' + badge(f.arg) + '<p>' + U.escape(f.retro) + '</p>';
    }));
    gruppo('Strutture negli schemi', r.schemi.map(function (p) {
      return '<a href="#/' + p.arg.id + '/schemi"><strong>' + U.escape(p.nome) + '</strong></a> ' + badge(p.arg) + ' <span class="nota">' + U.escape(p.schema.titolo) + '</span><p>' + U.escape(p.descrizione) + '</p>';
    }));
  }

  function paginaGlossario() {
    var voci = window.Ricerca.glossario();
    testaPagina('Glossario A–Z', voci.length + ' termini chiave, presi dai grassetti della teoria di tutte le sezioni. Tocca un termine per aprire il punto della teoria in cui compare.');
    var lettere = {};
    voci.forEach(function (v) {
      var l = v.chiave.charAt(0).toUpperCase();
      if (!/[A-Z]/.test(l)) l = '#';
      (lettere[l] = lettere[l] || []).push(v);
    });
    var nav = U.el('nav', 'glossario-lettere');
    nav.setAttribute('aria-label', 'Lettere');
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (l) {
      if (lettere[l]) {
        var b = U.el('button', 'glossario-lettera', l);
        b.type = 'button';
        b.addEventListener('click', function () {
          var t = document.getElementById('lettera-' + l);
          if (t) t.scrollIntoView({ block: 'start', behavior: U.movimentoRidotto() ? 'auto' : 'smooth' });
        });
        nav.appendChild(b);
      } else nav.appendChild(U.el('span', 'glossario-lettera vuota', l));
    });
    main.appendChild(nav);
    Object.keys(lettere).sort().forEach(function (l) {
      var sez = U.el('section', 'card glossario-gruppo');
      sez.id = 'lettera-' + l;
      sez.appendChild(U.el('h2', 'glossario-titolo', l));
      var dl = U.el('dl', 'glossario-lista');
      lettere[l].forEach(function (v) {
        var dt = U.el('dt', '', '<a href="#/' + v.arg.id + '/teoria/' + v.cap + '?q=' + encodeURIComponent(v.termine) + '">' + U.escape(v.termine) + '</a> ' + badge(v.arg) + (v.integrazione ? ' <span class="badge-fonte badge-integrazione" title="Integrazione">➕</span>' : ''));
        dl.appendChild(dt);
        dl.appendChild(U.el('dd', '', U.escape(v.definizione)));
      });
      sez.appendChild(dl);
      main.appendChild(sez);
    });
  }

  function paginaNote() {
    var note = window.Ricerca.note();
    testaPagina('Note del prof', 'Tutti i punti in cui il dato del PDF è diverso da quello dei testi standard (' + note.length + ' note). Controllali sul libro prima dell\'esame. In fondo trovi le fonti usate per le integrazioni ➕.');
    A.elenco().forEach(function (arg) {
      var mie = note.filter(function (n) { return n.arg.id === arg.id; });
      if (!mie.length) return;
      var sez = U.el('section', 'card note-sezione rivela');
      sez.style.setProperty('--accento', arg.colore);
      sez.appendChild(U.el('h2', '', badge(arg)));
      mie.forEach(function (n) {
        var box = U.el('aside', 'box box-verifica',
          '<p class="box-titolo">⚠️ ' + U.escape(n.capitolo) + '</p>' +
          '<p><span class="box-etichetta">Dispensa:</span> ' + U.fmt(n.testo) + '</p>' +
          (n.testi ? '<p><span class="box-etichetta">Testi standard:</span> ' + U.fmt(n.testi) + '</p>' : '') +
          '<p><a href="#/' + arg.id + '/teoria/' + n.cap + '">Vai al capitolo →</a></p>');
        sez.appendChild(box);
      });
      main.appendChild(sez);
    });
    A.elenco().forEach(function (arg) {
      if (!arg.fonti || !arg.fonti.length) return;
      var sez = U.el('section', 'card note-sezione note-fonti rivela');
      sez.style.setProperty('--accento', arg.colore);
      sez.appendChild(U.el('h2', '', 'Fonti delle integrazioni ➕ ' + badge(arg)));
      if (arg.notaFonti) sez.appendChild(U.el('p', '', U.fmt(arg.notaFonti)));
      sez.appendChild(U.el('ul', 'lista', arg.fonti.map(function (f) {
        return '<li><strong>' + U.escape(f.nome) + '</strong>' + (f.dettaglio ? ': ' + U.fmt(f.dettaglio) : '') +
          (f.url ? ' — <a href="' + U.escape(f.url) + '" rel="noopener" target="_blank">' + U.escape(f.url.replace(/^https?:\/\//, '')) + '</a>' : '') + '</li>';
      }).join('')));
      main.appendChild(sez);
    });
  }

  /* ---------- comparsa allo scroll ---------- */
  var osservatore = null;
  function attivaRivela() {
    var nodi = main.querySelectorAll('.rivela');
    if (U.movimentoRidotto() || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(nodi, function (n) { n.classList.add('visibile'); });
      return;
    }
    if (osservatore) osservatore.disconnect();
    osservatore = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) {
        if (v.isIntersecting) { v.target.classList.add('visibile'); osservatore.unobserve(v.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    Array.prototype.forEach.call(nodi, function (n, i) {
      n.style.transitionDelay = Math.min(i, 5) * 60 + 'ms';
      osservatore.observe(n);
    });
  }

  window.addEventListener('hashchange', naviga);
  naviga();
})();
