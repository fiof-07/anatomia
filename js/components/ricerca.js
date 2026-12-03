/* Ricerca, glossario e note: indicizza i dati di tutte le sezioni.
   - cerca(q): risultati in glossario, teoria (per capitolo), flashcard e parti degli schemi
   - glossario(): termini in grassetto della teoria, con la frase in cui compaiono
   - note(): tutti i box "verifica"
   - evidenzia(radice, q): avvolge le occorrenze in <mark> (senza badare ad accenti e maiuscole) */
(function () {
  'use strict';

  var A = window.ANATOMIA;

  function norm(s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }
  function piano(s) { return String(s == null ? '' : s).replace(/\*\*/g, ''); }

  /* Testi di un blocco di teoria, come pezzi separati (paragrafo, voce di lista…). */
  function pezzi(b) {
    if (b.tipo === 'lista') return b.voci || [];
    if (b.tipo === 'verifica') return [b.testo, b.testi].filter(Boolean);
    if (b.tipo === 'tabella') return [(b.titolo ? b.titolo + ': ' : '') + b.intestazioni.join(' · ')].concat(b.righe.map(function (r) { return r.join(' · ') + '.'; }));
    if (b.tipo === 'collegamento') return [];
    return b.testo ? [b.testo] : [];
  }

  /* ---------- glossario ---------- */
  var PRIME_VIETATE = ['più', 'meno', 'dal', 'dalla', 'dai', 'dalle', 'dallo', 'al', 'alla', 'ai', 'alle', 'allo', 'nel', 'nella', 'nei', 'nelle',
    'verso', 'senza', 'con', 'tra', 'fra', 'sotto', 'sopra', 'dietro', 'davanti', 'in', 'a', 'da', 'di', 'e', 'o', 'non', 'solo', 'mai',
    'prima', 'dopo', 'circa', 'tutti', 'tutte', 'tutto', 'molto', 'sempre', 'uguale', 'stesso', 'stessa', 'ogni', 'dentro', 'fuori', 'lungo',
    'una', 'un', 'uno', 'il', 'lo', 'la', 'le', 'gli', 'i', 'per', 'su', 'sui', 'sul', 'sulla', 'ancora', 'anche', 'ora', 'poi', 'così',
    'entrambe', 'entrambi', 'quasi', 'interamente', 'direttamente', 'indirettamente', 'insieme', 'fino', 'proprio', 'sia', 'ne', 'si', 'è',
    'due', 'tre', 'quattro', 'cinque', 'ulna', 'parasimpatico', 'simpatico'];
  var PAROLE_VIETATE = ['no', 'sì', 'destro', 'sinistro', 'destra', 'sinistra', 'mediale', 'laterale', 'anteriore', 'posteriore', 'superiore',
    'inferiore', 'interno', 'interna', 'esterno', 'esterna', 'centrale', 'attiva', 'passiva', 'liscia', 'ferma', 'fermo', 'due', 'tre',
    'quattro', 'cinque', 'dieci', 'otto', 'apice', 'base', 'centro', 'basso', 'alto', 'medialmente', 'lateralmente', 'avanti', 'indietro',
    'spessa', 'spesso', 'lassa', 'ampia', 'grande', 'grandi', 'piccola', 'piccole', 'verde', 'rosso', 'blu', 'vero', 'falso', 'maggiore',
    'minore', 'principale', 'accessorio', 'massimo', 'aumenta', 'diminuisce', 'chiusa', 'aperta', 'chiuse', 'aperte', 'scende', 'sale',
    'uscita', 'entrata', 'ingresso', 'scambio', 'pausa', 'origine', 'inserzione', 'azione', 'forma', 'dorso', 'lati', 'corpo', 'testa',
    'collo', 'coda', 'faccia', 'facce', 'margine', 'margini', 'angoli', 'lume', 'parete', 'radice', 'pari', 'volume', 'pressione'];
  var VERBI = ['abbassa', 'accumula', 'alza', 'ammortizza', 'aprono', 'chiudono', 'contrae', 'comprime', 'elimina', 'detossifica', 'idrata',
    'lubrifica', 'rallenta', 'ruota', 'solleva', 'tira', 'assorbe', 'cede', 'fagocitano', 'rimuovono', 'spingono', 'cambiano', 'completa',
    'compatta', 'emulsiona', 'neutralizza', 'regolarizza', 'riduce', 'sboccano', 'scompaiono', 'taglia', 'tagliano', 'tiene', 'ventila',
    'protegge', 'incrocia', 'rientra', 'ripiega', 'fondono', 'inserisce', 'inizia', 'impedisce', 'risale', 'scende', 'entra', 'aumenta',
    'avvolge', 'addensa', 'contengono', 'contraggono', 'fora', 'rilassa', 'condurre', 'dilatarsi', 'assumere', 'masticare', 'rimescolare',
    'avanzare', 'diaframma scende', 'diastole si allunga'];
  var NON_TERMINI = ['anteriori', 'anteriormente', 'antero-laterale', 'antero-posteriore', 'aortica', 'arterioso', 'atrioventricolare', 'bassa',
    'biologiche', 'chiuso', 'circolare', 'clinica', 'comune', 'concava', 'concentrata', 'contratto', 'costale', 'elettrica', 'elettrico',
    'endocrina', 'esocrina', 'fetale', 'flessibile', 'fusa', 'gustativa', 'irregolare', 'involontario', 'lassi', 'liscio', 'longitudinale',
    'maggiori', 'meccaniche', 'meccanico', 'mediastinica', 'minima', 'minori', 'misto', 'mucose', 'obliquo', 'orizzontale', 'palatine',
    'parietali', 'pavimentose', 'pieno', 'polmonare', 'principali', 'propria', 'radiale', 'resistenza', 'rotondo', 'sferica', 'splenica',
    'strutturali', 'tattile', 'tendinea', 'trasversale', 'triangolare', 'triangolari', 'veloce', 'venoso', 'verticale', 'volontaria', 'umida',
    'secernenti', 'schiacciato', 'paralleli', 'olecranica', 'coronoidea', 'epatica', 'faringea', 'linguale', 'tubariche', 'interatriale',
    'interventricolare', 'arcuate', 'interlobari', 'interlobulari', 'cap', 'rad', 'tri', 'milo', 'genio', 'geni', 'pompa', 'secchio', 'piega',
    'massa', 'tumore', 'irritato', 'intubato', 'affaticato', 'aspirato', 'ostacolato', 'dolore', 'lesioni', 'pugno', 'pulizia', 'spugna',
    'scarti', 'scambi', 'vasi', 'ossa', 'muscoli', 'legamenti', 'cellule', 'proteine', 'ioni', 'sali', 'enzimi', 'ormoni', 'nervi', 'lobi',
    'lobo', 'anelli', 'atri', 'arterie', 'vene', 'fosse', 'setti', 'placche', 'pliche', 'corpi', 'fascia', 'diametro', 'direzione',
    'lunghezza', 'orientamento', 'classificazione', 'contenimento', 'scorrimento', 'flessibilità', 'stabilità', 'movimenti',
    'rimescolamento', 'efferente', 'quadrato', 'psoas', 'reflusso', 'ripiega', 'rientra', 'scarica', 'cono', 'fungo', 'bacino', 'braccio',
    'ingegneristica', 'riparazione', 'sostituzione', 'transcatetere', 'carica', 'tre strati', 'tre fasci', 'tre articolazioni'];
  function terminoValido(t) {
    var n = t.trim();
    if (n.length < 3 || n.length > 42) return false;
    if (/^[\d(]/.test(n) || /[%→=+:]/.test(n) || /\d\s?(cm|m|%|°)/.test(n)) return false;
    var parole = n.toLowerCase().split(/\s+/);
    if (parole.length > 5) return false;
    var prima = parole[0].replace(/[’']$/, '');
    if (PRIME_VIETATE.indexOf(prima) >= 0 || /^(all|dall|nell|sull|dell)['’]/.test(parole[0])) return false;
    if (parole.length === 1 && PAROLE_VIETATE.indexOf(parole[0]) >= 0) return false;
    var basso = n.toLowerCase();
    if (NON_TERMINI.indexOf(basso) >= 0 || VERBI.indexOf(basso) >= 0 || VERBI.indexOf(prima) >= 0) return false;
    if (/^l['’]/.test(basso) || /[.!?,;]/.test(n)) return false;
    if (parole.some(function (w) { return ['è', 'non', 'sono', 'resta', 'va', 'ha', 'si', 'la', 'le'].indexOf(w) >= 0; }) && parole.length > 2) return false;
    if (/[“"]/.test(n)) return false;
    return /[a-zà-ù]/i.test(n);
  }
  function frase(testo, termine) {
    var frasi = testo.split(/(?<=[.!?])\s+/);
    for (var i = 0; i < frasi.length; i++) if (frasi[i].indexOf('**' + termine + '**') >= 0) return piano(frasi[i]);
    return piano(testo);
  }
  function maiuscola(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  var cache = null;
  function indice() {
    if (cache) return cache;
    var capitoli = [], carte = [], parti = [], gloss = {}, note = [];
    A.elenco().forEach(function (arg) {
      arg.teoria.forEach(function (cap, ci) {
        var testi = [];
        (cap.blocchi || []).forEach(function (b) {
          pezzi(b).forEach(function (t) {
            testi.push(t);
            if (b.tipo === 'verifica') return;
            var re = /\*\*(.+?)\*\*/g, m;
            while ((m = re.exec(t))) {
              var termine = m[1].trim();
              if (!terminoValido(termine)) continue;
              var chiave = norm(termine);
              if (!gloss[chiave]) {
                gloss[chiave] = { termine: maiuscola(termine), chiave: chiave, definizione: frase(t, m[1]), arg: arg, cap: ci, sezioni: [arg.id],
                  integrazione: !!arg.integrazioni && A.util.eIntegrazione(b, cap.fonte) };
              } else if (gloss[chiave].sezioni.indexOf(arg.id) < 0) {
                gloss[chiave].sezioni.push(arg.id);
              }
            }
          });
          if (b.tipo === 'verifica') note.push({ arg: arg, cap: ci, capitolo: cap.titolo, testo: b.testo, testi: b.testi });
        });
        var plain = piano(cap.titolo + '. ' + testi.join(' '));
        capitoli.push({ arg: arg, cap: ci, titolo: cap.titolo, testo: plain, n: norm(plain) });
      });
      arg.flashcard.forEach(function (c, i) {
        var t = piano(c.fronte + ' — ' + c.retro);
        carte.push({ arg: arg, idx: i, fronte: piano(c.fronte), retro: piano(c.retro), n: norm(t) });
      });
      arg.schemi.forEach(function (s) {
        Object.keys(s.parti || {}).forEach(function (k) {
          var p = s.parti[k];
          var t = piano(p.nome + ' — ' + p.descrizione);
          parti.push({ arg: arg, schema: s, nome: piano(p.nome), descrizione: piano(p.descrizione), n: norm(t) });
        });
      });
    });
    var glossario = Object.keys(gloss).map(function (k) { return gloss[k]; })
      .sort(function (x, y) { return x.chiave.localeCompare(y.chiave, 'it'); });
    cache = { capitoli: capitoli, carte: carte, parti: parti, glossario: glossario, note: note };
    return cache;
  }

  function estratto(testo, q, lung) {
    lung = lung || 90;
    var n = norm(testo), i = n.indexOf(norm(q));
    if (i < 0) return testo.slice(0, lung * 2);
    var da = Math.max(0, i - lung), a = Math.min(testo.length, i + q.length + lung);
    return (da > 0 ? '…' : '') + testo.slice(da, a) + (a < testo.length ? '…' : '');
  }

  function cerca(q) {
    var x = indice(), qn = norm(q).trim();
    if (qn.length < 2) return { glossario: [], teoria: [], flashcard: [], schemi: [] };
    function conta(n) { var c = 0, i = -1; while ((i = n.indexOf(qn, i + 1)) >= 0) c++; return c; }
    var g = x.glossario.filter(function (e) { return e.chiave.indexOf(qn) >= 0; })
      .sort(function (a, b) { return (a.chiave === qn ? -1 : 0) - (b.chiave === qn ? -1 : 0) || a.chiave.length - b.chiave.length; });
    var t = x.capitoli.map(function (c) { return { c: c, k: conta(c.n) }; }).filter(function (r) { return r.k > 0; })
      .sort(function (a, b) { return b.k - a.k; })
      .map(function (r) { return { arg: r.c.arg, cap: r.c.cap, titolo: r.c.titolo, occorrenze: r.k, estratto: estratto(r.c.testo, q) }; });
    var f = x.carte.filter(function (c) { return c.n.indexOf(qn) >= 0; });
    var s = x.parti.filter(function (p) { return p.n.indexOf(qn) >= 0; });
    return { glossario: g, teoria: t, flashcard: f, schemi: s };
  }

  /* Capitolo di teoria più pertinente a una domanda e termine da evidenziare.
     Pesa i grassetti della spiegazione e le parole significative di domanda e risposta. */
  var VUOTE = ['quale', 'quali', 'quanti', 'quanto', 'dove', 'come', 'perche', 'secondo', 'indica', 'abbina', 'ogni', 'della', 'delle',
    'degli', 'dello', 'nella', 'nelle', 'negli', 'dalla', 'dalle', 'sulla', 'sono', 'viene', 'vengono', 'fanno', 'struttura', 'parte',
    'tratto', 'cosa', 'tutte', 'tutti', 'sempre', 'anche', 'questo', 'questa', 'prima', 'dopo', 'durante', 'mentre'];
  function capitoloPer(arg, spiegazione, extra) {
    var grassetti = [], re = /\*\*(.+?)\*\*/g, m;
    while ((m = re.exec(spiegazione || ''))) grassetti.push(m[1]);
    var parole = norm(piano((extra || '') + ' ' + (spiegazione || ''))).match(/[a-z]{5,}/g) || [];
    parole = parole.filter(function (w, i) { return VUOTE.indexOf(w) < 0 && parole.indexOf(w) === i; });
    var x = indice(), migliore = null;
    x.capitoli.forEach(function (c) {
      if (c.arg.id !== arg.id) return;
      var p = 0, titolo = norm(c.titolo);
      grassetti.forEach(function (t) { var tn = norm(t); if (tn.length > 2 && c.n.indexOf(tn) >= 0) p += 3; });
      parole.forEach(function (w) { if (c.n.indexOf(w) >= 0) p += 1; if (titolo.indexOf(w) >= 0) p += 2; });
      if (!migliore || p > migliore.punti) migliore = { c: c, punti: p };
    });
    if (!migliore) return { cap: 0, termine: '' };
    var termine = '';
    grassetti.some(function (t) { if (norm(t).length > 3 && migliore.c.n.indexOf(norm(t)) >= 0) { termine = t; return true; } return false; });
    return { cap: migliore.c.cap, termine: termine };
  }

  /* Evidenzia le occorrenze di q nei nodi di testo dentro radice. Restituisce il primo <mark>. */
  function evidenzia(radice, q) {
    var qn = norm(q).trim();
    if (!qn || qn.length < 2) return null;
    var nodi = [], w = document.createTreeWalker(radice, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || /^(SCRIPT|STYLE|MARK|BUTTON)$/.test(p.nodeName) || p.closest('svg')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (w.nextNode()) nodi.push(w.currentNode);
    var primo = null;
    nodi.forEach(function (nodo) {
      var testo = nodo.nodeValue, n = '', mappa = [];
      for (var i = 0; i < testo.length; i++) {
        var c = norm(testo[i]);
        for (var j = 0; j < c.length; j++) { n += c[j]; mappa.push(i); }
      }
      var pos = [], k = -1;
      while ((k = n.indexOf(qn, k + 1)) >= 0) { pos.push([mappa[k], mappa[k + qn.length - 1] + 1]); k += qn.length - 1; }
      if (!pos.length) return;
      var frag = document.createDocumentFragment(), ultimo = 0;
      pos.forEach(function (p) {
        frag.appendChild(document.createTextNode(testo.slice(ultimo, p[0])));
        var mk = document.createElement('mark');
        mk.className = 'trovato';
        mk.textContent = testo.slice(p[0], p[1]);
        frag.appendChild(mk);
        if (!primo) primo = mk;
        ultimo = p[1];
      });
      frag.appendChild(document.createTextNode(testo.slice(ultimo)));
      nodo.parentNode.replaceChild(frag, nodo);
    });
    return primo;
  }

  window.Ricerca = {
    norm: norm,
    cerca: cerca,
    glossario: function () { return indice().glossario; },
    note: function () { return indice().note; },
    capitoloPer: capitoloPer,
    evidenzia: evidenzia
  };
})();
