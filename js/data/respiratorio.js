/* 4 — Apparato respiratorio e diaframma
   Fonte: materiale/anatomia.pdf, capitoli "Apparato Respiratorio" e "Il Diaframma: Forma, Origini, Inserzione,
   Aperture e Rapporti" (con i paragrafi successivi), uniti senza ripetizioni. Dove i due testi differiscono
   è tenuta la versione più completa. I refusi segnalati dal PDF ("psicoideo", "onda addominale", "vela a casa",
   "timore", "C2 C3"…) sono corretti. */
(function () {
  'use strict';

  var S = ANATOMIA.svgUtil, svg = S.svg, et = S.et, guida = S.guida, etichette = S.etichette, puntini = S.puntini;

  /* ======================================================================
     TEORIA
     ====================================================================== */
  var TEORIA = [
    {
      titolo: 'Vie aeree superiori e inferiori',
      blocchi: [
        { tipo: 'p', testo: 'L\'apparato respiratorio ha due funzioni: **condurre l\'aria** e permettere lo **scambio gassoso**.' },
        { tipo: 'lista', voci: [
          '**Vie aeree superiori**: **cavità nasale**, **cavità orale** (con la lingua), **faringe** e **laringe**. Sono collegate anche all\'apparato digerente.',
          '**Vie aeree inferiori**: **trachea**, **bronchi** e **polmoni**.'
        ]},
        { tipo: 'p', testo: 'La **faringe** è la zona di **passaggio e incrocio** tra la via digestiva e quella respiratoria. In alto c\'è il **palato molle**. La faringe prosegue nell\'**esofago** (via digestiva) e nella **laringe** (via respiratoria).' },
        { tipo: 'p', testo: 'L\'aria entra ed esce dallo **stesso canale**, a doppio senso: si inspira e si espira in **momenti distinti**, mai contemporaneamente.' }
      ]
    },
    {
      titolo: 'La deglutizione e la laringe',
      blocchi: [
        { tipo: 'p', testo: 'Trachea ed esofago corrono **paralleli e accostati**: la trachea davanti, l\'esofago dietro. L\'esofago ha un lume normalmente **schiacciato**, più stretto di quello della trachea.' },
        { tipo: 'lista', voci: [
          '**Mentre respiro**: il palato molle (tessuto muscolare) resta **contratto** e lascia aperto il passaggio tra naso e faringe; l\'aria scende in laringe e trachea.',
          '**Mentre deglutisco**: le vie aeree si chiudono e il respiro si ferma per un momento (**apnea**). Si chiudono **prima le corde vocali** (la **glottide**); poi, per sicurezza, l\'**epiglottide** si ribalta e chiude dall\'alto l\'accesso alla laringe. Il **palato molle** chiude il passaggio verso l\'alto (verso il naso). Il bolo scende nell\'**esofago**.'
        ]},
        { tipo: 'p', testo: 'L\'**epiglottide** è una struttura **fibrocartilaginea** della laringe, mossa da un muscolo. Chi viene **intubato** riceve un tubo che passa proprio da questa zona: può riportare **lesioni delle corde vocali**.' },
        { tipo: 'p', testo: 'La laringe ha una sporgenza anteriore, il **pomo d\'Adamo**. È legata all\'**articolazione cricotiroidea**, tra **cartilagine tiroidea** e **cartilagine cricoidea**.' },
        { tipo: 'ricorda', testo: 'Ordine di chiusura nella deglutizione: **corde vocali** → **epiglottide**, con il **palato molle** che chiude in alto e il respiro in **apnea**.' }
      ]
    },
    {
      titolo: 'La trachea',
      blocchi: [
        { tipo: 'p', testo: 'È il primo vero condotto dopo la laringe, per l\'aria in entrata e in uscita. Inizia nel **collo** e arriva **dietro il manubrio dello sterno**, dove si divide nei due **bronchi primari** (ancora fuori dai polmoni).' },
        { tipo: 'lista', voci: [
          '**Lunghezza**: circa **11–12 cm**. **Diametro**: circa **2,5 cm**.',
          '**Anelli**: circa **15–20 anelli fibrocartilaginei**, **incompleti dietro** (a forma di C). Tengono **rigido il lume**.',
          '**Muscolo tracheale**: chiude dietro l\'anello e ne unisce le due estremità.'
        ]},
        { tipo: 'verifica', testo: 'Il PDF descrive gli anelli tracheali come **fibrocartilaginei**.', testi: 'Nei testi gli anelli tracheali sono di **cartilagine ialina**.' },
        { tipo: 'sottotitolo', testo: 'Perché l\'anello è aperto dietro' },
        { tipo: 'p', testo: 'Dietro la trachea c\'è l\'**esofago**. L\'apertura posteriore gli permette di **dilatarsi** quando passa il bolo, senza schiacciare la trachea e senza dolore.' },
        { tipo: 'lista', voci: [
          'Durante la **respirazione** il muscolo tracheale **si contrae**: mantiene rigido il lume e favorisce il passaggio dell\'aria.',
          'Durante la **deglutizione** **si rilassa**: l\'esofago può dilatarsi e far passare il bolo.',
          'Se per errore si contrae mentre si deglutisce (anche solo acqua), crea **resistenza** e **dolore**.'
        ]},
        { tipo: 'sottotitolo', testo: 'La mucosa respiratoria' },
        { tipo: 'p', testo: 'L\'interno è rivestito da un **epitelio pseudostratificato di tipo respiratorio**, come la mucosa nasale. Ha due tipi di cellule:' },
        { tipo: 'lista', voci: [
          '**Cellule mucipare**: secernono **muco**, che protegge, **idrata** e fa da **isolante termico**.',
          '**Cellule ciliate**: le ciglia **spingono verso l\'alto** i corpi estranei **microscopici** (polvere, germi, batteri). Non gli oggetti macroscopici.'
        ]}
      ]
    },
    {
      titolo: 'L\'albero bronchiale',
      blocchi: [
        { tipo: 'p', testo: 'Il polmone nasce dalle **diramazioni dei bronchi**. La ramificazione procede così:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Bronchi primari**: la trachea si divide in **bronco destro** e **bronco sinistro**.',
          '**Bronchi secondari** (lobari): **3 a destra** e **2 a sinistra**, uno per **lobo**.',
          '**Bronchi terziari** (segmentali): **10 a destra** e **8 a sinistra**, uno per **segmento** polmonare: **18** in tutto.',
          '**Bronchioli**: servono solo al **passaggio dell\'aria**. Qui gli anelli cartilaginei diventano **placche** e poi **scompaiono**: i rami più sottili non hanno sostegno cartilagineo.',
          '**Bronchioli respiratori**, **lobuli polmonari** e **acini**.',
          '**Alveoli**: l\'acino è come un **grappolo d\'uva**, e i chicchi sono gli alveoli. Qui avviene lo **scambio gassoso**. Acini e alveoli formano il **parenchima** polmonare.'
        ]},
        { tipo: 'verifica', testo: 'Il PDF, come esempio, divide i 10 segmenti destri in **3, 3 e 4** (lobo superiore, medio, inferiore).', testi: 'Nei testi la divisione più comune è **3 (superiore), 2 (medio), 5 (inferiore)**. A sinistra 4 + 4 (o 5 + 5, secondo la classificazione).' },
        { tipo: 'sottotitolo', testo: 'Il bronco destro e i corpi estranei' },
        { tipo: 'p', testo: 'Il **bronco destro** ha un **lume maggiore** ed è **più verticale** del sinistro. Per questo un corpo estraneo inalato va più facilmente **a destra**.' },
        { tipo: 'sottotitolo', testo: 'Le infezioni per livello' },
        { tipo: 'lista', voci: [
          '**Tracheite**: trachea.',
          '**Bronchite**: bronchi.',
          '**Bronchiolite**: bronchioli (ad esempio nei bambini).',
          '**Polmonite**: alveoli. È la sede **più profonda** e il quadro **più grave**.'
        ]},
        { tipo: 'ricorda', testo: '1 trachea → **2** primari → **3 + 2** lobari → **10 + 8** segmentali → bronchioli → acini → alveoli.' }
      ]
    },
    {
      titolo: 'I polmoni',
      blocchi: [
        { tipo: 'p', testo: 'Il polmone è un **organo parenchimatoso**. Non è un organo muscolare cavo: non è fatto di muscolo, anche se all\'istologia sembra una **spugna** piena di spazi vuoti.' },
        { tipo: 'lista', voci: [
          '**Forma**: a **cono**. La **base** è concava e poggia sul **diaframma** (faccia diaframmatica).',
          '**Apice**: in alto, **sopra la clavicola**. Si palpa dietro la clavicola.',
          '**Facce**: **costale** (esterna, verso la gabbia toracica) e **mediastinica** (interna).',
          '**Ilo polmonare**: sulla faccia mediastinica. È il punto di ingresso e uscita di **bronchi**, **vasi polmonari** (arteria e vena polmonare, ramificate parallelamente all\'albero bronchiale) e **vasi bronchiali** (arterie e vene **nutritizie**, che nutrono bronchi e polmone).'
        ]},
        { tipo: 'sottotitolo', testo: 'Lobi e asimmetria' },
        { tipo: 'p', testo: 'Il **mediastino** è la regione tra le due pleure: contiene il cuore. Il polmone **destro** ha **3 lobi** e **10 segmenti**; il **sinistro** **2 lobi** e **8 segmenti**.' },
        { tipo: 'lista', voci: [
          'Il polmone **destro** è **più grande** (più "spesso"), perché a sinistra il **cuore** occupa spazio e lascia sul polmone sinistro l\'**impronta cardiaca**.',
          'Il polmone **destro** è però **più corto**: il **fegato** spinge più in alto l\'emidiaframma destro. Il **sinistro scende un po\' più in basso**. Il diaframma è quindi leggermente asimmetrico.'
        ]},
        { tipo: 'ricorda', testo: 'Polmone destro: **più largo ma più corto** (fegato). Polmone sinistro: più stretto (cuore) ma **scende più in basso**.' }
      ]
    },
    {
      titolo: 'Le pleure',
      blocchi: [
        { tipo: 'p', testo: 'Ogni polmone è avvolto dalla **propria pleura** (destra e sinistra).' },
        { tipo: 'lista', voci: [
          '**Foglietto viscerale**: aderisce al parenchima. **Rientra** tra i lobi e forma le **scissure**.',
          '**Foglietto parietale**: più esterno. Ha **legamenti** che lo ancorano al diaframma e si **ripiega** sul viscerale a livello dell\'**ilo**.'
        ]},
        { tipo: 'p', testo: 'Tra i due foglietti c\'è lo **spazio pleurico** con il **liquido pleurico**. Il liquido evita il **dolore** a ogni respiro, come il liquido pericardico lo evita a ogni battito.' },
        { tipo: 'lista', voci: [
          '**Pneumotorace**: una costa fratturata **fora la pleura**. Si perde l\'effetto ammortizzante e ogni respiro diventa **molto doloroso**.',
          '**Versamento pleurico**: con infezioni (come la polmonite) o tumori il liquido viene prodotto **in eccesso**, per difesa. **Comprime** il polmone e spesso va **aspirato**.'
        ]},
        { tipo: 'sottotitolo', testo: 'La chirurgia segmentaria' },
        { tipo: 'p', testo: 'Ogni bronco segmentale **ventila un segmento** preciso. Se un tumore è limitato a **un solo segmento**, si può togliere quel segmento (o uno o due lobi) e il resto del polmone resta vitale. Se colpisce **segmenti distanti** è già diffuso e va trattato in altro modo.' }
      ]
    },
    {
      titolo: 'L\'alveolo e lo scambio dei gas',
      blocchi: [
        { tipo: 'p', testo: 'L\'**alveolo** è l\'**unità funzionale** dello scambio gassoso. È avvolto da una rete di **capillari**, dove il **capillare venoso prosegue in capillare arterioso**. Nella parete ci sono tre tipi di cellule.' },
        { tipo: 'lista', voci: [
          '**Pneumociti di tipo 1**: cellule **pavimentose** (squamose), **strutturali**, addette allo **scambio gassoso**. La loro membrana basale è **fusa** con quella del capillare: insieme formano la **membrana respiratoria**. I suoi pori (**fenestrature**), molto piccoli, lasciano passare **solo i gas** (O₂ e CO₂) e bloccano cellule e liquidi del plasma.',
          '**Pneumociti di tipo 2**: cellule **secernenti**, non strutturali. Producono il **surfattante**, una sostanza lipoproteica che riduce la tensione superficiale e **impedisce che l\'alveolo collassi** in espirazione. Intrappola anche le poche particelle e i batteri arrivati fin lì.',
          '**Macrofagi alveolari**: **fagocitano** corpi estranei e batteri e **rimuovono il surfattante in eccesso**, evitando ristagno e infezione.'
        ]},
        { tipo: 'sottotitolo', testo: 'Lo scambio' },
        { tipo: 'p', testo: 'In inspirazione l\'aria alveolare ha circa il **21% di O₂** e lo **0,05% di CO₂**: più ossigeno e meno anidride carbonica del sangue venoso. Così il capillare **assorbe O₂** e **cede CO₂**, e diventa arterioso. L\'aria espirata conserva comunque una quota di ossigeno, per mantenere il gradiente di scambio.' },
        { tipo: 'p', testo: 'Nella **polmonite** (infezioni batteriche o virali) si produce troppo surfattante ed essudato. I macrofagi non riescono a rimuoverlo: c\'è **ristagno** e si sentono **rumori all\'auscultazione**.' },
        { tipo: 'ricorda', testo: 'Tipo **1** = **scambio** (parete sottile). Tipo **2** = **surfattante** (non collassa). Macrofagi = **pulizia**.' }
      ]
    },
    {
      titolo: 'Il diaframma',
      blocchi: [
        { tipo: 'p', testo: 'Il diaframma è il **principale muscolo inspiratorio**. Ha la forma di una **cupola**: concava in basso, convessa in alto. Sopra poggiano i polmoni e il cuore (l\'**impronta cardiaca** è la faccia diaframmatica del cuore).' },
        { tipo: 'p', testo: 'A differenza dei muscoli ordinari, che vanno da un osso a un altro, il diaframma ha **tre gruppi di origini** e si **inserisce su se stesso**, al centro.' },
        { tipo: 'lista', voci: [
          '**Davanti**: il **processo xifoideo** dello sterno.',
          '**Ai lati**: le **ultime sei coste** (indicativamente dalla 6ª–7ª alla 12ª).',
          '**Dietro**: la **colonna lombare**, con **tre paia di pilastri** (mediale, intermedio e laterale) sui corpi vertebrali lombari (il PDF indica tra L2 e L4).'
        ]},
        { tipo: 'verifica', testo: 'Il PDF colloca i pilastri tra **L2 e L4**.', testi: 'Nei testi il pilastro destro arriva in genere fino a **L3** e il sinistro fino a **L2** (partendo da L1).' },
        { tipo: 'sottotitolo', testo: 'Il centro tendineo' },
        { tipo: 'p', testo: 'L\'inserzione è il **centro tendineo** (o **centro frenico**), a forma di **trifoglio**. È tendine, quindi **non si contrae**. Quando il diaframma si contrae, la parte muscolare si accorcia e **tira in basso** il centro, finché incontra la resistenza degli organi addominali. Così trascina i **polmoni** tramite le **pleure** e la **fascia** che lo riveste sopra e sotto (in continuità con pleure, pericardio e peritoneo).' },
        { tipo: 'sottotitolo', testo: 'Le aperture' },
        { tipo: 'lista', voci: [
          '**Vena cava inferiore**: attraversa il **centro tendineo**. Essendo tendine, la contrazione **non schiaccia** il vaso e il sangue venoso passa sempre.',
          '**Aorta addominale**: passa lungo la colonna nell\'**anello formato dai due pilastri mediali**, in una zona tendinea. Resta protetta tra colonna e tendine e non viene compressa durante il respiro.',
          '**Esofago**: passa in uno **iato muscolare** formato dal **pilastro mediale**, che ruota su se stesso. Appena entrato in addome sbocca nello stomaco al **cardias**. Poiché l\'apertura è muscolare, una contrazione o un\'alterazione (esofago corto, **ernia iatale** con risalita di parte dello stomaco) può ostacolare la chiusura del cardias e favorire il **reflusso** acido.'
        ]},
        { tipo: 'p', testo: 'Il **pilastro laterale** manda espansioni tendinee verso i processi trasversi (o costiformi): forma **due arcate** per il passaggio del **grande psoas** (ileopsoas) e del **quadrato dei lombi**. Dietro, in questa zona, poggiano i **reni**: un dolore renale può essere confuso con un dolore muscolare.' },
        { tipo: 'sottotitolo', testo: 'Il nervo frenico e il singhiozzo' },
        { tipo: 'p', testo: 'Il diaframma è innervato dal **nervo frenico**. Se il nervo viene **irritato** o scarica in modo anomalo, per esempio per una **massa** o un **tumore** che lo raggiunge o lo comprime, il diaframma si contrae in modo **involontario**: è il **singhiozzo**. Tra i rimedi citati: bere o trattenere il respiro, accorgimenti posturali ed esercizi addominali non completamente sdraiati (per evitare il reflusso).' },
        { tipo: 'collegamento', testo: 'Da dove nasce il **nervo frenico** (plesso cervicale, C3–C5) lo trovi nella sezione **Sistema nervoso**.', link: 'nervoso/teoria/4', etichetta: 'Sistema nervoso → Midollo spinale' },
        { tipo: 'ricorda', testo: 'Vena cava → **centro tendineo**. Aorta → **tra i pilastri mediali**. Esofago → **iato muscolare** (pilastro mediale). Le due aperture "tendinee" non si chiudono durante il respiro.' }
      ]
    },
    {
      titolo: 'La meccanica respiratoria',
      blocchi: [
        { tipo: 'p', testo: 'In **inspirazione** il diaframma si **contrae** e scende, richiamando aria nei polmoni. Con i **muscoli intercostali** aumentano tutti e **tre i diametri** del torace:' },
        { tipo: 'lista', voci: [
          '**Diametro verticale** (longitudinale): il **diaframma scende** e trascina i polmoni.',
          '**Diametro trasversale**: le coste **si alzano lateralmente**, con il movimento "**a manico di secchio**" (insieme a diaframma e intercostali).',
          '**Diametro antero-posteriore**: **processo xifoideo e sterno** vanno **in avanti e in alto** (corpo e manubrio si muovono poco), con il movimento "**a manico di pompa**", come le pompe dell\'acqua di un tempo.'
        ]},
        { tipo: 'p', testo: 'In **espirazione** i movimenti si invertono: il diaframma risale e la gabbia toracica si riduce.' },
        { tipo: 'lista', voci: [
          '**Espirazione a riposo**: **passiva**, per **rilasciamento del diaframma** e ritorno elastico.',
          '**Espirazione forzata**: intervengono anche i **muscoli intercostali interni**.'
        ]},
        { tipo: 'p', testo: 'Su questi meccanismi lavorano anche i **ventilatori meccanici**. Nei disturbi respiratori del sonno (**apnee**) si usano dispositivi come la **CPAP**.' },
        { tipo: 'ricorda', testo: 'Inspirazione = **attiva** (diaframma + intercostali). Espirazione a riposo = **passiva**. Manico di **pompa** = sterno (antero-posteriore). Manico di **secchio** = coste (trasversale).' }
      ]
    }
  ];

  /* ======================================================================
     SCHEMI
     ====================================================================== */
  function percorsi(mappa) {
    return Object.keys(mappa).map(function (id) { return '<path id="' + id + '" class="percorso" d="' + mappa[id] + '"/>'; }).join('');
  }
  function f1(n) { return Math.round(n * 10) / 10; }

  /* ---------- 1. Incrocio faringeo (vista sagittale, viso a sinistra) ---------- */
  var FARINGE = svg('0 0 560 560', 'Incrocio tra via aerea e via digestiva nella faringe',
    '<path data-part="cavita-nasale" class="tono-2" d="M60 120 L280 108 C300 108 306 128 300 150 L70 168 Z"/>' +
    '<path class="deco" d="M70 172 L250 166 L250 178 L72 184 Z"/>' +
    '<path data-part="faringe" class="fondo" d="M292 104 L356 104 L356 396 L320 396 L316 340 L292 330 Z"/>' +
    '<path data-part="cavita-orale" class="tono-2" d="M80 190 L250 184 L262 270 C200 290 120 285 80 270 Z"/>' +
    '<path data-part="lingua" class="tono-3" d="M90 272 C140 232 230 212 262 250 C276 280 272 322 256 345 C220 330 140 306 90 292 Z"/>' +
    '<path data-part="laringe" class="tono-2" d="M262 340 L302 340 L302 432 L262 432 Z"/>' +
    '<path data-part="glottide" class="tratto marcato w8" pathLength="100" d="M262 386 L302 386"/>' +
    '<path data-part="trachea" class="tono-2" d="M264 432 L300 432 L300 550 L264 550 Z"/>' +
    '<path class="deco-linea" d="M264 452 H300 M264 472 H300 M264 492 H300 M264 512 H300 M264 532 H300"/>' +
    '<path data-part="esofago" class="scuro" d="M320 396 L352 396 L352 550 L320 550 Z"/>' +
    '<g data-part="palato-molle" class="scuro"><path d="M250 168 C282 168 302 182 300 214 C294 220 285 218 282 210 C278 194 266 184 248 182 Z"/></g>' +
    '<g data-part="epiglottide" class="colore-2"><path d="M262 336 C260 308 268 290 282 282 C288 294 284 314 272 336 Z"/></g>' +
    '<path class="flusso aria" d="M80 140 L285 132 C322 132 332 170 332 220 C332 280 312 320 283 350 L282 545"/>' +
    '<path class="flusso bolo" d="M150 240 C220 236 270 252 302 274 C332 300 338 340 336 400 L336 545"/>' +
    etichette(
      et(180, 145, 'Cavità nasale', { per: 'cavita-nasale', ancora: 'middle' }) +
      et(165, 214, 'Cavità orale', { per: 'cavita-orale', ancora: 'middle' }) +
      et(170, 290, 'Lingua', { per: 'lingua', ancora: 'middle' }) +
      et(375, 188, 'Palato molle', { per: 'palato-molle' }) + guida('371,184 296,196') +
      et(375, 252, 'Faringe', { per: 'faringe' }) + guida('371,248 340,250') +
      et(375, 310, 'Epiglottide', { per: 'epiglottide' }) + guida('371,306 284,300') +
      et(375, 392, 'Glottide|(corde vocali)', { per: 'glottide' }) + guida('371,388 304,386') +
      et(375, 480, 'Esofago', { per: 'esofago' }) + guida('371,476 354,476') +
      et(250, 400, 'Laringe', { per: 'laringe', ancora: 'end' }) +
      et(250, 500, 'Trachea', { per: 'trachea', ancora: 'end' })
    )
  );
  function applicaFaringe(el, i) {
    var deglutisco = i === 1;
    el.querySelector('[data-part="palato-molle"]').setAttribute('transform', deglutisco ? 'rotate(-38 250 175)' : '');
    el.querySelector('[data-part="epiglottide"]').setAttribute('transform', deglutisco ? 'rotate(86 266 334)' : '');
    var g = el.querySelector('[data-part="glottide"]');
    g.classList.toggle('stato-aperta', !deglutisco);
    g.classList.toggle('stato-chiusa', deglutisco);
    el.querySelector('.flusso.aria').classList.toggle('visibile', !deglutisco);
    el.querySelector('.flusso.bolo').classList.toggle('visibile', deglutisco);
    return deglutisco
      ? '**Deglutisco**: il respiro si ferma (**apnea**). Si chiudono prima le **corde vocali** (glottide), poi l\'**epiglottide** si ribalta sulla laringe; il **palato molle** chiude il passaggio verso il naso. Il bolo (arancio) scende nell\'**esofago**, dietro la trachea.'
      : '**Respiro**: il palato molle lascia aperto il passaggio dal naso, l\'**epiglottide** è sollevata e la **glottide** è aperta. L\'aria (blu) scende in **laringe** e **trachea**.';
  }

  /* ---------- 2. Albero bronchiale ---------- */
  var LOBARI = [
    ['l1', 230, 250, 160, 195, 3], ['l2', 230, 250, 150, 300, 3], ['l3', 230, 250, 215, 365, 4],
    ['l4', 395, 215, 460, 175, 4], ['l5', 395, 215, 445, 330, 4]
  ];
  var segmenti = [], acini = [], P_ALBERO = {
    'a-tr': 'M300 20 L300 150', 'a-bdx': 'M300 150 L230 250', 'a-bsx': 'M300 150 L395 215',
    'ce': 'M300 22 L300 150 L230 250 L215 365'
  };
  LOBARI.forEach(function (l) {
    P_ALBERO[l[0]] = 'M' + l[1] + ' ' + l[2] + ' L' + l[3] + ' ' + l[4];
    var base = Math.atan2(l[4] - l[2], l[3] - l[1]), k = l[5];
    for (var j = 0; j < k; j++) {
      var ang = base + (j - (k - 1) / 2) * 0.42;
      var ex = f1(l[3] + 42 * Math.cos(ang)), ey = f1(l[4] + 42 * Math.sin(ang));
      var id = 's' + (segmenti.length + 1);
      segmenti.push('M' + l[3] + ' ' + l[4] + ' L' + ex + ' ' + ey);
      P_ALBERO[id] = 'M' + l[3] + ' ' + l[4] + ' L' + ex + ' ' + ey;
      acini.push([f1(l[3] + 50 * Math.cos(ang)), f1(l[4] + 50 * Math.sin(ang))]);
    }
  });
  var ID_SEGMENTI = segmenti.map(function (_, i) { return 's' + (i + 1); });
  var ALBERO = svg('0 0 600 520', 'Albero bronchiale',
    '<path data-part="polmone-destro" class="tono-2" d="M250 60 C150 70 70 180 60 330 C55 420 90 440 150 430 L262 420 C266 330 266 150 250 60 Z"/>' +
    '<path data-part="polmone-sinistro" class="tono-2" d="M350 70 C450 80 530 190 545 350 C550 450 510 470 450 465 L360 455 C345 420 380 360 345 330 C340 250 345 150 350 70 Z"/>' +
    '<path class="deco-tratteggio" d="M250 160 C200 200 120 280 80 390 M170 258 L64 300 M350 190 C420 250 480 340 520 430"/>' +
    '<path data-part="trachea" class="tratto marcato w26" d="M300 20 L300 150"/>' +
    '<path data-part="bronco-destro" class="tratto marcato w18" d="M300 150 L230 250"/>' +
    '<path data-part="bronco-sinistro" class="tratto marcato w14" d="M300 150 L395 215"/>' +
    '<path data-part="bronchi-lobari" class="tratto colore-1 w10" d="' + LOBARI.map(function (l) { return P_ALBERO[l[0]]; }).join(' ') + '"/>' +
    '<path data-part="bronchi-segmentali" class="tratto colore-2 w4" d="' + segmenti.join(' ') + '"/>' +
    '<g data-part="acini" class="colore-3">' + puntini(acini, 7) + '</g>' +
    percorsi(P_ALBERO) +
    etichette(
      et(316, 62, 'Trachea', { per: 'trachea' }) +
      et(262, 230, 'Bronco|destro', { per: 'bronco-destro' }) +
      et(346, 128, 'Bronco|sinistro', { per: 'bronco-sinistro' }) +
      et(150, 104, 'Polmone|destro', { per: 'polmone-destro', ancora: 'middle' }) +
      et(490, 262, 'Polmone|sinistro', { per: 'polmone-sinistro', ancora: 'middle' }) +
      et(20, 500, 'Bronchi lobari', { per: 'bronchi-lobari' }) + guida('100,483 152,300') +
      et(300, 500, 'Bronchi segmentali', { per: 'bronchi-segmentali', ancora: 'middle' }) + guida('300,483 222,400') +
      et(585, 500, 'Acini e alveoli', { per: 'acini', ancora: 'end' }) + guida('520,483 470,375')
    )
  );

  /* ---------- 3. Sezione della trachea ---------- */
  var ciglia = '';
  for (var a = 0; a < 360; a += 15) {
    var r = a * Math.PI / 180;
    ciglia += 'M' + f1(230 + 74 * Math.cos(r)) + ' ' + f1(170 + 74 * Math.sin(r)) + ' L' + f1(230 + 64 * Math.cos(r)) + ' ' + f1(170 + 64 * Math.sin(r)) + ' ';
  }
  var TRACHEA = svg('0 0 600 420', 'Sezione trasversale della trachea con l\'esofago dietro',
    '<text class="titolo-vista" x="230" y="18" text-anchor="middle">Davanti</text>' +
    '<text class="titolo-vista" x="230" y="410" text-anchor="middle">Dietro</text>' +
    '<circle data-part="lume-tracheale" class="fondo" cx="230" cy="170" r="70"/>' +
    '<g data-part="mucosa-respiratoria" class="tratto colore-3 w6"><circle cx="230" cy="170" r="78"/><path d="' + ciglia + '" style="stroke-width:3"/></g>' +
    '<path data-part="anello-cartilagineo" class="tratto colore-1 w26" d="M180 256.6 A100 100 0 1 1 280 256.6"/>' +
    '<path data-part="muscolo-tracheale" class="tratto colore-4 w12" d="M180 256.6 C205 278 255 278 280 256.6"/>' +
    '<ellipse data-part="esofago" class="scuro" cx="230" cy="335" rx="75" ry="28"/>' +
    '<path class="deco-linea" d="M178 335 L282 335"/>' +
    etichette(
      et(230, 46, 'Anello cartilagineo a C', { per: 'anello-cartilagineo', ancora: 'middle' }) +
      et(230, 176, 'Lume', { per: 'lume-tracheale', ancora: 'middle' }) +
      et(362, 136, 'Mucosa|respiratoria', { per: 'mucosa-respiratoria' }) + guida('358,140 306,160') +
      et(362, 258, 'Muscolo|tracheale', { per: 'muscolo-tracheale' }) + guida('358,262 270,270') +
      et(362, 342, 'Esofago', { per: 'esofago' }) + guida('358,338 306,335')
    )
  );

  /* ---------- 4. Alveolo e capillare ---------- */
  var P_ALV = {
    'v-in': 'M300 6 L300 170', 'v-o2': 'M285 230 L288 345', 'v-co2': 'M318 345 L322 230',
    'v-gr1': 'M40 385 C150 385 220 345 300 345', 'v-gr2': 'M300 345 C380 345 450 385 560 385', 'v-out': 'M315 170 L315 6'
  };
  var ALVEOLO = svg('0 0 600 460', 'Alveolo con il capillare: scambio di ossigeno e anidride carbonica',
    '<defs><linearGradient id="grad-capillare" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="540" y2="0"><stop offset="0" stop-color="#2f5fc4"/><stop offset="0.4" stop-color="#2f5fc4"/><stop offset="0.6" stop-color="#c93434"/><stop offset="1" stop-color="#c93434"/></linearGradient></defs>' +
    '<path class="deco-linea" d="M285 0 L285 68 M315 0 L315 68"/>' +
    '<text class="deco-testo" x="325" y="30">dal bronchiolo</text>' +
    '<circle data-part="alveolo" class="fondo" cx="300" cy="190" r="125"/>' +
    '<circle data-part="pneumociti-1" class="tratto colore-1 w8" cx="300" cy="190" r="125"/>' +
    '<circle data-part="surfattante" class="tratto colore-2 tratteggiato w4" cx="300" cy="190" r="113"/>' +
    '<g data-part="pneumociti-2" class="scuro">' + puntini([[187, 137], [408, 128], [413, 243]], 14) + '</g>' +
    '<ellipse data-part="macrofago" class="colore-4" cx="352" cy="192" rx="26" ry="18"/>' +
    '<path data-part="capillare" class="tratto w34" style="stroke:url(#grad-capillare)" d="M40 385 C150 385 220 345 300 345 C380 345 450 385 560 385"/>' +
    '<path data-part="membrana-respiratoria" class="tratto colore-2 w6" d="M238 322 C266 330 334 330 362 322"/>' +
    '<text class="deco-testo" x="40" y="352">sangue venoso</text>' +
    '<text class="deco-testo" x="560" y="352" text-anchor="end">sangue arterioso</text>' +
    percorsi(P_ALV) +
    etichette(
      et(255, 205, 'Alveolo|(aria)', { per: 'alveolo', ancora: 'middle' }) +
      et(352, 160, 'Macrofago', { per: 'macrofago', ancora: 'middle' }) +
      et(452, 66, 'Pneumociti|tipo 1', { per: 'pneumociti-1' }) + guida('448,74 366,84') +
      et(452, 262, 'Pneumociti|tipo 2', { per: 'pneumociti-2' }) + guida('448,258 428,248') +
      et(160, 192, 'Surfattante', { per: 'surfattante', ancora: 'end' }) + guida('164,188 188,190') +
      et(150, 296, 'Membrana|respiratoria', { per: 'membrana-respiratoria', ancora: 'end' }) + guida('154,312 238,323') +
      et(40, 440, 'Capillare', { per: 'capillare' })
    )
  );

  /* ---------- 5. Diaframma visto dal basso ---------- */
  var DIAFRAMMA = svg('0 0 600 540', 'Diaframma visto dal basso',
    '<polygon class="deco" points="290,34 310,34 300,54"/>' +
    '<text class="deco-testo" x="300" y="24" text-anchor="middle">Processo xifoideo (davanti)</text>' +
    '<rect class="deco" x="262" y="468" width="76" height="40" rx="10"/>' +
    '<text class="deco-testo" x="300" y="532" text-anchor="middle">Vertebre lombari (dietro)</text>' +
    '<path data-part="porzione-muscolare" class="arterioso" d="M300 40 C430 40 560 110 560 230 C560 330 480 380 420 390 L360 395 L240 395 L180 390 C120 380 40 330 40 230 C40 110 170 40 300 40 Z"/>' +
    '<path data-part="pilastri-laterali" class="tratto colore-3 w14" d="M180 360 C195 400 225 425 255 440 M420 360 C405 400 375 425 345 440"/>' +
    '<path data-part="pilastri-intermedi" class="tratto colore-2 w14" d="M240 360 C248 400 258 440 266 470 M360 360 C352 400 342 440 334 470"/>' +
    '<path data-part="pilastri-mediali" class="tratto colore-1 w18" d="M272 330 C282 370 290 420 292 470 M345 318 C330 370 310 420 308 470"/>' +
    '<path data-part="centro-tendineo" class="tono-2" d="M300 95 C350 95 360 150 350 185 C400 170 470 190 470 240 C470 290 400 295 360 270 C345 285 320 290 300 290 C280 290 255 285 240 270 C200 295 130 290 130 240 C130 190 200 170 250 185 C240 150 250 95 300 95 Z"/>' +
    '<circle data-part="foro-vena-cava" class="fondo" cx="232" cy="245" r="16"/>' +
    '<ellipse data-part="foro-esofageo" class="fondo" cx="325" cy="303" rx="16" ry="12"/>' +
    '<circle data-part="foro-aortico" class="fondo" cx="300" cy="388" r="16"/>' +
    etichette(
      et(300, 152, 'Centro tendineo', { per: 'centro-tendineo', ancora: 'middle' }) +
      et(470, 116, 'Porzione|muscolare', { per: 'porzione-muscolare', ancora: 'middle' }) +
      et(180, 192, 'Foro vena|cava', { per: 'foro-vena-cava', ancora: 'middle' }) + guida('206,222 223,234') +
      et(420, 334, 'Foro|esofageo', { per: 'foro-esofageo' }) + guida('416,330 342,306') +
      et(225, 428, 'Foro|aortico', { per: 'foro-aortico', ancora: 'end' }) + guida('229,423 285,390') +
      et(395, 428, 'Pilastri|mediali', { per: 'pilastri-mediali' }) + guida('391,423 322,412') +
      et(395, 485, 'Pilastri|intermedi', { per: 'pilastri-intermedi' }) + guida('391,480 346,442') +
      et(135, 485, 'Pilastri|laterali', { per: 'pilastri-laterali', ancora: 'end' }) + guida('139,478 182,405')
    )
  );

  /* ---------- 6. Meccanica respiratoria (slider) ---------- */
  var RESPIRO = svg('-20 0 700 490', 'Meccanica respiratoria: vista laterale e frontale',
    '<text class="titolo-vista" x="150" y="22" text-anchor="middle">Vista laterale</text>' +
    '<text class="titolo-vista" x="510" y="22" text-anchor="middle">Vista frontale</text>' +
    '<rect class="deco" x="262" y="80" width="26" height="290" rx="8"/>' +
    '<path class="deco-linea" d="M510 110 L510 300"/>' +
    '<g data-part="coste" class="tratto colore-1 w8"></g>' +
    '<g data-part="sterno" class="tratto marcato w14"></g>' +
    '<g data-part="diaframma" class="tratto arterioso w10"></g>' +
    '<g data-part="diametro-verticale" class="tratto colore-3 w4"></g>' +
    '<g data-part="diametro-antero-posteriore" class="tratto colore-2 w4"></g>' +
    '<g data-part="diametro-trasversale" class="tratto colore-4 w4"></g>' +
    '<text class="deco-testo" x="150" y="476" text-anchor="middle">sterno "a manico di pompa"</text>' +
    '<text class="deco-testo" x="510" y="476" text-anchor="middle">coste "a manico di secchio"</text>' +
    etichette(
      et(60, 190, 'Sterno', { per: 'sterno', ancora: 'end' }) +
      et(372, 100, 'Coste', { per: 'coste' }) +
      et(510, 430, 'Diaframma', { per: 'diaframma', ancora: 'middle' }) +
      et(195, 72, 'Diametro verticale', { per: 'diametro-verticale' }) +
      et(150, 402, 'Diametro|antero-posteriore', { per: 'diametro-antero-posteriore', ancora: 'middle' }) +
      et(510, 228, 'Diametro trasversale', { per: 'diametro-trasversale', ancora: 'middle' })
    )
  );
  function freccia(x1, y1, x2, y2) {
    var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) || 1;
    var ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux, h = 11, w = 7;
    function testa(x, y, sx) {
      return 'M' + f1(x - sx * h * ux + w * nx) + ' ' + f1(y - sx * h * uy + w * ny) + ' L' + f1(x) + ' ' + f1(y) +
        ' L' + f1(x - sx * h * ux - w * nx) + ' ' + f1(y - sx * h * uy - w * ny);
    }
    return '<path d="M' + f1(x1) + ' ' + f1(y1) + ' L' + f1(x2) + ' ' + f1(y2) + ' ' + testa(x2, y2, 1) + ' ' + testa(x1, y1, -1) + '"/>';
  }
  function applicaRespiro(el, v) {
    var t = v / 100, th = 12 * t * Math.PI / 180;
    var Rx = 22 * Math.cos(th) - 190 * Math.sin(th), Ry = 22 * Math.sin(th) + 190 * Math.cos(th);
    function sp(f) { return [90 + f * Rx, 95 - 12 * t + f * Ry]; }
    var s0 = sp(0), s1 = sp(1);
    el.querySelector('[data-part="sterno"]').innerHTML = '<path d="M' + f1(s0[0]) + ' ' + f1(s0[1]) + ' L' + f1(s1[0]) + ' ' + f1(s1[1]) + '"/>';
    var coste = '';
    for (var i = 0; i < 4; i++) {
      var S0 = [262, 100 + 40 * i], A0 = sp(0.15 + 0.25 * i);
      coste += 'M' + S0[0] + ' ' + S0[1] + ' Q' + f1((S0[0] + A0[0]) / 2) + ' ' + f1(Math.min(S0[1], A0[1]) - 25) + ' ' + f1(A0[0]) + ' ' + f1(A0[1]) + ' ';
      var y = 125 + 45 * i, w = 95 + 12 * i + 16 * t, ly = y + 45 - 14 * t;
      coste += 'M504 ' + y + ' C460 ' + (y - 6) + ' ' + f1(510 - w) + ' ' + (y + 8) + ' ' + f1(510 - w) + ' ' + f1(ly) + ' ';
      coste += 'M516 ' + y + ' C560 ' + (y - 6) + ' ' + f1(510 + w) + ' ' + (y + 8) + ' ' + f1(510 + w) + ' ' + f1(ly) + ' ';
    }
    el.querySelector('[data-part="coste"]').innerHTML = '<path d="' + coste + '"/>';
    var F = [s1[0] + 5, s1[1] + 28], B = [262, 335], c = 200 + 50 * t;
    var dy = 250 + 45 * t;
    el.querySelector('[data-part="diaframma"]').innerHTML =
      '<path d="M' + f1(F[0]) + ' ' + f1(F[1]) + ' Q180 ' + f1(c) + ' ' + B[0] + ' ' + B[1] + '"/>' +
      '<path d="M375 365 C385 ' + f1(dy) + ' 470 ' + f1(dy) + ' 510 ' + f1(dy + 28) + ' C550 ' + f1(dy) + ' 635 ' + f1(dy) + ' 645 365"/>';
    var picco = 0.25 * F[1] + 0.5 * c + 0.25 * B[1];
    el.querySelector('[data-part="diametro-verticale"]').innerHTML = freccia(180, 92, 180, picco - 12);
    var fAP = (200 - (95 - 12 * t)) / Ry, xAP = 90 + fAP * Rx;
    el.querySelector('[data-part="diametro-antero-posteriore"]').innerHTML = freccia(xAP + 10, 205, 256, 205);
    var w2 = 119 + 16 * t, y2 = 260 - 14 * t;
    el.querySelector('[data-part="diametro-trasversale"]').innerHTML = freccia(510 - w2 + 12, y2, 510 + w2 - 12, y2);
    if (v === 0) return '**Riposo** (fine espirazione). Muovi lo slider o premi **Anima** per inspirare.';
    if (v < 100) return '**Inspirazione** (attiva): il **diaframma** si contrae e scende (diametro **verticale**); le **coste** si alzano lateralmente a **manico di secchio** (diametro **trasversale**); **sterno e xifoide** vanno avanti e in alto a **manico di pompa** (diametro **antero-posteriore**).';
    return '**Fine inspirazione**: tutti e tre i diametri sono aumentati. L\'**espirazione a riposo è passiva** (il diaframma si rilascia e risale per ritorno elastico); quella **forzata** usa gli **intercostali interni**.';
  }

  var SCHEMI = [
    {
      id: 'faringe',
      titolo: 'L\'incrocio faringeo: respiro o deglutisco?',
      descrizione: 'Vista di profilo, viso a sinistra. Usa l\'interruttore sotto lo schema.',
      svg: FARINGE,
      parti: {
        'cavita-nasale': { nome: 'Cavità nasale', descrizione: 'Via aerea superiore: da qui l\'aria entra e arriva alla faringe.' },
        'cavita-orale': { nome: 'Cavità orale', descrizione: 'Via aerea superiore e via digestiva: da qui parte il bolo.' },
        'lingua': { nome: 'Lingua', descrizione: 'Fa parte delle vie superiori; spinge il bolo verso la faringe.' },
        'palato-molle': { nome: 'Palato molle', descrizione: 'In alto nella faringe. Nella deglutizione **chiude il passaggio verso il naso**.' },
        'faringe': { nome: 'Faringe', descrizione: '**Incrocio** tra via digestiva (verso l\'esofago) e respiratoria (verso la laringe).' },
        'epiglottide': { nome: 'Epiglottide', descrizione: 'Struttura **fibrocartilaginea** mossa da un muscolo: nella deglutizione **si ribalta e chiude la laringe**.' },
        'glottide': { nome: 'Glottide (corde vocali)', descrizione: 'Nella deglutizione si chiude **per prima**. Può lesionarsi durante l\'intubazione.' },
        'laringe': { nome: 'Laringe', descrizione: 'Via aerea dopo la faringe. Davanti ha il **pomo d\'Adamo** (articolazione cricotiroidea).' },
        'trachea': { nome: 'Trachea', descrizione: 'Condotto di circa **11–12 cm** dopo la laringe, sostenuto da 15–20 anelli.' },
        'esofago': { nome: 'Esofago', descrizione: 'Dietro la trachea, con lume **schiacciato**: si dilata al passaggio del bolo.' }
      },
      slider: { etichetta: 'Che cosa sto facendo?', opzioni: ['Respiro', 'Deglutisco'], valore: 0, applica: applicaFaringe }
    },
    {
      id: 'albero-bronchiale',
      titolo: 'L\'albero bronchiale',
      descrizione: 'Vista frontale: a sinistra dello schema il polmone **destro**. Premi **Play** per contare le ramificazioni.',
      svg: ALBERO,
      parti: {
        'trachea': { nome: 'Trachea', descrizione: 'Si divide nei due bronchi primari dietro il manubrio dello sterno.' },
        'bronco-destro': { nome: 'Bronco primario destro', descrizione: '**Lume maggiore** e **più verticale**: qui finiscono più spesso i corpi estranei.' },
        'bronco-sinistro': { nome: 'Bronco primario sinistro', descrizione: 'Più stretto e più obliquo del destro.' },
        'bronchi-lobari': { nome: 'Bronchi secondari (lobari)', descrizione: '**3 a destra e 2 a sinistra**: uno per lobo.' },
        'bronchi-segmentali': { nome: 'Bronchi terziari (segmentali)', descrizione: '**10 a destra e 8 a sinistra** (18): uno per segmento. Base della chirurgia segmentaria.' },
        'acini': { nome: 'Acini e alveoli', descrizione: 'Dopo bronchioli, bronchioli respiratori e lobuli: l\'acino è un **grappolo** di alveoli.' },
        'polmone-destro': { nome: 'Polmone destro', descrizione: '**3 lobi, 10 segmenti**. Più largo ma **più corto** (il fegato alza l\'emidiaframma destro).' },
        'polmone-sinistro': { nome: 'Polmone sinistro', descrizione: '**2 lobi, 8 segmenti**. Più stretto per l\'**impronta cardiaca**, ma scende più in basso.' }
      },
      animazioni: [
        {
          id: 'ramificazioni',
          titolo: 'Conta le ramificazioni',
          passi: [
            { evidenzia: ['trachea'], percorso: 'a-tr', didascalia: '**Contatore: 1.** La **trachea** scende fino a dietro il manubrio dello sterno.' },
            { evidenzia: ['bronco-destro', 'bronco-sinistro'], percorso: ['a-bdx', 'a-bsx'], didascalia: '**Contatore: 2.** Due **bronchi primari**: destro e sinistro.' },
            { evidenzia: ['bronchi-lobari'], percorso: ['l1', 'l2', 'l3', 'l4', 'l5'], didascalia: '**Contatore: 3 + 2 = 5.** I **bronchi lobari**: uno per lobo (3 lobi a destra, 2 a sinistra).' },
            { evidenzia: ['bronchi-segmentali'], percorso: ID_SEGMENTI, didascalia: '**Contatore: 10 + 8 = 18.** I **bronchi segmentali**: uno per segmento.' },
            { evidenzia: ['acini'], didascalia: 'Poi **bronchioli** (la cartilagine diventa placche e scompare), bronchioli respiratori, lobuli e **acini**: grappoli di **alveoli**.' },
            { evidenzia: ['bronco-destro'], percorso: 'ce', colore: 'co2', durata: 2400, didascalia: 'Un **corpo estraneo** inalato finisce più spesso **a destra**: il bronco destro è **più verticale** e ha il **lume maggiore**.' }
          ]
        }
      ]
    },
    {
      id: 'trachea',
      titolo: 'La trachea in sezione',
      descrizione: 'L\'anello a C è aperto **dietro**, dove il muscolo tracheale lo chiude e confina con l\'esofago.',
      svg: TRACHEA,
      parti: {
        'anello-cartilagineo': { nome: 'Anello cartilagineo a C', descrizione: '15–20 anelli, **incompleti dietro**: tengono rigido il lume. Il PDF li dice fibrocartilaginei; nei testi sono di cartilagine ialina.' },
        'muscolo-tracheale': { nome: 'Muscolo tracheale', descrizione: 'Chiude l\'anello dietro. Si **contrae** nella respirazione, si **rilassa** nella deglutizione per far dilatare l\'esofago.' },
        'mucosa-respiratoria': { nome: 'Mucosa respiratoria', descrizione: 'Epitelio pseudostratificato con **ciglia** (spingono in alto polvere e germi) e **cellule mucipare** (muco: protezione, idratazione, isolamento termico).' },
        'lume-tracheale': { nome: 'Lume della trachea', descrizione: 'Il canale dell\'aria: circa **2,5 cm** di diametro.' },
        'esofago': { nome: 'Esofago', descrizione: 'Dietro la trachea, con lume schiacciato. Si dilata grazie all\'apertura posteriore dell\'anello.' }
      }
    },
    {
      id: 'alveolo',
      titolo: 'L\'alveolo e lo scambio dei gas',
      descrizione: 'Premi **Play**: l\'O₂ (verde) entra nel sangue, la CO₂ (grigia) esce, il capillare passa da **blu** a **rosso**.',
      svg: ALVEOLO,
      parti: {
        'alveolo': { nome: 'Alveolo', descrizione: 'Unità funzionale dello scambio gassoso. Aria inspirata: circa **21% O₂** e **0,05% CO₂**.' },
        'pneumociti-1': { nome: 'Pneumociti di tipo 1', descrizione: 'Cellule **pavimentose** della parete: fanno lo **scambio gassoso**.' },
        'pneumociti-2': { nome: 'Pneumociti di tipo 2', descrizione: 'Cellule **secernenti**: producono il **surfattante**.' },
        'surfattante': { nome: 'Surfattante', descrizione: 'Sostanza lipoproteica: riduce la tensione superficiale e **impedisce il collasso** dell\'alveolo in espirazione.' },
        'macrofago': { nome: 'Macrofago alveolare', descrizione: '**Fagocita** corpi estranei e batteri e rimuove il **surfattante in eccesso**.' },
        'membrana-respiratoria': { nome: 'Membrana respiratoria', descrizione: 'Membrane basali **fuse** di pneumocita 1 e capillare. Pori piccoli: passano **solo i gas**.' },
        'capillare': { nome: 'Capillare', descrizione: 'Il capillare **venoso** (blu) assorbe O₂, cede CO₂ e prosegue come capillare **arterioso** (rosso).' }
      },
      animazioni: [
        {
          id: 'scambio',
          titolo: 'Lo scambio gassoso',
          passi: [
            { evidenzia: ['alveolo'], percorso: 'v-in', colore: 'o2', didascalia: '**Inspirazione**: l\'aria arriva nell\'alveolo con circa il **21% di O₂** e lo **0,05% di CO₂**.' },
            { evidenzia: ['membrana-respiratoria', 'pneumociti-1'], percorso: ['v-o2', 'v-co2'], colore: ['o2', 'co2'], didascalia: 'Attraverso la **membrana respiratoria** l\'**O₂ entra** nel sangue e la **CO₂ esce** nell\'alveolo. Passano solo i gas.' },
            { evidenzia: ['capillare'], percorso: 'v-gr1', colore: 'venoso', didascalia: 'Il sangue arriva nel capillare come sangue **venoso**: povero di O₂, ricco di CO₂.' },
            { evidenzia: ['capillare'], percorso: 'v-gr2', colore: 'arterioso', didascalia: 'Dopo lo scambio il capillare venoso **prosegue in capillare arterioso**: il sangue è ora ricco di O₂.' },
            { evidenzia: ['alveolo'], percorso: 'v-out', colore: 'co2', didascalia: '**Espirazione**: la CO₂ esce. L\'aria espirata conserva comunque una quota di O₂.' },
            { evidenzia: ['pneumociti-2', 'surfattante', 'macrofago'], didascalia: 'I **pneumociti 2** producono il **surfattante**, che impedisce il collasso; i **macrofagi** tolgono quello in eccesso e i batteri.' }
          ]
        }
      ]
    },
    {
      id: 'diaframma',
      titolo: 'Il diaframma visto dal basso',
      descrizione: 'Davanti in alto, colonna in basso; il lato destro del corpo è a sinistra dello schema. Tocca i **tre fori**.',
      svg: DIAFRAMMA,
      parti: {
        'porzione-muscolare': { nome: 'Porzione muscolare', descrizione: 'Origina da **processo xifoideo**, **ultime sei coste** e **colonna lombare**. Contraendosi tira in basso il centro tendineo.' },
        'centro-tendineo': { nome: 'Centro tendineo (frenico)', descrizione: 'Inserzione del diaframma su se stesso, a **trifoglio**. È tendine: **non si contrae**.' },
        'foro-vena-cava': { nome: 'Foro della vena cava inferiore', descrizione: 'Nel **centro tendineo**: la contrazione **non schiaccia** la vena.' },
        'foro-esofageo': { nome: 'Iato esofageo', descrizione: 'Apertura **muscolare** formata dal **pilastro mediale**. Se la chiusura è ostacolata (ernia iatale): reflusso.' },
        'foro-aortico': { nome: 'Iato aortico', descrizione: 'Anello formato dai **due pilastri mediali**, in zona tendinea, contro la colonna: l\'aorta non viene compressa.' },
        'pilastri-mediali': { nome: 'Pilastri mediali', descrizione: 'Si uniscono a formare l\'**anello per l\'aorta**; il mediale forma anche lo **iato esofageo**.' },
        'pilastri-intermedi': { nome: 'Pilastri intermedi', descrizione: 'Seconda coppia di pilastri sui corpi vertebrali lombari.' },
        'pilastri-laterali': { nome: 'Pilastri laterali', descrizione: 'Formano **due arcate** per il **grande psoas** e il **quadrato dei lombi**. Dietro ci sono i reni.' }
      }
    },
    {
      id: 'meccanica',
      titolo: 'La meccanica respiratoria',
      descrizione: 'Muovi lo slider dall\'espirazione all\'inspirazione: guarda i **tre diametri** crescere.',
      svg: RESPIRO,
      parti: {
        'diaframma': { nome: 'Diaframma', descrizione: 'In inspirazione si **contrae e scende**: aumenta il diametro **verticale**. In espirazione a riposo si rilascia e risale.' },
        'coste': { nome: 'Coste', descrizione: 'Si alzano lateralmente **a manico di secchio**: aumenta il diametro **trasversale**.' },
        'sterno': { nome: 'Sterno e processo xifoideo', descrizione: 'Vanno avanti e in alto **a manico di pompa**: aumenta il diametro **antero-posteriore**.' },
        'diametro-verticale': { nome: 'Diametro verticale', descrizione: 'Aumenta perché il **diaframma scende**.' },
        'diametro-antero-posteriore': { nome: 'Diametro antero-posteriore', descrizione: 'Aumenta per il movimento **a manico di pompa** di sterno e xifoide.' },
        'diametro-trasversale': { nome: 'Diametro trasversale', descrizione: 'Aumenta per il movimento **a manico di secchio** delle coste.' }
      },
      slider: { etichetta: 'Inspirazione', min: 0, max: 100, passo: 1, valore: 0, unita: '%', estremi: ['Espirazione', 'Inspirazione'], applica: applicaRespiro }
    }
  ];

  /* ======================================================================
     FLASHCARD
     ====================================================================== */
  var FLASHCARD = [
    { fronte: 'Quali sono le vie aeree superiori e quali le inferiori?', retro: '**Superiori**: cavità nasale, cavità orale, faringe, laringe. **Inferiori**: trachea, bronchi, polmoni.' },
    { fronte: 'Che ruolo ha la faringe nella respirazione?', retro: 'È l\'**incrocio** tra via digestiva e via respiratoria, con il **palato molle** in alto.' },
    { fronte: 'Che cosa si chiude per primo durante la deglutizione?', retro: 'Le **corde vocali** (glottide). Poi l\'**epiglottide** si ribalta sulla laringe.' },
    { fronte: 'Che cosa fa il palato molle nella deglutizione?', retro: '**Chiude il passaggio verso l\'alto**, verso il naso.' },
    { fronte: 'Che cosa succede al respiro quando deglutiamo?', retro: 'Si ferma per un momento: siamo in **apnea**.' },
    { fronte: 'Di che cosa è fatta l\'epiglottide?', retro: 'È una struttura **fibrocartilaginea** della laringe, mossa da un muscolo.' },
    { fronte: 'Perché l\'intubazione può danneggiare le corde vocali?', retro: 'Il tubo passa proprio attraverso la **glottide**, nella zona dell\'incrocio laringeo.' },
    { fronte: 'Che cos\'è il pomo d\'Adamo?', retro: 'La sporgenza anteriore della laringe, legata all\'**articolazione cricotiroidea** (cartilagini tiroidea e cricoidea).' },
    { fronte: 'Lunghezza, diametro e anelli della trachea?', retro: 'Circa **11–12 cm**, diametro circa **2,5 cm**, **15–20 anelli** incompleti dietro.' },
    { fronte: 'Dove si divide la trachea?', retro: '**Dietro il manubrio dello sterno**, nei due bronchi primari.' },
    { fronte: 'Perché gli anelli tracheali sono aperti dietro?', retro: 'Per permettere all\'**esofago**, che sta dietro, di **dilatarsi** al passaggio del bolo.' },
    { fronte: 'Quando si contrae e quando si rilassa il muscolo tracheale?', retro: 'Si **contrae** nella respirazione (lume rigido). Si **rilassa** nella deglutizione (l\'esofago si dilata).' },
    { fronte: 'Che cosa fanno le cellule mucipare della trachea?', retro: 'Producono **muco**: protegge, idrata e fa da **isolante termico**.' },
    { fronte: 'Che cosa fanno le ciglia della mucosa respiratoria?', retro: 'Spingono **verso l\'alto** i corpi estranei **microscopici** (polvere, germi, batteri).' },
    { fronte: 'Quanti bronchi lobari e segmentali ci sono?', retro: 'Lobari: **3 a destra + 2 a sinistra**. Segmentali: **10 a destra + 8 a sinistra** = 18.' },
    { fronte: 'Che cosa succede alla cartilagine nei bronchioli?', retro: 'Gli anelli diventano **placche** e poi **scompaiono**: i rami più sottili non hanno cartilagine.' },
    { fronte: 'Che cos\'è un acino polmonare?', retro: 'Un **grappolo d\'uva** di **alveoli**, alla fine dell\'albero bronchiale.' },
    { fronte: 'Perché i corpi estranei vanno più spesso a destra?', retro: 'Il bronco destro ha il **lume maggiore** ed è **più verticale**.' },
    { fronte: 'Ordina le infezioni dalla più superficiale alla più profonda.', retro: '**Tracheite** → **bronchite** → **bronchiolite** → **polmonite** (alveoli, la più grave).' },
    { fronte: 'Perché il polmone non è un organo muscolare cavo?', retro: 'Perché **non è fatto di muscolo**: è parenchimatoso, anche se sembra una spugna piena di spazi.' },
    { fronte: 'Dove arriva l\'apice del polmone?', retro: '**Sopra la clavicola**: si palpa dietro la clavicola.' },
    { fronte: 'Che cosa passa dall\'ilo polmonare?', retro: '**Bronchi**, **arteria e vena polmonare** e **vasi bronchiali** (nutritizi).' },
    { fronte: 'Perché il polmone destro è più largo ma più corto?', retro: '**Più largo**: a sinistra c\'è il cuore. **Più corto**: il **fegato** spinge in alto l\'emidiaframma destro.' },
    { fronte: 'Che cosa forma il foglietto viscerale della pleura rientrando?', retro: 'Le **scissure** tra i lobi.' },
    { fronte: 'Che cos\'è il pneumotorace?', retro: 'Una costa fratturata **fora la pleura**: si perde l\'effetto ammortizzante e respirare fa molto male.' },
    { fronte: 'Che cos\'è il versamento pleurico?', retro: 'Liquido pleurico in **eccesso** (infezioni, tumori) che **comprime** il polmone; spesso va **aspirato**.' },
    { fronte: 'Su che cosa si basa la chirurgia segmentaria?', retro: 'Ogni bronco segmentale ventila **un segmento**: un tumore limitato si toglie con il suo segmento.' },
    { fronte: 'Che cosa fanno i pneumociti di tipo 1?', retro: 'Sono cellule **pavimentose** della parete: fanno lo **scambio gassoso** (membrana respiratoria).' },
    { fronte: 'Che cosa fanno i pneumociti di tipo 2?', retro: 'Producono il **surfattante**, che evita il **collasso** dell\'alveolo in espirazione.' },
    { fronte: 'Che cosa fanno i macrofagi alveolari?', retro: '**Fagocitano** batteri e corpi estranei e **rimuovono il surfattante in eccesso**.' },
    { fronte: 'Che cos\'è la membrana respiratoria?', retro: 'La **fusione** delle membrane basali di pneumocita 1 e capillare: lascia passare **solo i gas**.' },
    { fronte: 'Composizione dell\'aria alveolare in inspirazione (secondo il PDF)?', retro: 'Circa **21% di O₂** e **0,05% di CO₂**.' },
    { fronte: 'Quali sono le origini del diaframma?', retro: '**Processo xifoideo** (davanti), **ultime sei coste** (lati), **colonna lombare** con tre paia di pilastri (dietro).' },
    { fronte: 'Dove si inserisce il diaframma?', retro: '**Su se stesso**, nel **centro tendineo** (frenico) a trifoglio, che non si contrae.' },
    { fronte: 'Dove passa la vena cava inferiore nel diaframma?', retro: 'Nel **centro tendineo**: la contrazione non la schiaccia.' },
    { fronte: 'Dove passa l\'aorta nel diaframma?', retro: 'Nell\'**anello dei due pilastri mediali**, contro la colonna, in zona tendinea: non viene compressa.' },
    { fronte: 'Dove passa l\'esofago nel diaframma?', retro: 'In uno **iato muscolare** formato dal **pilastro mediale**: per questo può esserci reflusso (ernia iatale).' },
    { fronte: 'Che cosa passa nelle arcate del pilastro laterale?', retro: 'Il **grande psoas** (ileopsoas) e il **quadrato dei lombi**.' },
    { fronte: 'Quale nervo innerva il diaframma e che cosa causa la sua irritazione?', retro: 'Il **nervo frenico**. Se irritato (es. da una massa) dà contrazioni involontarie: il **singhiozzo**.' },
    { fronte: 'Che cos\'è il movimento "a manico di pompa"?', retro: '**Sterno e xifoide** vanno avanti e in alto: aumenta il diametro **antero-posteriore**.' },
    { fronte: 'Che cos\'è il movimento "a manico di secchio"?', retro: 'Le **coste** si alzano lateralmente: aumenta il diametro **trasversale**.' },
    { fronte: 'Come avviene l\'espirazione a riposo e quella forzata?', retro: '**A riposo**: passiva, il diaframma si rilascia (ritorno elastico). **Forzata**: intervengono gli **intercostali interni**.' }
  ];

  /* ======================================================================
     QUIZ
     ====================================================================== */
  var QUIZ = [
    /* --- multipla --- */
    { tipo: 'multipla', domanda: 'Quale struttura si chiude per prima durante la deglutizione?',
      opzioni: ['Le corde vocali (glottide)', 'L\'epiglottide', 'Il cardias', 'Il muscolo tracheale'], corretta: 0,
      spiegazione: 'Si chiudono **prima le corde vocali**; poi l\'**epiglottide** si ribalta per sicurezza.' },
    { tipo: 'multipla', domanda: 'Quanto è lunga la trachea secondo il PDF?',
      opzioni: ['Circa 11–12 cm', 'Circa 25 cm', 'Circa 5 cm', 'Circa 15–20 cm'], corretta: 0,
      spiegazione: 'La trachea misura circa **11–12 cm** con diametro di circa 2,5 cm. 15–20 è il numero degli **anelli**.' },
    { tipo: 'multipla', domanda: 'Che cosa chiude posteriormente gli anelli tracheali?',
      opzioni: ['Il muscolo tracheale', 'L\'esofago', 'La cartilagine cricoidea', 'La pleura'], corretta: 0,
      spiegazione: 'Il **muscolo tracheale** unisce le estremità dell\'anello a C. Dietro c\'è l\'esofago.' },
    { tipo: 'multipla', domanda: 'Quanti bronchi segmentali ha il polmone sinistro?',
      opzioni: ['8', '10', '2', '3'], corretta: 0,
      spiegazione: 'Il polmone **sinistro** ha **8 segmenti** (8 bronchi segmentali); il destro **10**.' },
    { tipo: 'multipla', domanda: 'In quale livello dell\'albero bronchiale la cartilagine scompare?',
      opzioni: ['Nei bronchioli', 'Nei bronchi primari', 'Nei bronchi lobari', 'Nella trachea'], corretta: 0,
      spiegazione: 'Nei **bronchioli** gli anelli diventano placche e poi scompaiono.' },
    { tipo: 'multipla', domanda: 'Quale infezione colpisce gli alveoli?',
      opzioni: ['Polmonite', 'Bronchite', 'Tracheite', 'Bronchiolite'], corretta: 0,
      spiegazione: 'La **polmonite** colpisce gli **alveoli**: è la sede più profonda e grave.' },
    { tipo: 'multipla', domanda: 'Dove si trova l\'ilo polmonare?',
      opzioni: ['Sulla faccia mediastinica', 'Sulla faccia costale', 'Sull\'apice', 'Sulla base'], corretta: 0,
      spiegazione: 'L\'**ilo** è sulla **faccia mediastinica**: entrano ed escono bronchi, vasi polmonari e bronchiali.' },
    { tipo: 'multipla', domanda: 'Che cosa provoca un pneumotorace secondo il PDF?',
      opzioni: ['Una costa fratturata che fora la pleura', 'Un eccesso di surfattante', 'L\'irritazione del nervo frenico', 'Un corpo estraneo nel bronco destro'], corretta: 0,
      spiegazione: 'Nel **pneumotorace** una costa fratturata **fora la pleura**: ogni respiro diventa doloroso.' },
    { tipo: 'multipla', domanda: 'Quali cellule producono il surfattante?',
      opzioni: ['Pneumociti di tipo 2', 'Pneumociti di tipo 1', 'Macrofagi alveolari', 'Cellule mucipare'], corretta: 0,
      spiegazione: 'I **pneumociti di tipo 2** sono secernenti e producono il **surfattante**.' },
    { tipo: 'multipla', domanda: 'Che cosa attraversa la membrana respiratoria?',
      opzioni: ['Solo i gas (O₂ e CO₂)', 'Gas e globuli rossi', 'Plasma e gas', 'Il surfattante'], corretta: 0,
      spiegazione: 'I pori della membrana respiratoria lasciano passare **solo i gas**, bloccando cellule e liquidi.' },
    { tipo: 'multipla', domanda: 'Quale struttura attraversa il centro tendineo del diaframma?',
      opzioni: ['Vena cava inferiore', 'Aorta', 'Esofago', 'Nervo frenico'], corretta: 0,
      spiegazione: 'La **vena cava inferiore** passa nel **centro tendineo**; l\'aorta tra i pilastri mediali; l\'esofago nello iato muscolare.' },
    { tipo: 'multipla', domanda: 'Che cosa causa il singhiozzo secondo il PDF?',
      opzioni: ['Irritazione del nervo frenico', 'Chiusura della glottide', 'Contrazione del muscolo tracheale', 'Eccesso di liquido pleurico'], corretta: 0,
      spiegazione: 'Il **nervo frenico** irritato (es. da una massa) provoca contrazioni involontarie del diaframma: il **singhiozzo**.' },
    { tipo: 'multipla', domanda: 'Quale diametro aumenta con il movimento "a manico di pompa"?',
      opzioni: ['Antero-posteriore', 'Trasversale', 'Verticale', 'Nessuno'], corretta: 0,
      spiegazione: 'Il **manico di pompa** (sterno e xifoide in avanti e in alto) aumenta il diametro **antero-posteriore**.' },
    { tipo: 'multipla', domanda: 'Quali muscoli intervengono nell\'espirazione forzata?',
      opzioni: ['Intercostali interni', 'Diaframma', 'Muscolo tracheale', 'Grande psoas'], corretta: 0,
      spiegazione: 'A riposo l\'espirazione è passiva; quella **forzata** usa gli **intercostali interni**.' },
    { tipo: 'multipla', domanda: 'Dove si trova l\'apice del polmone?',
      opzioni: ['Sopra la clavicola', 'Sotto la 6ª costa', 'Sul diaframma', 'Dietro lo sterno'], corretta: 0,
      spiegazione: 'L\'apice arriva **sopra la clavicola**; la base poggia sul diaframma.' },

    /* --- vero/falso --- */
    { tipo: 'verofalso', domanda: 'Il polmone destro è più corto del sinistro.', vero: true,
      spiegazione: 'Vero. Il **fegato** spinge in alto l\'emidiaframma destro: il polmone destro è più largo ma **più corto**.' },
    { tipo: 'verofalso', domanda: 'Il bronco sinistro è più verticale del destro.', vero: false,
      spiegazione: 'Falso. Il **destro** è più verticale e più largo: per questo i corpi estranei vanno più spesso a destra.' },
    { tipo: 'verofalso', domanda: 'Le ciglia della trachea spingono verso l\'alto anche oggetti macroscopici.', vero: false,
      spiegazione: 'Falso. Spingono solo corpi estranei **microscopici**: polvere, germi, batteri.' },
    { tipo: 'verofalso', domanda: 'Il centro tendineo del diaframma si contrae durante l\'inspirazione.', vero: false,
      spiegazione: 'Falso. È **tendine**: non si contrae. Si contrae la parte muscolare, che tira in basso il centro.' },
    { tipo: 'verofalso', domanda: 'L\'espirazione a riposo è un processo passivo.', vero: true,
      spiegazione: 'Vero. Il diaframma si **rilascia** e la gabbia torna indietro per ritorno elastico.' },
    { tipo: 'verofalso', domanda: 'Il polmone è un organo muscolare cavo.', vero: false,
      spiegazione: 'Falso. È un organo **parenchimatoso**: non è fatto di muscolo, anche se è pieno di spazi.' },
    { tipo: 'verofalso', domanda: 'Il muscolo tracheale si rilassa durante la deglutizione.', vero: true,
      spiegazione: 'Vero. Rilassandosi permette all\'**esofago** di dilatarsi e far passare il bolo.' },
    { tipo: 'verofalso', domanda: 'L\'esofago attraversa il diaframma in un\'apertura tendinea.', vero: false,
      spiegazione: 'Falso. Lo **iato esofageo** è **muscolare** (pilastro mediale): per questo può favorire il reflusso.' },

    /* --- associa --- */
    { tipo: 'associa', domanda: 'Abbina ogni infezione alla sua sede.',
      coppie: [
        { sinistra: 'Tracheite', destra: 'Trachea' },
        { sinistra: 'Bronchite', destra: 'Bronchi' },
        { sinistra: 'Bronchiolite', destra: 'Bronchioli' },
        { sinistra: 'Polmonite', destra: 'Alveoli' }
      ],
      spiegazione: 'Dalla più superficiale alla più profonda: **tracheite**, **bronchite**, **bronchiolite**, **polmonite**.' },
    { tipo: 'associa', domanda: 'Abbina ogni struttura al punto in cui attraversa il diaframma.',
      coppie: [
        { sinistra: 'Vena cava inferiore', destra: 'Centro tendineo' },
        { sinistra: 'Aorta', destra: 'Anello dei pilastri mediali' },
        { sinistra: 'Esofago', destra: 'Iato muscolare del pilastro mediale' },
        { sinistra: 'Psoas e quadrato dei lombi', destra: 'Arcate del pilastro laterale' }
      ],
      spiegazione: 'Cava → centro tendineo; aorta → tra i pilastri mediali; esofago → iato muscolare; psoas e quadrato → arcate laterali.' },
    { tipo: 'associa', domanda: 'Abbina ogni cellula alveolare alla sua funzione.',
      coppie: [
        { sinistra: 'Pneumociti di tipo 1', destra: 'Scambio gassoso' },
        { sinistra: 'Pneumociti di tipo 2', destra: 'Producono il surfattante' },
        { sinistra: 'Macrofagi alveolari', destra: 'Rimuovono batteri e surfattante in eccesso' }
      ],
      spiegazione: 'Tipo 1 = **scambio**; tipo 2 = **surfattante**; macrofagi = **pulizia**.' },
    { tipo: 'associa', domanda: 'Abbina ogni diametro del torace al movimento che lo aumenta.',
      coppie: [
        { sinistra: 'Verticale', destra: 'Discesa del diaframma' },
        { sinistra: 'Trasversale', destra: 'Coste a manico di secchio' },
        { sinistra: 'Antero-posteriore', destra: 'Sterno a manico di pompa' }
      ],
      spiegazione: 'Diaframma → **verticale**; coste → **trasversale**; sterno e xifoide → **antero-posteriore**.' },
    { tipo: 'associa', domanda: 'Abbina ogni livello dell\'albero bronchiale al numero di rami.',
      coppie: [
        { sinistra: 'Bronchi primari', destra: '2' },
        { sinistra: 'Bronchi lobari', destra: '3 + 2' },
        { sinistra: 'Bronchi segmentali', destra: '10 + 8' }
      ],
      spiegazione: '**2** primari → **3 + 2** lobari → **10 + 8** segmentali.' },

    /* --- clicca --- */
    { tipo: 'clicca', domanda: 'Indica la struttura che si ribalta sulla laringe nella deglutizione.', schema: 'faringe', parte: 'epiglottide',
      spiegazione: 'È l\'**epiglottide**, struttura fibrocartilaginea della laringe.' },
    { tipo: 'clicca', domanda: 'Indica il bronco in cui finiscono più spesso i corpi estranei.', schema: 'albero-bronchiale', parte: 'bronco-destro',
      spiegazione: 'Il **bronco destro**, più verticale e con lume maggiore.' },
    { tipo: 'clicca', domanda: 'Indica il muscolo tracheale.', schema: 'trachea', parte: 'muscolo-tracheale',
      spiegazione: 'Il **muscolo tracheale** chiude dietro l\'anello a C, verso l\'esofago.' },
    { tipo: 'clicca', domanda: 'Indica le cellule che producono il surfattante.', schema: 'alveolo', parte: 'pneumociti-2',
      spiegazione: 'Sono i **pneumociti di tipo 2**.' },
    { tipo: 'clicca', domanda: 'Indica il foro della vena cava inferiore.', schema: 'diaframma', parte: 'foro-vena-cava',
      spiegazione: 'La vena cava passa nel **centro tendineo**.' },
    { tipo: 'clicca', domanda: 'Indica il passaggio dell\'aorta.', schema: 'diaframma', parte: 'foro-aortico',
      spiegazione: 'L\'aorta passa nell\'**anello dei pilastri mediali**, davanti alla colonna.' },
    { tipo: 'clicca', domanda: 'Indica il centro tendineo.', schema: 'diaframma', parte: 'centro-tendineo',
      spiegazione: 'Il **centro tendineo** a trifoglio è l\'inserzione del diaframma su se stesso.' },
    { tipo: 'clicca', domanda: 'Indica la struttura che si muove "a manico di pompa".', schema: 'meccanica', parte: 'sterno',
      spiegazione: 'Lo **sterno** con il processo xifoideo va avanti e in alto: manico di pompa.' }
  ];

  /* ======================================================================
     DOMANDE D'ESAME
     ====================================================================== */
  var ESAME = [
    {
      domanda: 'Descrivi le vie aeree superiori, l\'incrocio faringeo e il meccanismo che impedisce al cibo di entrare nelle vie respiratorie.',
      risposta: 'Le **vie aeree superiori** sono cavità nasale, cavità orale, faringe e laringe; le **inferiori** trachea, bronchi e polmoni. La **faringe** è l\'incrocio tra via digestiva e respiratoria: prosegue nell\'esofago dietro e nella laringe davanti, e in alto ha il palato molle. Trachea ed esofago corrono paralleli; l\'esofago ha il lume schiacciato. Mentre si respira il passaggio è aperto. Nella **deglutizione** il respiro si ferma (**apnea**): si chiudono prima le **corde vocali** (glottide), poi l\'**epiglottide**, fibrocartilaginea, si ribalta sulla laringe; il **palato molle** chiude il passaggio verso il naso. Il bolo scende così nell\'esofago. L\'intubazione passa da questa zona e può ledere le corde vocali.',
      puntiChiave: ['Vie superiori e inferiori', 'Faringe = incrocio, palato molle in alto', 'Apnea durante la deglutizione', 'Prima glottide, poi epiglottide', 'Palato molle chiude verso il naso', 'Intubazione e corde vocali']
    },
    {
      domanda: 'Descrivi la trachea e l\'albero bronchiale fino agli alveoli.',
      risposta: 'La **trachea** è lunga circa **11–12 cm**, con diametro di circa **2,5 cm**. Va dal collo a dietro il **manubrio dello sterno**, dove si divide. Ha **15–20 anelli** incompleti dietro (il PDF li dice fibrocartilaginei; nei testi sono di cartilagine ialina), chiusi dal **muscolo tracheale**, che si contrae nella respirazione e si rilassa nella deglutizione per far dilatare l\'esofago. L\'epitelio pseudostratificato ha **ciglia** che spingono in alto polvere e germi e **cellule mucipare** che producono muco. La trachea dà **2 bronchi primari** (il destro più largo e verticale, per cui i corpi estranei vanno a destra), poi **3 + 2 bronchi lobari**, **10 + 8 segmentali**, poi **bronchioli** senza cartilagine, bronchioli respiratori, lobuli, **acini** e **alveoli**. Le infezioni seguono i livelli: tracheite, bronchite, bronchiolite, polmonite.',
      puntiChiave: ['Misure e anelli; dato PDF vs cartilagine ialina', 'Muscolo tracheale: contratto/rilassato', 'Ciglia e cellule mucipare', '2 → 3+2 → 10+8 → bronchioli → acini → alveoli', 'Bronco destro e corpi estranei', 'Infezioni per livello']
    },
    {
      domanda: 'Descrivi i polmoni e le pleure, con le principali patologie pleuriche.',
      risposta: 'Il polmone è un **organo parenchimatoso** a forma di cono: **base** concava sul diaframma, **apice** sopra la clavicola, **faccia costale** e **faccia mediastinica**, dove c\'è l\'**ilo** (bronchi, arteria e vena polmonare, vasi bronchiali nutritizi). Il **destro** ha **3 lobi e 10 segmenti** ed è più largo, perché a sinistra c\'è il cuore, ma più corto, perché il fegato alza l\'emidiaframma destro; il **sinistro** ha **2 lobi e 8 segmenti** e l\'impronta cardiaca. Ogni polmone ha la sua **pleura**: il **foglietto viscerale** aderisce al parenchima e forma le scissure; il **parietale** è esterno, ancorato al diaframma, e si ripiega all\'ilo. Nello **spazio pleurico** il **liquido** evita il dolore a ogni respiro. Nel **pneumotorace** una costa fratturata fora la pleura; nel **versamento** il liquido in eccesso comprime il polmone e va aspirato. Poiché ogni segmento ha il suo bronco, la **chirurgia segmentaria** può togliere solo il segmento malato.',
      puntiChiave: ['Forma, apice, facce, ilo', 'Destro 3 lobi/10 segmenti, sinistro 2/8', 'Destro più largo ma più corto', 'Pleura viscerale e parietale, liquido', 'Pneumotorace e versamento', 'Chirurgia segmentaria']
    },
    {
      domanda: 'Descrivi l\'alveolo e lo scambio dei gas.',
      risposta: 'L\'**alveolo** è l\'unità funzionale dello scambio gassoso, avvolto da capillari in cui il **capillare venoso** prosegue in **capillare arterioso**. La parete ha tre tipi di cellule. I **pneumociti di tipo 1**, pavimentosi, fanno lo scambio: la loro membrana basale è fusa con quella del capillare e forma la **membrana respiratoria**, che lascia passare solo i gas. I **pneumociti di tipo 2** producono il **surfattante**, che riduce la tensione superficiale e impedisce il collasso in espirazione. I **macrofagi** fagocitano batteri e corpi estranei e rimuovono il surfattante in eccesso. In inspirazione l\'aria alveolare ha circa il **21% di O₂** e lo **0,05% di CO₂**: il sangue assorbe O₂ e cede CO₂. Nella **polmonite** il surfattante e l\'essudato in eccesso ristagnano e si sentono rumori all\'auscultazione.',
      puntiChiave: ['Alveolo e capillare venoso → arterioso', 'Pneumociti 1 e membrana respiratoria', 'Pneumociti 2 e surfattante', 'Macrofagi', '21% O₂, 0,05% CO₂', 'Polmonite']
    },
    {
      domanda: 'Descrivi il diaframma e la meccanica respiratoria.',
      risposta: 'Il **diaframma** è il principale muscolo inspiratorio, a **cupola** concava in basso. Origina dal **processo xifoideo**, dalle **ultime sei coste** e dalla **colonna lombare** con tre paia di **pilastri** (mediale, intermedio, laterale). Si inserisce su se stesso nel **centro tendineo** a trifoglio, che non si contrae. La **vena cava inferiore** passa nel centro tendineo; l\'**aorta** nell\'anello dei pilastri mediali, contro la colonna; l\'**esofago** in uno iato muscolare del pilastro mediale (se la chiusura del cardias è ostacolata: reflusso, ernia iatale). Il pilastro laterale forma le arcate per psoas e quadrato dei lombi. È innervato dal **nervo frenico**, la cui irritazione dà il **singhiozzo**. In **inspirazione** aumentano tre diametri: **verticale** (il diaframma scende), **trasversale** (coste a **manico di secchio**) e **antero-posteriore** (sterno e xifoide a **manico di pompa**). L\'**espirazione a riposo** è **passiva**; quella forzata usa gli **intercostali interni**.',
      puntiChiave: ['Forma e tre gruppi di origini', 'Centro tendineo (inserzione su se stesso)', 'Cava, aorta, esofago: dove passano e perché', 'Nervo frenico e singhiozzo', 'Tre diametri: pompa e secchio', 'Espirazione passiva vs forzata']
    }
  ];

  /* ======================================================================
     TRAPPOLE
     ====================================================================== */
  var TRAPPOLE = [
    { a: 'Polmone destro: 3 lobi, 10 segmenti', b: 'Polmone sinistro: 2 lobi, 8 segmenti',
      differenza: 'Il **destro** ha **3 lobi e 10 segmenti** (3 bronchi lobari, 10 segmentali). Il **sinistro** ha **2 lobi e 8 segmenti**: parte dello spazio è occupata dal cuore.' },
    { a: 'Polmone destro più largo', b: 'Polmone destro più corto',
      differenza: 'Non è una contraddizione: il destro è **più largo** perché a sinistra c\'è il **cuore**, ma **più corto** perché il **fegato** alza l\'emidiaframma destro. Il sinistro scende più in basso.' },
    { a: 'Pneumociti di tipo 1', b: 'Pneumociti di tipo 2',
      differenza: 'Il **tipo 1** è **pavimentoso e strutturale**: fa lo **scambio gassoso**. Il **tipo 2** è **secernente**: produce il **surfattante**. Il numero non indica l\'importanza.' },
    { a: 'Centro tendineo', b: 'Tra i pilastri',
      differenza: 'Nel **centro tendineo** passa la **vena cava inferiore**. Nell\'anello tra i **pilastri mediali** passa l\'**aorta**. L\'**esofago** passa invece in uno iato **muscolare**.' },
    { a: 'Inspirazione', b: 'Espirazione a riposo',
      differenza: 'L\'**inspirazione** è **attiva**: si contraggono diaframma e intercostali. L\'**espirazione a riposo** è **passiva**: il diaframma si rilascia e c\'è il ritorno elastico. Solo l\'espirazione **forzata** usa muscoli (intercostali interni).' },
    { a: 'Manico di pompa', b: 'Manico di secchio',
      differenza: '**Pompa** = **sterno e xifoide** in avanti e in alto → diametro **antero-posteriore**. **Secchio** = **coste** che si alzano lateralmente → diametro **trasversale**.' },
    { a: 'Bronco destro', b: 'Bronco sinistro',
      differenza: 'Il **destro** è **più largo e più verticale**: i corpi estranei inalati vanno più spesso lì. Il sinistro è più stretto e obliquo.' },
    { a: 'Corde vocali (glottide)', b: 'Epiglottide',
      differenza: 'Nella deglutizione si chiudono **prima le corde vocali**; l\'**epiglottide** si ribalta **dopo**, come ulteriore sicurezza.' },
    { a: 'Foglietto viscerale', b: 'Foglietto parietale',
      differenza: 'Il **viscerale** aderisce al polmone e forma le **scissure**. Il **parietale** è esterno, ancorato al diaframma, e si ripiega sul viscerale all\'**ilo**.' },
    { a: 'Pneumotorace', b: 'Versamento pleurico',
      differenza: 'Nel **pneumotorace** la pleura è **forata** (es. costa fratturata). Nel **versamento** si accumula **troppo liquido** (infezioni, tumori), che comprime il polmone.' },
    { a: 'Bronchi', b: 'Bronchioli',
      differenza: 'I **bronchi** hanno anelli cartilaginei. Nei **bronchioli** la cartilagine diventa placche e poi **scompare**.' }
  ];

  ANATOMIA.registra({
    id: 'respiratorio',
    numero: 4,
    titolo: 'Apparato respiratorio e diaframma',
    colore: '#1f8a7d',
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v8M12 11l-3 2M12 11l3 2"/><path d="M9 7C6 7 4 11 4 16c0 2 1 4 3 4s2-2 2-4V7zM15 7c3 0 5 4 5 9 0 2-1 4-3 4s-2-2-2-4V7z"/></svg>',
    teoria: TEORIA,
    schemi: SCHEMI,
    flashcard: FLASHCARD,
    quiz: QUIZ,
    domandeEsame: ESAME,
    trappole: TRAPPOLE
  });
})();
