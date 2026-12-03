/* Flashcard: flip 3D, "Lo so" / "Da ripassare". Le carte da ripassare tornano in fondo al mazzo. */
(function () {
  'use strict';

  var U = window.ANATOMIA.util;

  /* opzioni: { indici: [..] sottoinsieme del mazzo, inizio: indice della carta da mostrare per prima } */
  function crea(contenitore, argomento, opzioni) {
    opzioni = opzioni || {};
    var carte = argomento.flashcard;
    var indiciMazzo = opzioni.indici ? opzioni.indici.slice() : carte.map(function (_, i) { return i; });
    var radice = U.el('div', 'flashcard-mazzo');
    contenitore.appendChild(radice);
    var mazzo = [], sapute = 0;

    function avvia() {
      mazzo = U.mescola(indiciMazzo);
      if (opzioni.inizio != null && mazzo.indexOf(opzioni.inizio) > 0) {
        mazzo.splice(mazzo.indexOf(opzioni.inizio), 1);
        mazzo.unshift(opzioni.inizio);
      }
      sapute = 0;
      mostra();
    }

    function mostra() {
      radice.innerHTML = '';
      var info = U.el('div', 'flashcard-info');
      info.appendChild(U.el('span', '', 'Nel mazzo: <strong>' + mazzo.length + '</strong>'));
      info.appendChild(U.el('span', '', 'Sapute: <strong>' + sapute + '</strong> / ' + indiciMazzo.length));
      radice.appendChild(info);
      radice.appendChild(window.Progresso.barra(Math.round((sapute / indiciMazzo.length) * 100), 'Carte sapute'));

      if (!mazzo.length) { fine(); return; }
      var idx = mazzo[0];
      var c = carte[idx];

      var scena = U.el('div', 'flashcard-scena entra');
      var carta = U.el('button', 'flashcard');
      carta.type = 'button';
      carta.setAttribute('aria-label', 'Carta: tocca per girarla');
      carta.innerHTML =
        '<span class="flashcard-faccia flashcard-fronte"><span class="flashcard-tag">Domanda</span>' + U.badgeFonte(argomento, c) + '<span class="flashcard-testo">' + U.fmt(c.fronte) + '</span><span class="flashcard-hint">Tocca per girare ↻</span></span>' +
        '<span class="flashcard-faccia flashcard-retro"><span class="flashcard-tag">Risposta</span><span class="flashcard-testo">' + U.fmt(c.retro) + '</span></span>';
      carta.addEventListener('click', function () {
        var girata = carta.classList.toggle('girata');
        carta.setAttribute('aria-label', girata ? 'Risposta mostrata: tocca per tornare alla domanda' : 'Carta: tocca per girarla');
      });
      scena.appendChild(carta);
      radice.appendChild(scena);

      var azioni = U.el('div', 'azioni flashcard-azioni');
      var bNo = U.el('button', 'btn btn-ripassa', '↺ Da ripassare'); bNo.type = 'button';
      var bSi = U.el('button', 'btn btn-so', '✓ Lo so'); bSi.type = 'button';
      bNo.addEventListener('click', function () {
        window.Progresso.segna(argomento.id, 'flashcard', idx, false);
        window.Progresso.segnaRipasso(argomento.id, idx, true);
        mazzo.push(mazzo.shift());
        mostra();
      });
      bSi.addEventListener('click', function () {
        window.Progresso.segna(argomento.id, 'flashcard', idx, true);
        window.Progresso.segnaRipasso(argomento.id, idx, false);
        mazzo.shift();
        sapute++;
        mostra();
      });
      azioni.appendChild(bNo); azioni.appendChild(bSi);
      radice.appendChild(azioni);
    }

    function fine() {
      var card = U.el('div', 'card flashcard-fine entra');
      card.innerHTML = '<h3>Mazzo completato 🎉</h3><p>Hai segnato come sapute tutte le ' + indiciMazzo.length + ' carte.</p>';
      var b = U.el('button', 'btn btn-primario', 'Ricomincia il mazzo');
      b.type = 'button';
      b.addEventListener('click', avvia);
      card.appendChild(b);
      radice.appendChild(card);
    }

    avvia();
  }

  window.Flashcard = { crea: crea };
})();
