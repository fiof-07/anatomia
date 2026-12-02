/* 5 — Rene e apparato urinario
   Fonte: materiale/anatomia.pdf, capitolo "Apparato Urinario, Rene, Nefrone e Prospettive Applicative".
   I refusi segnalati dal PDF ("arteria acquata", "interculare", "glbuscolo", "podocini", "fedicelli") sono corretti. */
(function () {
  'use strict';

  var S = ANATOMIA.svgUtil, svg = S.svg, et = S.et, guida = S.guida, etichette = S.etichette, puntini = S.puntini;

  /* ======================================================================
     TEORIA
     ====================================================================== */
  var TEORIA = [
    {
      titolo: 'Il rene e le sue funzioni',
      blocchi: [
        { tipo: 'p', testo: 'Il **rene** fa parte dell\'apparato urinario. È un **organo parenchimatoso**, non un organo muscolare cavo. La sua unità funzionale è il **nefrone**: una struttura complessa, non una singola cellula come l\'epatocita.' },
        { tipo: 'sottotitolo', testo: '1. Eliminare gli scarti' },
        { tipo: 'p', testo: 'Il rene riceve sangue ossigenato dall\'**arteria renale** (ramo dell\'**aorta addominale**) e lo restituisce depurato con la **vena renale**, che confluisce nella **vena cava inferiore**. Produce l\'**urina**, che passa in calici, pelvi, uretere e vescica e viene espulsa.' },
        { tipo: 'p', testo: 'Elimina i **cataboliti azotati** (acido urico, creatinina, solfati) e **detossifica** l\'organismo dai composti tossici. I residui alimentari e gli scarti che arrivano dal fegato vanno invece nelle **feci**.' },
        { tipo: 'sottotitolo', testo: '2. Regolare il pH del sangue' },
        { tipo: 'p', testo: 'Mantiene il pH del sangue **neutro o leggermente basico** (7 è la neutralità), anche riassorbendo e producendo lo **ione bicarbonato**. Se i reni non funzionano bene il sangue tende all\'**acidosi metabolica**.' },
        { tipo: 'verifica', testo: 'Il PDF indica per il sangue un pH intorno a **7,4–7,8**.', testi: 'Il pH fisiologico del sangue è **7,35–7,45**. Valori oltre 7,45 sono già alcalosi.' },
        { tipo: 'sottotitolo', testo: '3. Regolare liquidi e pressione' },
        { tipo: 'p', testo: 'Regola il **volume del liquido extracellulare** (pressione osmotica, riassorbimento di acqua e soluti) e la **pressione arteriosa**, tramite la **renina**. Per questo nell\'**ipertensione** si usano i **diuretici**, che aiutano il lavoro renale e abbassano la pressione. Il PDF aggiunge che l\'ipertensione è spesso associata ad **acidosi metabolica**.' },
        { tipo: 'verifica', testo: 'Il PDF dice che l\'ipertensione è "spesso associata ad acidosi metabolica".', testi: 'Nei testi le due condizioni non sono legate in generale: possono comparire insieme soprattutto nell\'**insufficienza renale**.' },
        { tipo: 'sottotitolo', testo: '4. Produrre ormoni' },
        { tipo: 'lista', voci: [
          '**Eritropoietina**: stimola la produzione di **globuli rossi**, quindi il trasporto di ossigeno.',
          '**Calcitriolo**: la **forma attiva della vitamina D**, ormone che regola il metabolismo del **calcio** e delle **ossa**. È importante anche per le difese immunitarie. Serve esposizione al sole: si alternano protezione solare e finestre di esposizione, soprattutto in inverno o alle latitudini più a nord.'
        ]},
        { tipo: 'verifica', testo: 'Il PDF dice che la vitamina D attiva "viene prodotta con l\'esposizione al sole".', testi: 'Nei testi il sole fa produrre alla **pelle** la vitamina D; fegato e **rene** la attivano. Il rene produce la forma attiva finale, il **calcitriolo**.' },
        { tipo: 'ricorda', testo: 'Quattro funzioni: **scarti**, **pH** (bicarbonato), **liquidi e pressione** (renina), **ormoni** (eritropoietina e calcitriolo).' }
      ]
    },
    {
      titolo: 'Posizione del rene e surrene',
      blocchi: [
        { tipo: 'lista', voci: [
          '**Retroperitoneale**: sta dietro il peritoneo. Il peritoneo avvolge l\'apparato gastrointestinale e lascia il rene fuori.',
          '**Pari ma asimmetrico**: il **rene sinistro è un po\' più alto** del destro, perché a destra il **fegato** spinge tutto più in basso.'
        ]},
        { tipo: 'ricorda', testo: 'Attenzione all\'opposto del polmone: il fegato **abbassa il rene destro**, ma **alza il diaframma** e accorcia il polmone destro.' },
        { tipo: 'sottotitolo', testo: 'La ghiandola surrenale' },
        { tipo: 'p', testo: 'Poggia **sopra il rene**, con una **capsula propria**, distinta da quella renale. Ha due zone:' },
        { tipo: 'lista', voci: [
          '**Corticale**: produce **ormoni steroidei**. Soprattutto **glucocorticoidi** come il **cortisolo** (legato al cortisone, con effetti metabolici negativi se in eccesso cronico) e **androgeni**, che possono trasformarsi anche in testosterone, con differenze tra uomo e donna.',
          '**Midollare**: produce **adrenalina** e **noradrenalina**, sotto il controllo del **sistema nervoso simpatico**.'
        ]}
      ]
    },
    {
      titolo: 'Ilo e involucri del rene',
      blocchi: [
        { tipo: 'p', testo: 'Il rene ha una **faccia anteriore** e una **posteriore**, un **margine laterale convesso** e un **margine mediale concavo**. Sul margine mediale c\'è l\'**ilo renale**: entrano ed escono **arteria renale**, **vena renale** e **uretere**.' },
        { tipo: 'p', testo: 'È protetto da **tre strati**, dall\'interno all\'esterno:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Capsula fibrosa**: aderisce al parenchima e **si interrompe all\'ilo**.',
          '**Grasso perirenale**: tessuto adiposo viscerale protettivo, che **entra anche nell\'ilo**. È importante perché il rene è **esposto posteriormente**, dove lo proteggono solo muscoli (**psoas** e **quadrato dei lombi**) e coste.',
          '**Fascia renale**: in continuità con la **fascia trasversa** dell\'addome e con i rivestimenti di psoas e quadrato dei lombi.'
        ]},
        { tipo: 'p', testo: 'La **continuità delle fasce** spiega perché alcune malattie o **metastasi** tumorali possono diffondersi tra strutture vicine.' }
      ]
    },
    {
      titolo: 'Struttura interna e vie urinarie',
      blocchi: [
        { tipo: 'p', testo: 'In sezione si distinguono due zone:' },
        { tipo: 'lista', voci: [
          '**Corticale**: esterna. Si insinua tra le piramidi formando le **colonne renali**.',
          '**Midollare**: interna, con le **piramidi renali**. L\'apice di ogni piramide è la **papilla renale**.'
        ]},
        { tipo: 'p', testo: 'Il **lobo renale** è formato da mezza colonna corticale, una piramide e mezza colonna adiacente.' },
        { tipo: 'sottotitolo', testo: 'Il percorso dell\'urina' },
        { tipo: 'p', testo: 'L\'urina esce dall\'apice delle piramidi e scorre in:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Calici minori**: accolgono le papille.',
          '**Calici maggiori**: raccolgono più calici minori.',
          '**Pelvi renale**.',
          '**Uretere**.',
          '**Vescica**, da cui l\'urina viene espulsa.'
        ]},
        { tipo: 'ricorda', testo: 'Papilla → calici **minori** → calici **maggiori** → **pelvi** → **uretere** → **vescica**.' }
      ]
    },
    {
      titolo: 'La vascolarizzazione',
      blocchi: [
        { tipo: 'p', testo: 'L\'**arteria renale** entra nell\'ilo e si ramifica in sequenza:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Arterie segmentali**.',
          '**Arterie interlobari**: secondo il PDF "tra i lobuli" (vedi il box sotto).',
          '**Arterie arcuate**: decorrono **ad arco**.',
          '**Arterie interlobulari**: nella corticale.',
          '**Arteriola afferente**: entra nel corpuscolo renale al **polo vascolare** e forma il **glomerulo**.',
          '**Arteriola efferente**: esce dal glomerulo, **più sottile**.',
          '**Capillari peritubulari** e **vasa retta**: avvolgono i tubuli e riassorbono acqua e soluti utili.',
          '**Venule** e infine **vena renale**, che va alla vena cava inferiore.'
        ]},
        { tipo: 'verifica', testo: 'Il PDF dice che le arterie interlobari passano "**tra i lobuli**".', testi: '**Interlobari** = tra i **lobi** (tra le piramidi, nelle colonne). **Interlobulari** = tra i **lobuli**, nella corticale.' },
        { tipo: 'ricorda', testo: 'Renale → segmentali → **interlobari** → **arcuate** → **interlobulari** → afferente → glomerulo → efferente → peritubulari e vasa retta → venule → vena renale.' }
      ]
    },
    {
      titolo: 'Il corpuscolo renale e la barriera di filtrazione',
      blocchi: [
        { tipo: 'p', testo: 'Nel **corpuscolo renale** l\'arteriola afferente forma un gomitolo di capillari, il **glomerulo**, ed esce come arteriola **efferente**, più sottile. Il glomerulo è avvolto dalla **capsula di Bowman**:' },
        { tipo: 'lista', voci: [
          '**Epitelio parietale** esterno.',
          '**Spazio capsulare**, dove si raccoglie il filtrato.',
          '**Epitelio viscerale**, fatto di **podociti** con i loro **pedicelli**.'
        ]},
        { tipo: 'p', testo: 'Il sangue entra dal **polo vascolare**; il filtrato esce dal **polo urinario** (urinifero) verso il tubulo.' },
        { tipo: 'sottotitolo', testo: 'La barriera di filtrazione: tre livelli' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Endotelio fenestrato**: i pori lasciano passare il plasma ma bloccano le **cellule del sangue** (globuli rossi, globuli bianchi, piastrine).',
          '**Membrana basale**, condivisa con i podociti: blocca le **proteine plasmatiche più grandi**.',
          '**Diaframma tra i pedicelli** dei podociti: è un blocco basato sulla **carica elettrica**. Trattiene molecole cariche come l\'**albumina** e lascia passare ciò che è **neutro e piccolo**.'
        ]},
        { tipo: 'ricorda', testo: 'Endotelio → **cellule**. Membrana basale → **proteine grandi**. Diaframma dei pedicelli → **carica** (albumina).' }
      ]
    },
    {
      titolo: 'La preurina e l\'esame delle urine',
      blocchi: [
        { tipo: 'p', testo: 'Nello spazio capsulare si forma la **preurina**: plasma con **sali** e **scarti metabolici**. Il sangue che esce con l\'arteriola efferente è **più denso**, perché trattiene cellule e proteine.' },
        { tipo: 'lista', voci: [
          'Un **colore più scuro** indica urina più **concentrata**, per scarsa idratazione.',
          'La presenza di **proteine** (come l\'albumina) o di **leucociti** segnala che il glomerulo è stato **affaticato** o sollecitato troppo, per esempio per aver bevuto poco o per sforzi intensi.'
        ]}
      ]
    },
    {
      titolo: 'I tubuli e il riassorbimento',
      blocchi: [
        { tipo: 'p', testo: 'La preurina percorre il tubulo, che riassorbe ciò che serve:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Tubulo contorto prossimale**: riassorbe **acqua**, **ioni** e **sostanze organiche**.',
          '**Ansa di Henle** (tratto discendente e ascendente): riassorbe **acqua** e ioni **sodio** e **cloro**.',
          '**Tubulo contorto distale**: riassorbe **acqua**, **sodio** e **calcio**, sotto **controllo ormonale**.',
          '**Dotto collettore**: raccoglie l\'urina formata e la porta ai **calici minori**.'
        ]},
        { tipo: 'p', testo: 'L\'arteriola efferente forma i **capillari peritubulari** e i **vasa retta** intorno ai tubuli. Recuperano acqua e soluti utili (**sodio, potassio, cloro, calcio**), per non perderli quando l\'acqua è poca. Poi confluiscono in venule e nella vena renale.' },
        { tipo: 'sottotitolo', testo: 'L\'apparato iuxtaglomerulare' },
        { tipo: 'p', testo: 'Il **tubulo contorto distale** torna a passare **tra arteriola afferente ed efferente**. Qui forma l\'**apparato iuxtaglomerulare**, con cellule del tubulo e **cellule del mesangio**. Registra **pressione** e **pH** del sangue e rilascia **renina** (e, secondo il PDF, eritropoietina) quando serve compensare.' },
        { tipo: 'verifica', testo: 'Il PDF attribuisce all\'apparato iuxtaglomerulare anche il rilascio di **eritropoietina**.', testi: 'Nei testi l\'eritropoietina è prodotta dalle **cellule interstiziali peritubulari** (fibroblasti della corticale). L\'apparato iuxtaglomerulare produce la **renina**.' },
        { tipo: 'ricorda', testo: 'Prossimale: acqua, ioni, **sostanze organiche**. Henle: acqua, **Na⁺, Cl⁻**. Distale: acqua, Na⁺, **Ca²⁺** sotto **ormoni**.' }
      ]
    },
    {
      titolo: 'Prospettive per l\'ingegneria biomedica',
      blocchi: [
        { tipo: 'lista', voci: [
          'La lezione richiama la **dialisi** e il **trapianto di rene**.',
          '**Organoidi renali**: oggi è ancora difficile realizzarne di trapiantabili, rispetto ad altri modelli (come gli organoidi cerebrali) o a soluzioni artificiali e stampate in 3D.',
          '**Sensori non invasivi**: per monitorare i parametri e prevenire o limitare le crisi renali.'
        ]}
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
  function freccia1(x1, y1, x2, y2) {
    var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) || 1;
    var ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
    return 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 +
      ' M' + f1(x2 - 11 * ux + 7 * nx) + ' ' + f1(y2 - 11 * uy + 7 * ny) + ' L' + x2 + ' ' + y2 + ' L' + f1(x2 - 11 * ux - 7 * nx) + ' ' + f1(y2 - 11 * uy - 7 * ny) + ' ';
  }
  /* Forma di fagiolo (rene) scalata: base centrata in (245, 320). */
  var FAGIOLO = 'M250 110 C380 110 420 200 410 260 C405 290 370 300 370 320 C370 340 405 350 410 380 C420 440 380 530 250 530 C120 530 80 430 80 320 C80 210 120 110 250 110 Z';
  var FAGIOLO_APERTO = 'M372 298 C380 285 405 285 410 260 C420 200 380 110 250 110 C120 110 80 210 80 320 C80 430 120 530 250 530 C380 530 420 440 410 380 C405 355 380 355 372 342';
  function scala(d, s, cx, cy) {
    return d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, function (_, x, y) {
      return f1(cx + (x - 245) * s) + ' ' + f1(cy + (y - 320) * s);
    });
  }

  /* ---------- 1. Rene in sezione frontale con il surrene ---------- */
  var C = [310, 320];
  function p(r, a) { var t = a * Math.PI / 180; return [f1(C[0] + r * Math.cos(t)), f1(C[1] + r * Math.sin(t))]; }
  function pt(q) { return q[0] + ' ' + q[1]; }
  var ANGOLI = [-75, -110, -145, -180, -215, -250, -285];
  var piramidi = ANGOLI.map(function (a) { return '<path d="M' + pt(p(160, a - 12)) + ' L' + pt(p(160, a + 12)) + ' L' + pt(p(72, a)) + ' Z"/>'; }).join('');
  var colonne = '';
  for (var i = 0; i < ANGOLI.length - 1; i++) {
    var a0 = ANGOLI[i], a1 = ANGOLI[i + 1];
    colonne += '<path d="M' + pt(p(166, a0 - 12)) + ' L' + pt(p(166, a1 + 12)) + ' L' + pt(p(82, (a0 + a1) / 2)) + ' Z"/>';
  }
  var calici = ANGOLI.map(function (a) { return 'M' + pt(p(78, a - 13)) + ' Q' + pt(p(52, a)) + ' ' + pt(p(78, a + 13)); }).join(' ');
  var RENE = svg('-100 0 700 600', 'Rene in sezione frontale con la ghiandola surrenale',
    '<path data-part="corticale" class="colore-2" d="' + FAGIOLO + '"/>' +
    '<ellipse class="deco" cx="338" cy="320" rx="70" ry="80"/>' +
    '<g data-part="colonne-renali" class="colore-2 tratteggiato">' + colonne + '</g>' +
    '<g data-part="piramidi" class="colore-4">' + piramidi + '</g>' +
    '<path data-part="calici-minori" class="tratto colore-3 w8" d="' + calici + '"/>' +
    '<path data-part="calici-maggiori" class="tratto colore-3 w14" d="M' + pt(p(55, -110)) + ' Q320 262 345 305 M' + pt(p(55, -180)) + ' L345 320 M' + pt(p(55, -250)) + ' Q320 378 345 335"/>' +
    '<path data-part="pelvi-renale" class="colore-3" d="M338 290 C370 292 392 305 402 314 L402 330 C392 338 370 350 338 352 C330 335 330 305 338 290 Z"/>' +
    '<path data-part="arteria-renale" class="tratto arterioso w12" d="M398 300 C470 296 520 290 600 288"/>' +
    '<path data-part="vena-renale" class="tratto venoso w14" d="M398 342 C470 348 520 354 600 356"/>' +
    '<path data-part="uretere" class="tratto colore-3 w14" d="M402 322 C440 330 462 380 470 600"/>' +
    '<path data-part="capsula-fibrosa" class="tratto marcato w5" d="' + FAGIOLO_APERTO + '"/>' +
    '<path data-part="corticale-surrene" class="tono-3" d="M150 104 C170 42 260 22 330 62 C350 77 345 97 330 104 C290 87 200 87 150 104 Z"/>' +
    '<ellipse data-part="midollare-surrene" class="scuro" cx="248" cy="72" rx="46" ry="12"/>' +
    etichette(
      et(70, 52, 'Corticale|del surrene', { per: 'corticale-surrene', ancora: 'end' }) + guida('74,62 165,86') +
      et(362, 28, 'Midollare|del surrene', { per: 'midollare-surrene' }) + guida('358,38 290,66') +
      et(70, 196, 'Corticale', { per: 'corticale', ancora: 'end' }) + guida('74,192 114,196') +
      et(70, 296, 'Piramide|renale', { per: 'piramidi', ancora: 'end' }) + guida('74,302 178,316') +
      et(70, 396, 'Colonna|renale', { per: 'colonne-renali', ancora: 'end' }) + guida('74,402 196,356') +
      et(70, 486, 'Capsula|fibrosa', { per: 'capsula-fibrosa', ancora: 'end' }) + guida('74,484 98,468') +
      et(430, 124, 'Calici|minori', { per: 'calici-minori' }) + guida('426,132 328,254') +
      et(430, 186, 'Calici|maggiori', { per: 'calici-maggiori' }) + guida('426,194 318,272') +
      et(480, 254, 'Arteria|renale', { per: 'arteria-renale' }) +
      et(480, 392, 'Vena|renale', { per: 'vena-renale' }) +
      et(480, 460, 'Pelvi|renale', { per: 'pelvi-renale' }) + guida('476,456 396,330') +
      et(482, 548, 'Uretere', { per: 'uretere' })
    )
  );

  /* ---------- 2. Albero vascolare del rene ---------- */
  var P_VASI = {
    'w-renale': 'M300 555 L300 520',
    'w-segm': 'M300 520 C230 520 140 515 125 470',
    'w-interlob': 'M125 470 L125 196',
    'w-arcuata': 'M125 196 C200 182 300 180 460 190',
    'w-interlobul': 'M300 181 L300 125',
    'w-afferente': 'M300 125 C300 112 292 104 282 100',
    'w-glom': 'M282 100 C276 80 254 82 252 96 C250 108 260 112 252 104',
    'w-efferente': 'M252 104 C244 110 238 118 232 126',
    'w-peritub': 'M232 126 C220 140 205 120 192 140 C180 160 210 165 200 180',
    'w-vasa': 'M200 180 L200 380 C200 400 222 400 222 380 L222 218',
    'w-vene': 'M222 218 C300 220 400 222 475 222 L475 470',
    'w-vena': 'M475 470 C460 510 380 520 320 520 L320 555'
  };
  var VASI = svg('-60 0 740 570', 'Albero vascolare del rene dall\'arteria renale alla vena renale',
    '<rect class="deco" style="fill:var(--c2-chiaro)" x="100" y="60" width="400" height="410"/>' +
    '<polygon class="deco" style="fill:var(--c4-chiaro)" points="150,205 450,205 300,470"/>' +
    '<text class="deco-testo" x="420" y="110">Corticale</text>' +
    '<text class="deco-testo" x="330" y="330" text-anchor="middle">Midollare (piramide)</text>' +
    '<circle class="deco-linea" cx="266" cy="96" r="24"/>' +
    '<path data-part="arteria-renale" class="tratto arterioso w14" d="' + P_VASI['w-renale'] + '"/>' +
    '<path data-part="arterie-segmentali" class="tratto arterioso w10" d="' + P_VASI['w-segm'] + '"/>' +
    '<path data-part="arterie-interlobari" class="tratto arterioso w8" d="' + P_VASI['w-interlob'] + '"/>' +
    '<path data-part="arterie-arcuate" class="tratto arterioso w8" d="' + P_VASI['w-arcuata'] + '"/>' +
    '<path data-part="arterie-interlobulari" class="tratto arterioso w6" d="' + P_VASI['w-interlobul'] + ' M200 183 L200 130 M400 184 L400 130"/>' +
    '<path data-part="arteriola-afferente" class="tratto arterioso w4" d="' + P_VASI['w-afferente'] + '"/>' +
    '<g data-part="glomerulo" class="tratto arterioso w3"><path d="M282 100 C276 80 254 82 252 96 C250 108 262 114 270 104 C278 94 262 86 258 98"/><rect class="hit" x="246" y="78" width="40" height="36"/></g>' +
    '<path data-part="arteriola-efferente" class="tratto arterioso w3" d="' + P_VASI['w-efferente'] + '"/>' +
    '<path data-part="capillari-peritubulari" class="tratto colore-4 w4" d="' + P_VASI['w-peritub'] + '"/>' +
    '<path data-part="vasa-recta" class="tratto colore-4 w4" d="' + P_VASI['w-vasa'] + '"/>' +
    '<path data-part="venule-vene" class="tratto venoso w8" d="' + P_VASI['w-vene'] + '"/>' +
    '<path data-part="vena-renale" class="tratto venoso w14" d="' + P_VASI['w-vena'] + '"/>' +
    percorsi(P_VASI) +
    etichette(
      et(290, 548, 'Arteria renale', { per: 'arteria-renale', ancora: 'end' }) +
      et(332, 548, 'Vena renale', { per: 'vena-renale' }) +
      et(100, 500, 'Arterie|segmentali', { per: 'arterie-segmentali', ancora: 'end' }) +
      et(112, 320, 'Arterie|interlobari', { per: 'arterie-interlobari', ancora: 'end' }) +
      et(112, 214, 'Arterie|arcuate', { per: 'arterie-arcuate', ancora: 'end' }) +
      et(112, 92, 'Arteriola|efferente', { per: 'arteriola-efferente', ancora: 'end' }) + guida('116,100 236,120') +
      et(112, 156, 'Capillari|peritubulari', { per: 'capillari-peritubulari', ancora: 'end' }) + guida('116,160 194,148') +
      et(330, 28, 'Arteriola|afferente', { per: 'arteriola-afferente' }) + guida('326,50 290,102') +
      et(505, 70, 'Glomerulo', { per: 'glomerulo' }) + guida('501,66 284,90') +
      et(505, 140, 'Arterie|interlobulari', { per: 'arterie-interlobulari' }) + guida('501,146 404,150') +
      et(505, 300, 'Vasa recta', { per: 'vasa-recta' }) + guida('501,296 226,300') +
      et(505, 400, 'Venule|e vene', { per: 'venule-vene' }) + guida('501,396 479,396')
    )
  );

  /* ---------- 3. Nefrone e preurina ---------- */
  var P_NEF = {
    'n-glom': 'M128 112 C135 100 150 105 152 118 C154 130 165 135 178 140',
    'n-prox': 'M178 140 C205 175 235 120 255 150 C275 180 240 200 262 215',
    'n-henle': 'M262 215 L262 470 C262 505 302 505 302 470 L302 230',
    'n-dist': 'M302 230 C335 200 320 160 280 150 C240 140 215 105 175 76 C215 60 320 45 420 55 C445 58 455 62 470 66',
    'n-coll': 'M470 66 L470 530'
  };
  var NEFRONE = svg('-80 -12 760 572', 'Nefrone con il percorso della preurina e il riassorbimento',
    '<path class="deco-tratteggio" d="M-80 225 L680 225"/>' +
    '<text class="deco-testo" x="670" y="216" text-anchor="end">Corticale</text>' +
    '<text class="deco-testo" x="670" y="250" text-anchor="end">Midollare</text>' +
    '<path class="deco-linea" d="M440 540 Q470 556 500 540"/>' +
    '<text class="deco-testo" x="508" y="548">verso i calici minori</text>' +
    '<path data-part="arteriola-afferente" class="tratto arterioso w8" d="M70 20 C95 45 112 66 124 86"/>' +
    '<path data-part="arteriola-efferente" class="tratto arterioso w5" d="M156 86 C170 60 195 38 225 22"/>' +
    '<circle data-part="capsula-bowman" class="tratto marcato w6" cx="140" cy="120" r="42"/>' +
    '<g data-part="glomerulo" class="arterioso">' + puntini([[130, 110], [150, 112], [138, 130], [124, 126], [152, 128]], 10) + '</g>' +
    '<path data-part="tubulo-prossimale" class="tratto colore-1 w12" d="' + P_NEF['n-prox'] + '"/>' +
    '<path data-part="ansa-henle" class="tratto colore-1 w12" d="' + P_NEF['n-henle'] + '"/>' +
    '<path data-part="tubulo-distale" class="tratto colore-2 w12" d="' + P_NEF['n-dist'] + '"/>' +
    '<path data-part="dotto-collettore" class="tratto colore-3 w14" d="' + P_NEF['n-coll'] + '"/>' +
    '<ellipse data-part="apparato-iuxtaglomerulare" class="colore-4" cx="168" cy="74" rx="13" ry="9"/>' +
    '<path data-part="riassorbimento-prossimale" class="tratto colore-3 w4" d="' + freccia1(210, 182, 176, 238) + '"/>' +
    '<path data-part="riassorbimento-henle" class="tratto colore-3 w4" d="' + freccia1(256, 340, 212, 340) + freccia1(256, 412, 212, 412) + '"/>' +
    '<path data-part="riassorbimento-distale" class="tratto colore-3 w4" d="' + freccia1(316, 224, 336, 262) + '"/>' +
    percorsi(P_NEF) +
    etichette(
      et(62, 30, 'Arteriola|afferente', { per: 'arteriola-afferente', ancora: 'end' }) + guida('66,40 96,52') +
      et(235, 18, 'Arteriola efferente', { per: 'arteriola-efferente' }) +
      et(62, 120, 'Glomerulo', { per: 'glomerulo', ancora: 'end' }) + guida('66,116 116,118') +
      et(62, 172, 'Capsula di|Bowman', { per: 'capsula-bowman', ancora: 'end' }) + guida('66,178 104,148') +
      et(62, 228, 'Tubulo|prossimale', { per: 'tubulo-prossimale', ancora: 'end' }) + guida('66,222 198,166') +
      et(192, 284, 'acqua, ioni|e sostanze|organiche', { per: 'riassorbimento-prossimale', ancora: 'end' }) +
      et(205, 372, 'acqua,|Na⁺ e Cl⁻', { per: 'riassorbimento-henle', ancora: 'end' }) +
      et(240, 470, 'Ansa di|Henle', { per: 'ansa-henle', ancora: 'end' }) +
      et(322, 292, 'acqua, Na⁺|e Ca²⁺|(ormoni)', { per: 'riassorbimento-distale' }) +
      et(482, 82, 'Apparato|iuxta-|glomerulare', { per: 'apparato-iuxtaglomerulare' }) + guida('478,90 182,74') +
      et(482, 182, 'Tubulo|distale', { per: 'tubulo-distale' }) + guida('478,188 328,196') +
      et(482, 430, 'Dotto|collettore', { per: 'dotto-collettore' })
    )
  );

  /* ---------- 4. Barriera di filtrazione ---------- */
  function segmenti(da, a, tagli, larghezze, y, h) {
    var out = '', x = da;
    tagli.forEach(function (c, k) {
      var w = larghezze[k];
      out += '<rect x="' + x + '" y="' + y + '" width="' + (c - w / 2 - x) + '" height="' + h + '" rx="6"/>';
      x = c + w / 2;
    });
    return out + '<rect x="' + x + '" y="' + y + '" width="' + (a - x) + '" height="' + h + '" rx="6"/>';
  }
  var FESSURE = [120, 220, 270, 330, 380, 430];
  var BARRIERA = svg('0 0 680 540', 'Barriera di filtrazione del glomerulo: tre livelli',
    '<rect data-part="lume-capillare" class="arterioso" x="20" y="10" width="440" height="135" rx="10"/>' +
    '<text class="deco-testo" x="240" y="30" text-anchor="middle">Sangue nel capillare del glomerulo</text>' +
    '<g data-part="endotelio-fenestrato" class="colore-1">' + segmenti(20, 460, [70, 170, 270, 380], [14, 26, 26, 26], 150, 25) + '</g>' +
    '<rect data-part="membrana-basale" class="colore-2" x="20" y="215" width="440" height="25" rx="6"/>' +
    '<g data-part="pedicelli-podociti" class="colore-3">' + segmenti(20, 460, FESSURE, FESSURE.map(function () { return 12; }), 280, 35) + '</g>' +
    '<g data-part="diaframma-filtrazione" class="tratto colore-4 w4">' + FESSURE.map(function (x) {
      return '<path d="M' + (x - 6) + ' 298 L' + (x + 6) + ' 298"/><rect class="hit" x="' + (x - 9) + '" y="278" width="18" height="40"/>';
    }).join('') + '</g>' +
    '<rect data-part="spazio-capsulare" class="tono-2" x="20" y="330" width="440" height="195" rx="10"/>' +
    '<circle style="fill:var(--arterioso)" cx="44" cy="400" r="11"/><text class="deco-testo" x="64" y="406">Globuli rossi (cellule)</text>' +
    '<circle style="fill:var(--c4)" cx="44" cy="430" r="9"/><text class="deco-testo" x="64" y="436">Proteine grandi</text>' +
    '<circle style="fill:var(--c2)" cx="44" cy="460" r="7"/><text class="deco-testo" x="64" y="466">Albumina (carica)</text>' +
    '<circle style="fill:var(--venoso)" cx="44" cy="490" r="5"/><text class="deco-testo" x="64" y="496">Acqua, sali, molecole piccole</text>' +
    percorsi({
      'b-rbc': 'M70 44 L70 134', 'b-prot': 'M170 44 L170 201',
      'b-alb': 'M270 44 L270 268', 'b-acqua': 'M380 44 L380 380'
    }) +
    etichette(
      et(480, 60, 'Lume del|capillare', { per: 'lume-capillare' }) +
      et(480, 160, 'Endotelio|fenestrato', { per: 'endotelio-fenestrato' }) +
      et(480, 224, 'Membrana|basale', { per: 'membrana-basale' }) +
      et(480, 290, 'Pedicelli|(podociti)', { per: 'pedicelli-podociti' }) +
      et(480, 356, 'Diaframma di|filtrazione', { per: 'diaframma-filtrazione' }) + guida('476,350 392,300') +
      et(480, 440, 'Spazio|capsulare', { per: 'spazio-capsulare' })
    )
  );

  /* ---------- 5. Involucri del rene ---------- */
  var INVOLUCRI = svg('0 0 640 520', 'Involucri del rene dall\'interno all\'esterno',
    '<ellipse class="deco-evidenza" cx="200" cy="482" rx="120" ry="26"/>' +
    '<text class="deco-testo" x="200" y="488" text-anchor="middle">psoas e quadrato (dietro)</text>' +
    '<path data-part="fascia-renale" class="tratto colore-4 w6" d="' + scala(FAGIOLO, 0.92, 270, 255) + '"/>' +
    '<path data-part="grasso-perirenale" class="colore-2" d="' + scala(FAGIOLO, 0.86, 270, 255) + '"/>' +
    '<path class="deco-linea" style="stroke:var(--arterioso);stroke-width:8" d="M352 246 L620 236"/>' +
    '<path class="deco-linea" style="stroke:var(--venoso);stroke-width:9" d="M352 262 L620 266"/>' +
    '<path class="deco-linea" style="stroke:var(--c3);stroke-width:8" d="M352 276 C420 290 470 300 620 300"/>' +
    '<text class="deco-testo" x="620" y="222" text-anchor="end">arteria, vena, uretere</text>' +
    '<path data-part="parenchima-renale" class="tono-3" d="' + scala(FAGIOLO, 0.62, 270, 255) + '"/>' +
    '<path data-part="capsula-fibrosa" class="tratto marcato w5" d="' + scala(FAGIOLO_APERTO, 0.64, 270, 255) + '"/>' +
    '<ellipse data-part="ilo-renale" class="tratto colore-3 tratteggiato w4" cx="352" cy="258" rx="18" ry="34"/>' +
    etichette(
      et(450, 86, 'Fascia|renale', { per: 'fascia-renale' }) + guida('446,94 392,118') +
      et(450, 156, 'Grasso|perirenale', { per: 'grasso-perirenale' }) + guida('446,164 396,190') +
      et(450, 336, 'Ilo|renale', { per: 'ilo-renale' }) + guida('446,332 366,284') +
      et(450, 406, 'Capsula|fibrosa', { per: 'capsula-fibrosa' }) + guida('446,402 370,336') +
      et(250, 262, 'Parenchima|renale', { per: 'parenchima-renale', ancora: 'middle' })
    )
  );

  var SCHEMI = [
    {
      id: 'rene',
      titolo: 'Il rene in sezione frontale',
      descrizione: 'Rene destro visto da davanti, con il surrene sopra. L\'ilo è sul margine mediale (a destra nello schema).',
      svg: RENE,
      parti: {
        'corticale': { nome: 'Corticale', descrizione: 'Zona **esterna** del rene. Si insinua tra le piramidi formando le **colonne renali**.' },
        'piramidi': { nome: 'Piramidi renali (midollare)', descrizione: 'Formano la **midollare**. L\'apice di ogni piramide è la **papilla**, da cui esce l\'urina.' },
        'colonne-renali': { nome: 'Colonne renali', descrizione: 'Prolungamenti della **corticale** tra una piramide e l\'altra.' },
        'calici-minori': { nome: 'Calici minori', descrizione: 'Accolgono le **papille** e raccolgono l\'urina che esce dalle piramidi.' },
        'calici-maggiori': { nome: 'Calici maggiori', descrizione: 'Raccolgono più **calici minori** e portano l\'urina alla pelvi.' },
        'pelvi-renale': { nome: 'Pelvi renale', descrizione: 'Raccoglie l\'urina dai calici maggiori e prosegue nell\'**uretere**.' },
        'uretere': { nome: 'Uretere', descrizione: 'Esce dall\'ilo e porta l\'urina alla **vescica**.' },
        'arteria-renale': { nome: 'Arteria renale', descrizione: 'Ramo dell\'**aorta addominale**: porta sangue ossigenato al rene attraverso l\'ilo.' },
        'vena-renale': { nome: 'Vena renale', descrizione: 'Riporta il sangue depurato alla **vena cava inferiore**.' },
        'capsula-fibrosa': { nome: 'Capsula fibrosa', descrizione: 'Aderisce al parenchima e **si interrompe all\'ilo**.' },
        'corticale-surrene': { nome: 'Corticale del surrene', descrizione: 'Ormoni **steroidei**: glucocorticoidi (cortisolo) e androgeni.' },
        'midollare-surrene': { nome: 'Midollare del surrene', descrizione: '**Adrenalina** e **noradrenalina**, sotto controllo del **simpatico**.' }
      }
    },
    {
      id: 'vasi',
      titolo: 'L\'albero vascolare del rene',
      descrizione: 'Un lobo renale schematico: corticale in alto, piramide in basso. Premi **Play** per seguire il sangue.',
      svg: VASI,
      parti: {
        'arteria-renale': { nome: 'Arteria renale', descrizione: 'Ramo dell\'aorta addominale; entra nell\'ilo.' },
        'arterie-segmentali': { nome: 'Arterie segmentali', descrizione: 'Primo ramo dell\'arteria renale.' },
        'arterie-interlobari': { nome: 'Arterie interlobari', descrizione: 'Il PDF le dice "tra i lobuli"; nei testi **interlobari = tra i lobi** (nelle colonne, tra le piramidi).' },
        'arterie-arcuate': { nome: 'Arterie arcuate', descrizione: 'Decorrono **ad arco**.' },
        'arterie-interlobulari': { nome: 'Arterie interlobulari', descrizione: 'Salgono nella **corticale**; da qui partono le arteriole afferenti.' },
        'arteriola-afferente': { nome: 'Arteriola afferente', descrizione: 'Entra nel corpuscolo al **polo vascolare** e forma il glomerulo.' },
        'glomerulo': { nome: 'Glomerulo', descrizione: 'Gomitolo di capillari dove avviene la **filtrazione**: si forma la preurina.' },
        'arteriola-efferente': { nome: 'Arteriola efferente', descrizione: 'Esce dal glomerulo, **più sottile**; il sangue è più denso.' },
        'capillari-peritubulari': { nome: 'Capillari peritubulari', descrizione: 'Avvolgono i tubuli e **riassorbono** acqua e soluti utili.' },
        'vasa-recta': { nome: 'Vasa retta', descrizione: 'Con i capillari peritubulari si formano dall\'arteriola efferente intorno ai tubuli e riassorbono acqua e soluti.' },
        'venule-vene': { nome: 'Venule e vene', descrizione: 'Raccolgono il sangue depurato e lo portano verso la vena renale.' },
        'vena-renale': { nome: 'Vena renale', descrizione: 'Porta il sangue depurato alla **vena cava inferiore**.' }
      },
      animazioni: [
        {
          id: 'sangue-rene',
          titolo: 'Dall\'arteria renale alla vena renale',
          passi: [
            { evidenzia: ['arteria-renale'], percorso: 'w-renale', colore: 'arterioso', didascalia: 'Il sangue arriva con l\'**arteria renale**, ramo dell\'aorta addominale, ed entra nell\'ilo.' },
            { evidenzia: ['arterie-segmentali'], percorso: 'w-segm', colore: 'arterioso', didascalia: 'Si divide nelle **arterie segmentali**.' },
            { evidenzia: ['arterie-interlobari'], percorso: 'w-interlob', colore: 'arterioso', didascalia: 'Poi nelle **arterie interlobari** (tra i lobi, nelle colonne: il PDF dice "tra i lobuli").' },
            { evidenzia: ['arterie-arcuate'], percorso: 'w-arcuata', colore: 'arterioso', didascalia: 'Le **arterie arcuate** decorrono ad arco.' },
            { evidenzia: ['arterie-interlobulari'], percorso: 'w-interlobul', colore: 'arterioso', didascalia: 'Le **arterie interlobulari** salgono nella **corticale**.' },
            { evidenzia: ['arteriola-afferente'], percorso: 'w-afferente', colore: 'arterioso', didascalia: 'L\'**arteriola afferente** entra nel corpuscolo al **polo vascolare**.' },
            { evidenzia: ['glomerulo'], percorso: 'w-glom', colore: 'arterioso', durata: 2200, didascalia: 'Nel **glomerulo** il plasma filtra nella capsula di Bowman: si forma la **preurina**.' },
            { evidenzia: ['arteriola-efferente'], percorso: 'w-efferente', colore: 'arterioso', didascalia: 'Esce l\'**arteriola efferente**, più sottile: il sangue è più denso (ha perso acqua, sali e scarti).' },
            { evidenzia: ['capillari-peritubulari'], percorso: 'w-peritub', colore: 'arterioso', didascalia: 'L\'efferente forma i **capillari peritubulari**, che recuperano acqua e soluti utili dai tubuli.' },
            { evidenzia: ['vasa-recta'], percorso: 'w-vasa', colore: 'venoso', didascalia: 'Anche i **vasa retta** avvolgono i tubuli e riassorbono acqua e ioni (Na⁺, K⁺, Cl⁻, Ca²⁺).' },
            { evidenzia: ['venule-vene'], percorso: 'w-vene', colore: 'venoso', didascalia: 'Il sangue confluisce in **venule** e **vene** sempre più grandi.' },
            { evidenzia: ['vena-renale'], percorso: 'w-vena', colore: 'venoso', didascalia: 'La **vena renale** porta il sangue depurato alla **vena cava inferiore**.' }
          ]
        }
      ]
    },
    {
      id: 'nefrone',
      titolo: 'Il nefrone e la preurina',
      descrizione: 'Premi **Play** per seguire la preurina. Le frecce verdi indicano che cosa viene **riassorbito** in ogni tratto.',
      svg: NEFRONE,
      parti: {
        'arteriola-afferente': { nome: 'Arteriola afferente', descrizione: 'Porta il sangue al glomerulo (polo vascolare).' },
        'arteriola-efferente': { nome: 'Arteriola efferente', descrizione: 'Esce dal glomerulo, più sottile.' },
        'glomerulo': { nome: 'Glomerulo', descrizione: 'Gomitolo di capillari: qui il plasma filtra e forma la **preurina**.' },
        'capsula-bowman': { nome: 'Capsula di Bowman', descrizione: 'Epitelio parietale, **spazio capsulare** (preurina) e podociti. La preurina esce dal **polo urinario**.' },
        'tubulo-prossimale': { nome: 'Tubulo contorto prossimale', descrizione: 'Riassorbe **acqua, ioni e sostanze organiche**.' },
        'ansa-henle': { nome: 'Ansa di Henle', descrizione: 'Tratto discendente e ascendente: riassorbe **acqua, Na⁺ e Cl⁻**.' },
        'tubulo-distale': { nome: 'Tubulo contorto distale', descrizione: 'Riassorbe **acqua, Na⁺ e Ca²⁺** sotto **controllo ormonale**. Ripassa tra afferente ed efferente.' },
        'dotto-collettore': { nome: 'Dotto collettore', descrizione: 'Raccoglie l\'urina formata e la porta ai **calici minori**.' },
        'apparato-iuxtaglomerulare': { nome: 'Apparato iuxtaglomerulare', descrizione: 'Dove il tubulo distale tocca le arteriole: registra **pressione e pH** e rilascia **renina** (il PDF: anche eritropoietina).' },
        'riassorbimento-prossimale': { nome: 'Riassorbimento nel tubulo prossimale', descrizione: '**Acqua, ioni e sostanze organiche** tornano al sangue.' },
        'riassorbimento-henle': { nome: 'Riassorbimento nell\'ansa di Henle', descrizione: '**Acqua** e ioni **sodio** e **cloro**.' },
        'riassorbimento-distale': { nome: 'Riassorbimento nel tubulo distale', descrizione: '**Acqua, sodio e calcio**, sotto **controllo ormonale**.' }
      },
      animazioni: [
        {
          id: 'preurina',
          titolo: 'Il viaggio della preurina',
          passi: [
            { evidenzia: ['glomerulo', 'capsula-bowman'], percorso: 'n-glom', colore: 'preurina', didascalia: 'Nel **glomerulo** il plasma filtra nello **spazio capsulare** della capsula di Bowman: si forma la **preurina** (plasma con sali e scarti).' },
            { evidenzia: ['tubulo-prossimale', 'riassorbimento-prossimale'], percorso: 'n-prox', colore: 'preurina', didascalia: '**Tubulo contorto prossimale**: si riassorbono **acqua, ioni e sostanze organiche**.' },
            { evidenzia: ['ansa-henle', 'riassorbimento-henle'], percorso: 'n-henle', colore: 'preurina', durata: 2200, didascalia: '**Ansa di Henle** (discendente e ascendente): si riassorbono **acqua, sodio e cloro**.' },
            { evidenzia: ['tubulo-distale', 'riassorbimento-distale'], percorso: 'n-dist', colore: 'preurina', durata: 2000, didascalia: '**Tubulo contorto distale**: si riassorbono **acqua, sodio e calcio** sotto **controllo ormonale**.' },
            { evidenzia: ['apparato-iuxtaglomerulare', 'arteriola-afferente', 'arteriola-efferente'], didascalia: 'Il tubulo distale ripassa **tra afferente ed efferente**: è l\'**apparato iuxtaglomerulare**, che sente pressione e pH e rilascia **renina**.' },
            { evidenzia: ['dotto-collettore'], percorso: 'n-coll', colore: 'preurina', didascalia: 'Il **dotto collettore** raccoglie l\'**urina** formata e la porta ai **calici minori**.' }
          ]
        }
      ]
    },
    {
      id: 'barriera',
      titolo: 'La barriera di filtrazione',
      descrizione: 'Tre filtri in serie, dal sangue (in alto) allo spazio capsulare (in basso). Premi **Play**: chi passa e chi viene bloccato?',
      svg: BARRIERA,
      parti: {
        'lume-capillare': { nome: 'Lume del capillare glomerulare', descrizione: 'Sangue con cellule, proteine, acqua e sali.' },
        'endotelio-fenestrato': { nome: 'Endotelio fenestrato (1° livello)', descrizione: 'I pori lasciano passare il plasma ma **bloccano le cellule** (globuli rossi, globuli bianchi, piastrine).' },
        'membrana-basale': { nome: 'Membrana basale (2° livello)', descrizione: 'Condivisa con i podociti: **blocca le proteine plasmatiche più grandi**.' },
        'pedicelli-podociti': { nome: 'Pedicelli dei podociti', descrizione: 'Prolungamenti dei **podociti** (epitelio viscerale della capsula di Bowman).' },
        'diaframma-filtrazione': { nome: 'Diaframma tra i pedicelli (3° livello)', descrizione: 'Blocco basato sulla **carica elettrica**: trattiene l\'**albumina** e lascia passare ciò che è neutro e piccolo.' },
        'spazio-capsulare': { nome: 'Spazio capsulare', descrizione: 'Raccoglie il filtrato: la **preurina** (acqua, sali, scarti).' }
      },
      animazioni: [
        {
          id: 'filtrazione',
          titolo: 'Chi passa?',
          attenua: false,
          passi: [
            { evidenzia: ['endotelio-fenestrato'], percorso: 'b-rbc', colore: 'p-rbc', didascalia: '**Globuli rossi** (e globuli bianchi, piastrine): **bloccati** dall\'**endotelio fenestrato**.' },
            { evidenzia: ['membrana-basale'], percorso: 'b-prot', colore: 'p-prot', didascalia: 'Le **proteine grandi** passano le fenestre ma sono **bloccate** dalla **membrana basale**.' },
            { evidenzia: ['diaframma-filtrazione'], percorso: 'b-alb', colore: 'p-alb', didascalia: 'L\'**albumina**, **carica**, supera la membrana basale ma è **trattenuta** dal **diaframma tra i pedicelli**.' },
            { evidenzia: ['spazio-capsulare'], percorso: 'b-acqua', colore: 'p-acqua', durata: 1800, didascalia: '**Acqua, sali** e molecole piccole e neutre **passano tutti e tre i livelli**: è la **preurina**.' },
            { evidenzia: [], percorso: ['b-rbc', 'b-prot', 'b-alb', 'b-acqua'], colore: ['p-rbc', 'p-prot', 'p-alb', 'p-acqua'], durata: 1800, didascalia: 'Riassunto: cellule → endotelio; proteine grandi → membrana basale; albumina → diaframma; acqua e sali → spazio capsulare. Proteine o leucociti nelle urine = glomerulo **affaticato**.' }
          ]
        }
      ]
    },
    {
      id: 'involucri',
      titolo: 'Gli involucri del rene',
      descrizione: 'Dall\'interno all\'esterno: capsula fibrosa, grasso perirenale, fascia renale.',
      svg: INVOLUCRI,
      parti: {
        'parenchima-renale': { nome: 'Parenchima renale', descrizione: 'Il tessuto del rene: corticale e midollare.' },
        'capsula-fibrosa': { nome: 'Capsula fibrosa', descrizione: 'Strato **più interno**: aderisce al parenchima e **si interrompe all\'ilo**.' },
        'grasso-perirenale': { nome: 'Grasso perirenale', descrizione: 'Tessuto adiposo viscerale **protettivo**, che entra anche nell\'ilo. Importante perché dietro il rene è protetto solo da muscoli e coste.' },
        'fascia-renale': { nome: 'Fascia renale', descrizione: 'Strato **più esterno**: continua con la **fascia trasversa** e con i rivestimenti di psoas e quadrato dei lombi (vie di diffusione di malattie e metastasi).' },
        'ilo-renale': { nome: 'Ilo renale', descrizione: 'Sul margine mediale concavo: passano **arteria renale, vena renale e uretere**.' }
      }
    }
  ];

  /* ======================================================================
     FLASHCARD
     ====================================================================== */
  var FLASHCARD = [
    { fronte: 'Che tipo di organo è il rene e qual è la sua unità funzionale?', retro: 'Un organo **parenchimatoso**. L\'unità funzionale è il **nefrone**.' },
    { fronte: 'Quali sono le quattro funzioni del rene?', retro: 'Eliminare gli **scarti**; regolare il **pH**; regolare **liquidi e pressione**; produrre **ormoni** (eritropoietina, calcitriolo).' },
    { fronte: 'Quali cataboliti azotati elimina il rene?', retro: '**Acido urico**, **creatinina** e **solfati**.' },
    { fronte: 'Da dove arriva e dove va il sangue del rene?', retro: 'Arriva con l\'**arteria renale** (ramo dell\'aorta addominale) ed esce con la **vena renale** verso la **vena cava inferiore**.' },
    { fronte: 'Come regola il rene il pH del sangue?', retro: 'Riassorbendo e producendo lo **ione bicarbonato**. Se i reni non funzionano: **acidosi metabolica**.' },
    { fronte: 'Che pH del sangue riporta il PDF e qual è quello fisiologico?', retro: 'Il PDF: **7,4–7,8**. Valore fisiologico nei testi: **7,35–7,45**.' },
    { fronte: 'Con quale sostanza il rene regola la pressione arteriosa?', retro: 'Con la **renina**. Nell\'ipertensione si usano i **diuretici**.' },
    { fronte: 'Che cosa fa l\'eritropoietina?', retro: 'Stimola la produzione di **globuli rossi**, quindi il trasporto di ossigeno.' },
    { fronte: 'Che cos\'è il calcitriolo?', retro: 'La **forma attiva della vitamina D**: regola il metabolismo di **calcio e ossa**; utile anche alle difese immunitarie.' },
    { fronte: 'Perché il rene è un organo retroperitoneale?', retro: 'Sta **dietro il peritoneo**, che avvolge l\'apparato gastrointestinale lasciando fuori il rene.' },
    { fronte: 'Quale rene è più alto e perché?', retro: 'Il **sinistro**: a destra il **fegato** spinge il rene più in basso.' },
    { fronte: 'Che cosa produce la corticale del surrene?', retro: 'Ormoni **steroidei**: **glucocorticoidi** (cortisolo) e **androgeni**.' },
    { fronte: 'Che cosa produce la midollare del surrene?', retro: '**Adrenalina** e **noradrenalina**, sotto controllo del **simpatico**.' },
    { fronte: 'Il surrene condivide la capsula con il rene?', retro: '**No**: ha una **capsula propria**, distinta da quella renale.' },
    { fronte: 'Che cosa passa dall\'ilo renale e dove si trova?', retro: 'Sul **margine mediale concavo**: **arteria renale**, **vena renale** e **uretere**.' },
    { fronte: 'Quali sono gli involucri del rene dall\'interno all\'esterno?', retro: '**Capsula fibrosa** → **grasso perirenale** → **fascia renale**.' },
    { fronte: 'Dove si interrompe la capsula fibrosa?', retro: 'All\'**ilo**.' },
    { fronte: 'Perché il grasso perirenale è importante?', retro: 'Protegge il rene, **esposto posteriormente** e difeso solo da psoas, quadrato dei lombi e coste. Entra anche nell\'ilo.' },
    { fronte: 'Con che cosa è in continuità la fascia renale e che cosa comporta?', retro: 'Con la **fascia trasversa** e i rivestimenti di psoas e quadrato: malattie e **metastasi** possono diffondersi tra strutture vicine.' },
    { fronte: 'Che cosa sono le colonne renali?', retro: 'Prolungamenti della **corticale** che si insinuano **tra le piramidi**.' },
    { fronte: 'Che cos\'è il lobo renale?', retro: 'Mezza colonna corticale + una **piramide** + mezza colonna adiacente.' },
    { fronte: 'Qual è il percorso dell\'urina dopo la papilla?', retro: 'Calici **minori** → calici **maggiori** → **pelvi** → **uretere** → **vescica**.' },
    { fronte: 'Elenca in ordine le arterie del rene fino al glomerulo.', retro: 'Renale → **segmentali** → **interlobari** → **arcuate** → **interlobulari** → **afferente** → glomerulo.' },
    { fronte: 'Che differenza c\'è tra arterie interlobari e interlobulari?', retro: '**Interlobari** = tra i **lobi** (il PDF dice "tra i lobuli"). **Interlobulari** = tra i **lobuli**, nella corticale.' },
    { fronte: 'Che cosa forma l\'arteriola efferente dopo il glomerulo?', retro: 'I **capillari peritubulari** e i **vasa retta**, che riassorbono acqua e soluti.' },
    { fronte: 'Com\'è fatta la capsula di Bowman?', retro: '**Epitelio parietale**, **spazio capsulare** e **epitelio viscerale** di **podociti** con i **pedicelli**.' },
    { fronte: 'Polo vascolare e polo urinario: che cosa succede in ciascuno?', retro: '**Vascolare**: entra l\'arteriola afferente (esce l\'efferente). **Urinario**: esce il filtrato verso il tubulo.' },
    { fronte: 'Che cosa blocca l\'endotelio fenestrato?', retro: 'Le **cellule del sangue**: globuli rossi, globuli bianchi, piastrine.' },
    { fronte: 'Che cosa blocca la membrana basale glomerulare?', retro: 'Le **proteine plasmatiche più grandi**.' },
    { fronte: 'Che cosa blocca il diaframma tra i pedicelli?', retro: 'Le molecole **cariche** come l\'**albumina** (blocco di carica).' },
    { fronte: 'Che cos\'è la preurina?', retro: '**Plasma con sali e scarti metabolici** filtrato nello spazio capsulare.' },
    { fronte: 'Perché il sangue dell\'arteriola efferente è più denso?', retro: 'Perché ha perso acqua e soluti nel filtrato ma **trattiene cellule e proteine**.' },
    { fronte: 'Che cosa riassorbe il tubulo prossimale?', retro: '**Acqua**, **ioni** e **sostanze organiche**.' },
    { fronte: 'Che cosa riassorbe l\'ansa di Henle?', retro: '**Acqua** e ioni **sodio** e **cloro**.' },
    { fronte: 'Che cosa riassorbe il tubulo distale?', retro: '**Acqua**, **sodio** e **calcio**, sotto **controllo ormonale**.' },
    { fronte: 'Che cos\'è l\'apparato iuxtaglomerulare?', retro: 'Il punto in cui il **tubulo distale** passa **tra afferente ed efferente**: sente pressione e pH e rilascia **renina**.' },
    { fronte: 'Chi produce l\'eritropoietina secondo i testi?', retro: 'Le **cellule interstiziali peritubulari** del rene (il PDF la attribuisce all\'apparato iuxtaglomerulare).' },
    { fronte: 'Che cosa indica un\'urina scura?', retro: 'Un\'urina più **concentrata**, per **scarsa idratazione**.' },
    { fronte: 'Che cosa indicano proteine o leucociti nelle urine?', retro: 'Che il **glomerulo** è stato **affaticato** o sollecitato troppo (poca acqua, sforzi intensi).' },
    { fronte: 'Quali prospettive ingegneristiche richiama la lezione sul rene?', retro: '**Dialisi**, **trapianto**, **organoidi renali** (ancora difficili da rendere trapiantabili) e **sensori non invasivi**.' }
  ];

  /* ======================================================================
     QUIZ
     ====================================================================== */
  var QUIZ = [
    /* --- multipla --- */
    { tipo: 'multipla', domanda: 'Di quale vaso è ramo l\'arteria renale?',
      opzioni: ['Aorta addominale', 'Vena cava inferiore', 'Arteria mesenterica', 'Arteria epatica'], corretta: 0,
      spiegazione: 'L\'**arteria renale** è un ramo dell\'**aorta addominale**; la vena renale va alla vena cava inferiore.' },
    { tipo: 'multipla', domanda: 'Quale ormone renale stimola la produzione di globuli rossi?',
      opzioni: ['Eritropoietina', 'Renina', 'Calcitriolo', 'Cortisolo'], corretta: 0,
      spiegazione: 'L\'**eritropoietina** stimola la produzione di globuli rossi. La renina regola la pressione; il calcitriolo il calcio.' },
    { tipo: 'multipla', domanda: 'Che cosa succede al sangue se i reni non funzionano bene, secondo il PDF?',
      opzioni: ['Tende all\'acidosi metabolica', 'Diventa più basico', 'Perde tutti i globuli rossi', 'Non cambia'], corretta: 0,
      spiegazione: 'Senza la regolazione del **bicarbonato** il sangue tende all\'**acidosi metabolica**.' },
    { tipo: 'multipla', domanda: 'Che cosa produce la midollare del surrene?',
      opzioni: ['Adrenalina e noradrenalina', 'Cortisolo', 'Androgeni', 'Renina'], corretta: 0,
      spiegazione: 'La **midollare** produce **adrenalina e noradrenalina** (simpatico). Cortisolo e androgeni vengono dalla **corticale**.' },
    { tipo: 'multipla', domanda: 'Qual è l\'involucro del rene più interno?',
      opzioni: ['Capsula fibrosa', 'Grasso perirenale', 'Fascia renale', 'Peritoneo'], corretta: 0,
      spiegazione: 'Dall\'interno: **capsula fibrosa**, grasso perirenale, fascia renale. Il rene è fuori dal peritoneo.' },
    { tipo: 'multipla', domanda: 'Che cosa sono le colonne renali?',
      opzioni: ['Prolungamenti della corticale tra le piramidi', 'Gli apici delle piramidi', 'I dotti collettori', 'I calici maggiori'], corretta: 0,
      spiegazione: 'Le **colonne renali** sono corticale che si insinua **tra le piramidi**. Gli apici delle piramidi sono le papille.' },
    { tipo: 'multipla', domanda: 'Dove va l\'urina subito dopo i calici maggiori?',
      opzioni: ['Pelvi renale', 'Uretere', 'Calici minori', 'Vescica'], corretta: 0,
      spiegazione: 'Calici minori → maggiori → **pelvi** → uretere → vescica.' },
    { tipo: 'multipla', domanda: 'Quale arteria viene subito dopo le arcuate?',
      opzioni: ['Interlobulari', 'Interlobari', 'Segmentali', 'Arteriola efferente'], corretta: 0,
      spiegazione: 'Renale → segmentali → interlobari → arcuate → **interlobulari** → afferente.' },
    { tipo: 'multipla', domanda: 'Quale livello della barriera di filtrazione blocca i globuli rossi?',
      opzioni: ['Endotelio fenestrato', 'Membrana basale', 'Diaframma tra i pedicelli', 'Capsula fibrosa'], corretta: 0,
      spiegazione: 'L\'**endotelio fenestrato** fa passare il plasma ma blocca le **cellule**.' },
    { tipo: 'multipla', domanda: 'Perché l\'albumina viene trattenuta dal diaframma tra i pedicelli?',
      opzioni: ['Perché è carica elettricamente', 'Perché è una cellula', 'Perché è troppo piccola', 'Perché è un gas'], corretta: 0,
      spiegazione: 'Il diaframma fa un blocco **di carica**: trattiene molecole **cariche** come l\'albumina.' },
    { tipo: 'multipla', domanda: 'Che cosa riassorbe il tubulo contorto prossimale?',
      opzioni: ['Acqua, ioni e sostanze organiche', 'Solo calcio sotto controllo ormonale', 'Solo urea', 'Niente: raccoglie l\'urina'], corretta: 0,
      spiegazione: 'Il **prossimale** riassorbe **acqua, ioni e sostanze organiche**. Il calcio sotto ormoni è nel distale.' },
    { tipo: 'multipla', domanda: 'Quale tratto del nefrone riassorbe il calcio sotto controllo ormonale?',
      opzioni: ['Tubulo distale', 'Tubulo prossimale', 'Ansa di Henle', 'Glomerulo'], corretta: 0,
      spiegazione: 'Il **tubulo contorto distale** riassorbe acqua, sodio e **calcio** sotto **controllo ormonale**.' },
    { tipo: 'multipla', domanda: 'Dove si forma l\'apparato iuxtaglomerulare?',
      opzioni: ['Dove il tubulo distale passa tra afferente ed efferente', 'All\'apice delle piramidi', 'Nella pelvi renale', 'Nel dotto collettore'], corretta: 0,
      spiegazione: 'Il **tubulo distale** torna a passare **tra arteriola afferente ed efferente**: lì c\'è l\'apparato iuxtaglomerulare.' },
    { tipo: 'multipla', domanda: 'Che cosa indica un\'urina scura?',
      opzioni: ['Urina concentrata per scarsa idratazione', 'Danno della barriera di carica', 'Eccesso di eritropoietina', 'Infezione della vescica'], corretta: 0,
      spiegazione: 'Un colore più scuro indica urina **più concentrata**, per **poca idratazione**.' },
    { tipo: 'multipla', domanda: 'Che cosa formano i podociti con i loro pedicelli?',
      opzioni: ['L\'epitelio viscerale della capsula di Bowman', 'L\'epitelio parietale', 'L\'endotelio dei capillari', 'La capsula fibrosa'], corretta: 0,
      spiegazione: 'I **podociti** con i **pedicelli** formano l\'**epitelio viscerale** della capsula di Bowman.' },

    /* --- vero/falso --- */
    { tipo: 'verofalso', domanda: 'Il rene destro è più alto del sinistro.', vero: false,
      spiegazione: 'Falso. Il **sinistro** è più alto: a destra il **fegato** spinge il rene in basso.' },
    { tipo: 'verofalso', domanda: 'Il surrene ha una capsula propria, distinta da quella del rene.', vero: true,
      spiegazione: 'Vero. Il surrene poggia sul rene ma ha una **capsula propria**.' },
    { tipo: 'verofalso', domanda: 'L\'arteriola efferente è più grossa dell\'afferente.', vero: false,
      spiegazione: 'Falso. L\'**efferente** è **più sottile** dell\'afferente.' },
    { tipo: 'verofalso', domanda: 'La capsula fibrosa continua senza interruzioni anche all\'ilo.', vero: false,
      spiegazione: 'Falso. La capsula fibrosa **si interrompe all\'ilo**; il grasso perirenale invece vi entra.' },
    { tipo: 'verofalso', domanda: 'Il rene è un organo retroperitoneale.', vero: true,
      spiegazione: 'Vero. Sta **dietro il peritoneo**.' },
    { tipo: 'verofalso', domanda: 'Il sangue nell\'arteriola efferente è più denso di quello nell\'afferente.', vero: true,
      spiegazione: 'Vero. Ha perso il filtrato ma **trattiene cellule e proteine**.' },
    { tipo: 'verofalso', domanda: 'La membrana basale glomerulare blocca le cellule del sangue.', vero: false,
      spiegazione: 'Falso. Le **cellule** le blocca l\'**endotelio fenestrato**; la membrana basale blocca le **proteine grandi**.' },
    { tipo: 'verofalso', domanda: 'La midollare del surrene è controllata dal sistema nervoso simpatico.', vero: true,
      spiegazione: 'Vero. Produce adrenalina e noradrenalina sotto il controllo del **simpatico**.' },

    /* --- associa --- */
    { tipo: 'associa', domanda: 'Abbina ogni tratto del nefrone a ciò che riassorbe.',
      coppie: [
        { sinistra: 'Tubulo prossimale', destra: 'Acqua, ioni, sostanze organiche' },
        { sinistra: 'Ansa di Henle', destra: 'Acqua, sodio, cloro' },
        { sinistra: 'Tubulo distale', destra: 'Acqua, sodio, calcio (ormoni)' },
        { sinistra: 'Dotto collettore', destra: 'Raccoglie l\'urina verso i calici' }
      ],
      spiegazione: 'Prossimale: sostanze organiche. Henle: Na⁺ e Cl⁻. Distale: Ca²⁺ sotto ormoni. Collettore: porta l\'urina ai calici minori.' },
    { tipo: 'associa', domanda: 'Abbina ogni livello della barriera a ciò che blocca.',
      coppie: [
        { sinistra: 'Endotelio fenestrato', destra: 'Cellule del sangue' },
        { sinistra: 'Membrana basale', destra: 'Proteine grandi' },
        { sinistra: 'Diaframma tra i pedicelli', destra: 'Molecole cariche (albumina)' }
      ],
      spiegazione: 'Endotelio → **cellule**; membrana basale → **proteine grandi**; diaframma → **carica**.' },
    { tipo: 'associa', domanda: 'Abbina ogni ormone alla sua funzione.',
      coppie: [
        { sinistra: 'Eritropoietina', destra: 'Produzione di globuli rossi' },
        { sinistra: 'Calcitriolo', destra: 'Metabolismo di calcio e ossa' },
        { sinistra: 'Renina', destra: 'Pressione arteriosa' },
        { sinistra: 'Adrenalina', destra: 'Midollare del surrene (simpatico)' }
      ],
      spiegazione: 'EPO → globuli rossi; calcitriolo → calcio; renina → pressione; adrenalina → midollare del surrene.' },
    { tipo: 'associa', domanda: 'Abbina ogni involucro del rene alla sua caratteristica.',
      coppie: [
        { sinistra: 'Capsula fibrosa', destra: 'Aderisce al parenchima, si interrompe all\'ilo' },
        { sinistra: 'Grasso perirenale', destra: 'Adiposo protettivo, entra nell\'ilo' },
        { sinistra: 'Fascia renale', destra: 'Continua con la fascia trasversa' }
      ],
      spiegazione: 'Dall\'interno: **capsula fibrosa**, **grasso perirenale**, **fascia renale**.' },
    { tipo: 'associa', domanda: 'Abbina ogni vaso alla sua posizione o caratteristica.',
      coppie: [
        { sinistra: 'Arterie arcuate', destra: 'Decorrono ad arco' },
        { sinistra: 'Arterie interlobulari', destra: 'Nella corticale' },
        { sinistra: 'Arteriola efferente', destra: 'Esce dal glomerulo, più sottile' },
        { sinistra: 'Vasa retta', destra: 'Riassorbono acqua e soluti intorno ai tubuli' }
      ],
      spiegazione: 'Arcuate ad arco; interlobulari nella corticale; efferente più sottile; vasa retta e peritubulari riassorbono.' },

    /* --- clicca --- */
    { tipo: 'clicca', domanda: 'Indica i calici maggiori.', schema: 'rene', parte: 'calici-maggiori',
      spiegazione: 'I **calici maggiori** raccolgono i minori e portano l\'urina alla pelvi.' },
    { tipo: 'clicca', domanda: 'Indica la parte del surrene che produce adrenalina.', schema: 'rene', parte: 'midollare-surrene',
      spiegazione: 'La **midollare** del surrene produce adrenalina e noradrenalina.' },
    { tipo: 'clicca', domanda: 'Indica le colonne renali.', schema: 'rene', parte: 'colonne-renali',
      spiegazione: 'Le **colonne renali** sono corticale tra le piramidi.' },
    { tipo: 'clicca', domanda: 'Indica le arterie arcuate.', schema: 'vasi', parte: 'arterie-arcuate',
      spiegazione: 'Le **arterie arcuate** decorrono ad arco tra le interlobari e le interlobulari.' },
    { tipo: 'clicca', domanda: 'Indica l\'arteriola efferente.', schema: 'vasi', parte: 'arteriola-efferente',
      spiegazione: 'L\'**efferente** esce dal glomerulo, più sottile, e forma i capillari peritubulari.' },
    { tipo: 'clicca', domanda: 'Indica il tratto che riassorbe acqua, sodio e cloro.', schema: 'nefrone', parte: 'ansa-henle',
      spiegazione: 'È l\'**ansa di Henle**, con tratto discendente e ascendente.' },
    { tipo: 'clicca', domanda: 'Indica l\'apparato iuxtaglomerulare.', schema: 'nefrone', parte: 'apparato-iuxtaglomerulare',
      spiegazione: 'Sta dove il **tubulo distale** passa tra arteriola afferente ed efferente.' },
    { tipo: 'clicca', domanda: 'Indica il livello che blocca le proteine grandi.', schema: 'barriera', parte: 'membrana-basale',
      spiegazione: 'La **membrana basale** blocca le proteine plasmatiche più grandi.' },
    { tipo: 'clicca', domanda: 'Indica il grasso perirenale.', schema: 'involucri', parte: 'grasso-perirenale',
      spiegazione: 'Il **grasso perirenale** sta tra capsula fibrosa e fascia renale.' }
  ];

  /* ======================================================================
     DOMANDE D'ESAME
     ====================================================================== */
  var ESAME = [
    {
      domanda: 'Descrivi le funzioni del rene.',
      risposta: 'Il rene è un organo parenchimatoso con unità funzionale il **nefrone**. **Elimina gli scarti**: riceve sangue dall\'arteria renale, ramo dell\'aorta addominale, e lo restituisce depurato con la vena renale alla cava inferiore; elimina i cataboliti azotati (acido urico, creatinina, solfati) e detossifica. **Regola il pH** del sangue riassorbendo e producendo bicarbonato: se non funziona si ha acidosi metabolica (il PDF indica un pH di 7,4–7,8; il valore fisiologico è 7,35–7,45). **Regola i liquidi extracellulari** e la **pressione arteriosa** tramite la **renina**: nell\'ipertensione si usano i diuretici. Ha una **funzione endocrina**: produce **eritropoietina**, che stimola i globuli rossi, e **calcitriolo**, forma attiva della vitamina D, che regola calcio e ossa.',
      puntiChiave: ['Nefrone; arteria e vena renale', 'Cataboliti azotati e detossificazione', 'pH con bicarbonato; acidosi; dato PDF vs fisiologico', 'Liquidi e pressione: renina, diuretici', 'Eritropoietina e calcitriolo']
    },
    {
      domanda: 'Descrivi posizione, surrene, ilo e involucri del rene.',
      risposta: 'Il rene è **retroperitoneale**, pari ma asimmetrico: il **sinistro è più alto**, perché a destra il fegato spinge in basso. Sopra poggia il **surrene**, con capsula propria: la **corticale** produce ormoni steroidei (glucocorticoidi come il cortisolo, androgeni); la **midollare** adrenalina e noradrenalina sotto il controllo del simpatico. Il rene ha due facce, un margine laterale convesso e uno **mediale concavo** con l\'**ilo**, da cui passano arteria renale, vena renale e uretere. Dall\'interno all\'esterno è protetto da **capsula fibrosa** (si interrompe all\'ilo), **grasso perirenale** (entra nell\'ilo; protegge un organo esposto dietro, difeso solo da psoas, quadrato dei lombi e coste) e **fascia renale**, in continuità con la fascia trasversa: per questo malattie e metastasi possono diffondersi.',
      puntiChiave: ['Retroperitoneale; sinistro più alto', 'Surrene: capsula propria, corticale e midollare', 'Ilo sul margine mediale: arteria, vena, uretere', 'Capsula fibrosa, grasso perirenale, fascia renale', 'Continuità delle fasce e diffusione delle malattie']
    },
    {
      domanda: 'Descrivi la struttura interna del rene, le vie urinarie e la vascolarizzazione.',
      risposta: 'In sezione si vedono la **corticale** esterna, che forma le **colonne renali** tra le piramidi, e la **midollare** con le **piramidi**, il cui apice è la **papilla**. Il **lobo renale** comprende una piramide con le due mezze colonne. L\'urina esce dalle papille nei **calici minori**, poi nei **calici maggiori**, nella **pelvi**, nell\'**uretere** e nella **vescica**. L\'**arteria renale** entra nell\'ilo e si divide in **segmentali**, **interlobari** (tra i lobi; il PDF dice "tra i lobuli"), **arcuate** e **interlobulari** nella corticale. Da queste parte l\'**arteriola afferente**, che forma il **glomerulo** ed esce come **efferente**, più sottile. L\'efferente forma i **capillari peritubulari** e i **vasa retta**, che riassorbono acqua e soluti, poi il sangue torna con venule e **vena renale** alla cava inferiore.',
      puntiChiave: ['Corticale, colonne, piramidi, papille, lobo', 'Calici minori → maggiori → pelvi → uretere → vescica', 'Renale → segmentali → interlobari → arcuate → interlobulari', 'Afferente → glomerulo → efferente', 'Peritubulari e vasa retta → vena renale']
    },
    {
      domanda: 'Descrivi il corpuscolo renale e la barriera di filtrazione.',
      risposta: 'Nel **corpuscolo renale** l\'arteriola **afferente** entra dal **polo vascolare** e forma il **glomerulo**; esce l\'arteriola **efferente**, più sottile. La **capsula di Bowman** ha un epitelio parietale esterno, lo **spazio capsulare** e un epitelio viscerale di **podociti** con i **pedicelli**; il filtrato esce dal **polo urinario**. La **barriera di filtrazione** ha tre livelli: l\'**endotelio fenestrato** lascia passare il plasma ma blocca le cellule del sangue; la **membrana basale**, condivisa con i podociti, blocca le proteine grandi; il **diaframma tra i pedicelli** fa un blocco di **carica**, trattenendo l\'albumina e lasciando passare ciò che è neutro e piccolo. Si forma così la **preurina**, mentre il sangue efferente resta più denso. Proteine o leucociti nelle urine segnalano un glomerulo affaticato; un\'urina scura indica disidratazione.',
      puntiChiave: ['Afferente, glomerulo, efferente', 'Capsula di Bowman: parietale, spazio, podociti', 'Polo vascolare vs urinario', 'Tre livelli: cellule, proteine grandi, carica', 'Preurina; esame delle urine']
    },
    {
      domanda: 'Descrivi i tubuli renali, il riassorbimento e l\'apparato iuxtaglomerulare.',
      risposta: 'La preurina percorre il **tubulo contorto prossimale**, che riassorbe acqua, ioni e sostanze organiche; poi l\'**ansa di Henle**, con tratto discendente e ascendente, che riassorbe acqua, sodio e cloro; poi il **tubulo contorto distale**, che riassorbe acqua, sodio e calcio sotto controllo ormonale. Il **dotto collettore** raccoglie l\'urina e la porta ai calici minori. Intorno ai tubuli l\'arteriola efferente forma i **capillari peritubulari** e i **vasa retta**, che recuperano acqua e soluti (sodio, potassio, cloro, calcio), poi confluiscono nella vena renale. Il tubulo distale ripassa **tra arteriola afferente ed efferente** e forma l\'**apparato iuxtaglomerulare**, con cellule del tubulo e del mesangio: registra pressione e pH e rilascia **renina** (il PDF cita anche l\'eritropoietina, che nei testi è prodotta dalle cellule interstiziali peritubulari).',
      puntiChiave: ['Prossimale: acqua, ioni, sostanze organiche', 'Henle: acqua, Na⁺, Cl⁻', 'Distale: acqua, Na⁺, Ca²⁺ sotto ormoni', 'Dotto collettore → calici minori', 'Peritubulari e vasa retta', 'Iuxtaglomerulare: renina; nota sull\'EPO']
    }
  ];

  /* ======================================================================
     TRAPPOLE
     ====================================================================== */
  var TRAPPOLE = [
    { a: 'Rene sinistro più alto', b: 'Polmone destro più corto',
      differenza: 'Il **fegato** sta a destra ma ha effetti opposti: **spinge in basso** il **rene destro** (quindi il **sinistro è più alto**) e **spinge in alto** l\'emidiaframma destro (quindi il **polmone destro è più corto**).' },
    { a: 'Arteriola afferente', b: 'Arteriola efferente',
      differenza: 'L\'**afferente** **entra** nel corpuscolo e forma il glomerulo. L\'**efferente** **esce** dal glomerulo, è **più sottile** e forma capillari peritubulari e vasa retta.' },
    { a: 'Polo vascolare', b: 'Polo urinario',
      differenza: 'Dal **polo vascolare** entrano ed escono le **arteriole**. Dal **polo urinario** (urinifero) esce il **filtrato** verso il tubulo.' },
    { a: 'Calici minori', b: 'Calici maggiori',
      differenza: 'I **minori** accolgono direttamente le **papille**. I **maggiori** raccolgono **più calici minori** e sboccano nella **pelvi**.' },
    { a: 'Corticale del surrene', b: 'Midollare del surrene',
      differenza: 'La **corticale** produce ormoni **steroidei** (cortisolo, androgeni). La **midollare** produce **adrenalina e noradrenalina**, sotto controllo del **simpatico**.' },
    { a: 'Arterie interlobari', b: 'Arterie interlobulari',
      differenza: '**Interlobari** = tra i **lobi** (vengono prima, dalle segmentali). **Interlobulari** = tra i **lobuli**, nella **corticale** (vengono dopo le arcuate). Il PDF scrive "interlobari, tra i lobuli": attenzione.' },
    { a: 'Corticale del rene', b: 'Midollare del rene',
      differenza: 'La **corticale** è esterna e forma anche le **colonne**. La **midollare** è interna, fatta di **piramidi** con le papille.' },
    { termini: ['Endotelio fenestrato', 'Membrana basale', 'Diaframma tra i pedicelli'],
      differenza: 'Endotelio → blocca le **cellule**. Membrana basale → blocca le **proteine grandi**. Diaframma → blocco di **carica** (albumina).' },
    { termini: ['Tubulo prossimale', 'Ansa di Henle', 'Tubulo distale'],
      differenza: 'Prossimale: acqua, ioni, **sostanze organiche**. Henle: acqua, **sodio e cloro**. Distale: acqua, sodio, **calcio** sotto **ormoni**.' },
    { a: 'Renina', b: 'Eritropoietina',
      differenza: 'La **renina** regola la **pressione** e viene dall\'apparato iuxtaglomerulare. L\'**eritropoietina** stimola i **globuli rossi**; nei testi la producono le cellule interstiziali peritubulari.' },
    { a: 'Capsula fibrosa', b: 'Fascia renale',
      differenza: 'La **capsula fibrosa** è lo strato **più interno**, aderente al parenchima, interrotto all\'ilo. La **fascia renale** è il **più esterno**, in continuità con la fascia trasversa.' }
  ];

  ANATOMIA.registra({
    id: 'urinario',
    numero: 5,
    titolo: 'Rene e apparato urinario',
    colore: '#7b4bc4',
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4C5 4 4 8 4 12s1 8 5 8c2 0 3-2 3-4 0-1-1-2-1-4s1-3 1-4c0-2-1-4-3-4z"/><path d="M12 12h3c1 0 2 1 2 2v6"/></svg>',
    teoria: TEORIA,
    schemi: SCHEMI,
    flashcard: FLASHCARD,
    quiz: QUIZ,
    domandeEsame: ESAME,
    trappole: TRAPPOLE
  });
})();
