/* 2 — Gabbia toracica e arto superiore
   Fonte: materiale/anatomia.pdf, capitolo "La Gabbia Toracica e l'Arto Superiore: Scheletro e Articolazioni". */
(function () {
  'use strict';

  var S = ANATOMIA.svgUtil, svg = S.svg, et = S.et, guida = S.guida, etichette = S.etichette;

  /* ======================================================================
     TEORIA
     ====================================================================== */
  var TEORIA = [
    {
      titolo: 'La gabbia toracica e lo sterno',
      blocchi: [
        { tipo: 'p', testo: 'La **gabbia toracica** è la struttura scheletrica che **protegge gli organi del torace**: cuore, polmoni, tratto esofageo. È formata da:' },
        { tipo: 'lista', voci: [
          '**Dietro**: il **rachide toracico** (dorsale), cioè le **12 vertebre toraciche**.',
          '**Davanti**: lo **sterno**, un **osso piatto** sulla linea mediana.',
          '**Ai lati**: **12 paia di coste**, numerate dall\'alto in basso (dalla 1ª alla 12ª).'
        ]},
        { tipo: 'sottotitolo', testo: 'Lo sterno' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Manubrio**: porzione superiore. Ha le **incisure** per articolarsi con le **clavicole** e con il **primo paio di coste**.',
          '**Corpo**: porzione centrale, allungata.',
          '**Processo xifoideo**: porzione inferiore. Ha una forma **molto variabile** da persona a persona (a punta di freccia, arrotondato, forato o bifido). Qui si inseriscono le **fasce dei muscoli addominali**.'
        ]}
      ]
    },
    {
      titolo: 'Le coste: vere, false e fluttuanti',
      blocchi: [
        { tipo: 'p', testo: 'Ogni costa ha un\'**estremità posteriore** (vertebrale), che si articola con i **corpi** e i **processi trasversi** delle vertebre toraciche. L\'**estremità anteriore** (sternale) prosegue con una **cartilagine costale**.' },
        { tipo: 'lista', voci: [
          '**Coste vere (1ª–7ª)**: ognuna si articola **direttamente con lo sterno** con la propria cartilagine costale. La **1ª** sul **manubrio**, la **2ª** a cavallo tra **manubrio e corpo**, dalla **3ª alla 7ª** sul **corpo** dello sterno.',
          '**Coste false o spurie (8ª–10ª)**: le loro cartilagini si **fondono tra loro** e si inseriscono sulla **7ª cartilagine costale**. Raggiungono lo sterno **indirettamente**.',
          '**Coste fluttuanti (11ª–12ª)**: **non raggiungono** la parete anteriore e **non si articolano con lo sterno**. Restano libere davanti: danno più **flessibilità** e proteggono posteriormente i **reni**. Dietro si articolano **solo con il corpo** della rispettiva vertebra (11ª e 12ª), **senza** articolazione con il processo trasverso.'
        ]},
        { tipo: 'ricorda', testo: 'Vere → sterno **direttamente**. False → sterno **indirettamente** (sulla 7ª cartilagine). Fluttuanti → **mai** allo sterno, e dietro solo sul **corpo** vertebrale.' }
      ]
    },
    {
      titolo: 'La biomeccanica respiratoria',
      blocchi: [
        { tipo: 'p', testo: 'Le **articolazioni vertebrocostali** posteriori e l\'**elasticità delle cartilagini costali** anteriori permettono alla gabbia toracica di muoversi durante il respiro.' },
        { tipo: 'lista', voci: [
          'In **inspirazione** le coste **si sollevano**: aumentano il diametro **antero-posteriore** e quello **trasversale** della gabbia toracica.',
          'In **espirazione** le coste **si riabbassano** e tornano nella posizione di riposo.'
        ]}
      ]
    },
    {
      titolo: 'Il cingolo scapolare: la clavicola',
      blocchi: [
        { tipo: 'p', testo: '**Clavicola** e **scapola** formano il **cingolo scapolare**, che collega l\'arto superiore al tronco.' },
        { tipo: 'p', testo: 'La clavicola è un **osso piatto a forma di "S" allungata**, disposto sul piano **trasversale** (orizzontale). È l\'**unico punto di ancoraggio osseo** che collega l\'intero arto superiore allo **scheletro assile**.' },
        { tipo: 'lista', voci: [
          '**Estremità sternale** (mediale): si articola con l\'**incisura clavicolare del manubrio** (articolazione **sternoclavicolare**).',
          '**Estremità acromiale** (laterale): si articola con l\'**acromion** della scapola (articolazione **acromioclavicolare**).'
        ]},
        { tipo: 'p', testo: 'La **linea emiclaveare** è la linea sagittale che passa per il **punto medio della clavicola**. In clinica è un riferimento: per esempio, l\'**apice del cuore** si trova **1 cm all\'interno** di questa linea.' }
      ]
    },
    {
      titolo: 'La scapola',
      blocchi: [
        { tipo: 'p', testo: 'È un **osso piatto triangolare**, appoggiato sulla superficie **posteriore** della gabbia toracica, **dalla 2ª alla 7ª costa**. È sospesa tra i muscoli e **non si articola direttamente con le coste**.' },
        { tipo: 'sottotitolo', testo: 'Facce' },
        { tipo: 'lista', voci: [
          '**Faccia posteriore** (sottocutanea): ha una sporgenza ossea, la **spina della scapola**. La spina sorge dall\'**angolo mediale**, sale verso l\'esterno e termina con l\'**acromion**, un processo piatto che forma il **vertice della spalla**. La spina divide la faccia in **fossa sovraspinata** (sopra, con il muscolo sovraspinato) e **fossa sottospinata** o infraspinata (sotto, più ampia, con il muscolo sottospinato).',
          '**Faccia anteriore** (costale): ha la **fossa sottoscapolare**, una concavità occupata dal muscolo **sottoscapolare**.'
        ]},
        { tipo: 'sottotitolo', testo: 'Margini e angoli' },
        { tipo: 'p', testo: 'Margini: **superiore** (con l\'**incisura scapolare**), **mediale** (vertebrale) e **laterale** (ascellare). Angoli: **inferiore** e **laterale**.' },
        { tipo: 'sottotitolo', testo: 'L\'angolo laterale e i processi' },
        { tipo: 'lista', voci: [
          '**Cavità glenoidea**: superficie articolare **concava**, rivestita di cartilagine, che accoglie la **testa dell\'omero**. Il **labbro glenoideo**, un cercine fibrocartilagineo, ne **aumenta la profondità** e migliora la congruenza articolare.',
          '**Collo della scapola**: restringimento vicino alla cavità glenoidea; qui si inserisce la **capsula articolare**.',
          '**Processo coracoideo**: robusta sporgenza **a forma di dito**, medialmente e sopra la cavità glenoidea. Dà origine e inserzione a muscoli e legamenti.'
        ]},
        { tipo: 'ricorda', testo: 'La scapola **non si articola con le coste**: scivola sulla parete toracica (vedi articolazione scapolo-toracica).' }
      ]
    },
    {
      titolo: 'L\'omero',
      blocchi: [
        { tipo: 'p', testo: 'L\'**omero** è l\'osso lungo che forma lo scheletro del **braccio**.' },
        { tipo: 'sottotitolo', testo: 'Epifisi prossimale' },
        { tipo: 'lista', voci: [
          '**Testa**: ampia superficie **sferica** rivestita da cartilagine articolare.',
          '**Collo anatomico**: **solco circolare** subito sotto la superficie articolare della testa.',
          '**Collo chirurgico**: **restringimento** tra epifisi e diafisi, **sede frequente di fratture**.',
          '**Tubercolo maggiore** (grande tuberosità): in posizione **laterale e posteriore**. Dà inserzione ai muscoli della **cuffia dei rotatori** (sovraspinato, sottospinato, piccolo rotondo).',
          '**Tubercolo minore** (piccola tuberosità): secondo il PDF in posizione **antero-laterale**. Qui si inserisce il **sottoscapolare**.',
          '**Solco intertubercolare** (bicipitale): canale tra i due tubercoli. Il **legamento trasverso dell\'omero** lo trasforma in un canale osteo-fibroso, in cui scorre il **tendine del capo lungo del bicipite brachiale**.'
        ]},
        { tipo: 'verifica', testo: 'Il PDF colloca il tubercolo minore in posizione **antero-laterale**.', testi: 'Nei testi il tubercolo minore è sulla faccia **anteriore**, **medialmente** al tubercolo maggiore (posizione antero-mediale).' },
        { tipo: 'sottotitolo', testo: 'Diafisi ed epifisi distale' },
        { tipo: 'lista', voci: [
          '**Diafisi**: a sezione **triangolare**. In alto ha la **tuberosità deltoidea**, dove si inserisce il **deltoide**.',
          '**Troclea**: **mediale**, si articola con l\'**ulna**.',
          '**Capitello** (o condilo): **laterale**, si articola con il **radio**.',
          '**Fosse** sopra le superfici articolari: **coronoidea** (davanti, accoglie il processo coronoideo dell\'ulna), **radiale** (davanti, accoglie la testa del radio), **olecranica** (dietro, accoglie l\'olecrano dell\'ulna).',
          '**Epicondili**: ai lati si sollevano l\'**epicondilo mediale** e l\'**epicondilo laterale**.'
        ]},
        { tipo: 'ricorda', testo: '**T**roclea ↔ **u**lna (mediale). **Cap**itello ↔ **rad**io (laterale). Fossa **olecranica** = l\'unica **posteriore**.' }
      ]
    },
    {
      titolo: 'La spalla: articolazione gleno-omerale',
      blocchi: [
        { tipo: 'p', testo: 'Il **complesso della spalla** è un insieme di articolazioni che lavorano insieme.' },
        { tipo: 'lista', voci: [
          '**Classificazione**: **enartrosi** (sferoide). È l\'articolazione **più mobile del corpo**: flessione, estensione, adduzione, abduzione, rotazione interna, rotazione esterna e circonduzione. La mobilità va però **a scapito della stabilità** ossea e legamentosa.',
          '**Capi articolari**: **testa dell\'omero** e **cavità glenoidea** della scapola, ampliata dal **labbro glenoideo**.',
          '**Capsula articolare**: **ampia e lassa**, soprattutto nel **recesso inferiore** (ascellare). Si inserisce tra il **collo della scapola** e il **collo anatomico** dell\'omero.'
        ]},
        { tipo: 'sottotitolo', testo: 'I legamenti' },
        { tipo: 'lista', voci: [
          '**Legamenti gleno-omerali**: rinforzi **anteriori** della capsula (superiore, medio e inferiore).',
          '**Legamento coraco-omerale**: dal **processo coracoideo** al collo dell\'omero (legamento **sospensorio**).',
          '**Legamento coraco-acromiale**: dal processo coracoideo all\'**acromion**. Forma un **arco osteofibroso** superiore che protegge dagli urti dall\'alto.',
          '**Legamenti conoide e trapezoide** (coraco-clavicolari): ancorano il **processo coracoideo** alla **faccia inferiore della clavicola**.'
        ]}
      ]
    },
    {
      titolo: 'La cuffia dei rotatori e gli altri muscoli della spalla',
      blocchi: [
        { tipo: 'p', testo: 'La capsula è lassa e il contenimento osseo è scarso. Per questo la **stabilità** della gleno-omerale è affidata ai **tendini di quattro muscoli**, che si **fondono con la capsula**: la **cuffia dei rotatori**.' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Sovraspinato**: origina dalla **fossa sovraspinata**, passa **sotto l\'acromion** e si inserisce sulla **faccetta superiore del tubercolo maggiore**. **Inizia l\'abduzione** del braccio nei **primi 15°**. Non è un rotatore in senso stretto.',
          '**Sottospinato**: dalla **fossa sottospinata** alla **faccia posteriore del tubercolo maggiore**. È un **extra-rotatore**.',
          '**Piccolo rotondo**: dal **margine laterale** della scapola al **tubercolo maggiore**, sotto il sottospinato. È un **extra-rotatore**.',
          '**Sottoscapolare**: dalla **fossa sottoscapolare** (faccia anteriore) al **tubercolo minore**. È un **intra-rotatore**.'
        ]},
        { tipo: 'sottotitolo', testo: 'Perché il grande rotondo NON fa parte della cuffia' },
        { tipo: 'p', testo: 'Il **grande rotondo** origina dal margine laterale della scapola, **sotto il piccolo rotondo**. Però si porta **anteriormente**, passa sotto il cavo ascellare e si inserisce sulla **cresta del tubercolo minore**. **Non si fonde con la capsula articolare**: per questo non fa parte della cuffia. È un **intra-rotatore** ed **estensore**.' },
        { tipo: 'ricorda', testo: 'Cuffia = **S**ovraspinato, **S**ottospinato, **P**iccolo rotondo, **S**ottoscapolare. Sul **maggiore**: sovraspinato, sottospinato, piccolo rotondo. Sul **minore**: sottoscapolare. Il grande rotondo resta **fuori**.' },
        { tipo: 'sottotitolo', testo: 'Il deltoide' },
        { tipo: 'p', testo: 'Ampio muscolo **triangolare** che avvolge la spalla. Ha **tre fasci** (posteriore, intermedio, anteriore) che originano da **spina della scapola**, **acromion** e **clavicola**, e si inseriscono sulla **tuberosità deltoidea** dell\'omero. È il **principale abduttore** del braccio, **dai 15° ai 90° e oltre**. I fasci anteriori partecipano a **flessione e intra-rotazione**, quelli posteriori a **estensione ed extra-rotazione**.' },
        { tipo: 'sottotitolo', testo: 'L\'articolazione scapolo-toracica' },
        { tipo: 'p', testo: 'È una **sinsarcosi**: **non** è un\'articolazione anatomica vera, perché **manca di capsula e cartilagine**. È uno **scorrimento meccanico** tra la fascia del **sottoscapolare** e la fascia del **dentato anteriore** (che si inserisce sul margine mediale della scapola e sulle coste). Una guaina connettivale protegge i due muscoli dallo sfregamento e permette alla scapola di muoversi sulla parete toracica.' },
        { tipo: 'verifica', testo: 'Il PDF fa arrivare il dentato anteriore sulle **coste dalla 2ª alla 10ª**.', testi: 'Nei testi il dentato anteriore origina in genere dalle **prime 8–9 coste**.' },
        { tipo: 'collegamento', testo: 'I nervi che comandano i muscoli della spalla vengono dal **plesso brachiale**: lo trovi nella sezione **Sistema nervoso**.', link: 'nervoso/teoria/4', etichetta: 'Sistema nervoso → Midollo spinale e plessi' }
      ]
    },
    {
      titolo: 'Il gomito',
      blocchi: [
        { tipo: 'p', testo: 'Il gomito è un complesso articolare racchiuso in **un\'unica capsula**, che contiene **tre articolazioni**:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Omero-ulnare** (**ginglimo angolare** / trocleartrosi): tra la **troclea** dell\'omero e l\'**incisura trocleare** (semilunare) dell\'ulna, delimitata dall\'**olecrano** dietro e dal **processo coronoideo** davanti. Guida **flessione ed estensione**. In estensione completa l\'olecrano si incastra nella **fossa olecranica**: è un **blocco meccanico osseo**.',
          '**Omero-radiale** (sferoide / enartrosi condiloidea): tra il **capitello** dell\'omero e la **fossetta della testa del radio**.',
          '**Radio-ulnare prossimale** (**ginglimo laterale** / trocoide): tra la **circonferenza articolare** della testa del radio e l\'**incisura radiale** dell\'ulna. È stabilizzata dal **legamento anulare** (circonda la testa del radio e la tiene contro l\'ulna) e dal **legamento quadrato**. Permette la **prono-supinazione**.'
        ]},
        { tipo: 'sottotitolo', testo: 'I legamenti collaterali' },
        { tipo: 'lista', voci: [
          '**Collaterale radiale** (laterale): dall\'**epicondilo laterale** al legamento anulare e all\'ulna.',
          '**Collaterale ulnare** (mediale): **tre fasci** (anteriore, posteriore e **trasverso di Cooper**), dall\'**epicondilo mediale** all\'**olecrano** e al **processo coronoideo**.'
        ]},
        { tipo: 'sottotitolo', testo: 'La sublussazione del radio nel bambino' },
        { tipo: 'p', testo: 'Nel bambino i legamenti **anulare e quadrato** sono **lassi**. Una **trazione improvvisa** sul braccio (es. il gioco del "vola vola") può far uscire la **testa del radio** dal legamento anulare: è la **sublussazione**.' },
        { tipo: 'ricorda', testo: 'Tre articolazioni, **una capsula**: omero-ulnare (flesso-estensione), omero-radiale, radio-ulnare prossimale (prono-supinazione).' }
      ]
    },
    {
      titolo: 'L\'avambraccio e la prono-supinazione',
      blocchi: [
        { tipo: 'p', testo: 'L\'avambraccio ha **due ossa parallele**, unite dalla **membrana interossea** (una **sindesmosi**):' },
        { tipo: 'lista', voci: [
          '**Ulna** (mediale): **più grande in alto**, stretta in basso.',
          '**Radio** (laterale): **stretto in alto**, svasato in basso.'
        ]},
        { tipo: 'p', testo: 'In posizione anatomica (**supinazione**) radio e ulna sono **paralleli**. Nella **pronazione** la testa del radio **ruota** nella cavità ulnare prossimale. L\'estremità distale del radio **incrocia l\'ulna** e si porta **medialmente**, trascinando con sé tutto lo scheletro della mano. **L\'ulna resta ferma.**' },
        { tipo: 'ricorda', testo: 'Nella prono-supinazione si muove il **radio**; l\'**ulna è fissa**.' }
      ]
    },
    {
      titolo: 'Il polso',
      blocchi: [
        { tipo: 'p', testo: 'Le epifisi distali di radio e ulna hanno i **processi stiloidei** (del radio e dell\'ulna).' },
        { tipo: 'lista', voci: [
          '**Disco articolare** (fibrocartilagine triangolare): si inserisce tra il **processo stiloideo dell\'ulna** e il margine dell\'**incisura ulnare del radio**. Separa nettamente la **testa dell\'ulna** dalle ossa del **carpo**.',
          '**Articolazione radio-carpica** (**condiloartrosi**): tra l\'epifisi distale del **radio** (con il disco articolare) e le prime tre ossa della **fila prossimale del carpo**: **scafoide, semilunare, piramidale**. Scafoide e semilunare si articolano **con il radio**; il piramidale si articola **con il disco**, senza toccare l\'ulna.',
          '**Retinacolo dei flessori e tunnel carpale**: banda legamentosa trasversale robusta. Trasforma il solco carpale anteriore in un **canale osteofibroso**, il **tunnel carpale**, dove passano i **tendini dei muscoli flessori** e il **nervo mediano**.'
        ]},
        { tipo: 'collegamento', testo: 'Che cosa succede quando il **nervo mediano** è compresso nel tunnel carpale: vedi la sezione **Sistema nervoso**.', link: 'nervoso/teoria/4', etichetta: 'Sistema nervoso → Midollo spinale e plessi' },
        { tipo: 'verifica', testo: 'Il PDF dice che il disco separa la testa dell\'ulna dalle "ossa del **tarso**/carpo".', testi: 'Al polso le ossa sono quelle del **carpo**. Il **tarso** è nel piede.' },
        { tipo: 'ricorda', testo: 'L\'**ulna non tocca il carpo**: tra le due c\'è il disco articolare. Con il radio si articolano **scafoide e semilunare**.' }
      ]
    }
  ];

  /* ======================================================================
     SCHEMI
     ====================================================================== */
  function m(x) { return 640 - x; } // specchio rispetto alla linea mediana (x = 320)

  /* ---------- 1. Gabbia toracica (vista anteriore) ---------- */
  var gabbia = (function () {
    var ySterno = [85, 130, 165, 200, 235, 270, 312];
    var giunz = [[260, 95], [245, 145], [235, 185], [225, 225], [215, 265], [205, 310], [200, 355], [198, 395], [205, 430], [215, 460]];
    var lat = [210, 170, 140, 125, 115, 110, 110, 115, 120, 130];
    function costa(i, lato) {
      var j = giunz[i], xl = lat[i], yl = j[1] + 45;
      var f = lato ? m : function (x) { return x; };
      return 'M' + f(j[0]) + ' ' + j[1] + ' Q' + f(xl) + ' ' + j[1] + ' ' + f(xl) + ' ' + yl + ' ';
    }
    function gruppo(da, a) {
      var d = '';
      for (var i = da; i <= a; i++) d += costa(i, false) + costa(i, true);
      return d;
    }
    var cart = '';
    for (var i = 0; i < 7; i++) {
      cart += 'M298 ' + ySterno[i] + ' L' + giunz[i][0] + ' ' + giunz[i][1] + ' ';
      cart += 'M342 ' + ySterno[i] + ' L' + m(giunz[i][0]) + ' ' + giunz[i][1] + ' ';
    }
    [[[198, 395], [234, 338]], [[205, 430], [209, 378]], [[215, 460], [206, 413]]].forEach(function (c) {
      cart += 'M' + c[0][0] + ' ' + c[0][1] + ' L' + c[1][0] + ' ' + c[1][1] + ' ';
      cart += 'M' + m(c[0][0]) + ' ' + c[0][1] + ' L' + m(c[1][0]) + ' ' + c[1][1] + ' ';
    });
    var flutt = 'M122 482 Q128 515 158 528 M150 512 Q160 535 188 542 M' + m(122) + ' 482 Q' + m(128) + ' 515 ' + m(158) + ' 528 M' + m(150) + ' 512 Q' + m(160) + ' 535 ' + m(188) + ' 542';
    var vertebre = '';
    for (var v = 0; v < 12; v++) vertebre += '<rect class="deco" x="304" y="' + (40 + v * 40) + '" width="32" height="34" rx="6"/>';
    function campione(y) { return ' M20 ' + (y - 7) + ' L54 ' + (y - 7); }
    return svg('0 0 640 690', 'Gabbia toracica in vista anteriore con le coste colorate per tipo',
      vertebre +
      '<path data-part="cartilagini-costali" class="tratto w6" d="' + cart + campione(675) + '"/>' +
      '<path data-part="coste-vere" class="tratto colore-1 w10" d="' + gruppo(0, 6) + campione(585) + '"/>' +
      '<path data-part="coste-false" class="tratto colore-2 w10" d="' + gruppo(7, 9) + campione(615) + '"/>' +
      '<path data-part="coste-fluttuanti" class="tratto colore-3 w10" d="' + flutt + campione(645) + '"/>' +
      '<path data-part="clavicola" class="tratto marcato w12" d="M305 72 C270 60 230 75 200 62 C180 55 160 52 140 55 M335 72 C370 60 410 75 440 62 C460 55 480 52 500 55"/>' +
      '<path data-part="manubrio" class="tono-2" d="M290 62 L310 70 L330 70 L350 62 L344 128 L296 128 Z"/>' +
      '<path data-part="corpo-sterno" d="M297 131 L343 131 L340 325 L300 325 Z"/>' +
      '<path data-part="processo-xifoideo" class="scuro" d="M305 328 L335 328 C333 350 326 368 320 376 C314 368 307 350 305 328 Z"/>' +
      etichette(
        et(220, 42, 'Clavicola', { per: 'clavicola', ancora: 'middle' }) +
        et(636, 100, 'Manubrio', { per: 'manubrio', ancora: 'end' }) + guida('352,95 512,95') +
        et(530, 220, 'Corpo', { per: 'corpo-sterno' }) + guida('526,215 344,215') +
        et(320, 420, 'Processo xifoideo', { per: 'processo-xifoideo', ancora: 'middle' }) + guida('320,402 320,380') +
        et(64, 585, 'Coste vere (1ª–7ª)', { per: 'coste-vere' }) +
        et(64, 615, 'Coste false (8ª–10ª)', { per: 'coste-false' }) +
        et(64, 645, 'Coste fluttuanti (11ª–12ª)', { per: 'coste-fluttuanti' }) +
        et(64, 675, 'Cartilagini costali', { per: 'cartilagini-costali' })
      )
    );
  })();

  /* ---------- 2. Scapola: vista posteriore e anteriore ---------- */
  var SCAPOLA = svg('0 0 640 520', 'Scapola destra in vista posteriore e anteriore',
    '<text class="titolo-vista" x="160" y="20" text-anchor="middle">Posteriore</text>' +
    '<text class="titolo-vista" x="500" y="20" text-anchor="middle">Anteriore</text>' +
    /* posteriore */
    '<polygon data-part="fossa-sovraspinata" class="tono-2" points="72,85 210,96 232,112 240,122 82,182"/>' +
    '<polygon data-part="fossa-sottospinata" points="84,196 240,132 248,150 122,430"/>' +
    '<path data-part="margine-superiore" class="linea" d="M72 82 L182 92 C186 102 196 102 200 94 L222 98"/>' +
    '<path data-part="margine-mediale" class="linea" d="M70 84 L120 436"/>' +
    '<path data-part="margine-laterale" class="linea" d="M248 152 L122 436"/>' +
    '<path data-part="spina-scapola" class="tratto marcato w14" d="M82 188 L245 120"/>' +
    '<path data-part="acromion" class="scuro" d="M235 100 C255 78 292 78 302 94 C296 110 270 117 245 118 Z"/>' +
    '<circle data-part="angolo-inferiore" class="scuro" cx="120" cy="438" r="11"/>' +
    '<ellipse data-part="cavita-glenoidea" class="tono-3" cx="258" cy="138" rx="8" ry="22"/>' +
    '<ellipse data-part="labbro-glenoideo" class="tratto marcato w4" cx="258" cy="138" rx="13" ry="28"/>' +
    /* anteriore (specchiata: il lato laterale è a sinistra) */
    '<polygon data-part="fossa-sottoscapolare" class="tono-2" points="568,82 420,96 392,140 518,440"/>' +
    '<path data-part="collo-scapola" class="tono-3" d="M398 112 L412 115 L412 165 L398 168 Z"/>' +
    '<path data-part="acromion" class="scuro" d="M398 98 C375 72 335 72 325 90 C332 105 362 112 392 112 Z"/>' +
    '<path data-part="processo-coracoideo" class="scuro" d="M432 112 C440 88 425 70 406 72 C398 76 400 85 408 88 C418 92 424 100 426 114 Z"/>' +
    '<ellipse data-part="cavita-glenoidea" class="tono-3" cx="386" cy="140" rx="8" ry="22"/>' +
    '<ellipse data-part="labbro-glenoideo" class="tratto marcato w4" cx="386" cy="140" rx="13" ry="28"/>' +
    etichette(
      et(122, 52, 'Margine superiore', { per: 'margine-superiore', ancora: 'middle' }) + guida('122,57 128,86') +
      et(292, 62, 'Acromion', { per: 'acromion', ancora: 'middle' }) +
      et(155, 118, 'Fossa|sovraspinata', { per: 'fossa-sovraspinata', ancora: 'middle' }) +
      et(115, 207, 'Spina', { per: 'spina-scapola' }) +
      et(150, 302, 'Fossa|sottospinata', { per: 'fossa-sottospinata', ancora: 'middle' }) +
      et(98, 380, 'Margine|mediale', { per: 'margine-mediale', ancora: 'end' }) +
      et(212, 366, 'Margine|laterale', { per: 'margine-laterale' }) +
      et(140, 462, 'Angolo|inferiore', { per: 'angolo-inferiore' }) +
      et(278, 242, 'Labbro|glenoideo', { per: 'labbro-glenoideo', ancora: 'end' }) + guida('270,224 260,168') +
      et(385, 240, 'Cavità|glenoidea', { per: 'cavita-glenoidea', ancora: 'middle' }) + guida('388,222 386,166') +
      et(452, 48, 'Processo|coracoideo', { per: 'processo-coracoideo' }) + guida('449,58 430,82') +
      et(440, 150, 'Collo', { per: 'collo-scapola' }) + guida('436,145 414,142') +
      et(510, 305, 'Fossa|sottoscapolare', { per: 'fossa-sottoscapolare', ancora: 'middle' })
    )
  );

  /* ---------- 3. Omero: vista anteriore e posteriore ---------- */
  function mo(x) { return 680 - x; }
  var OMERO = svg('-20 0 700 700', 'Omero destro in vista anteriore e posteriore',
    '<text class="titolo-vista" x="190" y="20" text-anchor="middle">Anteriore</text>' +
    '<text class="titolo-vista" x="490" y="20" text-anchor="middle">Posteriore</text>' +
    /* anteriore: laterale a sinistra */
    '<path class="deco" d="M145 80 C150 60 200 50 230 70 L232 160 L222 175 L160 175 L148 150 Z"/>' +
    '<path class="deco" d="M162 500 L218 500 L262 578 L256 604 L128 604 L122 578 Z"/>' +
    '<rect data-part="diafisi" x="162" y="170" width="56" height="340"/>' +
    '<ellipse data-part="tuberosita-deltoidea" class="scuro" cx="168" cy="300" rx="7" ry="30"/>' +
    '<circle data-part="testa-omero" class="tono-2" cx="208" cy="95" r="38"/>' +
    '<ellipse data-part="tubercolo-maggiore" class="tono-3" cx="158" cy="108" rx="18" ry="30"/>' +
    '<ellipse data-part="tubercolo-minore" class="tono-3" cx="196" cy="140" rx="12" ry="16"/>' +
    '<path data-part="solco-intertubercolare" class="tratto marcato w6" d="M180 112 L183 215"/>' +
    '<path data-part="collo-anatomico" class="linea" d="M186 64 C194 100 212 130 246 124"/>' +
    '<path data-part="collo-chirurgico" class="linea" d="M156 182 L226 182"/>' +
    '<ellipse data-part="fossa-coronoidea" class="fondo" cx="218" cy="580" rx="14" ry="9"/>' +
    '<ellipse data-part="fossa-radiale" class="fondo" cx="172" cy="586" rx="10" ry="7"/>' +
    '<circle data-part="epicondilo-laterale" class="scuro" cx="134" cy="590" r="14"/>' +
    '<circle data-part="epicondilo-mediale" class="scuro" cx="252" cy="588" r="17"/>' +
    '<circle data-part="capitello" class="tono-2" cx="172" cy="626" r="20"/>' +
    '<path data-part="troclea" class="tono-3" d="M197 606 L240 606 C246 621 246 641 240 651 L197 651 C192 641 192 616 197 606 Z"/>' +
    /* posteriore: laterale a destra */
    '<path class="deco" d="M' + mo(145) + ' 80 C' + mo(150) + ' 60 ' + mo(200) + ' 50 ' + mo(230) + ' 70 L' + mo(232) + ' 160 L' + mo(222) + ' 175 L' + mo(160) + ' 175 L' + mo(148) + ' 150 Z"/>' +
    '<path class="deco" d="M' + mo(162) + ' 500 L' + mo(218) + ' 500 L' + mo(262) + ' 578 L' + mo(256) + ' 604 L' + mo(128) + ' 604 L' + mo(122) + ' 578 Z"/>' +
    '<rect data-part="diafisi" x="' + mo(218) + '" y="170" width="56" height="340"/>' +
    '<ellipse data-part="tuberosita-deltoidea" class="scuro" cx="' + mo(168) + '" cy="300" rx="7" ry="30"/>' +
    '<circle data-part="testa-omero" class="tono-2" cx="' + mo(208) + '" cy="95" r="38"/>' +
    '<ellipse data-part="tubercolo-maggiore" class="tono-3" cx="' + mo(158) + '" cy="108" rx="18" ry="30"/>' +
    '<path data-part="collo-anatomico" class="linea" d="M' + mo(186) + ' 64 C' + mo(194) + ' 100 ' + mo(212) + ' 130 ' + mo(246) + ' 124"/>' +
    '<path data-part="collo-chirurgico" class="linea" d="M' + mo(156) + ' 182 L' + mo(226) + ' 182"/>' +
    '<ellipse data-part="fossa-olecranica" class="fondo" cx="490" cy="582" rx="24" ry="17"/>' +
    '<circle data-part="epicondilo-laterale" class="scuro" cx="' + mo(134) + '" cy="590" r="14"/>' +
    '<circle data-part="epicondilo-mediale" class="scuro" cx="' + mo(252) + '" cy="588" r="17"/>' +
    '<path data-part="troclea" class="tono-3" d="M' + mo(197) + ' 606 L' + mo(240) + ' 606 C' + mo(246) + ' 621 ' + mo(246) + ' 641 ' + mo(240) + ' 651 L' + mo(197) + ' 651 C' + mo(192) + ' 641 ' + mo(192) + ' 616 ' + mo(197) + ' 606 Z"/>' +
    etichette(
      et(125, 76, 'Tubercolo|maggiore', { per: 'tubercolo-maggiore', ancora: 'end' }) +
      et(125, 144, 'Collo|chirurgico', { per: 'collo-chirurgico', ancora: 'end' }) + guida('129,160 156,182') +
      et(125, 210, 'Solco|bicipitale', { per: 'solco-intertubercolare', ancora: 'end' }) + guida('129,214 179,190') +
      et(125, 300, 'Tuberosità|deltoidea', { per: 'tuberosita-deltoidea', ancora: 'end' }) + guida('129,305 160,305') +
      et(125, 410, 'Diafisi', { per: 'diafisi', ancora: 'end' }) + guida('129,405 162,405') +
      et(125, 530, 'Fossa|radiale', { per: 'fossa-radiale', ancora: 'end' }) + guida('129,545 164,582') +
      et(115, 640, 'Epicondilo|laterale', { per: 'epicondilo-laterale', ancora: 'end' }) +
      et(178, 684, 'Capitello', { per: 'capitello', ancora: 'middle' }) +
      et(256, 684, 'Troclea', { per: 'troclea' }) +
      et(250, 44, 'Testa', { per: 'testa-omero' }) +
      et(262, 150, 'Collo|anatomico', { per: 'collo-anatomico' }) + guida('259,146 236,124') +
      et(262, 222, 'Tubercolo|minore', { per: 'tubercolo-minore' }) + guida('259,214 206,150') +
      et(268, 520, 'Fossa|coronoidea', { per: 'fossa-coronoidea' }) + guida('266,544 230,575') +
      et(418, 625, 'Epicondilo|mediale', { per: 'epicondilo-mediale', ancora: 'end' }) + guida('422,612 428,600') +
      et(556, 640, 'Fossa|olecranica', { per: 'fossa-olecranica' }) + guida('552,626 508,592')
    )
  );

  /* ---------- 4. Spalla e cuffia dei rotatori ---------- */
  var CUFFIA = svg('0 0 680 520', 'Spalla destra con i muscoli della cuffia dei rotatori',
    '<text class="titolo-vista" x="170" y="22" text-anchor="middle">Posteriore</text>' +
    '<text class="titolo-vista" x="510" y="22" text-anchor="middle">Anteriore</text>' +
    /* posteriore */
    '<polygon class="deco" points="60,70 245,108 248,150 110,432"/>' +
    '<rect class="deco" x="255" y="150" width="30" height="330" rx="12"/>' +
    '<circle class="deco" cx="268" cy="128" r="30"/>' +
    '<path data-part="sovraspinato" class="colore-1" d="M66 82 L238 110 C258 100 278 102 294 110 L292 124 C268 122 248 128 230 132 L80 168 Z"/>' +
    '<path class="deco" d="M70 172 L248 112 L256 124 L78 186 Z"/>' +
    '<path class="deco" d="M235 100 C255 78 292 78 302 94 C296 110 270 117 245 118 Z"/>' +
    '<path data-part="sottospinato" class="colore-2" d="M86 196 L240 136 L294 134 L294 152 L252 162 L118 330 Z"/>' +
    '<path data-part="piccolo-rotondo" class="colore-3" d="M170 328 L196 262 L290 160 L292 180 Z"/>' +
    '<path data-part="grande-rotondo" class="colore-4 tratteggiato" d="M116 412 L146 348 L262 214 L262 244 Z"/>' +
    /* anteriore */
    '<polygon class="deco" points="620,70 435,108 432,150 570,432"/>' +
    '<rect class="deco" x="395" y="150" width="30" height="330" rx="12"/>' +
    '<circle class="deco" cx="412" cy="128" r="30"/>' +
    '<path data-part="sottoscapolare" class="colore-4" d="M612 80 L452 112 L422 136 L420 156 L452 166 L566 420 Z"/>' +
    etichette(
      et(150, 62, 'Sovraspinato', { per: 'sovraspinato', ancora: 'middle' }) +
      et(175, 230, 'Sottospinato', { per: 'sottospinato', ancora: 'middle' }) +
      et(300, 270, 'Piccolo|rotondo', { per: 'piccolo-rotondo' }) + guida('298,262 236,220') +
      et(40, 470, 'Grande rotondo|(fuori dalla cuffia)', { per: 'grande-rotondo' }) + guida('120,452 134,392') +
      et(525, 250, 'Sottoscapolare', { per: 'sottoscapolare', ancora: 'middle' })
    )
  );

  /* ---------- 5. Gomito (vista anteriore, lato laterale a sinistra) ---------- */
  var GOMITO = svg('0 0 560 560', 'Gomito destro in vista anteriore con le tre articolazioni',
    '<path data-part="capsula-articolare" class="linea" d="M185 228 C172 300 182 360 198 376 L346 376 C366 342 376 290 366 228"/>' +
    '<polygon data-part="omero" points="235,20 305,20 310,190 372,250 362,272 196,272 186,250 230,190"/>' +
    '<polygon data-part="ulna" class="tono-2" points="262,315 300,325 340,308 348,345 330,365 322,545 292,545 284,365 262,352"/>' +
    '<polygon data-part="radio" class="tono-3" points="196,318 254,318 254,342 240,350 238,380 245,545 212,545 214,380 210,350 196,342"/>' +
    '<path data-part="articolazione-omero-ulnare" class="tratto colore-1 w10" d="M266 300 C282 318 320 318 338 300"/>' +
    '<path data-part="articolazione-omero-radiale" class="tratto colore-1 w10" d="M202 306 C214 312 236 312 250 306"/>' +
    '<path data-part="articolazione-radio-ulnare-prossimale" class="tratto colore-1 w8" d="M258 322 L258 344"/>' +
    '<rect data-part="legamento-anulare" class="tratto colore-2 w6" x="188" y="314" width="78" height="32" rx="10"/>' +
    '<path data-part="legamento-collaterale-radiale" class="tratto colore-3 w8" d="M194 258 L190 320"/>' +
    '<path data-part="legamento-collaterale-ulnare" class="tratto colore-3 w6" d="M362 262 L340 316 M362 262 L352 342"/>' +
    etichette(
      et(270, 110, 'Omero', { per: 'omero', ancora: 'middle' }) +
      et(385, 205, 'Capsula|articolare', { per: 'capsula-articolare' }) + guida('381,212 366,232') +
      et(385, 258, 'Collaterale|ulnare', { per: 'legamento-collaterale-ulnare' }) + guida('381,266 360,280') +
      et(385, 330, 'Omero-ulnare', { per: 'articolazione-omero-ulnare' }) + guida('381,325 334,308') +
      et(335, 470, 'Ulna', { per: 'ulna' }) +
      et(170, 228, 'Collaterale|radiale', { per: 'legamento-collaterale-radiale', ancora: 'end' }) + guida('174,245 192,270') +
      et(170, 300, 'Omero-radiale', { per: 'articolazione-omero-radiale', ancora: 'end' }) + guida('174,296 204,308') +
      et(170, 356, 'Legamento|anulare', { per: 'legamento-anulare', ancora: 'end' }) + guida('174,360 188,340') +
      et(170, 428, 'Radio-ulnare|prossimale', { per: 'articolazione-radio-ulnare-prossimale', ancora: 'end' }) + guida('174,432 256,340') +
      et(205, 512, 'Radio', { per: 'radio', ancora: 'end' })
    )
  );

  /* ---------- 6. Prono-supinazione (slider) ---------- */
  var PRONO = svg('0 0 520 560', 'Avambraccio destro in vista anteriore: prono-supinazione',
    '<path class="deco" d="M200 0 L330 0 L338 60 L352 92 L178 92 L190 60 Z"/>' +
    '<text class="deco-testo" x="265" y="50" text-anchor="middle">Omero</text>' +
    '<polygon data-part="ulna" class="tono-2" points="285,94 332,94 322,116 312,440 292,440 288,116"/>' +
    '<polygon data-part="membrana-interossea" class="tono-3 velato" points=""/>' +
    '<g data-part="radio" class="tratto colore-2 w22"><path d="M225 100 C225 240 225 300 225 440"/></g>' +
    '<g data-part="mano" class="tono-2"><rect x="210" y="452" width="110" height="74" rx="26"/><ellipse cx="205" cy="470" rx="14" ry="24"/></g>' +
    etichette(
      et(200, 250, 'Radio', { per: 'radio', ancora: 'end' }) +
      et(330, 250, 'Ulna', { per: 'ulna' }) +
      et(150, 352, 'Membrana|interossea', { per: 'membrana-interossea', ancora: 'end' }) + guida('154,360 262,330') +
      et(420, 500, 'Mano', { per: 'mano' })
    )
  );
  function bezier(p0, p1, p2, p3, s) {
    var u = 1 - s;
    return [
      u * u * u * p0[0] + 3 * u * u * s * p1[0] + 3 * u * s * s * p2[0] + s * s * s * p3[0],
      u * u * u * p0[1] + 3 * u * u * s * p1[1] + 3 * u * s * s * p2[1] + s * s * s * p3[1]
    ];
  }
  function applicaProno(el, v) {
    var t = v / 100;
    var dx = 225 + 100 * t;                    // estremità distale del radio
    var P0 = [225, 100], P1 = [225, 240], P2 = [dx, 300], P3 = [dx, 440];
    el.querySelector('[data-part="radio"] path').setAttribute('d', 'M225 100 C225 240 ' + dx + ' 300 ' + dx + ' 440');
    var pts = [];
    for (var s = 0.12; s <= 0.9; s += 0.06) { var q = bezier(P0, P1, P2, P3, s); pts.push(Math.min(q[0] + 11, 290).toFixed(1) + ',' + q[1].toFixed(1)); }
    pts.push('292,' + bezier(P0, P1, P2, P3, 0.9)[1].toFixed(1), '292,' + bezier(P0, P1, P2, P3, 0.12)[1].toFixed(1));
    el.querySelector('[data-part="membrana-interossea"]').setAttribute('points', pts.join(' '));
    var cx = (dx + 302) / 2;
    var mano = el.querySelector('[data-part="mano"]');
    mano.querySelector('rect').setAttribute('x', (cx - 55).toFixed(1));
    mano.querySelector('ellipse').setAttribute('cx', (cx - 60 * (1 - 2 * t)).toFixed(1));
    mano.classList.toggle('scuro', t > 0.5); mano.classList.toggle('tono-2', t <= 0.5);
    if (t < 0.1) return '**Supinazione** (posizione anatomica): radio e ulna sono **paralleli**, il palmo guarda in avanti, il pollice è laterale.';
    if (t < 0.9) return 'La **testa del radio ruota** nella cavità ulnare prossimale; l\'estremità distale del radio si sposta **medialmente** e trascina la mano. **L\'ulna resta ferma.**';
    return '**Pronazione**: il radio **incrocia l\'ulna** e si porta medialmente; il palmo guarda indietro (si vede il dorso). L\'ulna non si è mossa.';
  }

  /* ---------- 7. Abduzione del braccio (slider) ---------- */
  var PERNO = [315, 170];
  function ruota(p, gradi) {
    var a = gradi * Math.PI / 180, dx = p[0] - PERNO[0], dy = p[1] - PERNO[1];
    return [PERNO[0] + dx * Math.cos(a) + dy * Math.sin(a), PERNO[1] - dx * Math.sin(a) + dy * Math.cos(a)];
  }
  function pt(p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }
  var ABDUZIONE = svg('0 0 560 520', 'Abduzione del braccio destro, vista posteriore',
    '<polygon class="deco" points="60,70 285,130 110,430"/>' +
    '<path class="deco-linea" style="stroke-width:10" d="M70 175 L262 118"/>' +
    '<text class="deco-testo" x="120" y="330">Scapola</text>' +
    '<polygon data-part="sovraspinato" class="colore-1" points=""/>' +
    '<g data-part="omero" class="tono-2"><circle cx="315" cy="170" r="26"/><rect x="303" y="190" width="24" height="190" rx="8"/><polygon points="296,378 334,378 340,396 290,396"/></g>' +
    '<path class="deco" d="M250 112 C270 95 320 92 335 108 C325 124 290 128 262 128 Z"/>' +
    '<polygon data-part="deltoide" class="colore-2 velato" points=""/>' +
    etichette(
      et(150, 60, 'Sovraspinato', { per: 'sovraspinato', ancora: 'middle' }) +
      et(300, 40, 'Deltoide', { per: 'deltoide' }) + guida('306,46 300,104') +
      et(330, 470, 'Omero', { per: 'omero' })
    )
  );
  function applicaAbduzione(el, v) {
    el.querySelector('[data-part="omero"]').setAttribute('transform', 'rotate(' + (-v) + ' 315 170)');
    var i1 = ruota([326, 146], v), i2 = ruota([338, 160], v);
    el.querySelector('[data-part="sovraspinato"]').setAttribute('points',
      '65,85 240,110 ' + pt(i1) + ' ' + pt(i2) + ' 248,138 75,160');
    var w = ruota([345, 178], v), tdel = ruota([330, 290], v), vm = ruota([303, 240], v);
    el.querySelector('[data-part="deltoide"]').setAttribute('points',
      '235,118 300,98 348,112 ' + pt(w) + ' ' + pt(tdel) + ' ' + pt(vm));
    var sov = el.querySelector('[data-part="sovraspinato"]'), del = el.querySelector('[data-part="deltoide"]');
    sov.classList.toggle('evidenziata', v > 0 && v <= 15);
    del.classList.toggle('evidenziata', v > 15);
    if (v === 0) return 'Braccio **addotto** lungo il fianco. Muovi lo slider o premi **Anima**.';
    if (v <= 15) return '**0–15°**: lavora il **sovraspinato**, che **inizia l\'abduzione**. Passa sotto l\'acromion e tira il tubercolo maggiore.';
    if (v <= 90) return '**15–90°**: il **deltoide** è il **principale abduttore**. Tira la tuberosità deltoidea verso spina, acromion e clavicola.';
    return '**Oltre 90°**: il **deltoide** continua l\'abduzione ("dai 15° ai 90° e oltre").';
  }

  var SCHEMI = [
    {
      id: 'gabbia',
      titolo: 'La gabbia toracica (vista anteriore)',
      descrizione: 'Le coste sono colorate per tipo: **blu** vere, **arancio** false, **verde** fluttuanti.',
      svg: gabbia,
      parti: {
        'manubrio': { nome: 'Manubrio dello sterno', descrizione: 'Porzione superiore dello sterno: incisure per le **clavicole** e per il **1° paio di coste**.' },
        'corpo-sterno': { nome: 'Corpo dello sterno', descrizione: 'Porzione centrale e allungata. Accoglie le cartilagini dalla **3ª alla 7ª costa** (la 2ª a cavallo con il manubrio).' },
        'processo-xifoideo': { nome: 'Processo xifoideo', descrizione: 'Porzione inferiore dello sterno, di forma molto **variabile**. Vi si inseriscono le fasce dei muscoli addominali.' },
        'coste-vere': { nome: 'Coste vere (1ª–7ª)', descrizione: 'Si articolano **direttamente con lo sterno** con la propria cartilagine costale.' },
        'coste-false': { nome: 'Coste false o spurie (8ª–10ª)', descrizione: 'Le cartilagini si fondono e si inseriscono sulla **7ª cartilagine costale**: raggiungono lo sterno **indirettamente**.' },
        'coste-fluttuanti': { nome: 'Coste fluttuanti (11ª–12ª)', descrizione: '**Non raggiungono lo sterno**. Dietro si articolano solo con il **corpo** della vertebra. Proteggono i reni.' },
        'cartilagini-costali': { nome: 'Cartilagini costali', descrizione: 'Proseguono l\'estremità anteriore delle coste. La loro **elasticità** permette i movimenti respiratori.' },
        'clavicola': { nome: 'Clavicola', descrizione: 'Osso a **S** orizzontale: unico ancoraggio osseo dell\'arto superiore allo scheletro assile.' }
      }
    },
    {
      id: 'scapola',
      titolo: 'La scapola',
      descrizione: 'A sinistra la faccia **posteriore**, a destra la faccia **anteriore** (costale).',
      svg: SCAPOLA,
      parti: {
        'fossa-sovraspinata': { nome: 'Fossa sovraspinata', descrizione: 'Sopra la spina. È occupata dal muscolo **sovraspinato**.' },
        'fossa-sottospinata': { nome: 'Fossa sottospinata (infraspinata)', descrizione: 'Sotto la spina, **più ampia**. È occupata dal muscolo **sottospinato**.' },
        'spina-scapola': { nome: 'Spina della scapola', descrizione: 'Sporgenza della faccia posteriore: sorge dall\'angolo mediale, sale lateralmente e termina con l\'**acromion**.' },
        'acromion': { nome: 'Acromion', descrizione: 'Processo **piatto** in cui termina la spina: è il **vertice della spalla**. Si articola con la clavicola.' },
        'margine-superiore': { nome: 'Margine superiore', descrizione: 'Margine in alto, con l\'**incisura scapolare**.' },
        'margine-mediale': { nome: 'Margine mediale (vertebrale)', descrizione: 'Margine rivolto verso la colonna.' },
        'margine-laterale': { nome: 'Margine laterale (ascellare)', descrizione: 'Margine rivolto verso l\'ascella. Da qui originano piccolo e grande rotondo.' },
        'angolo-inferiore': { nome: 'Angolo inferiore', descrizione: 'Il vertice in basso del triangolo scapolare.' },
        'cavita-glenoidea': { nome: 'Cavità glenoidea', descrizione: 'Superficie articolare **concava**, rivestita di cartilagine: accoglie la **testa dell\'omero**.' },
        'labbro-glenoideo': { nome: 'Labbro glenoideo', descrizione: 'Cercine **fibrocartilagineo** che aumenta la profondità della glenoide e migliora la congruenza.' },
        'collo-scapola': { nome: 'Collo della scapola', descrizione: 'Restringimento vicino alla glenoide: qui si inserisce la **capsula articolare**.' },
        'processo-coracoideo': { nome: 'Processo coracoideo', descrizione: 'Sporgenza **a dito**, medialmente e sopra la glenoide. Origine e inserzione di muscoli e legamenti.' },
        'fossa-sottoscapolare': { nome: 'Fossa sottoscapolare', descrizione: 'Concavità della faccia **anteriore**, occupata dal muscolo **sottoscapolare**.' }
      }
    },
    {
      id: 'omero',
      titolo: 'L\'omero',
      descrizione: 'A sinistra la vista **anteriore**, a destra quella **posteriore**.',
      svg: OMERO,
      parti: {
        'testa-omero': { nome: 'Testa dell\'omero', descrizione: 'Ampia superficie **sferica**, rivestita di cartilagine: si articola con la cavità glenoidea.' },
        'collo-anatomico': { nome: 'Collo anatomico', descrizione: '**Solco circolare** subito sotto la superficie articolare. Qui si inserisce la capsula.' },
        'collo-chirurgico': { nome: 'Collo chirurgico', descrizione: '**Restringimento** tra epifisi e diafisi: **sede frequente di fratture**.' },
        'tubercolo-maggiore': { nome: 'Tubercolo maggiore', descrizione: '**Laterale e posteriore**. Inserzione di sovraspinato, sottospinato e piccolo rotondo.' },
        'tubercolo-minore': { nome: 'Tubercolo minore', descrizione: 'Anteriore (il PDF dice antero-laterale). Inserzione del **sottoscapolare**.' },
        'solco-intertubercolare': { nome: 'Solco intertubercolare (bicipitale)', descrizione: 'Tra i due tubercoli. Ci scorre il **tendine del capo lungo del bicipite**, chiuso dal legamento trasverso.' },
        'diafisi': { nome: 'Diafisi', descrizione: 'Corpo dell\'omero, a **sezione triangolare**.' },
        'tuberosita-deltoidea': { nome: 'Tuberosità deltoidea', descrizione: 'Rilievo laterale della diafisi: inserzione del **deltoide**.' },
        'troclea': { nome: 'Troclea', descrizione: 'Superficie **mediale** a rocchetto: si articola con l\'**ulna**.' },
        'capitello': { nome: 'Capitello (condilo)', descrizione: 'Superficie **laterale** arrotondata: si articola con il **radio**.' },
        'fossa-coronoidea': { nome: 'Fossa coronoidea', descrizione: '**Anteriore**, sopra la troclea: accoglie il **processo coronoideo** dell\'ulna in flessione.' },
        'fossa-radiale': { nome: 'Fossa radiale', descrizione: '**Anteriore**, sopra il capitello: accoglie la **testa del radio**.' },
        'fossa-olecranica': { nome: 'Fossa olecranica', descrizione: '**Posteriore**: accoglie l\'**olecrano** dell\'ulna in estensione completa.' },
        'epicondilo-mediale': { nome: 'Epicondilo mediale', descrizione: 'Rilievo mediale dell\'epifisi distale: origine del **legamento collaterale ulnare**.' },
        'epicondilo-laterale': { nome: 'Epicondilo laterale', descrizione: 'Rilievo laterale dell\'epifisi distale: origine del **legamento collaterale radiale**.' }
      }
    },
    {
      id: 'cuffia',
      titolo: 'La spalla e la cuffia dei rotatori',
      descrizione: 'Tocca un muscolo per leggere **origine**, **inserzione** e **azione**. Il grande rotondo (tratteggiato) **non** fa parte della cuffia.',
      svg: CUFFIA,
      parti: {
        'sovraspinato': { nome: 'Sovraspinato', descrizione: '**Origine**: fossa sovraspinata.\n**Inserzione**: faccetta superiore del **tubercolo maggiore**, passando sotto l\'acromion.\n**Azione**: **inizia l\'abduzione** (primi 15°). Non è un rotatore in senso stretto.' },
        'sottospinato': { nome: 'Sottospinato', descrizione: '**Origine**: fossa sottospinata.\n**Inserzione**: faccia posteriore del **tubercolo maggiore**.\n**Azione**: **extra-rotatore** del braccio.' },
        'piccolo-rotondo': { nome: 'Piccolo rotondo', descrizione: '**Origine**: margine laterale della scapola.\n**Inserzione**: **tubercolo maggiore**, sotto il sottospinato.\n**Azione**: **extra-rotatore** del braccio.' },
        'sottoscapolare': { nome: 'Sottoscapolare', descrizione: '**Origine**: fossa sottoscapolare (faccia anteriore).\n**Inserzione**: **tubercolo minore**.\n**Azione**: **intra-rotatore** del braccio.' },
        'grande-rotondo': { nome: 'Grande rotondo (NON è cuffia)', descrizione: '**Origine**: margine laterale, sotto il piccolo rotondo.\n**Inserzione**: cresta del **tubercolo minore**, passando davanti, sotto il cavo ascellare.\n**Azione**: **intra-rotatore** ed **estensore**.\nNon si fonde con la capsula: per questo è escluso dalla cuffia.' }
      }
    },
    {
      id: 'gomito',
      titolo: 'Il gomito',
      descrizione: 'Tre articolazioni in **un\'unica capsula** (tratteggiata). Vista anteriore del gomito destro: il radio è laterale.',
      svg: GOMITO,
      parti: {
        'omero': { nome: 'Omero (epifisi distale)', descrizione: 'Porta la **troclea** (medialmente) e il **capitello** (lateralmente), con gli epicondili ai lati.' },
        'ulna': { nome: 'Ulna', descrizione: 'Osso **mediale** dell\'avambraccio. L\'incisura trocleare abbraccia la troclea.' },
        'radio': { nome: 'Radio', descrizione: 'Osso **laterale** dell\'avambraccio. La testa ruota nella prono-supinazione.' },
        'articolazione-omero-ulnare': { nome: 'Articolazione omero-ulnare', descrizione: '**Ginglimo angolare** (trocleartrosi): troclea + incisura trocleare. **Flessione ed estensione**; in estensione l\'olecrano si blocca nella fossa olecranica.' },
        'articolazione-omero-radiale': { nome: 'Articolazione omero-radiale', descrizione: 'Sferoide (enartrosi condiloidea, secondo il PDF): **capitello** + fossetta della **testa del radio**.' },
        'articolazione-radio-ulnare-prossimale': { nome: 'Articolazione radio-ulnare prossimale', descrizione: '**Ginglimo laterale** (trocoide): circonferenza della testa del radio + incisura radiale dell\'ulna. Permette la **prono-supinazione**.' },
        'legamento-anulare': { nome: 'Legamento anulare del radio', descrizione: '**Circonda la testa del radio** e la tiene contro l\'ulna. Se è lasso (bambino) la testa può sublussarsi.' },
        'legamento-collaterale-radiale': { nome: 'Legamento collaterale radiale (laterale)', descrizione: 'Dall\'**epicondilo laterale** al legamento anulare e all\'ulna.' },
        'legamento-collaterale-ulnare': { nome: 'Legamento collaterale ulnare (mediale)', descrizione: 'Tre fasci (anteriore, posteriore, **trasverso di Cooper**) dall\'**epicondilo mediale** a olecrano e processo coronoideo.' },
        'capsula-articolare': { nome: 'Capsula articolare', descrizione: '**Unica capsula** che racchiude tutte e tre le articolazioni del gomito.' }
      }
    },
    {
      id: 'prono-supinazione',
      titolo: 'La prono-supinazione',
      descrizione: 'Muovi lo slider: il **radio** incrocia l\'**ulna**, che resta ferma.',
      svg: PRONO,
      parti: {
        'ulna': { nome: 'Ulna', descrizione: 'Osso mediale. Nella prono-supinazione **resta ferma**.' },
        'radio': { nome: 'Radio', descrizione: 'Osso laterale. La testa ruota; l\'estremità distale **incrocia l\'ulna** in pronazione.' },
        'membrana-interossea': { nome: 'Membrana interossea', descrizione: 'Unisce radio e ulna: è una **sindesmosi**.' },
        'mano': { nome: 'Mano', descrizione: 'Segue il radio: in supinazione il palmo è in avanti, in pronazione si vede il dorso.' }
      },
      slider: { etichetta: 'Pronazione', min: 0, max: 100, passo: 1, valore: 0, unita: '%', estremi: ['Supinazione', 'Pronazione'], applica: applicaProno }
    },
    {
      id: 'abduzione',
      titolo: 'L\'abduzione del braccio',
      descrizione: 'Muovi lo slider da 0° a 120°: nei primi **15°** lavora il **sovraspinato**, poi il **deltoide**.',
      svg: ABDUZIONE,
      parti: {
        'sovraspinato': { nome: 'Sovraspinato', descrizione: '**Inizia l\'abduzione** del braccio nei primi **15°**. Dalla fossa sovraspinata al tubercolo maggiore.' },
        'deltoide': { nome: 'Deltoide', descrizione: '**Principale abduttore** dai **15° ai 90° e oltre**. Da spina, acromion e clavicola alla tuberosità deltoidea.' },
        'omero': { nome: 'Omero', descrizione: 'Ruota nella cavità glenoidea (articolazione gleno-omerale, enartrosi).' }
      },
      slider: { etichetta: 'Abduzione', min: 0, max: 120, passo: 1, valore: 0, unita: '°', estremi: ['0°', '120°'], applica: applicaAbduzione }
    }
  ];

  /* ======================================================================
     FLASHCARD
     ====================================================================== */
  var FLASHCARD = [
    { fronte: 'Da che cosa è formata la gabbia toracica?', retro: 'Dietro: **12 vertebre toraciche**. Davanti: lo **sterno**. Ai lati: **12 paia di coste**.' },
    { fronte: 'Quali sono le tre parti dello sterno?', retro: '**Manubrio**, **corpo** e **processo xifoideo**.' },
    { fronte: 'Con che cosa si articola il manubrio dello sterno?', retro: 'Con le **clavicole** e con il **primo paio di coste** (tramite le sue incisure).' },
    { fronte: 'Che cosa ha di particolare il processo xifoideo?', retro: 'Ha forma **molto variabile** (a freccia, arrotondato, forato, bifido). Vi si inseriscono le **fasce dei muscoli addominali**.' },
    { fronte: 'Che cosa sono le coste vere?', retro: 'Le coste **1ª–7ª**: si articolano **direttamente con lo sterno** tramite la propria cartilagine costale.' },
    { fronte: 'Dove si articolano 1ª, 2ª e 3ª–7ª costa sullo sterno?', retro: '**1ª** sul manubrio; **2ª** a cavallo tra manubrio e corpo; **3ª–7ª** sul corpo.' },
    { fronte: 'Che cosa sono le coste false?', retro: 'Le coste **8ª–10ª**: le cartilagini si fondono e si inseriscono sulla **7ª cartilagine costale**. Raggiungono lo sterno **indirettamente**.' },
    { fronte: 'Che cosa sono le coste fluttuanti?', retro: 'Le coste **11ª e 12ª**: **non raggiungono lo sterno**, danno flessibilità e proteggono posteriormente i **reni**.' },
    { fronte: 'Come si articolano posteriormente le coste fluttuanti?', retro: '**Solo con il corpo** della rispettiva vertebra, **senza** articolazione con il processo trasverso.' },
    { fronte: 'Che cosa succede alle coste in inspirazione?', retro: 'Si **sollevano**: aumentano i diametri **antero-posteriore** e **trasversale** del torace.' },
    { fronte: 'Che cosa permette i movimenti respiratori della gabbia toracica?', retro: 'Le **articolazioni vertebrocostali** posteriori e l\'**elasticità delle cartilagini costali** anteriori.' },
    { fronte: 'Perché la clavicola è così importante?', retro: 'È l\'**unico punto di ancoraggio osseo** tra arto superiore e **scheletro assile**.' },
    { fronte: 'Con che cosa si articolano le due estremità della clavicola?', retro: '**Sternale** → incisura clavicolare del manubrio (sternoclavicolare). **Acromiale** → acromion (acromioclavicolare).' },
    { fronte: 'Che cos\'è la linea emiclaveare?', retro: 'La linea sagittale per il **punto medio della clavicola**. Riferimento clinico: l\'apice del cuore è circa 1 cm all\'interno.' },
    { fronte: 'Dove si trova la scapola e con che cosa si articola?', retro: 'Sulla faccia posteriore del torace, **dalla 2ª alla 7ª costa**. **Non** si articola con le coste: è sospesa tra i muscoli.' },
    { fronte: 'Che cosa divide la spina della scapola?', retro: 'La faccia posteriore in **fossa sovraspinata** (sopra) e **fossa sottospinata** (sotto, più ampia).' },
    { fronte: 'Che cos\'è l\'acromion?', retro: 'Il processo **piatto** in cui termina la spina della scapola: forma il **vertice della spalla**.' },
    { fronte: 'Quali sono i margini della scapola?', retro: '**Superiore** (con l\'incisura scapolare), **mediale** (vertebrale), **laterale** (ascellare).' },
    { fronte: 'A che cosa serve il labbro glenoideo?', retro: 'È un cercine **fibrocartilagineo** che **aumenta la profondità** della cavità glenoidea e migliora la congruenza articolare.' },
    { fronte: 'Che cos\'è il processo coracoideo?', retro: 'Una robusta sporgenza **a dito**, medialmente e sopra la glenoide: origine e inserzione di muscoli e legamenti.' },
    { fronte: 'Collo anatomico e collo chirurgico dell\'omero: dove sono?', retro: '**Anatomico**: solco subito sotto la testa. **Chirurgico**: restringimento tra epifisi e diafisi, **sede frequente di fratture**.' },
    { fronte: 'Che cosa scorre nel solco intertubercolare?', retro: 'Il **tendine del capo lungo del bicipite brachiale**. Il legamento trasverso chiude il solco in un canale osteo-fibroso.' },
    { fronte: 'Dove si inserisce il deltoide?', retro: 'Sulla **tuberosità deltoidea** dell\'omero.' },
    { fronte: 'Con che cosa si articolano troclea e capitello?', retro: '**Troclea** (mediale) → **ulna**. **Capitello** (laterale) → **radio**.' },
    { fronte: 'Quali fosse ha l\'epifisi distale dell\'omero?', retro: '**Coronoidea** (ant., processo coronoideo), **radiale** (ant., testa del radio), **olecranica** (post., olecrano).' },
    { fronte: 'Come si classifica l\'articolazione gleno-omerale?', retro: '**Enartrosi** (sferoide): la più mobile del corpo, ma a scapito della stabilità.' },
    { fronte: 'Dove si inserisce la capsula della spalla?', retro: 'Tra il **collo della scapola** e il **collo anatomico** dell\'omero. È ampia e lassa, soprattutto nel recesso inferiore.' },
    { fronte: 'Che cosa fa il legamento coraco-acromiale?', retro: 'Dal coracoide all\'acromion: forma un **arco osteofibroso** che protegge la spalla dagli urti dall\'alto.' },
    { fronte: 'Che cosa ancorano i legamenti conoide e trapezoide?', retro: 'Il **processo coracoideo** alla **faccia inferiore della clavicola** (legamenti coraco-clavicolari).' },
    { fronte: 'Quali muscoli formano la cuffia dei rotatori?', retro: '**Sovraspinato**, **sottospinato**, **piccolo rotondo**, **sottoscapolare**.' },
    { fronte: 'Che cosa fa il sovraspinato?', retro: 'Dalla fossa sovraspinata alla faccetta superiore del tubercolo maggiore: **inizia l\'abduzione** nei primi **15°**.' },
    { fronte: 'Quali muscoli della cuffia sono extra-rotatori?', retro: '**Sottospinato** e **piccolo rotondo**.' },
    { fronte: 'Quale muscolo della cuffia è intra-rotatore e dove si inserisce?', retro: 'Il **sottoscapolare**: sul **tubercolo minore**.' },
    { fronte: 'Perché il grande rotondo non fa parte della cuffia?', retro: 'Va anteriormente alla **cresta del tubercolo minore** e **non si fonde con la capsula**. È intra-rotatore ed estensore.' },
    { fronte: 'Che cosa fa il deltoide?', retro: 'È il **principale abduttore** dai **15° ai 90° e oltre**. Fasci anteriori: flessione e intra-rotazione; posteriori: estensione ed extra-rotazione.' },
    { fronte: 'Che cos\'è l\'articolazione scapolo-toracica?', retro: 'Una **sinsarcosi**: senza capsula né cartilagine. Scorrimento tra le fasce di **sottoscapolare** e **dentato anteriore**.' },
    { fronte: 'Quali articolazioni contiene il gomito?', retro: '**Omero-ulnare**, **omero-radiale**, **radio-ulnare prossimale**, in **un\'unica capsula**.' },
    { fronte: 'Classificazione e movimento dell\'omero-ulnare?', retro: '**Ginglimo angolare** (trocleartrosi): **flessione ed estensione**.' },
    { fronte: 'Classificazione e movimento della radio-ulnare prossimale?', retro: '**Ginglimo laterale** (trocoide): **prono-supinazione**.' },
    { fronte: 'Che cosa fa il legamento anulare del radio?', retro: '**Circonda la testa del radio** e la mantiene contro l\'incisura radiale dell\'ulna.' },
    { fronte: 'Perché nei bambini si può sublussare la testa del radio?', retro: 'Legamenti **anulare e quadrato** lassi: una **trazione improvvisa** (gioco del "vola vola") sfila la testa dal legamento anulare.' },
    { fronte: 'Che cosa fa il blocco meccanico dell\'estensione del gomito?', retro: 'In estensione completa l\'**olecrano** si incastra nella **fossa olecranica** dell\'omero.' },
    { fronte: 'Che cosa succede a radio e ulna nella pronazione?', retro: 'La testa del radio ruota; il radio distale **incrocia l\'ulna** e va medialmente con la mano. **L\'ulna resta ferma.**' },
    { fronte: 'Che cos\'è il disco articolare del polso?', retro: 'Fibrocartilagine **triangolare** tra processo stiloideo dell\'ulna e incisura ulnare del radio: separa l\'ulna dal **carpo**.' },
    { fronte: 'Quali ossa del carpo si articolano nella radio-carpica?', retro: '**Scafoide** e **semilunare** con il radio; **piramidale** con il disco articolare.' },
    { fronte: 'Che cosa passa nel tunnel carpale?', retro: 'I **tendini dei muscoli flessori** e il **nervo mediano**, sotto il **retinacolo dei flessori**.' }
  ];

  /* ======================================================================
     QUIZ
     ====================================================================== */
  var QUIZ = [
    /* --- multipla --- */
    { tipo: 'multipla', domanda: 'Quali coste raggiungono lo sterno indirettamente, tramite la 7ª cartilagine costale?',
      opzioni: ['8ª–10ª (false)', '1ª–7ª (vere)', '11ª–12ª (fluttuanti)', 'Solo la 2ª'], corretta: 0,
      spiegazione: 'Le **coste false (8ª–10ª)** fondono le cartilagini e si inseriscono sulla **7ª cartilagine costale**. Le vere vanno direttamente allo sterno, le fluttuanti non ci arrivano.' },
    { tipo: 'multipla', domanda: 'Dove si articola la 2ª costa?',
      opzioni: ['A cavallo tra manubrio e corpo dello sterno', 'Sul manubrio', 'Sul processo xifoideo', 'Sulla 7ª cartilagine costale'], corretta: 0,
      spiegazione: 'La **1ª** costa va sul manubrio, la **2ª** a **cavallo tra manubrio e corpo**, la 3ª–7ª sul corpo.' },
    { tipo: 'multipla', domanda: 'Che cosa aumenta quando le coste si sollevano in inspirazione?',
      opzioni: ['I diametri antero-posteriore e trasversale', 'Solo il diametro verticale', 'Solo il diametro trasversale', 'Nessun diametro'], corretta: 0,
      spiegazione: 'Sollevandosi, le coste ampliano i diametri **antero-posteriore e trasversale** della gabbia toracica.' },
    { tipo: 'multipla', domanda: 'Con quale struttura si articola l\'estremità acromiale della clavicola?',
      opzioni: ['Acromion della scapola', 'Manubrio dello sterno', 'Processo coracoideo', 'Testa dell\'omero'], corretta: 0,
      spiegazione: 'L\'estremità **acromiale** (laterale) si articola con l\'**acromion** (articolazione acromioclavicolare). La sternale va al manubrio.' },
    { tipo: 'multipla', domanda: 'Quale muscolo occupa la fossa sottospinata?',
      opzioni: ['Sottospinato', 'Sovraspinato', 'Sottoscapolare', 'Grande rotondo'], corretta: 0,
      spiegazione: 'La **fossa sottospinata** è occupata dal **sottospinato**. Il sottoscapolare sta nella fossa sottoscapolare, sulla faccia anteriore.' },
    { tipo: 'multipla', domanda: 'Quale parte dell\'omero è sede frequente di fratture?',
      opzioni: ['Collo chirurgico', 'Collo anatomico', 'Troclea', 'Tubercolo minore'], corretta: 0,
      spiegazione: 'Il **collo chirurgico**, restringimento tra epifisi e diafisi, è sede frequente di fratture.' },
    { tipo: 'multipla', domanda: 'Che cosa scorre nel solco intertubercolare?',
      opzioni: ['Il tendine del capo lungo del bicipite', 'Il nervo mediano', 'Il tendine del sovraspinato', 'Il legamento coraco-omerale'], corretta: 0,
      spiegazione: 'Nel **solco bicipitale**, chiuso dal legamento trasverso, scorre il **tendine del capo lungo del bicipite brachiale**.' },
    { tipo: 'multipla', domanda: 'Quale fossa dell\'omero accoglie l\'olecrano?',
      opzioni: ['Fossa olecranica (posteriore)', 'Fossa coronoidea (anteriore)', 'Fossa radiale (anteriore)', 'Fossa sottoscapolare'], corretta: 0,
      spiegazione: 'L\'**olecrano** entra nella **fossa olecranica**, sulla faccia **posteriore**, in estensione completa.' },
    { tipo: 'multipla', domanda: 'Come si classifica l\'articolazione gleno-omerale?',
      opzioni: ['Enartrosi', 'Ginglimo angolare', 'Trocoide', 'Condiloartrosi'], corretta: 0,
      spiegazione: 'La gleno-omerale è un\'**enartrosi** (sferoide): la più mobile del corpo, poco stabile.' },
    { tipo: 'multipla', domanda: 'Quale legamento forma un arco osteofibroso che protegge la spalla dall\'alto?',
      opzioni: ['Coraco-acromiale', 'Coraco-omerale', 'Conoide', 'Gleno-omerale superiore'], corretta: 0,
      spiegazione: 'Il **coraco-acromiale** va dal coracoide all\'acromion e forma l\'arco osteofibroso superiore.' },
    { tipo: 'multipla', domanda: 'Quale muscolo inizia l\'abduzione del braccio nei primi 15°?',
      opzioni: ['Sovraspinato', 'Deltoide', 'Sottospinato', 'Grande rotondo'], corretta: 0,
      spiegazione: 'Il **sovraspinato** inizia l\'abduzione (0–15°); poi il **deltoide** diventa il principale abduttore.' },
    { tipo: 'multipla', domanda: 'Dove si inserisce il sottoscapolare?',
      opzioni: ['Tubercolo minore', 'Tubercolo maggiore', 'Tuberosità deltoidea', 'Cresta del tubercolo maggiore'], corretta: 0,
      spiegazione: 'Il **sottoscapolare** si inserisce sul **tubercolo minore**: è l\'unico della cuffia che non va sul maggiore.' },
    { tipo: 'multipla', domanda: 'Che tipo di articolazione è la radio-ulnare prossimale?',
      opzioni: ['Ginglimo laterale (trocoide)', 'Ginglimo angolare', 'Enartrosi', 'Sinsarcosi'], corretta: 0,
      spiegazione: 'La **radio-ulnare prossimale** è un **ginglimo laterale** (trocoide) e permette la **prono-supinazione**.' },
    { tipo: 'multipla', domanda: 'Quali ossa del carpo si articolano direttamente con il radio?',
      opzioni: ['Scafoide e semilunare', 'Piramidale e semilunare', 'Solo il piramidale', 'Scafoide e piramidale'], corretta: 0,
      spiegazione: '**Scafoide e semilunare** si articolano con il radio; il **piramidale** con il disco articolare.' },
    { tipo: 'multipla', domanda: 'Che cosa passa nel tunnel carpale?',
      opzioni: ['Tendini dei flessori e nervo mediano', 'Tendini degli estensori', 'Il tendine del bicipite', 'L\'arteria radiale e il nervo ulnare'], corretta: 0,
      spiegazione: 'Sotto il **retinacolo dei flessori** passano i **tendini dei muscoli flessori** e il **nervo mediano**.' },

    /* --- vero/falso --- */
    { tipo: 'verofalso', domanda: 'La scapola si articola direttamente con le coste.', vero: false,
      spiegazione: 'Falso. La scapola è **sospesa nel contesto muscolare** e non si articola con le coste: scivola sulla parete toracica (scapolo-toracica).' },
    { tipo: 'verofalso', domanda: 'Le coste fluttuanti si articolano con il processo trasverso della vertebra.', vero: false,
      spiegazione: 'Falso. Le coste **11ª e 12ª** si articolano **solo con il corpo** della vertebra.' },
    { tipo: 'verofalso', domanda: 'Il grande rotondo fa parte della cuffia dei rotatori.', vero: false,
      spiegazione: 'Falso. Il grande rotondo **non si fonde con la capsula**: va alla cresta del tubercolo minore. Non fa parte della cuffia.' },
    { tipo: 'verofalso', domanda: 'Nella pronazione l\'ulna resta ferma e il radio la incrocia.', vero: true,
      spiegazione: 'Vero. Il radio distale **incrocia l\'ulna** e si porta medialmente; l\'**ulna resta fissa**.' },
    { tipo: 'verofalso', domanda: 'La troclea dell\'omero si articola con il radio.', vero: false,
      spiegazione: 'Falso. La **troclea** si articola con l\'**ulna**; il **capitello** con il radio.' },
    { tipo: 'verofalso', domanda: 'Le tre articolazioni del gomito sono racchiuse in un\'unica capsula.', vero: true,
      spiegazione: 'Vero. Omero-ulnare, omero-radiale e radio-ulnare prossimale condividono **un\'unica capsula**.' },
    { tipo: 'verofalso', domanda: 'L\'articolazione scapolo-toracica ha capsula e cartilagine articolare.', vero: false,
      spiegazione: 'Falso. È una **sinsarcosi**: manca di capsula e cartilagine. È uno scorrimento tra le fasce di sottoscapolare e dentato anteriore.' },
    { tipo: 'verofalso', domanda: 'Il disco articolare del polso separa la testa dell\'ulna dal carpo.', vero: true,
      spiegazione: 'Vero. La **fibrocartilagine triangolare** separa la testa dell\'ulna dalle ossa del **carpo**.' },

    /* --- associa --- */
    { tipo: 'associa', domanda: 'Abbina ogni muscolo della cuffia alla sua inserzione.',
      coppie: [
        { sinistra: 'Sovraspinato', destra: 'Faccetta superiore del tubercolo maggiore' },
        { sinistra: 'Sottospinato', destra: 'Faccia posteriore del tubercolo maggiore' },
        { sinistra: 'Piccolo rotondo', destra: 'Tubercolo maggiore, sotto il sottospinato' },
        { sinistra: 'Sottoscapolare', destra: 'Tubercolo minore' }
      ],
      spiegazione: 'Tre muscoli vanno sul **tubercolo maggiore** (sovraspinato in alto, sottospinato dietro, piccolo rotondo sotto). Il **sottoscapolare** va sul **minore**.' },
    { tipo: 'associa', domanda: 'Abbina ogni articolazione del gomito alla sua classificazione.',
      coppie: [
        { sinistra: 'Omero-ulnare', destra: 'Ginglimo angolare (trocleartrosi)' },
        { sinistra: 'Omero-radiale', destra: 'Sferoide (enartrosi condiloidea)' },
        { sinistra: 'Radio-ulnare prossimale', destra: 'Ginglimo laterale (trocoide)' }
      ],
      spiegazione: 'Omero-ulnare = **ginglimo angolare**; omero-radiale = **sferoide**; radio-ulnare prossimale = **trocoide**.' },
    { tipo: 'associa', domanda: 'Abbina ogni fossa dell\'omero alla struttura che accoglie.',
      coppie: [
        { sinistra: 'Fossa coronoidea', destra: 'Processo coronoideo dell\'ulna' },
        { sinistra: 'Fossa radiale', destra: 'Testa del radio' },
        { sinistra: 'Fossa olecranica', destra: 'Olecrano dell\'ulna' }
      ],
      spiegazione: '**Coronoidea** e **radiale** sono anteriori; l\'**olecranica** è posteriore e accoglie l\'olecrano.' },
    { tipo: 'associa', domanda: 'Abbina ogni tipo di costa al modo in cui raggiunge lo sterno.',
      coppie: [
        { sinistra: 'Coste vere (1ª–7ª)', destra: 'Direttamente, con la propria cartilagine' },
        { sinistra: 'Coste false (8ª–10ª)', destra: 'Indirettamente, sulla 7ª cartilagine' },
        { sinistra: 'Coste fluttuanti (11ª–12ª)', destra: 'Non lo raggiungono' }
      ],
      spiegazione: 'Vere → **direttamente**; false → **indirettamente**; fluttuanti → **mai**.' },
    { tipo: 'associa', domanda: 'Abbina ogni legamento della spalla alle strutture che collega.',
      coppie: [
        { sinistra: 'Coraco-omerale', destra: 'Coracoide → collo dell\'omero' },
        { sinistra: 'Coraco-acromiale', destra: 'Coracoide → acromion' },
        { sinistra: 'Conoide e trapezoide', destra: 'Coracoide → faccia inferiore della clavicola' }
      ],
      spiegazione: 'Tutti partono dal **coracoide**: coraco-omerale → omero (sospensorio), coraco-acromiale → acromion (arco), conoide e trapezoide → clavicola.' },

    /* --- clicca --- */
    { tipo: 'clicca', domanda: 'Indica le coste fluttuanti.', schema: 'gabbia', parte: 'coste-fluttuanti',
      spiegazione: 'Le **coste fluttuanti** (11ª–12ª) sono le più basse e restano libere davanti.' },
    { tipo: 'clicca', domanda: 'Indica il processo xifoideo.', schema: 'gabbia', parte: 'processo-xifoideo',
      spiegazione: 'Il **processo xifoideo** è la porzione inferiore dello sterno.' },
    { tipo: 'clicca', domanda: 'Indica l\'acromion.', schema: 'scapola', parte: 'acromion',
      spiegazione: 'L\'**acromion** è il processo piatto in cui termina la spina: il vertice della spalla.' },
    { tipo: 'clicca', domanda: 'Indica il processo coracoideo.', schema: 'scapola', parte: 'processo-coracoideo',
      spiegazione: 'Il **processo coracoideo** è la sporgenza a dito sopra e medialmente alla glenoide, ben visibile davanti.' },
    { tipo: 'clicca', domanda: 'Indica il collo chirurgico dell\'omero.', schema: 'omero', parte: 'collo-chirurgico',
      spiegazione: 'Il **collo chirurgico** è il restringimento tra epifisi prossimale e diafisi, sotto i tubercoli.' },
    { tipo: 'clicca', domanda: 'Indica la fossa olecranica.', schema: 'omero', parte: 'fossa-olecranica',
      spiegazione: 'La **fossa olecranica** è sulla faccia **posteriore** dell\'epifisi distale.' },
    { tipo: 'clicca', domanda: 'Indica il muscolo della cuffia che è intra-rotatore.', schema: 'cuffia', parte: 'sottoscapolare',
      spiegazione: 'Il **sottoscapolare**, sulla faccia anteriore della scapola, è l\'intra-rotatore della cuffia.' },
    { tipo: 'clicca', domanda: 'Indica il legamento anulare del radio.', schema: 'gomito', parte: 'legamento-anulare',
      spiegazione: 'Il **legamento anulare** circonda la testa del radio e la tiene contro l\'ulna.' },
    { tipo: 'clicca', domanda: 'Indica l\'articolazione che permette la prono-supinazione.', schema: 'gomito', parte: 'articolazione-radio-ulnare-prossimale',
      spiegazione: 'È la **radio-ulnare prossimale** (trocoide), tra testa del radio e incisura radiale dell\'ulna.' }
  ];

  /* ======================================================================
     DOMANDE D'ESAME
     ====================================================================== */
  var ESAME = [
    {
      domanda: 'Descrivi la gabbia toracica: componenti, classificazione delle coste e biomeccanica respiratoria.',
      risposta: 'La gabbia toracica protegge cuore, polmoni ed esofago. È formata dalle **12 vertebre toraciche** dietro, dallo **sterno** davanti (manubrio, corpo, processo xifoideo) e da **12 paia di coste**. Ogni costa si articola dietro con corpi e processi trasversi delle vertebre e davanti prosegue con una cartilagine costale. Le **coste vere (1ª–7ª)** si articolano direttamente con lo sterno: la 1ª sul manubrio, la 2ª tra manubrio e corpo, le altre sul corpo. Le **false (8ª–10ª)** fondono le cartilagini sulla 7ª cartilagine e arrivano allo sterno indirettamente. Le **fluttuanti (11ª–12ª)** non raggiungono lo sterno e dietro si articolano solo con il corpo vertebrale. Grazie alle articolazioni vertebrocostali e all\'elasticità delle cartilagini, in **inspirazione** le coste si sollevano e aumentano i diametri antero-posteriore e trasversale; in espirazione tornano a riposo.',
      puntiChiave: ['Vertebre, sterno (3 parti), 12 paia di coste', 'Coste vere: dirette (1ª manubrio, 2ª a cavallo, 3ª–7ª corpo)', 'Coste false: sulla 7ª cartilagine', 'Fluttuanti: libere, solo corpo vertebrale, proteggono i reni', 'Inspirazione: coste su, aumentano diametri AP e trasversale']
    },
    {
      domanda: 'Descrivi la scapola: posizione, facce, margini, angoli e processi.',
      risposta: 'La scapola è un osso piatto triangolare sulla faccia posteriore del torace, dalla **2ª alla 7ª costa**; è sospesa tra i muscoli e **non si articola con le coste**. La **faccia posteriore** ha la **spina**, che dall\'angolo mediale sale lateralmente e termina con l\'**acromion**, vertice della spalla; la spina separa la **fossa sovraspinata** dalla **sottospinata**, più ampia. La **faccia anteriore** ha la **fossa sottoscapolare**. I margini sono superiore (con l\'incisura scapolare), mediale e laterale; gli angoli inferiore e laterale. L\'angolo laterale porta la **cavità glenoidea**, concava e cartilaginea, approfondita dal **labbro glenoideo**; il **collo** accoglie la capsula; il **processo coracoideo**, a dito, sta sopra e medialmente alla glenoide.',
      puntiChiave: ['2ª–7ª costa; nessuna articolazione con le coste', 'Spina, acromion, fosse sovra- e sottospinata', 'Fossa sottoscapolare anteriore', 'Margini e angoli; incisura scapolare', 'Glenoide + labbro glenoideo; collo; coracoide']
    },
    {
      domanda: 'Descrivi l\'omero: epifisi prossimale, diafisi ed epifisi distale.',
      risposta: 'L\'omero è l\'osso lungo del braccio. In alto ha la **testa** sferica, il **collo anatomico** subito sotto la superficie articolare e il **collo chirurgico**, restringimento tra epifisi e diafisi, sede frequente di fratture. Il **tubercolo maggiore** è laterale e posteriore e accoglie i tendini della cuffia; il **tubercolo minore** è anteriore. Tra i due il **solco intertubercolare** contiene il tendine del capo lungo del bicipite. La **diafisi** è triangolare e porta la **tuberosità deltoidea**. In basso la **troclea** (mediale) si articola con l\'ulna e il **capitello** (laterale) con il radio; sopra ci sono le fosse **coronoidea** e **radiale** davanti e **olecranica** dietro; ai lati gli **epicondili** mediale e laterale.',
      puntiChiave: ['Testa, collo anatomico vs chirurgico (fratture)', 'Tubercoli maggiore e minore, solco bicipitale', 'Diafisi triangolare, tuberosità deltoidea', 'Troclea ↔ ulna, capitello ↔ radio', 'Fosse coronoidea, radiale, olecranica; epicondili']
    },
    {
      domanda: 'Descrivi l\'articolazione della spalla e la cuffia dei rotatori. Perché il grande rotondo ne è escluso?',
      risposta: 'La **gleno-omerale** è un\'**enartrosi** tra testa dell\'omero e cavità glenoidea, ampliata dal labbro glenoideo. È la più mobile del corpo ma poco stabile. La **capsula** è ampia e lassa e va dal collo della scapola al collo anatomico. I legamenti sono i **gleno-omerali** (anteriori), il **coraco-omerale** (sospensorio), il **coraco-acromiale** (arco protettivo) e i **coraco-clavicolari** conoide e trapezoide. La stabilità dipende dalla **cuffia dei rotatori**, i cui tendini si fondono con la capsula: **sovraspinato** (fossa sovraspinata → faccetta superiore del tubercolo maggiore; inizia l\'abduzione nei primi 15°), **sottospinato** e **piccolo rotondo** (extra-rotatori, sul tubercolo maggiore), **sottoscapolare** (intra-rotatore, sul tubercolo minore). Il **grande rotondo** va anteriormente alla cresta del tubercolo minore e **non si fonde con la capsula**: per questo non fa parte della cuffia. Il **deltoide** è il principale abduttore dai 15° ai 90° e oltre.',
      puntiChiave: ['Enartrosi mobile ma instabile; capsula lassa', 'Legamenti gleno-omerali, coraco-omerale, coraco-acromiale, conoide e trapezoide', '4 muscoli della cuffia: origine, inserzione, azione', 'Grande rotondo escluso: non si fonde con la capsula', 'Sovraspinato 0–15°, deltoide 15–90° e oltre']
    },
    {
      domanda: 'Descrivi il gomito, l\'avambraccio con la prono-supinazione e il polso.',
      risposta: 'Il gomito ha **tre articolazioni in un\'unica capsula**: **omero-ulnare** (ginglimo angolare, flesso-estensione; in estensione l\'olecrano si blocca nella fossa olecranica), **omero-radiale** (capitello e fossetta del radio) e **radio-ulnare prossimale** (trocoide, prono-supinazione), stabilizzata dai legamenti **anulare** e quadrato. I legamenti **collaterale radiale** e **ulnare** (tre fasci, con il trasverso di Cooper) partono dagli epicondili. Nel bambino una trazione improvvisa può **sublussare la testa del radio**. Radio (laterale) e ulna (mediale) sono uniti dalla **membrana interossea**. In **pronazione** il radio ruota e incrocia l\'ulna, che **resta ferma**. Al polso il **disco articolare** separa l\'ulna dal carpo; la **radio-carpica** è una condiloartrosi tra radio, disco e scafoide, semilunare, piramidale. Il **retinacolo dei flessori** forma il **tunnel carpale**, con i tendini flessori e il nervo mediano.',
      puntiChiave: ['Tre articolazioni, una capsula; classificazioni', 'Legamento anulare; sublussazione nel bambino', 'Collaterali radiale e ulnare (Cooper)', 'Prono-supinazione: il radio incrocia, l\'ulna è ferma', 'Disco articolare, radio-carpica, tunnel carpale']
    }
  ];

  /* ======================================================================
     TRAPPOLE
     ====================================================================== */
  var TRAPPOLE = [
    { a: 'Coste false (8ª–10ª)', b: 'Coste fluttuanti (11ª–12ª)',
      differenza: 'Le **false** raggiungono lo sterno **indirettamente**, tramite la 7ª cartilagine costale. Le **fluttuanti** **non lo raggiungono mai** e dietro si articolano solo con il corpo vertebrale.' },
    { a: 'Collo anatomico', b: 'Collo chirurgico',
      differenza: 'Il **collo anatomico** è il solco **subito sotto la testa**, dove si inserisce la capsula. Il **collo chirurgico** è il restringimento **più in basso**, tra epifisi e diafisi: è lì che avvengono spesso le **fratture**.' },
    { a: 'Tubercolo maggiore', b: 'Tubercolo minore',
      differenza: 'Il **maggiore** è laterale e posteriore: vi si inseriscono **sovraspinato, sottospinato e piccolo rotondo**. Il **minore** è anteriore: vi si inserisce il **sottoscapolare** (e sulla sua cresta il grande rotondo).' },
    { termini: ['Intra-rotatori', 'Extra-rotatori'],
      differenza: '**Intra-rotatori**: **sottoscapolare** (cuffia) e **grande rotondo** (fuori cuffia); anche i fasci anteriori del deltoide. **Extra-rotatori**: **sottospinato** e **piccolo rotondo**; anche i fasci posteriori del deltoide. Il **sovraspinato** non è un rotatore: inizia l\'abduzione.' },
    { a: 'Troclea ↔ ulna', b: 'Capitello ↔ radio',
      differenza: 'La **troclea** è **mediale** e si articola con l\'**ulna** (omero-ulnare). Il **capitello** è **laterale** e si articola con il **radio** (omero-radiale). Non invertirli!' },
    { termini: ['Fossa coronoidea', 'Fossa radiale', 'Fossa olecranica'],
      differenza: '**Coronoidea**: anteriore, per il processo coronoideo dell\'ulna. **Radiale**: anteriore, per la testa del radio. **Olecranica**: **posteriore**, per l\'olecrano dell\'ulna.' },
    { a: 'Scapola', b: 'Coste',
      differenza: 'La scapola **poggia** sulle coste (dalla 2ª alla 7ª) ma **non si articola** con esse. Si muove grazie alla **scapolo-toracica**, che è una sinsarcosi (scorrimento tra muscoli), non un\'articolazione vera.' },
    { a: 'Sovraspinato', b: 'Deltoide',
      differenza: 'Il **sovraspinato** **inizia** l\'abduzione (primi **15°**). Il **deltoide** è il **principale abduttore** dai **15° ai 90° e oltre**.' },
    { a: 'Grande rotondo', b: 'Piccolo rotondo',
      differenza: 'Entrambi originano dal margine laterale. Il **piccolo rotondo** va al **tubercolo maggiore**, è **extra-rotatore** e fa parte della cuffia. Il **grande rotondo** va alla **cresta del tubercolo minore**, è **intra-rotatore** ed estensore e **non** fa parte della cuffia.' },
    { a: 'Ginglimo angolare', b: 'Ginglimo laterale',
      differenza: '**Angolare** = omero-ulnare: flessione ed estensione. **Laterale** (trocoide) = radio-ulnare prossimale: prono-supinazione.' },
    { a: 'Radio', b: 'Ulna',
      differenza: 'L\'**ulna** è **mediale**, grande in alto e stretta in basso, e resta **ferma** nella prono-supinazione. Il **radio** è **laterale**, stretto in alto e largo in basso, e **ruota** incrociando l\'ulna.' },
    { a: 'Carpo', b: 'Tarso',
      differenza: 'Il **carpo** è al **polso** (scafoide, semilunare, piramidale…). Il **tarso** è nel **piede**. Il PDF scrive "tarso/carpo" parlando del polso: è il carpo.' }
  ];

  ANATOMIA.registra({
    id: 'arto-superiore',
    numero: 2,
    titolo: 'Gabbia toracica e arto superiore',
    colore: '#4a5bd4',
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M12 7c-3 0-6 1-7 3M12 7c3 0 6 1 7 3M12 11c-3 0-5 1-6 3M12 11c3 0 5 1 6 3M12 15c-2 0-4 1-5 2.5M12 15c2 0 4 1 5 2.5"/></svg>',
    teoria: TEORIA,
    schemi: SCHEMI,
    flashcard: FLASHCARD,
    quiz: QUIZ,
    domandeEsame: ESAME,
    trappole: TRAPPOLE
  });
})();
