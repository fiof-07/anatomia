/* Diagramma: schemi SVG con parti [data-part] cliccabili, pannello descrizione,
   modalità "nascondi etichette" e animazioni a passi (◀ ▶ Play) con pallino lungo un path. */
(function () {
  'use strict';

  var U = window.ANATOMIA.util;
  var DURATA_PALLINO = 1300;   // ms per tratto di percorso
  var INTERVALLO_PLAY = 3000;  // ms tra un passo e l'altro in Play

  function crea(contenitore, schema, opzioni) {
    opzioni = opzioni || {};
    var modoQuiz = opzioni.modalita === 'quiz';
    var parti = schema.parti || {};

    var radice = U.el('div', 'diagramma' + (modoQuiz ? ' diagramma-quiz' : ''));
    var area = U.el('div', 'diagramma-area');
    area.innerHTML = schema.svg;
    var svg = area.querySelector('svg');
    if (!svg) { contenitore.appendChild(U.el('p', 'avviso', 'Schema non disponibile.')); return null; }
    var tooltip = U.el('div', 'diagramma-tooltip');
    tooltip.setAttribute('aria-hidden', 'true');
    area.appendChild(tooltip);

    var bloccato = false;
    var selezionata = null;

    /* ---------- barra strumenti ---------- */
    if (!modoQuiz) {
      var barraStr = U.el('div', 'diagramma-strumenti');
      var btnEtichette = U.el('button', 'btn btn-piccolo', 'Nascondi etichette');
      btnEtichette.type = 'button';
      btnEtichette.setAttribute('aria-pressed', 'false');
      btnEtichette.addEventListener('click', function () {
        var nascoste = radice.classList.toggle('senza-etichette');
        btnEtichette.setAttribute('aria-pressed', String(nascoste));
        btnEtichette.textContent = nascoste ? 'Mostra etichette' : 'Nascondi etichette';
        // azzera la selezione: con le etichette nascoste il pannello non deve "suggerire" il nome
        selezionata = null;
        Array.prototype.forEach.call(svg.querySelectorAll('.selezionata'), function (n) { n.classList.remove('selezionata'); });
        nascondiTooltip();
        mostraPannello(null);
      });
      barraStr.appendChild(btnEtichette);
      radice.appendChild(barraStr);
    } else {
      radice.classList.add('senza-etichette');
    }
    if (opzioni.nascondiEtichette) radice.classList.add('senza-etichette');

    radice.appendChild(area);

    var pannello = null;
    if (!modoQuiz) {
      pannello = U.el('div', 'diagramma-pannello');
      pannello.setAttribute('aria-live', 'polite');
      radice.appendChild(pannello);
      mostraPannello(null);
    }

    /* ---------- parti interattive ---------- */
    var elementi = svg.querySelectorAll('[data-part]');
    Array.prototype.forEach.call(elementi, function (el) {
      var id = el.getAttribute('data-part');
      var info = parti[id] || { nome: id, descrizione: '' };
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', info.nome);

      el.addEventListener('pointerenter', function (e) {
        if (bloccato || e.pointerType !== 'mouse') return;
        segnaHover(id, true);
        if (!etichetteNascoste()) mostraTooltip(info.nome, e);
      });
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'mouse' && !etichetteNascoste() && !bloccato) mostraTooltip(info.nome, e);
      });
      el.addEventListener('pointerleave', function () {
        segnaHover(id, false);
        if (selezionata !== id) nascondiTooltip();
      });
      el.addEventListener('focus', function () {
        if (!etichetteNascoste() && !bloccato) mostraTooltip(info.nome, null, el);
      });
      el.addEventListener('blur', function () { if (selezionata !== id) nascondiTooltip(); });
      el.addEventListener('click', function () { scegli(id, el); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); scegli(id, el); }
      });
    });

    function etichetteNascoste() { return radice.classList.contains('senza-etichette'); }

    function perParte(id, fn) {
      Array.prototype.forEach.call(svg.querySelectorAll('[data-part="' + id + '"]'), fn);
    }

    function segnaHover(id, on) {
      perParte(id, function (n) { n.classList.toggle('hover', on); });
      Array.prototype.forEach.call(svg.querySelectorAll('[data-label-for="' + id + '"]'), function (n) {
        n.classList.toggle('hover', on);
      });
    }

    function scegli(id, el) {
      if (bloccato) return;
      if (modoQuiz) {
        if (typeof opzioni.onScelta === 'function') opzioni.onScelta(id);
        return;
      }
      fermaAnimazione();
      selezionata = id;
      Array.prototype.forEach.call(svg.querySelectorAll('.selezionata'), function (n) { n.classList.remove('selezionata'); });
      perParte(id, function (n) { n.classList.add('selezionata'); });
      mostraTooltip((parti[id] || {}).nome || id, null, el);
      mostraPannello(id);
      if (opzioni.argomentoId && window.Progresso) window.Progresso.segnaParte(opzioni.argomentoId, schema.id, id);
    }

    function mostraPannello(id) {
      if (!pannello) return;
      if (!id) {
        pannello.innerHTML = '<p class="diagramma-suggerimento">' +
          (etichetteNascoste() ? 'Etichette nascoste: tocca una struttura e prova a dirne il nome prima di leggerlo.' : 'Tocca o passa sopra una struttura per vederne nome e descrizione.') +
          '</p>';
        return;
      }
      var info = parti[id] || { nome: id, descrizione: '' };
      pannello.innerHTML = '<h4>' + U.fmt(info.nome) + '</h4><p>' + U.fmt(info.descrizione).replace(/\n/g, '<br>') + '</p>';
      pannello.classList.remove('lampo');
      void pannello.offsetWidth; // riavvia l'animazione
      pannello.classList.add('lampo');
    }

    function mostraTooltip(testo, evento, el) {
      var r = area.getBoundingClientRect();
      var x, y;
      if (evento) { x = evento.clientX - r.left; y = evento.clientY - r.top; }
      else if (el) {
        var b = el.getBoundingClientRect();
        x = b.left + b.width / 2 - r.left; y = b.top + b.height / 2 - r.top;
      } else return;
      tooltip.textContent = testo;
      tooltip.style.left = Math.max(8, Math.min(r.width - 8, x)) + 'px';
      tooltip.style.top = Math.max(8, y) + 'px';
      tooltip.classList.add('visibile');
    }
    function nascondiTooltip() { tooltip.classList.remove('visibile'); }

    /* ---------- animazioni a passi ---------- */
    var animazioni = (!modoQuiz && schema.animazioni) ? schema.animazioni : [];
    var anim = null, passo = -1, timerPlay = null, rafPallino = null;
    var pallini = [], ctrl = null, statiApplicati = [];
    var impostaSlider = null;   // impostato più sotto se lo schema ha uno slider o un interruttore

    if (animazioni.length) {
      ctrl = U.el('div', 'animazione');
      var testa = U.el('div', 'animazione-testa');
      if (animazioni.length > 1) {
        var sel = U.el('select', 'animazione-scelta');
        sel.setAttribute('aria-label', 'Scegli animazione');
        animazioni.forEach(function (a, i) {
          var o = document.createElement('option'); o.value = i; o.textContent = a.titolo; sel.appendChild(o);
        });
        sel.addEventListener('change', function () { impostaAnimazione(+sel.value); });
        testa.appendChild(sel);
      } else {
        testa.appendChild(U.el('h4', 'animazione-titolo', '▶ ' + U.escape(animazioni[0].titolo)));
      }
      ctrl.appendChild(testa);

      var pulsanti = U.el('div', 'animazione-pulsanti');
      var bPrec = U.el('button', 'btn btn-tondo', '◀'); bPrec.type = 'button'; bPrec.setAttribute('aria-label', 'Passo precedente');
      var bPlay = U.el('button', 'btn btn-tondo btn-play', 'Play'); bPlay.type = 'button';
      var bSucc = U.el('button', 'btn btn-tondo', '▶'); bSucc.type = 'button'; bSucc.setAttribute('aria-label', 'Passo successivo');
      var contatore = U.el('span', 'animazione-contatore');
      pulsanti.appendChild(bPrec); pulsanti.appendChild(bPlay); pulsanti.appendChild(bSucc); pulsanti.appendChild(contatore);
      ctrl.appendChild(pulsanti);
      var didascalia = U.el('p', 'animazione-didascalia');
      didascalia.setAttribute('aria-live', 'polite');
      ctrl.appendChild(didascalia);
      radice.appendChild(ctrl);

      bPrec.addEventListener('click', function () { fermaPlay(); vaiA(passo - 1); });
      bSucc.addEventListener('click', function () { fermaPlay(); vaiA(passo + 1); });
      bPlay.addEventListener('click', function () { timerPlay ? fermaPlay() : avviaPlay(); });

      impostaAnimazione(0);
    }

    function impostaAnimazione(i) {
      fermaPlay();
      anim = animazioni[i];
      passo = -1;
      pulisciEvidenze();
      aggiornaControlli();
    }

    function aggiornaControlli() {
      if (!ctrl) return;
      var n = anim.passi.length;
      ctrl.querySelector('.animazione-contatore').textContent = passo < 0 ? n + ' passi' : 'Passo ' + (passo + 1) + ' di ' + n;
      ctrl.querySelector('.animazione-didascalia').innerHTML = passo < 0
        ? 'Premi <strong>Play</strong> o <strong>▶</strong> per iniziare.'
        : U.fmt(anim.passi[passo].didascalia);
      ctrl.querySelector('.btn-play').textContent = timerPlay ? 'Pausa' : (passo >= n - 1 ? 'Ricomincia' : 'Play');
      ctrl.querySelector('[aria-label="Passo precedente"]').disabled = passo <= 0;
      ctrl.querySelector('[aria-label="Passo successivo"]').disabled = passo >= n - 1;
    }

    function pulisciEvidenze() {
      Array.prototype.forEach.call(svg.querySelectorAll('.evidenziata'), function (n) { n.classList.remove('evidenziata'); });
      Array.prototype.forEach.call(svg.querySelectorAll('.percorso.visibile'), function (n) { n.classList.remove('visibile'); });
      statiApplicati.forEach(function (x) { x[0].classList.remove(x[1]); });
      statiApplicati = [];
      pallini.forEach(function (c) { c.classList.remove('visibile'); });
      if (rafPallino) cancelAnimationFrame(rafPallino);
      rafPallino = null;
      radice.classList.remove('in-animazione');
    }

    function vaiA(i) {
      if (!anim) return;
      if (i < 0 || i >= anim.passi.length) return;
      passo = i;
      var p = anim.passi[i];
      pulisciEvidenze();
      if (anim.attenua !== false) radice.classList.add('in-animazione');
      (p.evidenzia || []).forEach(function (id) { perParte(id, function (n) { n.classList.add('evidenziata'); }); });
      // stati: { aperta: ['valvola-x'], chiusa: [...] } → classe "stato-<nome>" sulle parti
      Object.keys(p.stati || {}).forEach(function (nome) {
        p.stati[nome].forEach(function (id) {
          perParte(id, function (n) { n.classList.add('stato-' + nome); statiApplicati.push([n, 'stato-' + nome]); });
        });
      });
      // un passo può anche portare lo slider (o l'interruttore) a un valore: slider: 60
      if (p.slider != null && impostaSlider) impostaSlider(p.slider, p.durataSlider || 1200);
      if (p.percorso) muoviPallini([].concat(p.percorso), p.da == null ? 0 : p.da, p.a == null ? 1 : p.a, p.colore, p.durata || DURATA_PALLINO);
      aggiornaControlli();
    }

    /* Uno o più pallini (percorso: 'id' oppure ['id1', 'id2', …]) che si muovono insieme.
       colore: 'venoso' | 'arterioso' | array con un colore per pallino. */
    function muoviPallini(ids, da, a, colore, durata) {
      var paths = [];
      ids.forEach(function (id) {
        var el = svg.querySelector('[id="' + id + '"]');
        if (el && el.getTotalLength) paths.push(el);
      });
      if (!paths.length) return;
      while (pallini.length < paths.length) {
        var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('r', '11');
        svg.appendChild(c);
        pallini.push(c);
      }
      var lunghezze = paths.map(function (p) { p.classList.add('visibile'); return p.getTotalLength(); });
      paths.forEach(function (_, k) {
        var col = Array.isArray(colore) ? colore[k] : colore;
        pallini[k].setAttribute('class', 'pallino visibile' + (col ? ' ' + col : ''));
      });
      function posa(t) {
        paths.forEach(function (p, k) {
          var pt = p.getPointAtLength(lunghezze[k] * (da + (a - da) * t));
          pallini[k].setAttribute('cx', pt.x); pallini[k].setAttribute('cy', pt.y);
        });
      }
      if (U.movimentoRidotto()) { posa(1); return; }
      var inizio = null;
      function frame(ts) {
        if (inizio === null) inizio = ts;
        var t = Math.min(1, (ts - inizio) / durata);
        var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // ease-in-out
        posa(e);
        if (t < 1) rafPallino = requestAnimationFrame(frame); else rafPallino = null;
      }
      posa(0);
      rafPallino = requestAnimationFrame(frame);
    }

    /* Play: ogni passo resta visibile almeno INTERVALLO_PLAY, o più se il suo pallino è lento. */
    function attesaPasso(i) {
      var p = anim.passi[i];
      return Math.max(INTERVALLO_PLAY, (p.durata || DURATA_PALLINO) + 1500);
    }
    function avviaPlay() {
      if (passo >= anim.passi.length - 1) passo = -1;
      vaiA(passo + 1);
      function prossimo() {
        timerPlay = setTimeout(function () {
          if (!document.body.contains(radice)) { fermaPlay(); return; }
          if (passo >= anim.passi.length - 1) { fermaPlay(); return; }
          vaiA(passo + 1);
          prossimo();
        }, attesaPasso(passo));
      }
      prossimo();
      aggiornaControlli();
    }

    function fermaPlay() {
      if (timerPlay) clearTimeout(timerPlay);
      timerPlay = null;
      if (anim) aggiornaControlli();
    }

    function fermaAnimazione() {
      if (!anim) return;
      fermaPlay();
      passo = -1;
      pulisciEvidenze();
      aggiornaControlli();
    }

    /* ---------- slider (schema.slider) ----------
       { etichetta, min, max, passo, valore, unita, estremi: ['sx', 'dx'],
         applica: function (svg, valore) { …; return 'didascalia'; } } */
    var sl = schema.slider;
    if (sl && typeof sl.applica === 'function') {
      var valoreIniziale = sl.valore == null ? sl.min : sl.valore;
      var applica = function (v) {
        var testo = '';
        try { testo = sl.applica(svg, v) || ''; } catch (e) { console.error(e); }
        return testo;
      };
      if (modoQuiz) {
        applica(valoreIniziale);
      } else if (Array.isArray(sl.opzioni)) {
        /* interruttore: un pulsante per opzione, applica(svg, indice) */
        var boxInt = U.el('div', 'slider interruttore');
        boxInt.innerHTML = '<div class="slider-testa"><span class="slider-etichetta">' + U.escape(sl.etichetta) + '</span></div>' +
          '<div class="interruttore-pulsanti" role="group" aria-label="' + U.escape(sl.etichetta) + '"></div>' +
          '<p class="slider-didascalia" aria-live="polite"></p>';
        var gruppo = boxInt.querySelector('.interruttore-pulsanti');
        var didInt = boxInt.querySelector('.slider-didascalia');
        var bottoni = sl.opzioni.map(function (testo, i) {
          var b = U.el('button', 'btn', U.escape(testo));
          b.type = 'button';
          b.addEventListener('click', function () { scegliOpzione(i); });
          gruppo.appendChild(b);
          return b;
        });
        var scegliOpzione = function (i) {
          bottoni.forEach(function (b, k) { b.classList.toggle('btn-primario', k === i); b.setAttribute('aria-pressed', String(k === i)); });
          didInt.innerHTML = U.fmt(applica(i));
        };
        radice.appendChild(boxInt);
        scegliOpzione(valoreIniziale);
        impostaSlider = function (i) { scegliOpzione(i); };
      } else {
        var boxSl = U.el('div', 'slider');
        var idIn = 'slider-' + schema.id;
        boxSl.innerHTML =
          '<div class="slider-testa"><label for="' + idIn + '">' + U.escape(sl.etichetta) + ': <span class="slider-valore"></span></label></div>' +
          '<input type="range" id="' + idIn + '" min="' + sl.min + '" max="' + sl.max + '" step="' + (sl.passo || 1) + '" value="' + valoreIniziale + '">' +
          (sl.estremi ? '<div class="slider-estremi"><span>' + U.escape(sl.estremi[0]) + '</span><span>' + U.escape(sl.estremi[1]) + '</span></div>' : '') +
          '<p class="slider-didascalia" aria-live="polite"></p>';
        var bAnima = U.el('button', 'btn btn-piccolo', '▶ Anima');
        bAnima.type = 'button';
        boxSl.querySelector('.slider-testa').appendChild(bAnima);
        radice.appendChild(boxSl);
        var input = boxSl.querySelector('input');
        var outVal = boxSl.querySelector('.slider-valore');
        var outDid = boxSl.querySelector('.slider-didascalia');
        var aggiorna = function () {
          var v = +input.value;
          outVal.textContent = v + (sl.unita || '');
          outDid.innerHTML = U.fmt(applica(v));
        };
        input.addEventListener('input', function () { fermaSweep(); aggiorna(); });
        var rafSweep = null;
        var fermaSweep = function () {
          if (rafSweep) cancelAnimationFrame(rafSweep);
          rafSweep = null;
          bAnima.textContent = '▶ Anima';
        };
        bAnima.addEventListener('click', function () {
          if (rafSweep) { fermaSweep(); return; }
          if (U.movimentoRidotto()) { input.value = +input.value === +sl.max ? sl.min : sl.max; aggiorna(); return; }
          var durata = 5000, inizio = null;
          bAnima.textContent = '❚❚ Ferma';
          var frame = function (ts) {
            if (!document.body.contains(radice)) { fermaSweep(); return; }
            if (inizio === null) inizio = ts;
            var t = Math.min(1, (ts - inizio) / durata);
            var u = t < 0.5 ? t * 2 : 2 - t * 2;           // andata e ritorno
            u = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
            var passoSl = sl.passo || 1;
            input.value = Math.round((sl.min + (sl.max - sl.min) * u) / passoSl) * passoSl;
            aggiorna();
            if (t < 1) rafSweep = requestAnimationFrame(frame); else fermaSweep();
          };
          rafSweep = requestAnimationFrame(frame);
        });
        aggiorna();
        var rafPasso = null;
        impostaSlider = function (v, durata) {
          fermaSweep();
          if (rafPasso) cancelAnimationFrame(rafPasso);
          var da = +input.value;
          if (U.movimentoRidotto() || da === v) { input.value = v; aggiorna(); return; }
          var inizio = null;
          var frame = function (ts) {
            if (!document.body.contains(radice)) return;
            if (inizio === null) inizio = ts;
            var t = Math.min(1, (ts - inizio) / durata);
            var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            input.value = Math.round(da + (v - da) * e);
            aggiorna();
            rafPasso = t < 1 ? requestAnimationFrame(frame) : null;
          };
          rafPasso = requestAnimationFrame(frame);
        };
      }
    }

    contenitore.appendChild(radice);

    /* ---------- API per il quiz ---------- */
    return {
      radice: radice,
      svg: svg,
      marca: function (id, classe) { perParte(id, function (n) { n.classList.add(classe); }); },
      blocca: function () { bloccato = true; radice.classList.add('bloccato'); nascondiTooltip(); },
      mostraEtichette: function () { radice.classList.remove('senza-etichette'); },
      ferma: fermaPlay
    };
  }

  window.Diagramma = { crea: crea };
})();
