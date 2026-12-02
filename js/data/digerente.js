/* 1 — Apparato digerente
   Fonte: materiale/anatomia.pdf, capitoli "L'Apparato Digerente: Dalla Cavità Orale agli Organi Accessori"
   e "L'Apparato Digerente: Organizzazione Generale, Stomaco, Intestino, Fegato e Strumentazione Endoscopica",
   uniti in un'unica sezione senza ripetizioni. */
(function () {
  'use strict';

  var S = ANATOMIA.svgUtil, svg = S.svg, et = S.et, guida = S.guida, etichette = S.etichette, puntini = S.puntini;

  /* ======================================================================
     TEORIA
     ====================================================================== */
  var TEORIA = [
    {
      titolo: 'Organizzazione generale del canale digerente',
      blocchi: [
        { tipo: 'p', testo: 'L\'apparato digerente consente l\'**assunzione** degli alimenti, la **masticazione**, la **digestione** (meccanica e chimica) e l\'**assorbimento** dei nutrienti. Infine **elimina** i materiali di rifiuto.' },
        { tipo: 'p', testo: 'È formato da un **canale alimentare continuo**, che va dalla **bocca** all\'**ano**, e da **organi accessori**: **ghiandole salivari, fegato, cistifellea e pancreas**. Gli organi accessori rilasciano secreti fondamentali per la digestione.' },
        { tipo: 'p', testo: 'Il **tubo digerente** ha una **struttura di base comune** a tutti i tratti (esofago, stomaco, intestino). In ogni zona questa struttura è adattata alla funzione.' },
        { tipo: 'sottotitolo', testo: 'Mesentere, peritoneo e organi retroperitoneali' },
        { tipo: 'lista', voci: [
          '**Mesentere**: membrana connettivale che **avvolge e sostiene l\'intestino**. È la via di transito di **vasi sanguigni** (arterie e vene mesenteriche), **vasi linfatici** e **nervi**.',
          '**Peritoneo**: **sacco sieroso** ampio, capiente e lasso, che riveste gli organi **sotto il diaframma**. Il **fegato** è incluso nel peritoneo; solo la porzione superiore resta libera, a contatto con il diaframma.',
          '**Organi retroperitoneali**: si trovano **fuori dal sacco peritoneale**, come i **reni**.'
        ]},
        { tipo: 'sottotitolo', testo: 'Le tonache della parete' },
        { tipo: 'p', testo: 'Dall\'esterno verso il lume, la parete ha tonache distinte:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Tonaca muscolare esterna**: muscolatura **liscia**, involontaria, regolata dal **sistema nervoso autonomo**. Ha uno **strato longitudinale esterno** (lungo il tubo) e uno **strato circolare interno** (ad anello).',
          '**Tonaca sottomucosa e mucosa**: strati interni ricchi di **pliche** e **villi**. I villi sono numerosissimi nell\'**intestino tenue**, per aumentare al massimo la superficie di assorbimento.'
        ]},
        { tipo: 'sottotitolo', testo: 'I movimenti intestinali' },
        { tipo: 'lista', voci: [
          '**Peristalsi**: spinge il contenuto **in avanti**. Il passaggio del bolo fa contrarre la muscolatura **circolare**, che crea una **strozzatura dietro** il bolo, e la muscolatura **longitudinale** nel verso opposto. Il contenuto avanza **indipendentemente dalla gravità**.',
          '**Segmentazione**: tipica di **tenue e crasso**. Muscolatura circolare e longitudinale si contraggono **insieme, in modo alternato**. Ne risulta un forte **rimescolamento** e un\'ulteriore frammentazione del cibo: così tutto il contenuto entra in contatto con i **villi**.'
        ]},
        { tipo: 'ricorda', testo: '**Peristalsi** = far **avanzare** il contenuto. **Segmentazione** = **rimescolare** il contenuto per assorbirlo.' }
      ]
    },
    {
      titolo: 'La cavità orale',
      blocchi: [
        { tipo: 'p', testo: 'È il **primo tratto** del canale digerente. Serve ad **assumere**, **masticare** e **rimescolare** il cibo. Ha due porzioni:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Vestibolo della bocca**: fessura tra **labbra e guance** all\'esterno e **arcate gengivodentali** all\'interno. Ha la forma di un **ferro di cavallo**.',
          '**Cavità orale propriamente detta**: delimitata ai lati e davanti dalle **arcate gengivodentali**, in alto dal **palato** (che la separa dalle cavità nasali) e in basso dal **pavimento muscolo-membranoso**. Dietro comunica con la **faringe** attraverso l\'**istmo delle fauci**.'
        ]},
        { tipo: 'sottotitolo', testo: 'Il palato' },
        { tipo: 'lista', voci: [
          '**Palato duro**: i **due terzi anteriori**. Ha uno **scheletro osseo**: i **processi palatini dell\'osso mascellare** e la **lamina orizzontale dell\'osso palatino**. È rivestito da mucosa con **ghiandole palatine** (salivari minori).',
          '**Palato molle**: il **terzo posteriore**. **Non ha scheletro osseo**: si regge su una struttura connettivale, l\'**aponeurosi palatina**. Ha una porzione orizzontale e una verticale, che termina in basso con un margine libero: l\'**uvola**.'
        ]},
        { tipo: 'p', testo: 'Dalla base del palato molle partono **due pieghe mucose per lato**: l\'**arco palatoglosso** (anteriore) e l\'**arco palatofaringeo** (posteriore). Tra i due archi si trova la **tonsilla palatina**: un accumulo di **tessuto linfoide** con funzione di protezione e difesa immunitaria.' },
        { tipo: 'sottotitolo', testo: 'Il pavimento della bocca' },
        { tipo: 'p', testo: 'È una struttura **muscolo-membranosa**, visibile sollevando la lingua. Sotto la lingua c\'è il **solco sottolinguale**, con:' },
        { tipo: 'lista', voci: [
          '**Freno linguale**: pieghetta mucosa che ancora la faccia inferiore della lingua al pavimento.',
          '**Caruncola sottolinguale**: rilievo ovale ai lati del freno. Qui **sboccano i dotti** di alcune ghiandole salivari.',
          '**Pieghe sottolinguali**: sollevamenti della mucosa dovuti alla **ghiandola sottolinguale**.'
        ]},
        { tipo: 'p', testo: 'I muscoli del pavimento sono principalmente **due**, entrambi **pari**:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Muscolo miloioideo**: origina dalla **linea miloioidea della mandibola**. Si inserisce sull\'**osso ioide** e sul **rafe fibroso miloioideo** (mediano). Forma un vero "**ventaglio**" che **sostiene la lingua** e **solleva l\'osso ioide**.',
          '**Muscolo genioioideo**: sta **sopra il miloioideo** (si vede togliendo il miloioideo). Origina dalle **spine mentali** (apofisi geni) della mandibola e si inserisce sull\'**osso ioide**. Tira l\'osso ioide **in avanti e in alto** durante **deglutizione** e **fonazione**.'
        ]},
        { tipo: 'ricorda', testo: '**Milo**ioideo: dalla linea **milo**ioidea, più in basso, "a ventaglio". **Genio**ioideo: dalle apofisi **geni** (spine mentali), più in alto.' }
      ]
    },
    {
      titolo: 'La lingua',
      blocchi: [
        { tipo: 'p', testo: 'È un organo **muscolo-membranoso mobile**. Serve per **masticazione**, **deglutizione**, **fonazione** e percezione **gustativa** e **tattile**. Si divide in tre parti:' },
        { tipo: 'lista', voci: [
          '**Apice**: parte anteriore arrotondata. A riposo tocca gli **incisivi inferiori**.',
          '**Corpo**: porzione superiore, liscia o ruvida per le papille. È separato dalla radice da una struttura a **V rovesciata**: il **solco terminale**. Sulla faccia inferiore (ventrale) ci sono il **freno linguale**, i **vasi** in trasparenza e le **pliche fimbriate**.',
          '**Radice**: porzione posteriore, ad andamento **verticale**, ancorata all\'**osso ioide**. Ha rilievi linfoidi (**follicoli linguali**) che formano la **tonsilla linguale**. Davanti si collega all\'**epiglottide** con le **pieghe glosso-epiglottiche** (mediana e laterali).'
        ]},
        { tipo: 'sottotitolo', testo: 'Le papille linguali (superficie superiore del corpo)' },
        { tipo: 'lista', voci: [
          '**Papille filiformi**: sottili e filamentose. **Non hanno recettori gustativi**: sono **meccanocettori** (funzione tattile).',
          '**Papille circumvallate** (o vallate): **grandi**, disposte **lungo il solco terminale**. Sono circondate da un "**vallo**" in cui sboccano ghiandole salivari (**ghiandole di von Ebner**). Sulle pareti laterali hanno molti **calici gustativi** (gemme gustative).',
          '**Papille fungiformi**: a forma di **fungo**, distribuite su **apice e dorso**. Hanno **calici gustativi**.',
          '**Papille folliate**: sui **margini laterali e posteriori**. Anche loro hanno **gemme gustative**.'
        ]},
        { tipo: 'ricorda', testo: 'Solo le **filiformi** sono **senza** gemme gustative (funzione tattile). **Circumvallate, fungiformi e folliate** hanno le gemme gustative.' },
        { tipo: 'sottotitolo', testo: 'I muscoli della lingua' },
        { tipo: 'lista', voci: [
          '**Muscoli estrinseci**: origine **esterna** alla lingua (es. stiloideo, osso ioide, mandibola) e inserzione nella lingua. Permettono i **movimenti ampi**: protrusione, retrusione, innalzamento e abbassamento.',
          '**Muscoli intrinseci**: origine e inserzione **interamente dentro** la lingua. **Cambiano la forma** della lingua: arrotondamento, appiattimento, curvatura.'
        ]}
      ]
    },
    {
      titolo: 'Le ghiandole salivari',
      blocchi: [
        { tipo: 'p', testo: 'Producono la **saliva**. La saliva **lubrifica** il cibo e mantiene **umida** la mucosa orale. Contiene l\'enzima **amilasi salivare** (inizia la scissione di **carboidrati e amidi**), un enzima con **funzione antibatterica** e **muco**.' },
        { tipo: 'verifica', testo: 'Il PDF chiama l\'enzima antibatterico della saliva "**isozima**".', testi: 'Nei testi l\'enzima antibatterico della saliva è il **lisozima**.' },
        { tipo: 'p', testo: 'Si distinguono ghiandole salivari **minori** (come le ghiandole palatine) e **maggiori**. Le maggiori sono tre.' },
        { tipo: 'sottotitolo', testo: '1. Parotide' },
        { tipo: 'lista', voci: [
          'È la **più grande**. Sta lateralmente, nella **loggia parotidea**, delimitata da **arco zigomatico**, **meato acustico esterno**, **ramo della mandibola** e **muscolo massetere**.',
          'Secrezione **prevalentemente sierosa**. È divisa in lobuli da setti connettivali.',
          'Il suo dotto è il **dotto di Stenone** (o parotideo). Attraversa il **muscolo buccinatore** e sbocca nel **vestibolo della bocca**, all\'altezza del **secondo molare superiore**.'
        ]},
        { tipo: 'sottotitolo', testo: '2. Sottomandibolare' },
        { tipo: 'lista', voci: [
          'Sta nella **loggia sottomandibolare**. Ha un **corpo**, esterno al muscolo miloioideo, e un **prolungamento** che si porta in cavità orale.',
          'Secrezione **mista, prevalentemente sierosa**.',
          'Il suo dotto è il **dotto di Wharton**: sbocca alla **caruncola sottolinguale**.'
        ]},
        { tipo: 'sottotitolo', testo: '3. Sottolinguale' },
        { tipo: 'lista', voci: [
          'È formata da **più unità ghiandolari** sotto il **solco sottolinguale**, **sopra il miloioideo**.',
          'Secrezione **mista, prevalentemente mucosa**.',
          'Ha un **dotto maggiore**, il **dotto di Bartolino**, che sbocca alla **caruncola sottolinguale**. Ha poi **numerosi dotti minori**, i **dotti di Rivino**, che sboccano direttamente lungo la **piega sottolinguale**.'
        ]},
        { tipo: 'ricorda', testo: '**Stenone** → vestibolo, al **2° molare superiore**. **Wharton** e **Bartolino** → **caruncola** sottolinguale. **Rivino** → **piega** sottolinguale.' }
      ]
    },
    {
      titolo: 'La faringe e l\'anello di Waldeyer',
      blocchi: [
        { tipo: 'p', testo: 'Organo cavo **muscolo-membranoso**, **comune** all\'apparato digerente e a quello respiratorio. Va dalla **base del cranio** alla **sesta vertebra cervicale**. Ha tre tratti:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Rinofaringe**: tratto superiore. Comunica con le **cavità nasali** (coane). Contiene l\'**orifizio tubarico**, sbocco della **tuba di Eustachio** (o tuba uditiva), che serve all\'equilibrio pressorio dell\'orecchio medio. Sul tetto c\'è la **tonsilla faringea**.',
          '**Orofaringe**: tratto intermedio. Comunica con la **cavità orale** attraverso l\'**istmo delle fauci**.',
          '**Laringofaringe**: tratto inferiore. Comunica con la **laringe** davanti e con l\'**esofago** dietro.'
        ]},
        { tipo: 'p', testo: 'L\'**anello linfatico di Waldeyer** è l\'insieme delle tonsille **faringea**, **tubariche**, **palatine** e **linguale**. È la **prima linea di difesa** immunitaria contro i patogeni.' },
        { tipo: 'p', testo: 'La muscolatura comprende i **muscoli costrittori**, che stringono il lume e spingono il bolo, e i **muscoli elevatori**, che sollevano la faringe. Lavorano in modo coordinato per avviare la **peristalsi**.' },
        { tipo: 'ricorda', testo: 'Anello di Waldeyer = tonsille **faringea**, **tubariche**, **palatine**, **linguale**.' }
      ]
    },
    {
      titolo: 'L\'esofago',
      blocchi: [
        { tipo: 'p', testo: 'Canale muscolo-membranoso lungo **circa 25 cm**. Collega la **faringe** allo **stomaco**. Scorre **dietro la trachea** e attraversa il **diaframma** tramite l\'**orifizio esofageo**.' },
        { tipo: 'p', testo: 'La parete ha uno strato muscolare **circolare** e uno **longitudinale**. Producono le **onde peristaltiche** che fanno scendere il bolo.' },
        { tipo: 'p', testo: 'All\'innesto con lo stomaco c\'è il **cardias** (sfintere esofageo inferiore). È una valvola che impedisce il **reflusso** del contenuto gastrico acido. Se funziona male, ad esempio nell\'**ernia iatale**, l\'acido provoca **bruciore** e lesioni della mucosa esofagea.' }
      ]
    },
    {
      titolo: 'Lo stomaco',
      blocchi: [
        { tipo: 'p', testo: 'Organo **sacciforme cavo** situato sotto il diaframma, tra **esofago** e **duodeno**. È chiuso all\'ingresso e all\'uscita da **sfinteri** muscolari. Compie la **digestione meccanica e chimica**: il cibo si trasforma in **chimo**, una poltiglia liquida.' },
        { tipo: 'p', testo: 'Lo stomaco **non compie un vero assorbimento** dei nutrienti. È un centro di **rimescolamento** e di **digestione chimica**.' },
        { tipo: 'sottotitolo', testo: 'Divisione anatomica' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Cardias**: regione d\'ingresso e sfintere esofageo inferiore.',
          '**Fondo**: porzione superiore a **cupola**, sopra il livello del cardias.',
          '**Corpo**: porzione **centrale e più ampia**.',
          '**Regione pilorica**: comprende l\'**antro pilorico** e il **canale pilorico**. Termina con il **piloro**, lo sfintere che regola il passaggio del chimo nel duodeno e previene il **reflusso duodenale**.'
        ]},
        { tipo: 'p', testo: 'La **piccola curvatura** è rivolta **medialmente**, verso il fegato. La **grande curvatura** è rivolta **lateralmente**, verso milza e pancreas.' },
        { tipo: 'p', testo: 'La parete ha numerose **pliche mucose**, che permettono la distensione. Ha **tre strati muscolari**: **circolare**, **longitudinale** e uno **obliquo** in più. Servono a un rimescolamento meccanico vigoroso.' },
        { tipo: 'sottotitolo', testo: 'Cellule e succhi gastrici' },
        { tipo: 'p', testo: 'Le ghiandole gastriche secernono **circa 1 litro** di succo gastrico a ogni pasto. Il succo contiene **acido cloridrico** ed **enzimi** come la pepsina, che demoliscono le macromolecole.' },
        { tipo: 'lista', voci: [
          '**Cellule parietali**: **acido cloridrico (HCl)** e **fattore intrinseco**, essenziale per assorbire la **vitamina B12**.',
          '**Cellule principali**: **pepsinogeno**, che l\'ambiente acido converte in **pepsina** attiva per digerire le **proteine**.',
          '**Cellule enteroendocrine (cellule G)**: **gastrina**, ormone che stimola la secrezione acida ed enzimatica.',
          '**Cellule mucose**: abbondante **muco** protettivo.'
        ]},
        { tipo: 'verifica', testo: 'Il PDF dà due valori diversi per il pH gastrico: **2-3** (per effetto dell\'HCl) in un punto e **1,5** in un altro.', testi: 'Controlla sul libro quale valore usa il tuo corso. In genere i testi descrivono il contenuto gastrico come fortemente acido, con pH intorno a **1,5–2**.' },
        { tipo: 'sottotitolo', testo: 'Protezione della mucosa, reflusso ed ernia iatale' },
        { tipo: 'p', testo: 'Il **muco** (idrofobo) riveste lo stomaco con una **pellicola protettiva**. Così i succhi gastrici non digeriscono la parete. Se il muco manca o è alterato si formano le **ulcere**.' },
        { tipo: 'p', testo: 'Se lo sfintere funziona male, oppure se lo stomaco **risale sopra il diaframma** (**ernia iatale**), gli acidi gastrici risalgono e danno il tipico **bruciore**.' },
        { tipo: 'ricorda', testo: '**Parietali** → HCl + fattore intrinseco. **Principali** → pepsinogeno. **G** → gastrina. **Mucose** → muco.' }
      ]
    },
    {
      titolo: 'L\'intestino tenue',
      blocchi: [
        { tipo: 'p', testo: 'È lungo **circa 7 metri**. Qui si **completa la digestione chimica** e avviene l\'**assorbimento di quasi tutti i nutrienti**. Ha tre tratti:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Duodeno**: primo tratto, a forma di **"C"**. Nella sua concavità accoglie la **testa del pancreas**. Riceve i **secreti biliari e pancreatici**.',
          '**Digiuno**: tratto intermedio, dove l\'assorbimento dei nutrienti è **massimo**.',
          '**Ileo**: ultimo tratto. Si collega all\'intestino crasso tramite la **valvola ileocecale**.'
        ]},
        { tipo: 'verifica', testo: 'Il PDF indica per il duodeno una lunghezza di **circa 8 cm**.', testi: 'Nei testi il duodeno misura **circa 25 cm**.' },
        { tipo: 'sottotitolo', testo: 'La neutralizzazione del chimo' },
        { tipo: 'p', testo: 'Nel duodeno si riversano **bile** e **succo pancreatico**, ricchi di **bicarbonato** (una soluzione tampone). Neutralizzano subito l\'acidità del chimo che arriva dallo stomaco e portano il pH a valori **neutri: 7,5–8**.' },
        { tipo: 'sottotitolo', testo: 'Struttura e motilità' },
        { tipo: 'lista', voci: [
          '**Villi intestinali**: estroflessioni della mucosa **a forma di dito**, rivestite da **enterociti** e riccamente vascolarizzate. Servono all\'assorbimento.',
          '**Movimenti**: **peristalsi** (spinta del chimo in avanti) e **segmentazione** (rimescolamento che favorisce l\'assorbimento).',
          '**Placche di Peyer**: **tessuto linfoide** (difesa).',
          '**Ghiandole di Brunner**: nel **duodeno**. Secernono **muco basico** che neutralizza l\'acidità del chimo.'
        ]},
        { tipo: 'ricorda', testo: '**Peyer** = tessuto **linfoide**. **Brunner** = **muco basico**, solo nel **duodeno**.' }
      ]
    },
    {
      titolo: 'L\'intestino crasso e il riassorbimento dell\'acqua',
      blocchi: [
        { tipo: 'p', testo: 'È l\'**ultimo tratto** del canale digerente. Riassorbe **acqua ed elettroliti** e alcune **vitamine**, e **compatta le feci**.' },
        { tipo: 'lista', voci: [
          '**Cieco e appendice**: il cieco è la prima porzione, **sotto la valvola ileocecale**. Da lì parte l\'**appendice vermiforme**, con funzione immunitaria e difensiva.',
          '**Colon ascendente**: sale **a destra** fino alla **flessura colica destra** (o **epatica**).',
          '**Colon trasverso**: attraversa l\'addome fino alla **flessura colica sinistra** (o **splenica**).',
          '**Colon discendente**: scende **verticalmente a sinistra**.',
          '**Colon sigmoideo**: tratto a forma di **"S"** che scende verso il **bacino**.',
          '**Retto**: tratto terminale. **Accumula le feci** prima dell\'espulsione attraverso l\'**ano**. Nel tratto finale l\'espulsione è regolata da muscolatura circolare **volontaria**.'
        ]},
        { tipo: 'p', testo: 'Le **tenie del colon** sono **bande longitudinali** di muscolatura che percorrono l\'intestino crasso.' },
        { tipo: 'sottotitolo', testo: 'Il riassorbimento dell\'acqua' },
        { tipo: 'p', testo: 'Il contenuto che arriva nel crasso è **molto liquido**, per l\'acqua e i succhi secreti lungo il percorso. Il crasso riassorbe l\'acqua in eccesso: **circa il 90%**.' },
        { tipo: 'p', testo: 'Se il processo si interrompe, per **infezioni batteriche** o patologie come la **celiachia**, l\'acqua non viene riassorbita e compare la **diarrea**.' },
        { tipo: 'ricorda', testo: 'Tenue = assorbe i **nutrienti**. Crasso = riassorbe l\'**acqua** (circa 90%).' }
      ]
    },
    {
      titolo: 'Il fegato',
      blocchi: [
        { tipo: 'p', testo: 'È la **ghiandola più grande** del corpo e il **più grande organo pieno** dell\'addome. Si trova nell\'**ipocondrio destro**, nell\'**epigastrio** e in parte nell\'**ipocondrio sinistro**. È rivestito da una **capsula connettivale** che manda setti all\'interno e lo divide in **lobi** e **lobuli**.' },
        { tipo: 'lista', voci: [
          '**Lobi**: **destro** (il più voluminoso), **sinistro**, **quadrato** e **caudato** (visibili posteriormente).',
          '**Legamenti** (fissazione): **falciforme**, **coronario**, **triangolari**, **rotondo** (residuo della **vena ombelicale**) e **piccolo omento**.'
        ]},
        { tipo: 'sottotitolo', testo: 'Doppio afflusso e ilo epatico' },
        { tipo: 'p', testo: 'L\'**ilo epatico** è il punto di ingresso e uscita dei vasi. In **entrata** il fegato riceve due vasi:' },
        { tipo: 'lista', voci: [
          '**Arteria epatica**: sangue **arterioso ossigenato**.',
          '**Vena porta**: sangue **venoso ricco di nutrienti**, raccolto da **stomaco, intestino, pancreas e milza** (circolazione mesenterica).'
        ]},
        { tipo: 'p', testo: 'In **uscita** c\'è il **dotto coledoco**: porta la bile al **duodeno** e sbocca nella **papilla duodenale** insieme al dotto pancreatico.' },
        { tipo: 'verifica', testo: 'Nel PDF dall\'ilo epatico esce direttamente il **dotto coledoco**.', testi: 'Nei testi dall\'ilo escono i **dotti epatici destro e sinistro**. Questi formano il **dotto epatico comune**, che unendosi al **dotto cistico** forma il **coledoco**.' },
        { tipo: 'sottotitolo', testo: 'Il lobulo epatico' },
        { tipo: 'p', testo: 'Il parenchima è organizzato in **unità funzionali esagonali**: i **lobuli epatici**.' },
        { tipo: 'lista', voci: [
          '**Triade portale**: agli **angoli** (vertici) del lobulo. È formata da un ramo della **vena porta**, un ramo dell\'**arteria epatica** (arteria interlobulare) e un **dotto biliare** (interlobulare).',
          '**Sinusoidi epatici**: canali vascolari con **pori molto ampi**, tra le colonne di **epatociti**. Qui si mescolano sangue **venoso (70%)** e **arterioso (30%)**.',
          '**Vena centrolobulare**: al **centro** di ogni lobulo. Raccoglie il sangue filtrato e lo porta alla **vena cava inferiore**.'
        ]},
        { tipo: 'ricorda', testo: 'Nel lobulo il sangue scorre dalla **periferia** (triadi portali) al **centro** (vena centrolobulare).' },
        { tipo: 'sottotitolo', testo: 'Le cellule del fegato' },
        { tipo: 'lista', voci: [
          '**Epatociti**: producono la **bile** e svolgono moltissime funzioni metaboliche e di **detossificazione**. Estraggono nutrienti, sintetizzano **glicogeno** e metabolizzano i **farmaci** (tramite il **citocromo P450**). Demoliscono i **globuli rossi vecchi**: il ferro e i cataboliti formano la **bilirubina**, che dà alla bile il tipico colore **verde**.',
          '**Cellule di Kupffer**: **macrofagi** del fegato.',
          '**Cellule di Ito**: negli **spazi sinusoidali**. Dopo **insulti cronici** (epatopatie, abuso di alcol o farmaci) producono un **eccesso di tessuto connettivo fibroso**. La struttura del lobulo si altera e si arriva alla **cirrosi epatica**: fegato **nodulare e fibrotico**.'
        ]},
        { tipo: 'verifica', testo: 'Il PDF definisce le cellule di Ito "**staminali epatiche**": cellule progenitrici che mantengono il ricambio degli epatociti. (Altrove cita anche "cellule di stoccaggio lipidico".)', testi: 'Nei testi le cellule di Ito sono le **cellule stellate**: fanno da **riserva di lipidi e vitamina A** e sono le responsabili della **fibrosi**. Non sono le cellule staminali del fegato.' },
        { tipo: 'sottotitolo', testo: 'Vie biliari e colecisti' },
        { tipo: 'p', testo: 'La bile prodotta dagli epatociti scorre nei **dotti biliari** e poi nei **dotti epatici** (destro e sinistro). Viene **accumulata e concentrata** nella **cistifellea** (colecisti). Poi arriva al **duodeno** attraverso il **dotto coledoco**. Nel duodeno **emulsiona i grassi**.' },
        { tipo: 'p', testo: 'La cistifellea è un **serbatoio** della bile. Con i **calcoli biliari** si può rimuovere chirurgicamente: il coledoco viene collegato direttamente al duodeno. La digestione continua normalmente; serve solo un\'**alimentazione più regolare**.' }
      ]
    },
    {
      titolo: 'Il pancreas',
      blocchi: [
        { tipo: 'p', testo: 'Ghiandola **anficrina**: è sia **esocrina** sia **endocrina**. È adagiata nella **concavità a "C" del duodeno**. Si divide in **testa, collo, corpo e coda**.' },
        { tipo: 'lista', voci: [
          '**Componente endocrina**: le **isole di Langerhans**. Producono **insulina** (abbassa la glicemia) e **glucagone** (alza la glicemia).',
          '**Componente esocrina**: produce **enzimi digestivi** fondamentali. Li porta al duodeno con il **dotto pancreatico principale (di Wirsung)** e l\'eventuale **dotto accessorio (di Santorini)**. Questi sboccano rispettivamente alla **papilla duodenale maggiore** (insieme al **coledoco**) e alla **papilla duodenale minore**. Il succo pancreatico completa la digestione e **neutralizza l\'acidità gastrica**.'
        ]},
        { tipo: 'ricorda', testo: '**Wirsung** = dotto **principale** → papilla **maggiore**, insieme al coledoco. **Santorini** = dotto **accessorio** → papilla **minore**.' }
      ]
    },
    {
      titolo: 'Il metabolismo energetico: glicogeno e diete',
      blocchi: [
        { tipo: 'lista', voci: [
          '**Riserve di glicogeno**: il glucosio in eccesso viene accumulato come **glicogeno**, prima nei **muscoli** e poi nel **fegato**.',
          '**Diete troppo drastiche**: l\'organismo esaurisce in fretta il glicogeno epatico e muscolare. Per produrre glucosio intacca **prima la massa muscolare** (convertire le proteine muscolari è più semplice che attingere ai lipidi) e **solo dopo la massa grassa**. Se la dieta non è graduale si rischiano importanti **squilibri metabolici**.'
        ]},
        { tipo: 'verifica', testo: 'Secondo il PDF, esaurito il glicogeno, l\'organismo consuma **prima i muscoli** e solo dopo il grasso.', testi: 'Nei testi di fisiologia, esaurito il glicogeno, l\'organismo usa **insieme** i **lipidi** del tessuto adiposo (la principale riserva di energia) e le **proteine** (per produrre glucosio).' }
      ]
    },
    {
      titolo: 'Strumentazione endoscopica',
      blocchi: [
        { tipo: 'p', testo: 'La lezione ha approfondito l\'applicazione **ingegneristica** e **clinica** dei dispositivi endoscopici.' },
        { tipo: 'lista', voci: [
          '**Gastroscopia e colonscopia**: gli strumenti hanno una **microcamera ad altissima definizione** e **canali operativi flessibili** per inserire pinze e accessori.',
          '**Pinze da biopsia**: pinzette molto **piccole e delicate**. Prelevano minuscoli frammenti di mucosa (es. per diagnosticare la **celiachia**) **senza cauterizzare**, per non alterare il campione istologico. Il sanguinamento è minimo.',
          '**Anse diatermiche e pinze a radiofrequenza**: servono ad asportare i **polipi** (neoformazioni benigne o potenzialmente maligne). Hanno sistemi elettrici che **tagliano e cauterizzano insieme**, per evitare emorragie.'
        ]},
        { tipo: 'p', testo: '**Criticità ingegneristiche**: lo strumento deve essere abbastanza **flessibile** e di **diametro ridotto** da percorrere il tubo digerente senza **lesioni** o **perforazioni** della parete. Conta soprattutto con tessuti patologici o infiammati, come nel **morbo di Crohn**.' },
        { tipo: 'ricorda', testo: 'Biopsia → **non** cauterizza (il campione resta intatto). Polipectomia → **taglia e cauterizza** (niente emorragia).' }
      ]
    }
  ];

  /* ======================================================================
     SCHEMI
     ====================================================================== */

  /* ---------- 1. Canale digerente intero ---------- */
  var P_CANALE = {
    'p-bocca': 'M300 30 L300 66',
    'p-faringe': 'M300 66 L300 125',
    'p-esofago': 'M300 125 L300 230 C300 258 312 278 330 290',
    'p-cardias': 'M330 290 L348 300',
    'p-stomaco': 'M348 300 C385 268 448 280 452 330 C456 380 400 415 340 416',
    'p-piloro': 'M340 416 L318 416',
    'p-duodeno': 'M318 416 C262 416 238 428 238 460 C238 492 270 503 320 500',
    'p-digiuno': 'M320 500 C350 500 360 530 345 560 L245 560 C215 560 215 600 245 600 L375 600',
    'p-ileo': 'M375 600 C405 600 405 640 375 640 L240 640 C222 640 222 690 214 690',
    'p-valvola': 'M214 690 L185 690',
    'p-ascendente': 'M185 690 L185 540 C185 530 190 525 200 525',
    'p-trasverso': 'M200 525 L420 525',
    'p-discendente': 'M420 525 C430 525 435 530 435 540 L435 680',
    'p-sigmoideo': 'M435 680 C435 730 395 700 360 720 C330 735 305 730 300 750',
    'p-retto': 'M300 750 L300 792'
  };
  var percorsiCanale = Object.keys(P_CANALE).map(function (id) {
    return '<path id="' + id + '" class="percorso" d="' + P_CANALE[id] + '"/>';
  }).join('');

  var SVG_CANALE = svg('0 0 600 810', 'Schema del canale digerente intero',
    '<path data-part="colon-ascendente" class="tratto w26" d="M185 700 L185 540 C185 530 190 525 200 525"/>' +
    '<path data-part="colon-trasverso" class="tratto w26" d="M200 525 L420 525"/>' +
    '<path data-part="colon-discendente" class="tratto w26" d="M420 525 C430 525 435 530 435 540 L435 680"/>' +
    '<path data-part="colon-sigmoideo" class="tratto w26" d="' + P_CANALE['p-sigmoideo'] + '"/>' +
    '<path data-part="retto" class="tratto w26" d="M300 752 L300 790"/>' +
    '<path data-part="cieco" class="tratto w26" d="M185 704 L185 734"/>' +
    '<path data-part="appendice" class="tratto w8" d="M181 748 C175 765 165 776 151 783"/>' +
    '<ellipse data-part="bocca" class="tono-2" cx="300" cy="42" rx="48" ry="24"/>' +
    '<path data-part="faringe" class="tratto w26" d="M300 66 L300 125"/>' +
    '<path data-part="esofago" class="tratto w18" d="' + P_CANALE['p-esofago'] + '"/>' +
    '<path data-part="stomaco" d="M345 288 C352 255 420 245 455 275 C485 300 490 360 465 395 C440 425 380 432 340 430 L340 402 C362 397 372 372 366 342 C361 320 352 309 345 303 Z"/>' +
    '<circle data-part="cardias" class="scuro" cx="340" cy="296" r="10"/>' +
    '<rect data-part="piloro" class="scuro" x="318" y="402" width="20" height="28" rx="6"/>' +
    '<path data-part="duodeno" class="tratto w18" d="' + P_CANALE['p-duodeno'] + '"/>' +
    '<path data-part="digiuno" class="tratto w12" d="' + P_CANALE['p-digiuno'] + '"/>' +
    '<path data-part="ileo" class="tratto w12" d="' + P_CANALE['p-ileo'] + '"/>' +
    '<circle data-part="valvola-ileocecale" class="scuro" cx="205" cy="690" r="10"/>' +
    percorsiCanale +
    etichette(
      et(238, 50, 'Bocca', { per: 'bocca', ancora: 'end' }) +
      et(272, 103, 'Faringe', { per: 'faringe', ancora: 'end' }) +
      et(282, 200, 'Esofago', { per: 'esofago', ancora: 'end' }) +
      et(398, 236, 'Cardias', { per: 'cardias', ancora: 'middle' }) + guida('372,240 346,286') +
      et(420, 352, 'Stomaco', { per: 'stomaco', ancora: 'middle' }) +
      et(304, 396, 'Piloro', { per: 'piloro', ancora: 'end' }) +
      et(222, 466, 'Duodeno', { per: 'duodeno', ancora: 'end' }) +
      et(455, 503, 'Colon trasverso', { per: 'colon-trasverso', ancora: 'middle' }) +
      et(300, 587, 'Digiuno', { per: 'digiuno', ancora: 'middle' }) +
      et(300, 628, 'Ileo', { per: 'ileo', ancora: 'middle' }) +
      et(163, 598, 'Colon|ascendente', { per: 'colon-ascendente', ancora: 'end' }) +
      et(163, 668, 'Valvola|ileocecale', { per: 'valvola-ileocecale', ancora: 'end' }) +
      et(163, 738, 'Cieco', { per: 'cieco', ancora: 'end' }) +
      et(141, 798, 'Appendice', { per: 'appendice', ancora: 'end' }) +
      et(455, 598, 'Colon|discendente', { per: 'colon-discendente' }) +
      et(455, 712, 'Colon|sigmoideo', { per: 'colon-sigmoideo' }) +
      et(320, 790, 'Retto', { per: 'retto' })
    )
  );

  /* ---------- 2. Cavità orale (vista frontale, bocca aperta) ---------- */
  var SVG_CAVITA = svg('0 0 520 540', 'Schema frontale della cavità orale',
    '<ellipse class="deco" cx="260" cy="245" rx="225" ry="180"/>' +
    '<ellipse data-part="istmo-delle-fauci" class="fondo" cx="260" cy="262" rx="85" ry="95"/>' +
    '<path data-part="palato-duro" class="tono-2" d="M50 225 C65 100 455 100 470 225 C400 160 120 160 50 225 Z"/>' +
    '<path data-part="palato-molle" d="M95 232 C160 165 360 165 425 232 C370 210 150 210 95 232 Z"/>' +
    '<path data-part="uvola" class="tono-3" d="M246 214 C246 256 254 266 260 266 C266 266 274 256 274 214 Z"/>' +
    '<g data-part="tonsilla-palatina" class="scuro"><ellipse cx="156" cy="285" rx="14" ry="30"/><ellipse cx="364" cy="285" rx="14" ry="30"/></g>' +
    '<g data-part="arco-palatoglosso" class="tratto w12"><path d="M130 222 C118 270 132 320 160 352"/><path d="M390 222 C402 270 388 320 360 352"/></g>' +
    '<g data-part="arco-palatofaringeo" class="tratto w12"><path d="M188 215 C176 265 180 310 196 342"/><path d="M332 215 C344 265 340 310 324 342"/></g>' +
    '<path data-part="lingua" class="tono-2" d="M120 375 C120 312 400 312 400 375 C400 415 120 415 120 375 Z"/>' +
    etichette(
      et(260, 160, 'Palato duro', { per: 'palato-duro', ancora: 'middle' }) +
      et(260, 206, 'Palato molle', { per: 'palato-molle', ancora: 'middle' }) +
      et(260, 302, 'Uvola', { per: 'uvola', ancora: 'middle' }) +
      et(260, 385, 'Lingua', { per: 'lingua', ancora: 'middle' }) +
      et(15, 470, 'Arco palatoglosso', { per: 'arco-palatoglosso' }) + guida('124,300 70,450') +
      et(15, 515, 'Tonsilla palatina', { per: 'tonsilla-palatina' }) + guida('150,312 112,495') +
      et(505, 470, 'Arco palatofaringeo', { per: 'arco-palatofaringeo', ancora: 'end' }) + guida('340,300 430,450') +
      et(505, 515, 'Istmo delle fauci', { per: 'istmo-delle-fauci', ancora: 'end' }) + guida('300,320 420,495')
    )
  );

  /* ---------- 3. Lingua (vista dorsale: radice in alto, apice in basso) ---------- */
  var filiformi = (function () {
    var d = '';
    [100, 122, 144, 276, 298, 320].forEach(function (x) {
      for (var y = 330; y <= 440; y += 22) d += 'M' + x + ' ' + y + ' l0 9 ';
    });
    return '<path d="' + d + '"/><rect class="hit" x="92" y="322" width="62" height="134"/><rect class="hit" x="268" y="322" width="62" height="134"/>';
  })();
  var folliate = (function () {
    var d = '';
    for (var y = 310; y <= 350; y += 10) d += 'M74 ' + y + ' h14 M332 ' + y + ' h14 ';
    return '<path d="' + d + '"/><rect class="hit" x="66" y="302" width="28" height="56"/><rect class="hit" x="326" y="302" width="28" height="56"/>';
  })();

  var SVG_LINGUA = svg('0 0 560 600', 'Schema della lingua in vista dorsale',
    '<path data-part="radice-lingua" class="tono-2" d="M70 300 L70 120 C70 80 130 60 210 60 C290 60 350 80 350 120 L350 300 L210 210 Z"/>' +
    '<path data-part="corpo-lingua" d="M70 300 L210 210 L350 300 L350 470 L70 470 Z"/>' +
    '<path data-part="apice-lingua" class="tono-2" d="M70 470 L350 470 C350 540 280 575 210 575 C140 575 70 540 70 470 Z"/>' +
    '<g data-part="tonsilla-linguale" class="tono-3">' + puntini([[130, 150], [165, 118], [205, 100], [245, 105], [282, 125], [300, 162], [160, 178], [200, 150], [240, 148], [268, 188], [118, 202]], 13) + '</g>' +
    '<path data-part="solco-terminale" class="tratto marcato w6" d="M70 300 L210 210 L350 300"/>' +
    '<g data-part="papille-filiformi" class="tratto w3">' + filiformi + '</g>' +
    '<g data-part="papille-fungiformi" class="scuro">' + puntini([[190, 335], [232, 338], [178, 430], [242, 428], [210, 462], [120, 500], [300, 500], [160, 516], [260, 516], [210, 500]], 6) + '</g>' +
    '<g data-part="papille-folliate" class="tratto marcato w4">' + folliate + '</g>' +
    '<g data-part="papille-circumvallate" class="scuro">' + puntini([[110, 298], [145, 276], [180, 253], [210, 236], [240, 253], [275, 276], [310, 298]], 9) + '</g>' +
    etichette(
      et(210, 400, 'Corpo', { per: 'corpo-lingua', ancora: 'middle' }) +
      et(210, 552, 'Apice', { per: 'apice-lingua', ancora: 'middle' }) +
      et(372, 112, 'Tonsilla|linguale', { per: 'tonsilla-linguale' }) + guida('312,150 366,110') +
      et(372, 200, 'Radice', { per: 'radice-lingua' }) + guida('335,205 366,195') +
      et(372, 258, 'Solco|terminale', { per: 'solco-terminale' }) + guida('305,270 366,254') +
      et(372, 320, 'Papille|circumvallate', { per: 'papille-circumvallate' }) + guida('320,300 366,314') +
      et(372, 384, 'Papille|folliate', { per: 'papille-folliate' }) + guida('352,340 366,378') +
      et(372, 448, 'Papille|filiformi', { per: 'papille-filiformi' }) + guida('326,410 366,442') +
      et(372, 512, 'Papille|fungiformi', { per: 'papille-fungiformi' }) + guida('306,500 366,506')
    )
  );

  /* ---------- 4. Ghiandole salivari (vista laterale schematica) ---------- */
  var denti = '';
  for (var k = 0; k < 8; k++) {
    denti += '<rect class="' + (k === 1 ? 'deco-evidenza' : 'deco') + '" x="' + (260 + 25 * k) + '" y="140" width="20" height="20" rx="4"/>';
  }
  var SVG_SALIVARI = svg('0 0 600 480', 'Schema laterale delle ghiandole salivari maggiori e dei loro dotti',
    '<ellipse class="deco" cx="70" cy="170" rx="16" ry="30"/>' +
    denti +
    '<path data-part="parotide" class="tono-2" d="M92 110 C135 100 168 125 170 165 C172 205 160 245 135 268 C112 255 100 225 95 200 C88 170 85 135 92 110 Z"/>' +
    '<path data-part="dotto-stenone" class="tratto marcato w6" d="M168 172 C210 178 260 178 291 172"/>' +
    '<circle data-part="sbocco-stenone" class="scuro" cx="297" cy="171" r="8"/>' +
    '<path data-part="sottomandibolare" class="tono-2" d="M205 375 C215 350 300 345 320 368 C335 390 315 428 270 430 C230 432 198 405 205 375 Z"/>' +
    '<path data-part="dotto-wharton" class="tratto marcato w6" d="M318 372 C370 330 470 305 541 282"/>' +
    '<path data-part="piega-sottolinguale" class="tratto w8" d="M370 240 C410 234 460 234 500 240"/>' +
    '<g data-part="dotti-rivino" class="tratto marcato w3"><path d="M385 262 L385 247 M410 262 L410 245 M435 262 L435 245 M460 262 L460 245 M485 262 L485 247"/><rect class="hit" x="375" y="245" width="120" height="20"/></g>' +
    '<path data-part="sottolinguale" class="tono-3" d="M368 270 C380 258 490 258 503 270 C510 282 495 294 470 294 L395 294 C375 294 362 282 368 270 Z"/>' +
    '<path data-part="dotto-bartolino" class="tratto marcato w6" d="M503 276 L540 276"/>' +
    '<circle data-part="caruncola-sottolinguale" class="scuro" cx="550" cy="277" r="9"/>' +
    etichette(
      et(130, 92, 'Parotide', { per: 'parotide', ancora: 'middle' }) +
      et(178, 202, 'Dotto di Stenone', { per: 'dotto-stenone' }) +
      et(350, 108, 'Sbocco al 2° molare sup.', { per: 'sbocco-stenone', ancora: 'middle' }) + guida('330,113 299,138') +
      et(365, 232, 'Piega sottolinguale', { per: 'piega-sottolinguale', ancora: 'end' }) +
      et(365, 264, 'Dotti di Rivino', { per: 'dotti-rivino', ancora: 'end' }) +
      et(360, 296, 'Sottolinguale', { per: 'sottolinguale', ancora: 'end' }) +
      et(598, 200, 'Dotto di Bartolino', { per: 'dotto-bartolino', ancora: 'end' }) + guida('522,272 522,206') +
      et(355, 374, 'Dotto di Wharton', { per: 'dotto-wharton' }) +
      et(598, 412, 'Caruncola|sottolinguale', { per: 'caruncola-sottolinguale', ancora: 'end' }) + guida('553,288 575,392') +
      et(265, 462, 'Sottomandibolare', { per: 'sottomandibolare', ancora: 'middle' })
    )
  );

  /* ---------- 5. Stomaco ---------- */
  var SVG_STOMACO = svg('0 0 500 430', 'Schema dello stomaco',
    '<path class="deco-linea" d="M103 312 L72 312 M103 338 L72 338"/>' +
    '<path data-part="esofago" d="M228 10 L258 10 L258 120 L228 120 Z"/>' +
    '<path data-part="fondo" class="tono-2" d="M260 152 L260 120 C260 70 370 60 370 130 L370 152 Z"/>' +
    '<path data-part="corpo" d="M228 152 L370 152 C388 205 380 255 355 288 L215 288 C230 250 228 200 228 152 Z"/>' +
    '<path data-part="antro-pilorico" class="tono-2" d="M215 288 L355 288 C330 340 260 360 190 355 L175 353 L175 305 C195 300 210 295 215 288 Z"/>' +
    '<path data-part="canale-pilorico" class="tono-3" d="M175 305 L175 353 L127 345 L127 305 Z"/>' +
    '<path data-part="cardias" class="scuro" d="M226 120 L260 120 L260 152 L228 152 Z"/>' +
    '<rect data-part="piloro" class="scuro" x="103" y="301" width="24" height="48" rx="7"/>' +
    '<path data-part="piccola-curvatura" class="linea" d="M228 152 C228 200 230 250 215 288 C210 295 195 300 175 305 L127 305"/>' +
    '<path data-part="grande-curvatura" class="linea" d="M260 120 C260 70 370 60 370 130 L370 152 C388 205 380 255 355 288 C330 340 260 360 190 355 L127 345"/>' +
    etichette(
      et(215, 70, 'Esofago', { per: 'esofago', ancora: 'end' }) +
      et(215, 144, 'Cardias', { per: 'cardias', ancora: 'end' }) +
      et(315, 122, 'Fondo', { per: 'fondo', ancora: 'middle' }) +
      et(300, 225, 'Corpo', { per: 'corpo', ancora: 'middle' }) +
      et(205, 222, 'Piccola|curvatura', { per: 'piccola-curvatura', ancora: 'end' }) +
      et(384, 205, 'Grande|curvatura', { per: 'grande-curvatura' }) +
      et(300, 404, 'Antro pilorico', { per: 'antro-pilorico', ancora: 'middle' }) + guida('290,386 278,345') +
      et(128, 404, 'Canale pilorico', { per: 'canale-pilorico', ancora: 'middle' }) + guida('150,386 150,352') +
      et(115, 290, 'Piloro', { per: 'piloro', ancora: 'middle' })
    )
  );

  /* ---------- 6. Lobulo epatico ---------- */
  var VERTICI = [[450, 250], [355, 415], [165, 415], [70, 250], [165, 85], [355, 85]];
  var MEDI = [[402, 332], [260, 415], [118, 332], [118, 168], [260, 85], [402, 168]];
  var sinusoidi = VERTICI.concat(MEDI).map(function (p) { return 'M' + p[0] + ' ' + p[1] + ' L260 250'; }).join(' ');
  var triadi = VERTICI.map(function (p) {
    return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12"/>' +
      '<circle cx="' + (p[0] - 13) + '" cy="' + (p[1] - 14) + '" r="6"/>' +
      '<circle cx="' + (p[0] + 14) + '" cy="' + (p[1] - 12) + '" r="5"/>';
  }).join('');
  var percorsiLobulo = VERTICI.map(function (p, i) {
    return '<path id="sangue-' + (i + 1) + '" class="percorso" d="M' + p[0] + ' ' + p[1] + ' L260 250"/>';
  }).join('');
  var SANGUE = ['sangue-1', 'sangue-2', 'sangue-3', 'sangue-4', 'sangue-5', 'sangue-6'];

  var SVG_LOBULO = svg('0 0 520 500', 'Schema del lobulo epatico',
    '<polygon data-part="epatociti" class="tono-2" points="' + VERTICI.map(function (p) { return p.join(','); }).join(' ') + '"/>' +
    '<path data-part="sinusoidi" class="tratto w8" d="' + sinusoidi + '"/>' +
    '<g data-part="triade-portale" class="scuro">' + triadi + '</g>' +
    '<circle data-part="vena-centrolobulare" class="scuro" cx="260" cy="250" r="22"/>' +
    percorsiLobulo +
    etichette(
      et(355, 52, 'Triade portale', { per: 'triade-portale', ancora: 'middle' }) +
      et(260, 298, 'Vena|centrolobulare', { per: 'vena-centrolobulare', ancora: 'middle' }) +
      et(150, 218, 'Sinusoidi', { per: 'sinusoidi', ancora: 'middle' }) +
      et(345, 172, 'Epatociti', { per: 'epatociti', ancora: 'middle' })
    )
  );

  /* ---------- 7. Duodeno e pancreas ---------- */
  var SVG_DUODENO = svg('0 0 600 480', 'Schema del duodeno con la testa del pancreas e i dotti',
    '<path data-part="duodeno" class="tratto w34" d="M360 70 C180 70 150 120 150 230 C150 360 190 400 320 400 L400 400"/>' +
    '<path data-part="corpo-coda-pancreas" class="tono-3" d="M340 185 C400 160 490 140 580 150 C590 165 585 190 570 200 C490 210 400 230 345 235 Z"/>' +
    '<path data-part="testa-pancreas" class="tono-2" d="M210 130 C280 110 340 140 345 190 L345 230 C350 300 330 350 270 355 C210 360 185 320 185 250 C185 190 190 140 210 130 Z"/>' +
    '<path data-part="dotto-wirsung" class="tratto marcato w6" d="M565 178 C490 195 400 215 330 225 C280 232 250 250 210 262 L172 268"/>' +
    '<path data-part="dotto-santorini" class="tratto marcato w6" d="M292 234 C250 212 210 204 172 204"/>' +
    '<path data-part="coledoco" class="tratto marcato w8" d="M260 10 C262 80 252 160 232 228 C222 255 200 266 172 268"/>' +
    '<circle data-part="papilla-maggiore" class="scuro" cx="164" cy="268" r="10"/>' +
    '<circle data-part="papilla-minore" class="scuro" cx="164" cy="204" r="8"/>' +
    etichette(
      et(122, 360, 'Duodeno', { per: 'duodeno', ancora: 'end' }) +
      et(122, 186, 'Papilla|minore', { per: 'papilla-minore', ancora: 'end' }) +
      et(122, 260, 'Papilla|maggiore', { per: 'papilla-maggiore', ancora: 'end' }) +
      et(275, 40, 'Coledoco', { per: 'coledoco' }) +
      et(300, 112, 'Dotto di Santorini', { per: 'dotto-santorini' }) + guida('272,214 300,118') +
      et(495, 141, 'Corpo e coda', { per: 'corpo-coda-pancreas', ancora: 'middle' }) +
      et(590, 262, 'Dotto di Wirsung', { per: 'dotto-wirsung', ancora: 'end' }) + guida('480,200 480,244') +
      et(265, 300, 'Testa del|pancreas', { per: 'testa-pancreas', ancora: 'middle' })
    )
  );

  var SCHEMI = [
    {
      id: 'canale',
      titolo: 'Il canale digerente',
      descrizione: 'Tocca un tratto per leggerne nome e funzione. Premi **Play** per seguire il viaggio del bolo.',
      svg: SVG_CANALE,
      parti: {
        'bocca': { nome: 'Bocca (cavità orale)', descrizione: 'Primo tratto del canale: **assunzione**, **masticazione** e primo rimescolamento del cibo.' },
        'faringe': { nome: 'Faringe', descrizione: 'Organo cavo **comune** a vie digestive e respiratorie. Dalla base del cranio alla **sesta vertebra cervicale**.' },
        'esofago': { nome: 'Esofago', descrizione: 'Canale di **circa 25 cm** dalla faringe allo stomaco. Passa dietro la trachea e attraversa il diaframma.' },
        'cardias': { nome: 'Cardias', descrizione: '**Sfintere esofageo inferiore**: impedisce il reflusso del contenuto gastrico acido.' },
        'stomaco': { nome: 'Stomaco', descrizione: 'Organo sacciforme cavo: digestione **meccanica e chimica**. Il cibo diventa **chimo**. Non compie un vero assorbimento.' },
        'piloro': { nome: 'Piloro', descrizione: 'Sfintere che regola il passaggio del chimo nel **duodeno** e previene il reflusso duodenale.' },
        'duodeno': { nome: 'Duodeno', descrizione: 'Primo tratto del tenue, a **C**. Riceve **bile** e **succo pancreatico** che neutralizzano il chimo (pH 7,5–8).' },
        'digiuno': { nome: 'Digiuno', descrizione: 'Tratto intermedio del tenue: qui l\'**assorbimento** dei nutrienti è **massimo**.' },
        'ileo': { nome: 'Ileo', descrizione: 'Ultimo tratto del tenue. Si collega al crasso con la **valvola ileocecale**.' },
        'valvola-ileocecale': { nome: 'Valvola ileocecale', descrizione: 'Collega l\'**ileo** all\'**intestino crasso**, sopra il cieco.' },
        'cieco': { nome: 'Cieco', descrizione: 'Prima porzione del crasso, **sotto la valvola ileocecale**.' },
        'appendice': { nome: 'Appendice vermiforme', descrizione: 'Parte dal cieco. Ha funzione **immunitaria e difensiva**.' },
        'colon-ascendente': { nome: 'Colon ascendente', descrizione: 'Sale **a destra** fino alla **flessura colica destra** (epatica).' },
        'colon-trasverso': { nome: 'Colon trasverso', descrizione: 'Attraversa l\'addome fino alla **flessura colica sinistra** (splenica).' },
        'colon-discendente': { nome: 'Colon discendente', descrizione: 'Scende **verticalmente a sinistra**.' },
        'colon-sigmoideo': { nome: 'Colon sigmoideo', descrizione: 'Tratto a forma di **"S"** che scende verso il bacino.' },
        'retto': { nome: 'Retto', descrizione: 'Tratto terminale: **accumula le feci** prima dell\'espulsione attraverso l\'**ano**.' }
      },
      animazioni: [
        {
          id: 'viaggio-bolo',
          titolo: 'Il viaggio del bolo',
          passi: [
            { evidenzia: ['bocca'], percorso: 'p-bocca', didascalia: 'Nella **bocca** il cibo viene masticato e rimescolato. La saliva lo lubrifica e l\'**amilasi salivare** inizia a scindere gli amidi: si forma il **bolo**.' },
            { evidenzia: ['faringe'], percorso: 'p-faringe', didascalia: 'La **faringe** spinge il bolo verso il basso con i **muscoli costrittori**: inizia la peristalsi.' },
            { evidenzia: ['esofago'], percorso: 'p-esofago', didascalia: 'Nell\'**esofago** (circa 25 cm) le **onde peristaltiche** fanno scendere il bolo, indipendentemente dalla gravità.' },
            { evidenzia: ['cardias'], percorso: 'p-cardias', didascalia: 'Il bolo supera il **cardias**, che poi si chiude e impedisce il **reflusso** acido.' },
            { evidenzia: ['stomaco'], percorso: 'p-stomaco', didascalia: 'Nello **stomaco** i tre strati muscolari rimescolano il cibo; HCl e pepsina lo digeriscono. Il bolo diventa **chimo**. Ambiente fortemente acido: il PDF indica **pH 2-3** e, in un altro punto, **1,5**.' },
            { evidenzia: ['piloro'], percorso: 'p-piloro', didascalia: 'Il **piloro** regola il passaggio del chimo nel duodeno e ne impedisce il reflusso.' },
            { evidenzia: ['duodeno'], percorso: 'p-duodeno', didascalia: 'Nel **duodeno** arrivano **bile** e **succo pancreatico**, ricchi di bicarbonato: il chimo viene neutralizzato a **pH 7,5–8**.' },
            { evidenzia: ['digiuno'], percorso: 'p-digiuno', didascalia: 'Nel **digiuno** l\'assorbimento dei nutrienti attraverso i **villi** è **massimo**.' },
            { evidenzia: ['ileo'], percorso: 'p-ileo', didascalia: 'Nell\'**ileo**, ultimo tratto del tenue, peristalsi e segmentazione completano l\'assorbimento.' },
            { evidenzia: ['valvola-ileocecale'], percorso: 'p-valvola', didascalia: 'La **valvola ileocecale** fa passare il contenuto dall\'ileo all\'intestino crasso.' },
            { evidenzia: ['colon-ascendente'], percorso: 'p-ascendente', didascalia: 'Il contenuto, ancora **molto liquido**, sale nel **colon ascendente** fino alla flessura epatica.' },
            { evidenzia: ['colon-trasverso'], percorso: 'p-trasverso', didascalia: 'Il **colon trasverso** attraversa l\'addome fino alla flessura splenica. Il crasso riassorbe acqua ed elettroliti.' },
            { evidenzia: ['colon-discendente'], percorso: 'p-discendente', didascalia: 'Nel **colon discendente** prosegue il riassorbimento: in tutto il crasso recupera **circa il 90%** dell\'acqua.' },
            { evidenzia: ['colon-sigmoideo'], percorso: 'p-sigmoideo', didascalia: 'Il **colon sigmoideo**, a forma di S, scende verso il bacino. Le feci sono ormai compattate.' },
            { evidenzia: ['retto'], percorso: 'p-retto', didascalia: 'Il **retto** accumula le feci fino all\'espulsione attraverso l\'**ano**.' }
          ]
        }
      ]
    },
    {
      id: 'cavita-orale',
      titolo: 'La cavità orale (vista frontale)',
      descrizione: 'Bocca aperta vista da davanti: palato, archi, tonsille e lingua.',
      svg: SVG_CAVITA,
      parti: {
        'palato-duro': { nome: 'Palato duro', descrizione: '**Due terzi anteriori** del palato. Scheletro osseo: processi palatini del mascellare e lamina orizzontale del palatino.' },
        'palato-molle': { nome: 'Palato molle', descrizione: '**Terzo posteriore** del palato. Senza osso: si regge sull\'**aponeurosi palatina**.' },
        'uvola': { nome: 'Uvola', descrizione: 'Margine libero in cui termina in basso la porzione verticale del **palato molle**.' },
        'arco-palatoglosso': { nome: 'Arco palatoglosso', descrizione: 'Piega mucosa **anteriore** che parte dalla base del palato molle.' },
        'arco-palatofaringeo': { nome: 'Arco palatofaringeo', descrizione: 'Piega mucosa **posteriore** che parte dalla base del palato molle.' },
        'tonsilla-palatina': { nome: 'Tonsilla palatina', descrizione: 'Accumulo di **tessuto linfoide** accolto **tra i due archi**. Difesa immunitaria; fa parte dell\'anello di Waldeyer.' },
        'istmo-delle-fauci': { nome: 'Istmo delle fauci', descrizione: 'Passaggio con cui la cavità orale comunica **posteriormente con la faringe** (orofaringe).' },
        'lingua': { nome: 'Lingua', descrizione: 'Organo **muscolo-membranoso mobile**: masticazione, deglutizione, fonazione, gusto e tatto.' }
      }
    },
    {
      id: 'lingua',
      titolo: 'La lingua (vista dorsale)',
      descrizione: 'Radice in alto, apice in basso. Tocca le papille per sapere dove sono e se hanno gemme gustative.',
      svg: SVG_LINGUA,
      parti: {
        'radice-lingua': { nome: 'Radice', descrizione: 'Porzione **posteriore**, verticale, ancorata all\'**osso ioide**. Collegata all\'epiglottide dalle pieghe glosso-epiglottiche.' },
        'corpo-lingua': { nome: 'Corpo', descrizione: 'Porzione superiore, liscia o ruvida per le papille. Separato dalla radice dal **solco terminale**.' },
        'apice-lingua': { nome: 'Apice', descrizione: 'Parte **anteriore** arrotondata; a riposo tocca gli incisivi inferiori.' },
        'solco-terminale': { nome: 'Solco terminale', descrizione: 'Struttura a **V rovesciata** che separa il **corpo** dalla **radice**.' },
        'tonsilla-linguale': { nome: 'Tonsilla linguale', descrizione: 'Formata dai **follicoli linguali**, rilievi linfoidi della **radice**. Fa parte dell\'anello di Waldeyer.' },
        'papille-circumvallate': { nome: 'Papille circumvallate', descrizione: 'Grandi, **lungo il solco terminale**, circondate da un vallo (ghiandole di von Ebner). **Con** molti calici gustativi.' },
        'papille-fungiformi': { nome: 'Papille fungiformi', descrizione: 'A forma di fungo, su **apice e dorso**. **Con** calici gustativi.' },
        'papille-filiformi': { nome: 'Papille filiformi', descrizione: 'Sottili e filamentose. **Senza** recettori gustativi: sono **meccanocettori** (tatto).' },
        'papille-folliate': { nome: 'Papille folliate', descrizione: 'Sui **margini laterali e posteriori**. **Con** gemme gustative.' }
      }
    },
    {
      id: 'salivari',
      titolo: 'Ghiandole salivari e dotti',
      descrizione: 'Schema laterale: ogni dotto con il suo punto di sbocco.',
      svg: SVG_SALIVARI,
      parti: {
        'parotide': { nome: 'Parotide', descrizione: 'La **più grande**, nella loggia parotidea. Secrezione **prevalentemente sierosa**.' },
        'dotto-stenone': { nome: 'Dotto di Stenone (parotideo)', descrizione: 'Dotto della **parotide**. Attraversa il **muscolo buccinatore**.' },
        'sbocco-stenone': { nome: 'Sbocco del dotto di Stenone', descrizione: 'Nel **vestibolo della bocca**, all\'altezza del **secondo molare superiore**.' },
        'sottomandibolare': { nome: 'Ghiandola sottomandibolare', descrizione: 'Nella loggia sottomandibolare; corpo esterno al miloioideo e prolungamento in bocca. Secrezione **mista, prevalentemente sierosa**.' },
        'dotto-wharton': { nome: 'Dotto di Wharton', descrizione: 'Dotto della **sottomandibolare**: sbocca alla **caruncola sottolinguale**.' },
        'sottolinguale': { nome: 'Ghiandola sottolinguale', descrizione: 'Più unità ghiandolari sotto il solco sottolinguale, **sopra il miloioideo**. Secrezione **mista, prevalentemente mucosa**.' },
        'dotto-bartolino': { nome: 'Dotto di Bartolino', descrizione: '**Dotto maggiore** della sottolinguale: sbocca alla **caruncola sottolinguale**.' },
        'dotti-rivino': { nome: 'Dotti di Rivino', descrizione: '**Dotti minori** della sottolinguale: sboccano direttamente lungo la **piega sottolinguale**.' },
        'piega-sottolinguale': { nome: 'Piega sottolinguale', descrizione: 'Sollevamento della mucosa dovuto alla ghiandola sottolinguale. Qui sboccano i **dotti di Rivino**.' },
        'caruncola-sottolinguale': { nome: 'Caruncola sottolinguale', descrizione: 'Rilievo ovale ai lati del freno linguale. Qui sboccano il **dotto di Wharton** e il **dotto di Bartolino**.' }
      }
    },
    {
      id: 'stomaco',
      titolo: 'Lo stomaco',
      descrizione: 'Le regioni dello stomaco e le due curvature.',
      svg: SVG_STOMACO,
      parti: {
        'esofago': { nome: 'Esofago', descrizione: 'Arriva allo stomaco dopo aver attraversato il diaframma.' },
        'cardias': { nome: 'Cardias', descrizione: 'Regione d\'ingresso e **sfintere esofageo inferiore**: impedisce il reflusso acido.' },
        'fondo': { nome: 'Fondo', descrizione: 'Porzione superiore **a cupola**, sopra il livello del cardias.' },
        'corpo': { nome: 'Corpo', descrizione: 'Porzione **centrale e più ampia**.' },
        'antro-pilorico': { nome: 'Antro pilorico', descrizione: 'Prima parte della **regione pilorica**.' },
        'canale-pilorico': { nome: 'Canale pilorico', descrizione: 'Seconda parte della **regione pilorica**: termina con il piloro.' },
        'piloro': { nome: 'Piloro', descrizione: '**Sfintere** che regola il passaggio del chimo nel duodeno e previene il reflusso duodenale.' },
        'piccola-curvatura': { nome: 'Piccola curvatura', descrizione: 'Rivolta **medialmente**, verso il **fegato**.' },
        'grande-curvatura': { nome: 'Grande curvatura', descrizione: 'Rivolta **lateralmente**, verso **milza e pancreas**.' }
      }
    },
    {
      id: 'lobulo',
      titolo: 'Il lobulo epatico',
      descrizione: 'Unità esagonale del fegato. Premi **Play** per seguire il sangue dalla periferia al centro.',
      svg: SVG_LOBULO,
      parti: {
        'triade-portale': { nome: 'Triade portale', descrizione: 'Ai **vertici** del lobulo: ramo della **vena porta** (cerchio grande), ramo dell\'**arteria epatica** e **dotto biliare** (cerchi piccoli).' },
        'sinusoidi': { nome: 'Sinusoidi epatici', descrizione: 'Canali con **pori molto ampi** tra le colonne di epatociti. Si mescolano sangue venoso (**70%**) e arterioso (**30%**).' },
        'epatociti': { nome: 'Epatociti', descrizione: 'Producono la **bile**, sintetizzano **glicogeno**, metabolizzano i **farmaci** (citocromo P450), formano la **bilirubina**.' },
        'vena-centrolobulare': { nome: 'Vena centrolobulare', descrizione: 'Al **centro** del lobulo: raccoglie il sangue filtrato e lo porta alla **vena cava inferiore**.' }
      },
      animazioni: [
        {
          id: 'sangue-lobulo',
          titolo: 'Il sangue nel lobulo',
          passi: [
            { evidenzia: ['triade-portale'], percorso: SANGUE, da: 0, a: 0.08, didascalia: 'Il sangue entra dai **vertici**, con i rami della **vena porta** (ricco di nutrienti) e dell\'**arteria epatica** (ossigenato): sono le **triadi portali**.' },
            { evidenzia: ['sinusoidi'], percorso: SANGUE, da: 0.08, a: 0.55, didascalia: 'Nei **sinusoidi** il sangue venoso (**70%**) e arterioso (**30%**) si mescola e scorre verso il centro.' },
            { evidenzia: ['epatociti'], percorso: SANGUE, da: 0.55, a: 0.85, didascalia: 'Lungo il percorso gli **epatociti** estraggono i nutrienti, sintetizzano glicogeno e metabolizzano i farmaci.' },
            { evidenzia: ['vena-centrolobulare'], percorso: SANGUE, da: 0.85, a: 1, didascalia: 'Il sangue filtrato arriva alla **vena centrolobulare** e da qui alla **vena cava inferiore**.' }
          ]
        }
      ]
    },
    {
      id: 'duodeno-pancreas',
      titolo: 'Duodeno, pancreas e dotti',
      descrizione: 'Il duodeno a C accoglie la testa del pancreas. Segui i dotti fino alle papille.',
      svg: SVG_DUODENO,
      parti: {
        'duodeno': { nome: 'Duodeno', descrizione: 'Primo tratto del tenue, a **C**. Riceve bile e succo pancreatico.' },
        'testa-pancreas': { nome: 'Testa del pancreas', descrizione: 'Accolta nella **concavità a C** del duodeno.' },
        'corpo-coda-pancreas': { nome: 'Collo, corpo e coda del pancreas', descrizione: 'Il resto del pancreas, che si estende oltre la testa.' },
        'dotto-wirsung': { nome: 'Dotto di Wirsung', descrizione: 'Dotto pancreatico **principale**: sbocca alla **papilla maggiore** insieme al coledoco.' },
        'dotto-santorini': { nome: 'Dotto di Santorini', descrizione: 'Dotto pancreatico **accessorio** (eventuale): sbocca alla **papilla minore**.' },
        'coledoco': { nome: 'Dotto coledoco', descrizione: 'Porta la **bile** al duodeno. Sbocca alla **papilla maggiore** insieme al Wirsung.' },
        'papilla-maggiore': { nome: 'Papilla duodenale maggiore', descrizione: 'Sbocco di **coledoco** e **dotto di Wirsung**.' },
        'papilla-minore': { nome: 'Papilla duodenale minore', descrizione: 'Sbocco del **dotto di Santorini**.' }
      }
    }
  ];

  /* ======================================================================
     FLASHCARD
     ====================================================================== */
  var FLASHCARD = [
    { fronte: 'Quali sono le funzioni dell\'apparato digerente?', retro: '**Assunzione**, **masticazione**, **digestione** (meccanica e chimica), **assorbimento** dei nutrienti ed **eliminazione** delle scorie.' },
    { fronte: 'Quali sono gli organi accessori dell\'apparato digerente?', retro: '**Ghiandole salivari**, **fegato**, **cistifellea** e **pancreas**.' },
    { fronte: 'Che cos\'è il mesentere?', retro: 'Membrana connettivale che **avvolge e sostiene l\'intestino**. È la via di passaggio di vasi sanguigni, vasi linfatici e nervi.' },
    { fronte: 'Che cosa sono gli organi retroperitoneali? Fai un esempio.', retro: 'Organi che stanno **fuori dal sacco peritoneale**. Esempio: i **reni**.' },
    { fronte: 'Com\'è organizzata la tonaca muscolare esterna del tubo digerente?', retro: 'Muscolatura **liscia** (involontaria, sistema nervoso autonomo): **strato longitudinale esterno** e **strato circolare interno**.' },
    { fronte: 'Che cos\'è la peristalsi?', retro: 'Movimento che **spinge in avanti** il contenuto: la muscolatura circolare crea una strozzatura dietro il bolo, la longitudinale si contrae nel verso opposto. Funziona **indipendentemente dalla gravità**.' },
    { fronte: 'Che cos\'è la segmentazione?', retro: 'Movimento di **tenue e crasso**: circolare e longitudinale si contraggono insieme, alternatamente. **Rimescola** il contenuto per metterlo a contatto con i villi.' },
    { fronte: 'Che cos\'è il vestibolo della bocca?', retro: 'La fessura tra **labbra e guance** (fuori) e **arcate gengivodentali** (dentro), a ferro di cavallo.' },
    { fronte: 'Attraverso che cosa la cavità orale comunica con la faringe?', retro: 'Attraverso l\'**istmo delle fauci**.' },
    { fronte: 'Da che cosa è formato lo scheletro del palato duro?', retro: 'Dai **processi palatini dell\'osso mascellare** e dalla **lamina orizzontale dell\'osso palatino**.' },
    { fronte: 'Che cosa sostiene il palato molle e come termina?', retro: 'È sostenuto dall\'**aponeurosi palatina** (nessun osso). In basso termina con un margine libero: l\'**uvola**.' },
    { fronte: 'Dove si trova la tonsilla palatina?', retro: '**Tra l\'arco palatoglosso** (anteriore) **e l\'arco palatofaringeo** (posteriore).' },
    { fronte: 'Che cos\'è la caruncola sottolinguale?', retro: 'Un rilievo ovale ai lati del **freno linguale**, dove sboccano i dotti di **Wharton** e di **Bartolino**.' },
    { fronte: 'Origine, inserzione e azione del miloioideo?', retro: 'Origina dalla **linea miloioidea della mandibola**; si inserisce su **osso ioide** e **rafe miloioideo**. A ventaglio: **sostiene la lingua** e **solleva l\'osso ioide**.' },
    { fronte: 'Origine, inserzione e azione del genioioideo?', retro: 'Sta sopra il miloioideo. Origina dalle **spine mentali** (apofisi geni), si inserisce sull\'**osso ioide** e lo tira **in avanti e in alto** (deglutizione, fonazione).' },
    { fronte: 'Che cos\'è il solco terminale della lingua?', retro: 'Struttura a **V rovesciata** che separa il **corpo** dalla **radice** della lingua.' },
    { fronte: 'Che cosa forma la tonsilla linguale?', retro: 'I **follicoli linguali**, rilievi linfoidi della **radice** della lingua.' },
    { fronte: 'Papille filiformi: hanno gemme gustative?', retro: '**No**. Sono **meccanocettori**: hanno funzione **tattile**.' },
    { fronte: 'Dove sono le papille circumvallate e che cosa hanno di speciale?', retro: 'Sono **lungo il solco terminale**, circondate da un **vallo** dove sboccano le **ghiandole di von Ebner**. Sono ricche di **calici gustativi**.' },
    { fronte: 'Dove sono le papille fungiformi e le folliate?', retro: '**Fungiformi**: su apice e dorso. **Folliate**: sui margini laterali e posteriori. Entrambe hanno **gemme gustative**.' },
    { fronte: 'Muscoli estrinseci e intrinseci della lingua: che differenza c\'è?', retro: '**Estrinseci**: origine fuori dalla lingua, **movimenti ampi** (protrusione, retrusione, innalzamento, abbassamento). **Intrinseci**: tutti dentro la lingua, **cambiano la forma**.' },
    { fronte: 'Che cosa contiene la saliva?', retro: '**Amilasi salivare** (scinde carboidrati e amidi), un enzima **antibatterico** e **muco**. Lubrifica il cibo e mantiene umida la mucosa.' },
    { fronte: 'Che cosa delimita la loggia parotidea?', retro: '**Arco zigomatico**, **meato acustico esterno**, **ramo della mandibola** e **muscolo massetere**.' },
    { fronte: 'Dove sbocca il dotto di Stenone?', retro: 'Nel **vestibolo della bocca**, all\'altezza del **secondo molare superiore**, dopo aver attraversato il **buccinatore**.' },
    { fronte: 'Di quale ghiandola è il dotto di Wharton e dove sbocca?', retro: 'Della **sottomandibolare**. Sbocca alla **caruncola sottolinguale**.' },
    { fronte: 'Quali sono i dotti della ghiandola sottolinguale?', retro: '**Dotto di Bartolino** (maggiore) → caruncola sottolinguale. **Dotti di Rivino** (minori) → piega sottolinguale.' },
    { fronte: 'Che tipo di secrezione hanno le tre ghiandole salivari maggiori?', retro: '**Parotide**: prevalentemente sierosa. **Sottomandibolare**: mista, prevalentemente sierosa. **Sottolinguale**: mista, prevalentemente mucosa.' },
    { fronte: 'Fin dove si estende la faringe e quali sono i suoi tratti?', retro: 'Dalla **base del cranio** alla **sesta vertebra cervicale**. Tratti: **rinofaringe**, **orofaringe**, **laringofaringe**.' },
    { fronte: 'Che cosa si trova nel rinofaringe?', retro: 'L\'**orifizio tubarico** (sbocco della **tuba di Eustachio**) e, sul tetto, la **tonsilla faringea**. Comunica con le cavità nasali (coane).' },
    { fronte: 'Che cos\'è l\'anello linfatico di Waldeyer?', retro: 'L\'insieme delle tonsille **faringea**, **tubariche**, **palatine** e **linguale**: la **prima linea di difesa** contro i patogeni.' },
    { fronte: 'Lunghezza e rapporti dell\'esofago?', retro: '**Circa 25 cm**. Passa **dietro la trachea** e attraversa il diaframma tramite l\'**orifizio esofageo**.' },
    { fronte: 'Quali sono le parti dello stomaco?', retro: '**Cardias**, **fondo**, **corpo** e **regione pilorica** (antro e canale pilorico), che termina con il **piloro**.' },
    { fronte: 'Quanti strati muscolari ha lo stomaco?', retro: '**Tre**: circolare, longitudinale e uno **obliquo** in più, per un rimescolamento vigoroso.' },
    { fronte: 'Che cosa producono le cellule parietali?', retro: '**Acido cloridrico (HCl)** e **fattore intrinseco** (per assorbire la vitamina B12).' },
    { fronte: 'Che cosa producono le cellule principali dello stomaco?', retro: '**Pepsinogeno**, che l\'acidità converte in **pepsina** per digerire le proteine.' },
    { fronte: 'Che cosa producono le cellule G?', retro: '**Gastrina**: ormone che stimola la secrezione acida ed enzimatica.' },
    { fronte: 'Perché lo stomaco non digerisce se stesso?', retro: 'Le cellule mucose secernono un **muco** (idrofobo) che forma una **pellicola protettiva**. Se manca o è alterato si formano **ulcere**.' },
    { fronte: 'Che cos\'è l\'ernia iatale e che cosa provoca?', retro: 'Lo stomaco **risale sopra il diaframma**. Gli acidi gastrici risalgono e danno **bruciore** (reflusso).' },
    { fronte: 'Quanto è lungo il tenue e quali sono i suoi tratti?', retro: '**Circa 7 metri**. Tratti: **duodeno**, **digiuno**, **ileo**.' },
    { fronte: 'Come viene neutralizzato il chimo nel duodeno?', retro: 'Bile e succo pancreatico, ricchi di **bicarbonato** (tampone), portano il pH a **7,5–8**. Aiuta il **muco basico** delle ghiandole di Brunner.' },
    { fronte: 'Che cosa sono i villi intestinali?', retro: 'Estroflessioni della mucosa **a forma di dito**, rivestite da **enterociti** e molto vascolarizzate. Aumentano la superficie di **assorbimento**.' },
    { fronte: 'Che cosa riassorbe l\'intestino crasso?', retro: '**Acqua** (circa il **90%** di quella in eccesso), **elettroliti** e alcune **vitamine**. Compatta le feci.' },
    { fronte: 'Che cosa sono la flessura epatica e la flessura splenica?', retro: '**Epatica** = flessura colica **destra**, tra ascendente e trasverso. **Splenica** = flessura colica **sinistra**, tra trasverso e discendente.' },
    { fronte: 'Perché nella celiachia o nelle infezioni compare la diarrea?', retro: 'Si interrompe il **riassorbimento dell\'acqua** nel crasso: l\'acqua resta nel contenuto intestinale.' },
    { fronte: 'Quali sono i legamenti del fegato?', retro: '**Falciforme**, **coronario**, **triangolari**, **rotondo** (residuo della vena ombelicale) e **piccolo omento**.' },
    { fronte: 'Che cosa significa "doppio afflusso" del fegato?', retro: 'Il fegato riceve l\'**arteria epatica** (sangue ossigenato) e la **vena porta** (sangue venoso ricco di nutrienti da stomaco, intestino, pancreas, milza).' },
    { fronte: 'Che cos\'è la triade portale?', retro: 'Ai **vertici** del lobulo: un ramo della **vena porta**, uno dell\'**arteria epatica** e un **dotto biliare**.' },
    { fronte: 'Che cosa succede nei sinusoidi epatici?', retro: 'Il sangue **venoso (70%)** e **arterioso (30%)** si mescola e scorre verso il centro del lobulo, a contatto con gli epatociti.' },
    { fronte: 'Dove porta il sangue la vena centrolobulare?', retro: 'Verso la **vena cava inferiore**.' },
    { fronte: 'Che cosa sono le cellule di Kupffer?', retro: 'I **macrofagi** del fegato.' },
    { fronte: 'Che ruolo hanno le cellule di Ito nella cirrosi?', retro: 'Dopo insulti cronici producono un **eccesso di tessuto fibroso**: il lobulo si altera e il fegato diventa **nodulare e fibrotico** (cirrosi).' },
    { fronte: 'Perché la bile è verde?', retro: 'Per la **bilirubina**, che deriva dalla demolizione dei **globuli rossi vecchi** da parte degli epatociti.' },
    { fronte: 'A che cosa serve la cistifellea? Si può vivere senza?', retro: 'È il **serbatoio** che accumula e concentra la bile. Sì: dopo la rimozione il coledoco va direttamente al duodeno; serve un\'alimentazione più regolare.' },
    { fronte: 'Che cosa producono le isole di Langerhans?', retro: '**Insulina** (abbassa la glicemia) e **glucagone** (alza la glicemia).' },
    { fronte: 'Dove sboccano il dotto di Wirsung e il dotto di Santorini?', retro: '**Wirsung** (principale): papilla duodenale **maggiore**, insieme al coledoco. **Santorini** (accessorio): papilla duodenale **minore**.' },
    { fronte: 'Perché le pinze da biopsia non cauterizzano?', retro: 'Per **non alterare il campione istologico** (es. nella diagnosi di celiachia).' },
    { fronte: 'A che cosa servono le anse diatermiche?', retro: 'Ad asportare i **polipi**: tagliano e **cauterizzano** insieme, per evitare emorragie.' }
  ];

  /* ======================================================================
     QUIZ
     ====================================================================== */
  var QUIZ = [
    /* --- multipla --- */
    { tipo: 'multipla', domanda: 'Quale tonaca del tubo digerente ha uno strato longitudinale esterno e uno circolare interno?',
      opzioni: ['Tonaca muscolare esterna', 'Tonaca mucosa', 'Tonaca sottomucosa', 'Peritoneo'], corretta: 0,
      spiegazione: 'È la **tonaca muscolare esterna**, di muscolatura liscia: strato **longitudinale esterno** e **circolare interno**. Mucosa e sottomucosa sono gli strati interni con pliche e villi.' },
    { tipo: 'multipla', domanda: 'Quale parte del palato costituisce il palato duro?',
      opzioni: ['I due terzi anteriori', 'Il terzo anteriore', 'Il terzo posteriore', 'La metà posteriore'], corretta: 0,
      spiegazione: 'Il **palato duro** occupa i **due terzi anteriori** ed è sostenuto da osso. Il **terzo posteriore** è il palato molle.' },
    { tipo: 'multipla', domanda: 'Dove sbocca il dotto di Stenone?',
      opzioni: ['Nel vestibolo, all\'altezza del secondo molare superiore', 'Alla caruncola sottolinguale', 'Lungo la piega sottolinguale', 'Nell\'istmo delle fauci'], corretta: 0,
      spiegazione: 'Il dotto di **Stenone** (parotide) attraversa il buccinatore e sbocca nel **vestibolo** al **2° molare superiore**. Wharton e Bartolino sboccano alla caruncola, i dotti di Rivino lungo la piega sottolinguale.' },
    { tipo: 'multipla', domanda: 'Quali papille linguali NON hanno gemme gustative?',
      opzioni: ['Filiformi', 'Circumvallate', 'Fungiformi', 'Folliate'], corretta: 0,
      spiegazione: 'Le **filiformi** sono prive di recettori gustativi: sono **meccanocettori** (tatto). Le altre tre hanno gemme gustative.' },
    { tipo: 'multipla', domanda: 'Fino a quale livello si estende la faringe?',
      opzioni: ['Sesta vertebra cervicale', 'Seconda vertebra cervicale', 'Quarta vertebra toracica', 'Prima vertebra lombare'], corretta: 0,
      spiegazione: 'La faringe va dalla **base del cranio** alla **sesta vertebra cervicale**.' },
    { tipo: 'multipla', domanda: 'In quale tratto della faringe sbocca la tuba di Eustachio?',
      opzioni: ['Rinofaringe', 'Orofaringe', 'Laringofaringe', 'Istmo delle fauci'], corretta: 0,
      spiegazione: 'Nel **rinofaringe** c\'è l\'**orifizio tubarico**, sbocco della tuba di Eustachio (equilibrio pressorio dell\'orecchio medio).' },
    { tipo: 'multipla', domanda: 'Quali cellule gastriche producono il fattore intrinseco?',
      opzioni: ['Cellule parietali', 'Cellule principali', 'Cellule G', 'Cellule mucose'], corretta: 0,
      spiegazione: 'Le **cellule parietali** producono **HCl** e **fattore intrinseco**, essenziale per assorbire la vitamina B12.' },
    { tipo: 'multipla', domanda: 'A quale pH viene portato il chimo nel duodeno?',
      opzioni: ['7,5–8', '1,5', '2–3', '5–6'], corretta: 0,
      spiegazione: 'Bile e succo pancreatico, ricchi di **bicarbonato**, neutralizzano il chimo e portano il pH a **7,5–8**. I valori 1,5 e 2–3 sono quelli dello stomaco.' },
    { tipo: 'multipla', domanda: 'Quale tratto dell\'intestino tenue si collega al crasso tramite la valvola ileocecale?',
      opzioni: ['Ileo', 'Digiuno', 'Duodeno', 'Cieco'], corretta: 0,
      spiegazione: 'L\'**ileo** è l\'ultimo tratto del tenue e si collega al crasso con la **valvola ileocecale**. Il cieco è già intestino crasso.' },
    { tipo: 'multipla', domanda: 'Quanta dell\'acqua in eccesso viene riassorbita nell\'intestino crasso?',
      opzioni: ['Circa il 90%', 'Circa il 10%', 'Circa il 50%', 'Circa il 30%'], corretta: 0,
      spiegazione: 'Il crasso riassorbe **circa il 90%** dell\'acqua in eccesso. Se il processo si interrompe compare la diarrea.' },
    { tipo: 'multipla', domanda: 'Che tipo di sangue porta la vena porta al fegato?',
      opzioni: ['Venoso, ricco di nutrienti', 'Arterioso, ossigenato', 'Venoso, già filtrato dal fegato', 'Misto, proveniente dalla vena cava'], corretta: 0,
      spiegazione: 'La **vena porta** porta sangue **venoso ricco di nutrienti** da stomaco, intestino, pancreas e milza. Il sangue ossigenato arriva con l\'**arteria epatica**.' },
    { tipo: 'multipla', domanda: 'Dove si trova la vena centrolobulare?',
      opzioni: ['Al centro del lobulo epatico', 'Ai vertici del lobulo', 'All\'ilo epatico', 'Nella capsula connettivale'], corretta: 0,
      spiegazione: 'La **vena centrolobulare** è al **centro** del lobulo. Ai vertici ci sono le **triadi portali**.' },
    { tipo: 'multipla', domanda: 'Che cosa sono le cellule di Kupffer?',
      opzioni: ['Macrofagi del fegato', 'Cellule che producono la bile', 'Cellule che producono insulina', 'Cellule che producono gastrina'], corretta: 0,
      spiegazione: 'Le cellule di **Kupffer** sono i **macrofagi** del fegato. La bile la producono gli epatociti.' },
    { tipo: 'multipla', domanda: 'Quale ormone pancreatico alza la glicemia?',
      opzioni: ['Glucagone', 'Insulina', 'Gastrina', 'Pepsina'], corretta: 0,
      spiegazione: 'Il **glucagone** alza la glicemia, l\'**insulina** la abbassa. Entrambi vengono dalle isole di Langerhans.' },
    { tipo: 'multipla', domanda: 'Il legamento rotondo del fegato è il residuo di:',
      opzioni: ['Vena ombelicale', 'Vena porta', 'Dotto coledoco', 'Piccolo omento'], corretta: 0,
      spiegazione: 'Il **legamento rotondo** è il residuo della **vena ombelicale**.' },
    { tipo: 'multipla', domanda: 'Perché le pinze da biopsia endoscopiche non cauterizzano?',
      opzioni: ['Per non alterare il campione istologico', 'Per asportare i polipi', 'Perché il tessuto non sanguina mai', 'Per perforare la parete in sicurezza'], corretta: 0,
      spiegazione: 'Le pinze da biopsia prelevano frammenti **senza cauterizzare**, così il **campione istologico** resta intatto. Taglio e cauterizzazione servono invece per i **polipi**.' },

    /* --- vero/falso --- */
    { tipo: 'verofalso', domanda: 'Lo stomaco assorbe la maggior parte dei nutrienti.', vero: false,
      spiegazione: 'Falso. Lo stomaco **non compie un vero assorbimento**: rimescola e digerisce. L\'assorbimento di quasi tutti i nutrienti avviene nel **tenue**.' },
    { tipo: 'verofalso', domanda: 'La segmentazione spinge il contenuto intestinale in avanti, anche contro la gravità.', vero: false,
      spiegazione: 'Falso. Questo lo fa la **peristalsi**. La **segmentazione** rimescola il contenuto per favorire l\'assorbimento.' },
    { tipo: 'verofalso', domanda: 'Il muscolo genioioideo si trova sopra il miloioideo.', vero: true,
      spiegazione: 'Vero. Il **genioioideo** è superiore al miloioideo: si vede solo togliendo il miloioideo.' },
    { tipo: 'verofalso', domanda: 'La tonsilla palatina si trova tra l\'arco palatoglosso e l\'arco palatofaringeo.', vero: true,
      spiegazione: 'Vero. Tra l\'arco **palatoglosso** (anteriore) e il **palatofaringeo** (posteriore) è accolta la **tonsilla palatina**.' },
    { tipo: 'verofalso', domanda: 'La ghiandola sottolinguale ha una secrezione prevalentemente sierosa.', vero: false,
      spiegazione: 'Falso. La **sottolinguale** è mista, **prevalentemente mucosa**. Prevalentemente sierose sono parotide e sottomandibolare.' },
    { tipo: 'verofalso', domanda: 'L\'esofago decorre davanti alla trachea.', vero: false,
      spiegazione: 'Falso. L\'esofago decorre **dietro** (posteriormente) alla trachea.' },
    { tipo: 'verofalso', domanda: 'I reni sono organi retroperitoneali.', vero: true,
      spiegazione: 'Vero. I **reni** stanno fuori dal sacco peritoneale: sono **retroperitoneali**.' },
    { tipo: 'verofalso', domanda: 'Nei sinusoidi epatici si mescolano sangue venoso e sangue arterioso.', vero: true,
      spiegazione: 'Vero. Nei **sinusoidi** si mescolano sangue venoso (70%) e arterioso (30%).' },
    { tipo: 'verofalso', domanda: 'Le placche di Peyer secernono muco basico che neutralizza il chimo.', vero: false,
      spiegazione: 'Falso. Il muco basico lo secernono le **ghiandole di Brunner** del duodeno. Le **placche di Peyer** sono tessuto **linfoide**.' },

    /* --- associa --- */
    { tipo: 'associa', domanda: 'Abbina ogni dotto alla sua ghiandola.',
      coppie: [
        { sinistra: 'Dotto di Stenone', destra: 'Parotide' },
        { sinistra: 'Dotto di Wharton', destra: 'Sottomandibolare' },
        { sinistra: 'Dotto di Bartolino', destra: 'Sottolinguale (dotto maggiore)' },
        { sinistra: 'Dotti di Rivino', destra: 'Sottolinguale (dotti minori)' }
      ],
      spiegazione: '**Stenone** = parotide. **Wharton** = sottomandibolare. **Bartolino** = dotto maggiore della sottolinguale. **Rivino** = dotti minori della sottolinguale.' },
    { tipo: 'associa', domanda: 'Abbina ogni cellula gastrica alla sua secrezione.',
      coppie: [
        { sinistra: 'Cellule parietali', destra: 'HCl e fattore intrinseco' },
        { sinistra: 'Cellule principali', destra: 'Pepsinogeno' },
        { sinistra: 'Cellule G', destra: 'Gastrina' },
        { sinistra: 'Cellule mucose', destra: 'Muco protettivo' }
      ],
      spiegazione: '**Parietali** → HCl e fattore intrinseco. **Principali** → pepsinogeno. **G** → gastrina. **Mucose** → muco.' },
    { tipo: 'associa', domanda: 'Abbina ogni papilla linguale alla sua caratteristica.',
      coppie: [
        { sinistra: 'Filiformi', destra: 'Senza gemme gustative, funzione tattile' },
        { sinistra: 'Circumvallate', destra: 'Lungo il solco terminale, circondate da un vallo' },
        { sinistra: 'Fungiformi', destra: 'A forma di fungo, su apice e dorso' },
        { sinistra: 'Folliate', destra: 'Sui margini laterali e posteriori' }
      ],
      spiegazione: '**Filiformi**: tattili, senza gemme. **Circumvallate**: lungo il solco terminale. **Fungiformi**: apice e dorso. **Folliate**: margini laterali e posteriori.' },
    { tipo: 'associa', domanda: 'Abbina ogni tratto della faringe alla struttura con cui comunica.',
      coppie: [
        { sinistra: 'Rinofaringe', destra: 'Cavità nasali (coane)' },
        { sinistra: 'Orofaringe', destra: 'Cavità orale (istmo delle fauci)' },
        { sinistra: 'Laringofaringe', destra: 'Laringe ed esofago' }
      ],
      spiegazione: '**Rinofaringe** → coane. **Orofaringe** → istmo delle fauci. **Laringofaringe** → laringe davanti ed esofago dietro.' },
    { tipo: 'associa', domanda: 'Abbina ogni tratto del colon alla sua descrizione.',
      coppie: [
        { sinistra: 'Colon ascendente', destra: 'Sale a destra fino alla flessura epatica' },
        { sinistra: 'Colon trasverso', destra: 'Attraversa l\'addome fino alla flessura splenica' },
        { sinistra: 'Colon discendente', destra: 'Scende verticalmente a sinistra' },
        { sinistra: 'Colon sigmoideo', destra: 'A forma di S, scende verso il bacino' }
      ],
      spiegazione: 'Ascendente (destra, flessura **epatica**) → trasverso (fino alla flessura **splenica**) → discendente (sinistra) → sigmoideo (a **S**, verso il bacino).' },
    { tipo: 'associa', domanda: 'Abbina ogni componente del lobulo epatico alla sua posizione o funzione.',
      coppie: [
        { sinistra: 'Triade portale', destra: 'Ai vertici del lobulo' },
        { sinistra: 'Vena centrolobulare', destra: 'Al centro del lobulo' },
        { sinistra: 'Sinusoidi', destra: 'Mescolano sangue venoso e arterioso' },
        { sinistra: 'Cellule di Kupffer', destra: 'Macrofagi' }
      ],
      spiegazione: 'Le **triadi** stanno ai vertici, la **vena centrolobulare** al centro. Nei **sinusoidi** il sangue si mescola. Le **Kupffer** sono macrofagi.' },

    /* --- clicca --- */
    { tipo: 'clicca', domanda: 'Indica il piloro.', schema: 'stomaco', parte: 'piloro',
      spiegazione: 'Il **piloro** è lo sfintere alla fine della regione pilorica: regola il passaggio del chimo nel duodeno.' },
    { tipo: 'clicca', domanda: 'Indica l\'antro pilorico.', schema: 'stomaco', parte: 'antro-pilorico',
      spiegazione: 'L\'**antro pilorico** è la prima parte della regione pilorica, dopo il corpo. Segue il canale pilorico.' },
    { tipo: 'clicca', domanda: 'Indica la valvola ileocecale.', schema: 'canale', parte: 'valvola-ileocecale',
      spiegazione: 'La **valvola ileocecale** collega l\'ileo all\'intestino crasso, sopra il cieco.' },
    { tipo: 'clicca', domanda: 'Indica il colon sigmoideo.', schema: 'canale', parte: 'colon-sigmoideo',
      spiegazione: 'Il **colon sigmoideo** è il tratto a forma di S che scende verso il bacino, prima del retto.' },
    { tipo: 'clicca', domanda: 'Indica la tonsilla palatina.', schema: 'cavita-orale', parte: 'tonsilla-palatina',
      spiegazione: 'La **tonsilla palatina** sta tra arco palatoglosso e arco palatofaringeo.' },
    { tipo: 'clicca', domanda: 'Indica le papille circumvallate.', schema: 'lingua', parte: 'papille-circumvallate',
      spiegazione: 'Le **papille circumvallate** sono disposte **lungo il solco terminale** e hanno molti calici gustativi.' },
    { tipo: 'clicca', domanda: 'Indica il punto in cui sbocca il dotto di Wharton.', schema: 'salivari', parte: 'caruncola-sottolinguale',
      spiegazione: 'Il dotto di **Wharton** sbocca alla **caruncola sottolinguale**, come il dotto di Bartolino.' },
    { tipo: 'clicca', domanda: 'Indica la vena centrolobulare.', schema: 'lobulo', parte: 'vena-centrolobulare',
      spiegazione: 'La **vena centrolobulare** è al **centro** del lobulo e porta il sangue verso la vena cava inferiore.' },
    { tipo: 'clicca', domanda: 'Indica il dotto di Wirsung.', schema: 'duodeno-pancreas', parte: 'dotto-wirsung',
      spiegazione: 'Il **dotto di Wirsung** è il dotto pancreatico principale: percorre il pancreas e sbocca alla papilla maggiore con il coledoco.' },
    { tipo: 'clicca', domanda: 'Indica la papilla duodenale minore.', schema: 'duodeno-pancreas', parte: 'papilla-minore',
      spiegazione: 'Nella **papilla minore** sbocca il dotto **accessorio di Santorini**.' }
  ];

  /* ======================================================================
     DOMANDE D'ESAME
     ====================================================================== */
  var ESAME = [
    {
      domanda: 'Descrivi l\'organizzazione generale del canale digerente: tonache, membrane e movimenti.',
      risposta: 'Il canale digerente è un **tubo continuo dalla bocca all\'ano**, con una struttura di base comune adattata a ogni tratto. Dall\'esterno verso il lume ha una **tonaca muscolare esterna** di muscolatura liscia (strato **longitudinale esterno** e **circolare interno**), poi **sottomucosa e mucosa**, ricche di pliche e villi (soprattutto nel tenue). Il **mesentere** avvolge e sostiene l\'intestino e porta vasi e nervi. Il **peritoneo** è un sacco sieroso che riveste gli organi sotto il diaframma; gli organi fuori dal sacco, come i reni, sono **retroperitoneali**. I movimenti sono la **peristalsi**, che spinge avanti il contenuto indipendentemente dalla gravità, e la **segmentazione** di tenue e crasso, che lo rimescola per l\'assorbimento.',
      puntiChiave: ['Tubo continuo bocca–ano + organi accessori', 'Muscolare esterna: longitudinale esterno, circolare interno (liscia, SNA)', 'Mucosa/sottomucosa con pliche e villi', 'Mesentere: sostegno + vasi, linfatici, nervi', 'Peritoneo e organi retroperitoneali (reni)', 'Peristalsi (avanzamento) vs segmentazione (rimescolamento)']
    },
    {
      domanda: 'Descrivi la cavità orale: porzioni, palato e pavimento con i suoi muscoli.',
      risposta: 'La cavità orale ha due porzioni: il **vestibolo**, tra labbra e guance e arcate gengivodentali, e la **cavità propriamente detta**, che dietro comunica con la faringe tramite l\'**istmo delle fauci**. Il **palato duro** (due terzi anteriori) ha uno scheletro formato dai processi palatini del mascellare e dalla lamina orizzontale del palatino. Il **palato molle** (terzo posteriore) si regge sull\'aponeurosi palatina e termina con l\'**uvola**. Dalla sua base partono gli archi **palatoglosso** (anteriore) e **palatofaringeo** (posteriore), tra cui sta la **tonsilla palatina**. Il pavimento ha il solco sottolinguale con freno, caruncola e pieghe sottolinguali. I muscoli sono il **miloioideo**, dalla linea miloioidea all\'osso ioide e al rafe, che sostiene la lingua e solleva l\'ioide, e il **genioioideo**, sopra di esso, dalle spine mentali all\'ioide, che lo tira in avanti e in alto.',
      puntiChiave: ['Vestibolo e cavità propria; istmo delle fauci', 'Palato duro: 2/3 anteriori, scheletro osseo', 'Palato molle: aponeurosi, uvola', 'Archi palatoglosso/palatofaringeo e tonsilla palatina', 'Freno, caruncola, pieghe sottolinguali', 'Miloioideo e genioioideo: origine, inserzione, azione']
    },
    {
      domanda: 'Descrivi la lingua: parti, papille e muscoli.',
      risposta: 'La lingua è un organo **muscolo-membranoso mobile** per masticazione, deglutizione, fonazione, gusto e tatto. Ha **apice**, **corpo** e **radice**: corpo e radice sono separati dal **solco terminale** a V rovesciata. La radice è ancorata all\'osso ioide, ha i follicoli della **tonsilla linguale** ed è collegata all\'epiglottide dalle pieghe glosso-epiglottiche. Le papille sono: **filiformi** (senza gemme, tattili), **circumvallate** (lungo il solco terminale, con vallo e ghiandole di von Ebner, ricche di calici gustativi), **fungiformi** (apice e dorso, con calici) e **folliate** (margini laterali e posteriori, con gemme). I muscoli **estrinseci** originano fuori dalla lingua e la muovono ampiamente; gli **intrinseci** sono interni e ne cambiano la forma.',
      puntiChiave: ['Apice, corpo, radice; solco terminale', 'Radice: osso ioide, tonsilla linguale, pieghe glosso-epiglottiche', 'Filiformi senza gemme (tatto)', 'Circumvallate, fungiformi, folliate con gemme e loro posizione', 'Estrinseci = movimenti; intrinseci = forma']
    },
    {
      domanda: 'Descrivi le ghiandole salivari maggiori: sede, tipo di secrezione, dotti e punti di sbocco.',
      risposta: 'La saliva lubrifica il cibo e contiene amilasi salivare, un enzima antibatterico e muco. La **parotide** è la più grande, nella loggia parotidea (arco zigomatico, meato acustico esterno, ramo della mandibola, massetere); è **prevalentemente sierosa**. Il suo **dotto di Stenone** attraversa il buccinatore e sbocca nel **vestibolo al secondo molare superiore**. La **sottomandibolare** è nella loggia sottomandibolare, con corpo esterno al miloioideo e prolungamento in bocca; è **mista, prevalentemente sierosa**. Il suo **dotto di Wharton** sbocca alla **caruncola sottolinguale**. La **sottolinguale** sta sotto il solco sottolinguale, sopra il miloioideo; è **mista, prevalentemente mucosa**. Ha il **dotto di Bartolino**, che sbocca alla caruncola, e i **dotti di Rivino**, che sboccano lungo la **piega sottolinguale**.',
      puntiChiave: ['Composizione e funzioni della saliva', 'Parotide: loggia, sierosa, Stenone → vestibolo al 2° molare sup.', 'Sottomandibolare: mista prev. sierosa, Wharton → caruncola', 'Sottolinguale: mista prev. mucosa, sopra il miloioideo', 'Bartolino → caruncola; Rivino → piega sottolinguale']
    },
    {
      domanda: 'Descrivi lo stomaco: divisione anatomica, parete, cellule secernenti e meccanismi di protezione.',
      risposta: 'Lo stomaco è un organo sacciforme cavo sotto il diaframma, tra esofago e duodeno, chiuso da sfinteri. Si divide in **cardias**, **fondo**, **corpo** e **regione pilorica** (antro e canale pilorico), che termina con il **piloro**. La **piccola curvatura** guarda medialmente verso il fegato, la **grande curvatura** lateralmente verso milza e pancreas. La parete ha pliche mucose e **tre strati muscolari** (circolare, longitudinale, obliquo). Secerne circa 1 litro di succo gastrico per pasto: le **cellule parietali** producono HCl e fattore intrinseco, le **principali** pepsinogeno, le **cellule G** gastrina, le **mucose** muco. Il cibo diventa **chimo**; lo stomaco non compie un vero assorbimento. Il **muco** protegge la parete (se manca: ulcere). Il **cardias** impedisce il reflusso; nell\'**ernia iatale** lo stomaco risale sopra il diaframma e compare il bruciore.',
      puntiChiave: ['Cardias, fondo, corpo, antro, canale pilorico, piloro', 'Piccola e grande curvatura', 'Tre strati muscolari (obliquo in più)', 'Parietali, principali, G, mucose e loro prodotti', 'pH acido (PDF: 2-3 e 1,5), chimo, nessun vero assorbimento', 'Muco protettivo/ulcere; reflusso ed ernia iatale']
    },
    {
      domanda: 'Descrivi il fegato: posizione, vascolarizzazione, lobulo epatico, cellule e vie biliari.',
      risposta: 'Il fegato è la **ghiandola più grande** del corpo; occupa ipocondrio destro, epigastrio e in parte ipocondrio sinistro. Ha lobi destro, sinistro, quadrato e caudato ed è fissato dai legamenti falciforme, coronario, triangolari, rotondo e dal piccolo omento. Ha un **doppio afflusso** all\'ilo: **arteria epatica** (sangue ossigenato) e **vena porta** (sangue venoso ricco di nutrienti). Il **lobulo epatico** è esagonale: ai vertici ci sono le **triadi portali** (rami di vena porta e arteria epatica, dotto biliare); nei **sinusoidi** si mescolano sangue venoso (70%) e arterioso (30%); al centro c\'è la **vena centrolobulare**, che va alla vena cava inferiore. Gli **epatociti** producono bile, sintetizzano glicogeno, metabolizzano farmaci (P450) e formano la bilirubina. Le **cellule di Kupffer** sono macrofagi; le **cellule di Ito**, dopo insulti cronici, producono tessuto fibroso e portano alla **cirrosi**. La bile passa nei dotti biliari ed epatici, viene concentrata nella **cistifellea** e raggiunge il duodeno con il **coledoco**, dove emulsiona i grassi.',
      puntiChiave: ['Posizione, lobi, legamenti (rotondo = vena ombelicale)', 'Doppio afflusso: arteria epatica + vena porta', 'Lobulo: triadi ai vertici, sinusoidi 70/30, vena centrolobulare', 'Epatociti: bile, glicogeno, P450, bilirubina', 'Kupffer = macrofagi; Ito e cirrosi', 'Vie biliari, colecisti, coledoco → papilla']
    },
    {
      domanda: 'Segui il chimo dal piloro al retto: che cosa succede nel tenue e nel crasso?',
      risposta: 'Dal **piloro** il chimo entra nel **duodeno**, primo tratto del tenue a forma di C, che accoglie la testa del pancreas. Qui arrivano **bile** (dal coledoco) e **succo pancreatico** (dal Wirsung, alla papilla maggiore; dal Santorini, alla papilla minore). Il loro **bicarbonato** e il muco basico delle **ghiandole di Brunner** neutralizzano il chimo a **pH 7,5–8**. Nel **digiuno** l\'assorbimento è massimo grazie ai **villi**; peristalsi e segmentazione fanno avanzare e rimescolare il contenuto. Le **placche di Peyer** hanno funzione difensiva. L\'**ileo** si apre nel crasso con la **valvola ileocecale**, sopra il cieco con l\'appendice. Il contenuto, molto liquido, percorre il colon **ascendente**, **trasverso**, **discendente** e **sigmoideo**: viene riassorbito **circa il 90%** dell\'acqua, con elettroliti e alcune vitamine, e le feci si compattano. Il **retto** le accumula fino all\'espulsione attraverso l\'ano.',
      puntiChiave: ['Duodeno: bile + succo pancreatico, papille', 'Neutralizzazione a pH 7,5–8 (bicarbonato, Brunner)', 'Digiuno: massimo assorbimento, villi', 'Ileo → valvola ileocecale → cieco', 'Colon ascendente, trasverso, discendente, sigmoideo', 'Riassorbimento del 90% dell\'acqua; retto e ano']
    }
  ];

  /* ======================================================================
     TRAPPOLE
     ====================================================================== */
  var TRAPPOLE = [
    { termini: ['Dotto di Stenone', 'Dotto di Wharton', 'Dotto di Bartolino', 'Dotti di Rivino'],
      differenza: '**Stenone** = parotide → **vestibolo** al 2° molare superiore. **Wharton** = sottomandibolare → **caruncola**. **Bartolino** = dotto maggiore della sottolinguale → **caruncola**. **Rivino** = dotti minori della sottolinguale → **piega sottolinguale**. Solo Stenone sbocca nel vestibolo.' },
    { a: 'Papille filiformi', b: 'Circumvallate, fungiformi, folliate',
      differenza: 'Le **filiformi** sono le uniche **senza gemme gustative**: sono meccanocettori (tatto). **Circumvallate, fungiformi e folliate** hanno le gemme gustative.' },
    { a: 'Miloioideo', b: 'Genioioideo',
      differenza: 'Il **miloioideo** è **sotto**: dalla linea miloioidea della mandibola all\'ioide e al rafe; a ventaglio, sostiene la lingua e solleva l\'ioide. Il **genioioideo** è **sopra**: dalle spine mentali all\'ioide; lo tira in avanti e in alto.' },
    { a: 'Peristalsi', b: 'Segmentazione',
      differenza: 'La **peristalsi** fa **avanzare** il contenuto (strozzatura dietro il bolo), anche contro la gravità. La **segmentazione** lo **rimescola**: circolare e longitudinale si contraggono insieme, alternatamente, in tenue e crasso.' },
    { termini: ['Cellule parietali', 'Cellule principali', 'Cellule G', 'Cellule mucose'],
      differenza: '**Parietali** → HCl e fattore intrinseco (vitamina B12). **Principali** → pepsinogeno (pepsina, proteine). **G** → gastrina (ormone). **Mucose** → muco protettivo. Attenzione: il fattore intrinseco **non** è delle principali.' },
    { a: 'Vena porta', b: 'Arteria epatica',
      differenza: 'Entrambe entrano all\'ilo. La **vena porta** porta sangue **venoso ricco di nutrienti** (stomaco, intestino, pancreas, milza). L\'**arteria epatica** porta sangue **arterioso ossigenato**. Nei sinusoidi: 70% venoso, 30% arterioso.' },
    { a: 'Dotto di Wirsung', b: 'Dotto di Santorini',
      differenza: '**Wirsung** = dotto pancreatico **principale**, sbocca alla papilla **maggiore** insieme al coledoco. **Santorini** = dotto **accessorio** (eventuale), sbocca alla papilla **minore**.' },
    { a: 'Placche di Peyer', b: 'Ghiandole di Brunner',
      differenza: 'Le **placche di Peyer** sono **tessuto linfoide** (difesa). Le **ghiandole di Brunner** stanno nel **duodeno** e secernono **muco basico** che neutralizza il chimo.' },
    { a: 'Arco palatoglosso', b: 'Arco palatofaringeo',
      differenza: 'Il **palatoglosso** è l\'arco **anteriore**, il **palatofaringeo** quello **posteriore**. Tra i due c\'è la tonsilla palatina.' },
    { a: 'Cardias', b: 'Piloro',
      differenza: 'Il **cardias** è l\'**ingresso** dello stomaco: impedisce il reflusso acido verso l\'esofago. Il **piloro** è l\'**uscita**: regola il passaggio del chimo nel duodeno e impedisce il reflusso duodenale.' },
    { termini: ['Tonsilla palatina', 'Tonsilla linguale', 'Tonsilla faringea'],
      differenza: '**Palatina**: tra gli archi palatoglosso e palatofaringeo. **Linguale**: follicoli della radice della lingua. **Faringea**: sul tetto del rinofaringe. Con le tubariche formano l\'anello di Waldeyer.' },
    { a: 'Cellule di Kupffer', b: 'Cellule di Ito',
      differenza: 'Le **Kupffer** sono **macrofagi**. Le **Ito** stanno negli spazi sinusoidali e, dopo insulti cronici, producono tessuto fibroso: **cirrosi**.' },
    { a: 'Triade portale', b: 'Vena centrolobulare',
      differenza: 'La **triade portale** è ai **vertici** del lobulo e porta il sangue **in entrata**. La **vena centrolobulare** è al **centro** e raccoglie il sangue **in uscita** verso la vena cava inferiore.' },
    { a: 'Flessura epatica', b: 'Flessura splenica',
      differenza: 'La **flessura epatica** è la flessura colica **destra** (ascendente → trasverso). La **splenica** è la **sinistra** (trasverso → discendente).' },
    { a: 'Pinze da biopsia', b: 'Anse diatermiche',
      differenza: 'Le **pinze da biopsia** prelevano frammenti **senza cauterizzare**, per non alterare il campione. Le **anse diatermiche** asportano polipi **tagliando e cauterizzando** insieme.' }
  ];

  ANATOMIA.registra({
    id: 'digerente',
    numero: 1,
    titolo: 'Apparato digerente',
    colore: '#c2621a',
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v5c0 2 1 3 3 3h2a5 5 0 0 1 0 10H9a4 4 0 0 1-4-4"/></svg>',
    teoria: TEORIA,
    schemi: SCHEMI,
    flashcard: FLASHCARD,
    quiz: QUIZ,
    domandeEsame: ESAME,
    trappole: TRAPPOLE
  });
})();
