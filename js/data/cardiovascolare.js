/* 3 — Apparato cardiovascolare
   Fonte: materiale/anatomia.pdf, capitolo "Apparato Cardiovascolare". */
(function () {
  'use strict';

  var S = ANATOMIA.svgUtil, svg = S.svg, et = S.et, guida = S.guida, etichette = S.etichette;

  /* ======================================================================
     TEORIA
     ====================================================================== */
  var TEORIA = [
    {
      titolo: 'Arterie, vene e capillari',
      blocchi: [
        { tipo: 'p', testo: 'Il sangue scorre in un **sistema chiuso** di vasi tra il cuore e i tessuti periferici. Porta **ossigeno (O₂)** e **nutrienti** alle cellule, che li usano per produrre energia (anche nei mitocondri). Raccoglie **anidride carbonica (CO₂)** e scorie metaboliche.' },
        { tipo: 'lista', voci: [
          '**Sangue arterioso**: scorre nelle arterie, è **ricco di O₂** e povero di CO₂.',
          '**Sangue venoso**: scorre nelle vene, è **povero di O₂** e ricco di CO₂.'
        ]},
        { tipo: 'p', testo: 'La differenza vera tra i vasi è la **direzione**: le **arterie** portano il sangue **dal cuore** verso la periferia; le **vene** lo riportano **al cuore**.' },
        { tipo: 'ricorda', testo: '**Eccezione polmonare**: il **tronco polmonare** e le **arterie polmonari** escono dal cuore con sangue **venoso** (povero di O₂). Le **vene polmonari** entrano nel cuore con sangue **arterioso** (ricco di O₂).' },
        { tipo: 'sottotitolo', testo: 'Calibro, parete e capillari' },
        { tipo: 'lista', voci: [
          'I vasi di **grosso calibro** (arterie e vene maggiori) assicurano un trasporto **veloce** e hanno pareti **spesse e resistenti**.',
          'Gli **scambi** con le cellule avvengono **solo nei capillari** (arteriosi e venosi, in continuità tra loro). Le pareti sottili e la **pressione ridotta** permettono lo scambio di gas e sostanze senza danneggiare le cellule. Negli scambi gassosi del polmone la parete alveolare è un **epitelio pavimentoso semplice**.',
          'Lato arterioso: l\'**aorta** si ramifica e il calibro **diminuisce** fino ai capillari, come un ramo che si divide.',
          'Lato venoso: i capillari confluiscono in **venule** e **vene** di calibro crescente, fino alle **vene cave**, come un fiume che riceve affluenti. La **cava superiore** raccoglie da testa, collo e arti superiori; la **cava inferiore** da ciò che sta sotto il cuore.'
        ]}
      ]
    },
    {
      titolo: 'Le tre circolazioni',
      blocchi: [
        { tipo: 'p', testo: 'Il cuore è un **organo muscolare cavo**: fa da **pompa** che spinge il sangue e lo richiama dai distretti. Questo lo distingue da un organo **pieno** come il fegato, dove lavorano gli epatociti senza grandi cavità. Le sue camere **contengono sempre sangue**, salvo istanti brevissimi del ciclo. È diviso in **cuore destro** (sangue venoso) e **cuore sinistro** (sangue arterioso). Atrio e ventricolo dello stesso lato comunicano; **destra e sinistra non comunicano** dopo la nascita.' },
        { tipo: 'lista', voci: [
          '**Grande circolazione** (sistemica): dal **ventricolo sinistro**, attraverso l\'**aorta** (arco aortico, rami per testa e arti superiori, ramo discendente), ai capillari dei tessuti. Qui cede O₂ e nutrienti e raccoglie CO₂ e scorie. Torna con il sistema venoso all\'**atrio destro**.',
          '**Piccola circolazione** (polmonare): dal **ventricolo destro**, con il **tronco polmonare** e le **arterie polmonari**, porta sangue venoso ai **polmoni**. Qui il sangue si ossigena e cede CO₂. Torna come sangue arterioso all\'**atrio sinistro** con le **quattro vene polmonari** (due destre e due sinistre).',
          '**Circolazione coronarica**: irrora il **tessuto del cuore** stesso con le **arterie coronarie**. Le **vene coronarie** confluiscono nel **seno coronario**.'
        ]},
        { tipo: 'p', testo: 'Seguiamo un globulo rosso: dal circolo digestivo passa nella vena porta e nel fegato, poi nella **vena cava**, nell\'**atrio destro**, nel **ventricolo destro**, nei **polmoni**, nell\'**atrio sinistro**, nel **ventricolo sinistro** e nell\'**aorta**. Il circolo è **chiuso** e **a senso unico**.' },
        { tipo: 'ricorda', testo: 'Circolo polmonare e sistemico sono **integrati** e lavorano **in parallelo, nello stesso momento**.' }
      ]
    },
    {
      titolo: 'Posizione, orientamento e facce del cuore',
      blocchi: [
        { tipo: 'p', testo: 'Il cuore è grande più o meno come il **pugno** del soggetto (mediamente un po\' più grande nell\'uomo). Sta nel **mediastino**: la regione del torace tra i due polmoni (meglio, tra le due **pleure**). Il mediastino contiene anche l\'emergenza dei grandi vasi, esofago, trachea, timo e tiroide.' },
        { tipo: 'lista', voci: [
          '**Forma**: grosso modo una **piramide rovesciata**, con **base in alto** e **apice in basso**.',
          '**Orientamento**: non è verticale. È inclinato **all\'indietro** e **ruotato di circa 15° verso sinistra** lungo l\'asse base–apice.',
          '**Base**: in alto, un po\' a sinistra della linea mediana. Contiene gli **atri** e l\'emergenza dei **grandi vasi**. È rivolta indietro e in alto (verso la colonna), per questo si chiama anche **faccia posteriore**.',
          '**Apice**: in basso, in avanti e a sinistra, **circa 1–2 cm all\'interno della linea emiclaveare** sinistra, **tra la 6ª e la 7ª cartilagine costale**.'
        ]},
        { tipo: 'verifica', testo: 'Il PDF colloca l\'apice **tra la 6ª e la 7ª cartilagine costale** e, a lezione, la base tra la **4ª e la 5ª** cartilagine costale.', testi: 'Molti testi collocano l\'apice nel **5° spazio intercostale sinistro, sulla linea emiclaveare** (o poco medialmente), e il margine superiore della base all\'altezza della **3ª cartilagine costale**.' },
        { tipo: 'sottotitolo', testo: 'Le facce' },
        { tipo: 'p', testo: 'Per la rotazione verso sinistra, guardando il cuore da davanti si vede **più cuore destro** che sinistro.' },
        { tipo: 'lista', voci: [
          '**Faccia sterno-costale**: rivolta in avanti, verso sterno e coste. Espone soprattutto il **cuore destro**.',
          '**Faccia diaframmatica**: appoggiata sul diaframma, sulla sua parte **tendinea** non contrattile. Espone soprattutto il **cuore sinistro**.'
        ]},
        { tipo: 'sottotitolo', testo: 'Rapporti con il diaframma' },
        { tipo: 'p', testo: 'Il cuore poggia sul **diaframma** ed è ancorato alle strutture vicine con legamenti. In inspirazione il diaframma si abbassa, in espirazione risale. Se l\'addome è molto ingombro, come in **gravidanza** (il diaframma può salire fino a circa **4 cm**) o nell\'obesità marcata, il cuore si **solleva** e diventa più **orizzontale**. Il tracciato dell\'**elettrocardiogramma** può cambiare.' }
      ]
    },
    {
      titolo: 'Il pericardio',
      blocchi: [
        { tipo: 'p', testo: 'Il cuore è avvolto dal **pericardio**, formato da due strati.' },
        { tipo: 'lista', voci: [
          '**Pericardio fibroso** (esterno): **resistente e poco elastico**. È ancorato con legamenti a sterno, diaframma, grandi vasi e strutture posteriori: **tiene il cuore in sede**.',
          '**Pericardio sieroso** (interno): una **membrana continua ripiegata** su se stessa alla base dei grandi vasi, **come un palloncino attorno a un pugno**. Ha un **foglietto parietale**, aderente al fibroso, e un **foglietto viscerale** o **epicardio**, aderente al cuore.'
        ]},
        { tipo: 'p', testo: 'Tra i due foglietti c\'è la **cavità pericardica**, con il **liquido pericardico**. Il liquido **riduce l\'attrito** e **ammortizza** i battiti: senza di esso ogni contrazione farebbe male. Sotto sforzo il battito si avverte di più. L\'infiammazione con accumulo di liquido è la **pericardite**.' },
        { tipo: 'ricorda', testo: 'Fibroso = **contenimento**. Sieroso = **scorrimento** (due foglietti + liquido). Epicardio = **foglietto viscerale** del sieroso.' }
      ]
    },
    {
      titolo: 'La parete del cuore e la coagulazione',
      blocchi: [
        { tipo: 'p', testo: 'Per convenzione la parete cardiaca comprende, dall\'esterno verso l\'interno:' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Epicardio**: il foglietto viscerale del pericardio sieroso.',
          '**Miocardio**: la componente **muscolare contrattile**, la più **spessa**.',
          '**Endocardio**: sottile strato interno, un **monostrato epiteliale pavimentoso semplice**, in diretta **continuità con l\'endotelio** dei vasi.'
        ]},
        { tipo: 'sottotitolo', testo: 'Endotelio, coagulazione e trombi' },
        { tipo: 'p', testo: 'Il sangue deve scorrere sempre su una superficie **liscia e continua**. Se incontra una superficie alterata, una **placca aterosclerotica** (accumulo di lipidi e colesterolo) o una lesione, attiva la **coagulazione** (piastrine e proteine come il **fibrinogeno**), come nella "crosticina" su una ferita.' },
        { tipo: 'p', testo: 'Se un coagulo o un frammento si stacca e viaggia nel circolo (**trombo**), può occludere vasi più piccoli. Nei polmoni, attraverso le arterie polmonari, causa un\'**embolia polmonare**. Se raggiunge le coronarie può favorire un **infarto**. Per prevenire i coaguli, per esempio dopo interventi chirurgici o fratture, si usa l\'**eparina**.' }
      ]
    },
    {
      titolo: 'Il miocardio',
      blocchi: [
        { tipo: 'p', testo: 'Il miocardio è **tessuto muscolare striato cardiaco**. È diverso dal muscolo **scheletrico** (volontario, legato al motoneurone e alla placca motrice, con fibre plurinucleate) e dal muscolo **liscio** (viscerale, involontario).' },
        { tipo: 'lista', voci: [
          '**Cardiomiociti** (o **miocardiociti**): cellule **più piccole** delle fibre scheletriche, con striatura (**sarcomeri**). In genere hanno **uno o due nuclei centrali**.',
          '**Giunzioni gap**: lasciano passare gli **ioni**: comunicazione **elettrica** tra cellule.',
          '**Desmosomi**: assicurano l\'**adesione meccanica** tra le cellule.',
          '**Sincizio funzionale**: grazie a queste giunzioni le cellule si comportano come un\'unica unità e si **contraggono in sinergia**.'
        ]},
        { tipo: 'p', testo: '**Autocontrattilità**: le cellule miocardiche si contraggono **da sole**, anche **senza il sistema nervoso**. Succede nel cuore isolato o trapiantato, nelle prime fasi embrionali e nelle **colture cellulari** in piastra, ottenute da cellule staminali differenziate con fattori di crescita. Qui si osservano marcatori come **actina cardiaca** e **troponina cardiaca** e tempi di maturazione diversi verso fenotipi di conduzione, atriale e ventricolare.' },
        { tipo: 'ricorda', testo: 'Gap = **elettrico**. Desmosomi = **meccanico**. Insieme fanno del miocardio un **sincizio funzionale**.' }
      ]
    },
    {
      titolo: 'Scheletro cardiaco e solchi',
      blocchi: [
        { tipo: 'p', testo: 'Lo **scheletro cardiaco** è l\'impalcatura di **tessuto connettivo** del cuore. Riveste le singole cellule con una lamina interrotta solo dove ci sono giunzioni gap e desmosomi, come caselline con "forellini". Si **addensa nel piano valvolare** tra atri e ventricoli, con **anelli fibrosi**. Funziona da **isolante elettrico** tra contrazione atriale e ventricolare.' },
        { tipo: 'p', testo: 'Sulla superficie esterna ci sono **solchi** in corrispondenza dei setti interni: il **solco atrioventricolare** e i **solchi interventricolari**. Qui decorrono i **vasi coronarici maggiori** (non dentro il setto), protetti dal **grasso pericardico**, che fa da **cuscinetto**. Un eccesso o una forte riduzione di questo grasso (obesità grave, anoressia) può essere sfavorevole.' }
      ]
    },
    {
      titolo: 'Coronarie, infarto e angioplastica',
      blocchi: [
        { tipo: 'p', testo: 'Le **arterie coronarie** (destra e sinistra) nascono **subito a valle della valvola aortica**. Si ramificano fino ai capillari che irrorano ogni cellula miocardica. Le **vene coronarie** confluiscono nel **seno coronario**, che sbocca nell\'**atrio destro**.' },
        { tipo: 'lista', voci: [
          'Gli **atri** ricevono ciascuno dalla **propria** coronaria.',
          'I **ventricoli** ricevono rami da **entrambe**, con prevalenza variabile tra individui (spesso della **coronaria destra**).'
        ]},
        { tipo: 'p', testo: 'Nel cuore **non c\'è una rete di compenso** (bypass naturale) ampia come in altri distretti. Se un vaso coronarico si chiude, la zona a valle non riceve sangue: è l\'**infarto del miocardio**, cioè morte cellulare nell\'area colpita. La gravità dipende dall\'estensione e dall\'eventuale **blocco della conduzione** nel sincizio funzionale.' },
        { tipo: 'p', testo: 'Per riaprire una coronaria ristretta si fa l\'**angioplastica coronarica**: un **catetere a palloncino**, inserito per esempio da un\'arteria del braccio (radiale), schiaccia la placca contro la parete. Spesso si impianta poi uno **stent**, una **rete biocompatibile** che tiene aperto il lume, con sostanze polimeriche che favoriscono il ripristino dell\'endocardio.' }
      ]
    },
    {
      titolo: 'Le camere cardiache',
      blocchi: [
        { tipo: 'p', testo: 'Il cuore ha **quattro camere**: due **atri** in alto e due **ventricoli** in basso. Sono separate da **setti**: **interatriale** tra gli atri, **interventricolare** tra i ventricoli, **atrioventricolare** tra atri e ventricoli (interrotto dalle valvole atrioventricolari).' },
        { tipo: 'sottotitolo', testo: 'Gli atri: camere di ingresso' },
        { tipo: 'lista', voci: [
          '**Atrio destro**: riceve **vena cava superiore**, **vena cava inferiore** e **seno coronario**. La parete **posteriore è liscia**, per un ingresso fluido con pochi vortici e meno rischio di coaguli. Davanti c\'è l\'**auricola**, una sacca con **muscoli pettinati** che si distende quando si riempie (più capacità e più spinta) e si appiattisce quando si svuota.',
          '**Atrio sinistro**: riceve sangue arterioso dalle **quattro vene polmonari** (due a destra, due a sinistra). Non riceve il seno coronario.'
        ]},
        { tipo: 'sottotitolo', testo: 'I ventricoli: camere di espulsione' },
        { tipo: 'lista', voci: [
          'La parete interna è **irregolare** per le **trabecole carnee** (di primo, secondo e terzo ordine), che si distendono al riempimento.',
          '**Muscoli papillari**: **3 a destra** e **2 a sinistra**. Sono collegati alle cuspidi valvolari dalle **corde tendinee**.',
          'Verso l\'uscita (**cono arterioso**/aortico) la parete torna **liscia**, per agevolare il passaggio verso il **tronco polmonare** (a destra) o l\'**aorta** (a sinistra).',
          'La contrazione procede **dall\'apice verso la base**, con andamento **spiralizzato**.',
          'Il **ventricolo sinistro** ha la parete **più spessa** perché deve generare una pressione maggiore per il circolo sistemico. Il **volume** di sangue che entra ed esce è però **uguale** nei due lati.'
        ]},
        { tipo: 'sottotitolo', testo: 'Foro ovale e fossa ovale' },
        { tipo: 'p', testo: 'In epoca **fetale** non c\'è respirazione polmonare e il sangue è **misto**: passa da un atrio all\'altro attraverso il **foro ovale** (di Botallo). Alla nascita il foro si chiude e nell\'**atrio destro** resta una depressione-cicatrice: la **fossa ovale**.' }
      ]
    },
    {
      titolo: 'Le valvole cardiache',
      blocchi: [
        { tipo: 'sottotitolo', testo: 'Valvole atrioventricolari' },
        { tipo: 'lista', voci: [
          '**Tricuspide** a **destra** (3 lembi) e **bicuspide** o **mitrale** a **sinistra** (2 lembi). Hanno anello, cuspidi, corde tendinee e muscoli papillari.',
          'Si **aprono** durante la **sistole atriale** (con diastole ventricolare): il sangue passa dagli atri ai ventricoli.',
          'Si **chiudono** durante la **sistole ventricolare**. I **muscoli papillari** si contraggono insieme ai ventricoli e tendono le corde, così i lembi **non si ribaltano** verso gli atri.'
        ]},
        { tipo: 'p', testo: 'Un **lieve reflusso** (frequente a sinistra, dove i lembi sono due) è il comune **soffio benigno**. Insufficienze più marcate possono richiedere **riparazione** o **sostituzione** valvolare: protesi **biologiche** (più biocompatibili) o **meccaniche**, oppure procedure **transcatetere**. Si valutano durata, età del paziente e invasività.' },
        { tipo: 'sottotitolo', testo: 'Valvole semilunari' },
        { tipo: 'lista', voci: [
          '**Aortica** e **polmonare**: all\'uscita dei ventricoli, con **3 lembi**.',
          '**Non hanno corde tendinee**, perché arterie e vene non si contraggono come i ventricoli.',
          'Si **aprono** nella **sistole ventricolare** (il sangue esce) e si **chiudono** nel **rilasciamento** (diastole ventricolare).'
        ]},
        { tipo: 'ricorda', testo: '**Tri**cuspide = **3** lembi, a **destra**. **Mitrale** = **2** lembi, a **sinistra**. Le semilunari hanno 3 lembi e **niente corde tendinee**.' }
      ]
    },
    {
      titolo: 'Coronarie nel ciclo cardiaco e toni cardiaci',
      blocchi: [
        { tipo: 'p', testo: 'Le coronarie nascono **subito dietro la valvola semilunare aortica**.' },
        { tipo: 'lista', voci: [
          'Durante la **contrazione ventricolare** la valvola aortica è **aperta**: il flusso va nell\'aorta e l\'ingresso nelle coronarie è **ostacolato**.',
          'Durante il **rilassamento ventricolare** la valvola aortica è **chiusa**: la differenza di pressione spinge il sangue **nelle coronarie**, che irrorano il miocardio.'
        ]},
        { tipo: 'p', testo: 'Negli atleti di resistenza (**cuore d\'atleta**) la frequenza a riposo è più **bassa** (per esempio intorno ai **60 battiti al minuto**): la **diastole si allunga** e il miocardio si ossigena meglio.' },
        { tipo: 'ricorda', testo: 'Le coronarie si riempiono in **diastole**, non in sistole.' },
        { tipo: 'sottotitolo', testo: 'I toni cardiaci' },
        { tipo: 'p', testo: 'Nell\'**auscultazione** con lo stetoscopio il cardiologo ascolta apertura e chiusura delle valvole in diversi punti e sull\'**apice**, dove avverte la contrazione ventricolare che risale dal basso.' },
        { tipo: 'lista', voci: [
          '**Primo tono**: **chiusura delle valvole atrioventricolari**, all\'inizio della contrazione ventricolare.',
          '**Secondo tono**: **chiusura delle valvole semilunari**.'
        ]},
        { tipo: 'p', testo: 'I toni riflettono la dinamica delle valvole e le vibrazioni. La **pressione massima** (sistolica) e **minima** (diastolica) si misura invece a livello **arterioso**.' }
      ]
    },
    {
      titolo: 'Il sistema di conduzione',
      blocchi: [
        { tipo: 'p', testo: 'Il **ciclo cardiaco** è l\'intervallo tra un battito e il successivo. È scandito dall\'impulso elettrico che percorre il **miocardio di conduzione**: cellule specializzate con **meno forza contrattile** ma che si depolarizzano più facilmente (**autoeccitabilità**). Sono le prime a formarsi.' },
        { tipo: 'lista', ordinata: true, voci: [
          '**Nodo senoatriale** (nodo pacemaker): qui nasce l\'impulso. Sta nella **parete posteriore dell\'atrio destro**, subito sotto lo sbocco della **vena cava superiore**.',
          '**Atri e vie internodali**: l\'impulso si diffonde agli atri (sincizio funzionale) e percorre le **vie internodali**, fasci di cellule di conduzione che raggiungono l\'atrio sinistro e scendono. La contrazione atriale diventa più rapida.',
          '**Nodo atrioventricolare**: all\'incrocio tra setto interatriale e setto atrioventricolare. Qui l\'impulso **rallenta**, per l\'isolamento connettivale del piano valvolare. Così il sangue finisce di passare dagli atri ai ventricoli.',
          '**Fascio di His**: scende nel **setto interventricolare** e si divide in **branca destra** e **branca sinistra**, fino all\'**apice**, con rami precoci verso i muscoli papillari.',
          '**Fibre di Purkinje**: risalgono lungo le pareti. Sono **più numerose a sinistra**, dove la massa contrattile è maggiore. A destra aiuta la **banda moderatrice** (di Leonardo da Vinci), che compensa la minore densità di Purkinje. La contrazione ventricolare va **dall\'apice verso l\'alto**.'
        ]},
        { tipo: 'sottotitolo', testo: 'Il controllo nervoso' },
        { tipo: 'p', testo: 'Il battito nasce **dentro il miocardio**, ma il **sistema nervoso autonomo** ne modula la frequenza. Il **simpatico la aumenta** (attività fisica, bisogno di più ossigeno). Il **parasimpatico la diminuisce** (riposo, sonno, risparmio energetico).' },
        { tipo: 'collegamento', testo: 'Simpatico e parasimpatico, con i loro effetti su tutti gli organi, sono spiegati nella sezione **Sistema nervoso**.', link: 'nervoso/teoria/0', etichetta: 'Sistema nervoso → Organizzazione' },
        { tipo: 'sottotitolo', testo: 'Pacemaker e defibrillatore' },
        { tipo: 'p', testo: 'Si impiantano in genere in una **tasca sottoclaveare** e si collegano al cuore. Il **pacemaker** **regolarizza il ritmo** nei disturbi di conduzione o di fibrillazione (passaggio elettrico non coordinato o scariche anomale, a volte trattate con cardioversione o cauterizzazione di piccoli punti). Il **defibrillatore** interviene su **aritmie o blocchi gravi** con una **scarica** che ripristina il ritmo.' },
        { tipo: 'verifica', testo: 'Il PDF indica il pacemaker anche per la **fibrillazione** e il defibrillatore per aritmie "o **blocchi** gravi".', testi: 'Nei testi il **pacemaker** serve soprattutto per ritmi **troppo lenti** e **blocchi** di conduzione. Il **defibrillatore** impiantabile interrompe le aritmie **rapide** pericolose, come la **fibrillazione ventricolare**.' },
        { tipo: 'ricorda', testo: 'SA → vie internodali → AV (**pausa**) → His → branche → Purkinje. **Simpatico** accelera, **parasimpatico** rallenta.' }
      ]
    }
  ];

  /* ======================================================================
     SCHEMI
     ====================================================================== */
  function percorsi(mappa) {
    return Object.keys(mappa).map(function (id) { return '<path id="' + id + '" class="percorso" d="' + mappa[id] + '"/>'; }).join('');
  }

  /* ---------- 1. Cuore in sezione frontale + giro del sangue ---------- */
  var P_GIRO = {
    'g-vcs': 'M220 150 L220 300',
    'g-vci': 'M130 690 C130 520 170 440 210 350',
    'g-ad': 'M220 300 C225 330 230 360 232 380',
    'g-tric': 'M232 380 L236 415',
    'g-vd': 'M236 415 C230 500 280 520 300 470 C310 440 310 350 310 275',
    'g-polm': 'M310 275 L310 245',
    'g-tronco': 'M310 245 L310 200',
    'g-ap-dx': 'M310 200 C305 150 220 120 165 95 L95 75',
    'g-ap-sx': 'M310 200 C320 150 420 120 475 95 L545 75',
    'g-vp-dx': 'M95 75 L120 130 C160 230 330 260 395 300',
    'g-vp-sx': 'M545 75 L520 130 C500 200 470 250 455 290',
    'g-as': 'M420 300 L425 365',
    'g-mitr': 'M425 365 L425 412',
    'g-vs': 'M425 412 C450 500 400 560 380 500 C365 450 348 380 345 290',
    'g-aort': 'M345 290 L345 245',
    'g-aorta': 'M345 245 L345 180 C345 110 490 100 500 170 L500 390'
  };
  var CUORE = svg('-12 0 652 700', 'Cuore in sezione frontale',
    '<g data-part="polmoni" class="tono-3"><rect x="20" y="20" width="150" height="110" rx="40"/><rect x="470" y="20" width="150" height="110" rx="40"/></g>' +
    '<g data-part="vene-polmonari" class="tratto arterioso w12"><path d="M120 130 C160 230 330 260 395 300"/><path d="M520 130 C500 200 470 250 455 290"/></g>' +
    '<path class="deco" d="M160 270 C160 240 190 230 220 235 L470 235 C495 235 492 255 492 290 L492 440 C492 530 420 620 370 668 C270 620 160 530 160 440 Z"/>' +
    '<path data-part="vena-cava-superiore" class="tratto venoso w22" d="M220 150 L220 262"/>' +
    '<path data-part="vena-cava-inferiore" class="tratto venoso w22" d="M130 690 C130 520 170 440 195 382"/>' +
    '<rect data-part="atrio-destro" class="venoso" x="170" y="260" width="120" height="125" rx="18"/>' +
    '<path data-part="ventricolo-destro" class="venoso" d="M180 410 L297 410 L297 245 L323 245 L323 580 C285 585 230 540 202 498 C186 472 180 445 180 410 Z"/>' +
    '<rect data-part="atrio-sinistro" class="arterioso" x="380" y="265" width="100" height="110" rx="18"/>' +
    '<path data-part="ventricolo-sinistro" class="arterioso" d="M332 245 L358 245 L358 400 L480 400 C480 495 440 570 375 640 C350 600 340 520 332 420 Z"/>' +
    '<path data-part="tronco-polmonare" class="tratto venoso w22" d="M310 245 L310 200"/>' +
    '<g data-part="arterie-polmonari" class="tratto venoso w14"><path d="M310 200 C305 150 220 120 165 95"/><path d="M310 200 C320 150 420 120 475 95"/></g>' +
    '<path data-part="aorta" class="tratto arterioso w22" d="M345 245 L345 180 C345 110 490 100 500 170 L500 390"/>' +
    '<path data-part="valvola-tricuspide" class="tratto marcato w8" d="M185 398 L285 398"/>' +
    '<path data-part="valvola-mitrale" class="tratto marcato w8" d="M385 388 L475 388"/>' +
    '<path data-part="valvola-polmonare" class="tratto marcato w8" d="M298 252 L322 252"/>' +
    '<path data-part="valvola-aortica" class="tratto marcato w8" d="M333 252 L357 252"/>' +
    '<g data-part="muscoli-papillari" class="scuro"><path d="M215 512 L225 490 L235 512 Z"/><path d="M248 540 L258 518 L268 540 Z"/><path d="M285 548 L295 526 L305 548 Z"/><path d="M390 575 L400 553 L410 575 Z"/><path d="M435 505 L445 483 L455 505 Z"/></g>' +
    '<path data-part="corde-tendinee" class="tratto marcato w3" d="M225 490 L210 400 M258 518 L245 400 M295 526 L280 400 M400 553 L405 390 M445 483 L460 390"/>' +
    percorsi(P_GIRO) +
    etichette(
      et(95, 82, 'Polmone dx', { per: 'polmoni', ancora: 'middle' }) +
      et(545, 82, 'Polmone sx', { per: 'polmoni', ancora: 'middle' }) +
      et(320, 30, 'Arterie polmonari', { per: 'arterie-polmonari', ancora: 'middle' }) + guida('345,35 362,148') +
      et(320, 64, 'Tronco polmonare', { per: 'tronco-polmonare', ancora: 'middle' }) + guida('300,70 308,192') +
      et(205, 165, 'Vena cava|superiore', { per: 'vena-cava-superiore', ancora: 'end' }) +
      et(205, 218, 'Valvola|polmonare', { per: 'valvola-polmonare', ancora: 'end' }) + guida('209,236 295,252') +
      et(520, 175, 'Aorta', { per: 'aorta' }) +
      et(520, 240, 'Valvola|aortica', { per: 'valvola-aortica' }) + guida('516,246 360,252') +
      et(520, 312, 'Vene|polmonari', { per: 'vene-polmonari' }) + guida('516,306 468,262') +
      et(520, 395, 'Mitrale', { per: 'valvola-mitrale' }) + guida('516,391 477,388') +
      et(230, 315, 'Atrio|destro', { per: 'atrio-destro', ancora: 'middle' }) +
      et(430, 315, 'Atrio|sinistro', { per: 'atrio-sinistro', ancora: 'middle' }) +
      et(160, 402, 'Tricuspide', { per: 'valvola-tricuspide', ancora: 'end' }) +
      et(250, 450, 'Ventricolo|destro', { per: 'ventricolo-destro', ancora: 'middle' }) +
      et(418, 448, 'Ventricolo|sinistro', { per: 'ventricolo-sinistro', ancora: 'middle' }) +
      et(165, 460, 'Corde|tendinee', { per: 'corde-tendinee', ancora: 'end' }) + guida('169,456 215,445') +
      et(165, 540, 'Muscoli|papillari', { per: 'muscoli-papillari', ancora: 'end' }) + guida('169,536 214,508') +
      et(115, 615, 'Vena cava|inferiore', { per: 'vena-cava-inferiore', ancora: 'end' })
    )
  );

  /* ---------- 2. Ciclo cardiaco ---------- */
  var P_CICLO = {
    'k-ad': 'M160 165 L165 330', 'k-as': 'M400 165 L395 330',
    'k-vd': 'M253 330 L253 30', 'k-vs': 'M307 330 L307 30',
    'k-cor-dx': 'M298 110 C288 170 262 248 160 257 C120 260 96 262 86 262', 'k-cor-sx': 'M316 110 C326 170 352 248 410 257 C440 260 464 262 474 262'
  };
  var CICLO = svg('-20 -10 600 520', 'Schema del ciclo cardiaco',
    '<path data-part="tronco-polmonare" class="tratto venoso w22" d="M253 120 L253 40 C253 25 240 18 190 18"/>' +
    '<path data-part="aorta" class="tratto arterioso w22" d="M307 120 L307 40 C307 22 330 16 390 18"/>' +
    '<rect data-part="atrio-destro" class="venoso" x="90" y="120" width="140" height="110" rx="18"/>' +
    '<rect data-part="atrio-sinistro" class="arterioso" x="330" y="120" width="140" height="110" rx="18"/>' +
    '<path data-part="ventricolo-destro" class="venoso" d="M90 262 L238 262 L238 120 L268 120 L268 440 C230 452 150 400 110 340 C95 315 90 290 90 262 Z"/>' +
    '<path data-part="ventricolo-sinistro" class="arterioso" d="M292 120 L322 120 L322 262 L470 262 C470 330 440 410 290 470 Z"/>' +
    '<path data-part="coronarie" class="tratto arterioso w6" d="M298 110 C288 170 262 248 160 257 C120 260 96 262 86 262 M316 110 C326 170 352 248 410 257 C440 260 464 262 474 262"/>' +
    '<path data-part="valvola-tricuspide" class="tratto marcato w10" pathLength="100" d="M100 246 L226 246"/>' +
    '<path data-part="valvola-mitrale" class="tratto marcato w10" pathLength="100" d="M334 246 L460 246"/>' +
    '<path data-part="valvola-polmonare" class="tratto marcato w10" pathLength="100" d="M238 126 L268 126"/>' +
    '<path data-part="valvola-aortica" class="tratto marcato w10" pathLength="100" d="M292 126 L322 126"/>' +
    percorsi(P_CICLO) +
    etichette(
      et(182, 20, 'Tronco|polmonare', { per: 'tronco-polmonare', ancora: 'end' }) +
      et(398, 24, 'Aorta', { per: 'aorta' }) +
      et(230, 74, 'Valvola|polmonare', { per: 'valvola-polmonare', ancora: 'end' }) + guida('234,92 250,122') +
      et(332, 74, 'Valvola|aortica', { per: 'valvola-aortica' }) + guida('328,92 310,122') +
      et(440, 108, 'Coronarie', { per: 'coronarie' }) + guida('436,112 330,180') +
      et(160, 172, 'Atrio|destro', { per: 'atrio-destro', ancora: 'middle' }) +
      et(400, 172, 'Atrio|sinistro', { per: 'atrio-sinistro', ancora: 'middle' }) +
      et(165, 290, 'Tricuspide', { per: 'valvola-tricuspide', ancora: 'middle' }) +
      et(395, 290, 'Mitrale', { per: 'valvola-mitrale', ancora: 'middle' }) +
      et(180, 345, 'Ventricolo|destro', { per: 'ventricolo-destro', ancora: 'middle' }) +
      et(385, 345, 'Ventricolo|sinistro', { per: 'ventricolo-sinistro', ancora: 'middle' })
    )
  );
  var TUTTE_VALVOLE = ['valvola-tricuspide', 'valvola-mitrale', 'valvola-polmonare', 'valvola-aortica'];

  /* ---------- 3. Sistema di conduzione ---------- */
  var P_COND = {
    'c-sa': 'M168 105 L182 105',
    'c-int1': 'M175 112 C150 160 200 210 255 235',
    'c-int2': 'M185 110 C230 140 245 190 260 230',
    'c-int3': 'M188 104 C240 95 300 110 340 130',
    'c-av': 'M252 236 L272 241',
    'c-his': 'M262 247 L280 290',
    'c-bdx': 'M280 290 C272 350 262 420 240 455',
    'c-bsx': 'M282 290 C292 350 300 430 320 470',
    'c-pdx': 'M240 455 C200 450 150 410 130 330',
    'c-psx1': 'M320 470 C380 470 440 420 450 330',
    'c-psx2': 'M320 470 C360 440 410 380 420 300',
    'c-banda': 'M268 380 C230 390 190 390 150 400'
  };
  var CONDUZIONE = svg('-80 0 660 560', 'Sistema di conduzione del cuore',
    '<path class="deco" d="M150 0 L182 0 L182 92 L150 92 Z"/>' +
    '<rect class="deco" x="100" y="88" width="150" height="152" rx="20"/>' +
    '<rect class="deco" x="310" y="88" width="150" height="142" rx="20"/>' +
    '<path class="deco" d="M100 260 L270 260 L270 470 C220 475 140 430 110 360 C102 330 100 300 100 260 Z"/>' +
    '<path class="deco" d="M290 260 L460 260 C460 360 420 450 320 500 C300 470 292 400 290 260 Z"/>' +
    '<text class="deco-testo" x="166" y="40" text-anchor="end">Vena cava sup.</text>' +
    '<text class="titolo-vista" x="185" y="535" text-anchor="middle">Cuore destro</text>' +
    '<text class="titolo-vista" x="375" y="535" text-anchor="middle">Cuore sinistro</text>' +
    '<g data-part="vie-internodali" class="tratto colore-2 w6"><path d="' + P_COND['c-int1'] + '"/><path d="' + P_COND['c-int2'] + '"/><path d="' + P_COND['c-int3'] + '"/></g>' +
    '<path data-part="fascio-his" class="tratto colore-1 w10" d="' + P_COND['c-his'] + '"/>' +
    '<path data-part="branca-destra" class="tratto colore-1 w8" d="' + P_COND['c-bdx'] + '"/>' +
    '<path data-part="branca-sinistra" class="tratto colore-1 w8" d="' + P_COND['c-bsx'] + '"/>' +
    '<g data-part="fibre-purkinje" class="tratto colore-3 w6"><path d="' + P_COND['c-pdx'] + '"/><path d="' + P_COND['c-psx1'] + '"/><path d="' + P_COND['c-psx2'] + '"/></g>' +
    '<path data-part="banda-moderatrice" class="tratto colore-4 w8" d="' + P_COND['c-banda'] + '"/>' +
    '<ellipse data-part="nodo-senoatriale" class="colore-2" cx="175" cy="105" rx="16" ry="11"/>' +
    '<ellipse data-part="nodo-atrioventricolare" class="colore-2" cx="262" cy="239" rx="15" ry="10"/>' +
    percorsi(P_COND) +
    etichette(
      et(196, 52, 'Nodo|senoatriale', { per: 'nodo-senoatriale' }) + guida('200,80 184,98') +
      et(92, 160, 'Vie|internodali', { per: 'vie-internodali', ancora: 'end' }) + guida('96,170 162,165') +
      et(320, 185, 'Nodo|atrioventricolare', { per: 'nodo-atrioventricolare' }) + guida('316,214 276,236') +
      et(300, 286, 'Fascio di His', { per: 'fascio-his' }) +
      et(92, 300, 'Branca|destra', { per: 'branca-destra', ancora: 'end' }) + guida('96,308 268,340') +
      et(92, 410, 'Banda|moderatrice', { per: 'banda-moderatrice', ancora: 'end' }) + guida('96,414 152,400') +
      et(472, 300, 'Branca|sinistra', { per: 'branca-sinistra' }) + guida('468,312 296,360') +
      et(472, 420, 'Fibre di|Purkinje', { per: 'fibre-purkinje' }) + guida('468,424 444,390')
    )
  );

  /* ---------- 4. Pericardio a strati + analogia del pugno nel palloncino ---------- */
  var STRATI = [
    ['pericardio-fibroso', 'scuro', 20, 40],
    ['foglietto-parietale', 'colore-2', 60, 16],
    ['cavita-pericardica', 'colore-1', 76, 28],
    ['epicardio', 'colore-2', 104, 16],
    ['miocardio', 'arterioso', 120, 90],
    ['endocardio', 'scuro', 210, 14]
  ];
  var PERICARDIO = svg('0 0 600 640', 'Strati del pericardio e della parete cardiaca, con l\'analogia del pugno nel palloncino',
    STRATI.map(function (s) {
      return '<rect data-part="' + s[0] + '" class="' + s[1] + '" x="20" y="' + s[2] + '" width="240" height="' + s[3] + '"/>';
    }).join('') +
    '<rect class="deco-scuro" x="20" y="224" width="240" height="40"/>' +
    '<text class="deco-testo" x="140" y="250" text-anchor="middle">Sangue nella cavità</text>' +
    '<text class="deco-testo" x="300" y="355" text-anchor="middle">Analogia: il pugno nel palloncino</text>' +
    '<path data-part="cavita-pericardica" class="colore-1" d="M330 548 A74 74 0 1 0 270 548 L270 580 A104 104 0 1 1 330 580 Z"/>' +
    '<path data-part="foglietto-parietale" class="tratto colore-2 w8" d="M330 580 A104 104 0 1 0 270 580"/>' +
    '<path data-part="epicardio" class="tratto colore-2 w8" d="M330 548 A74 74 0 1 0 270 548"/>' +
    '<rect class="deco-evidenza" x="278" y="540" width="44" height="100" rx="8"/>' +
    '<circle class="deco-evidenza" cx="300" cy="480" r="62"/>' +
    '<text class="deco-testo" x="300" y="486" text-anchor="middle">Pugno = cuore</text>' +
    '<text class="deco-testo" x="335" y="628">base dei grandi vasi</text>' +
    etichette(
      et(300, 46, 'Pericardio fibroso', { per: 'pericardio-fibroso' }) + guida('262,40 296,40') +
      et(300, 88, 'Foglietto parietale|(pericardio sieroso)', { per: 'foglietto-parietale' }) + guida('262,68 296,82') +
      et(300, 152, 'Cavità pericardica', { per: 'cavita-pericardica' }) + guida('262,90 296,146') +
      et(300, 196, 'Epicardio = foglietto|viscerale del sieroso', { per: 'epicardio' }) + guida('262,112 296,190') +
      et(300, 262, 'Miocardio', { per: 'miocardio' }) + guida('262,165 296,256') +
      et(300, 300, 'Endocardio', { per: 'endocardio' }) + guida('262,217 296,294') +
      et(420, 400, 'Esterno =|foglietto|parietale', { per: 'foglietto-parietale' }) + guida('416,406 376,408') +
      et(420, 482, 'Liquido|pericardico', { per: 'cavita-pericardica' }) + guida('416,478 392,480') +
      et(196, 404, 'Strato|interno =|epicardio', { per: 'epicardio', ancora: 'end' }) + guida('200,420 246,430')
    )
  );

  /* ---------- 5. I due circoli in parallelo ---------- */
  var P_CIRC = {
    'p-out-polm': 'M215 240 C150 240 140 70 200 70',
    'p-out-sist': 'M385 370 C520 370 520 530 400 530',
    'p-cap-polm': 'M200 70 L400 70',
    'p-cap-sist': 'M400 530 L200 530',
    'p-rit-polm': 'M400 70 C460 70 450 240 385 240',
    'p-rit-sist': 'M200 530 C70 530 80 370 215 370',
    'p-coron': 'M392 378 C380 430 250 430 222 378'
  };
  var CIRCOLI = svg('0 0 600 600', 'Circolazione polmonare e sistemica in parallelo',
    '<text class="titolo-vista" x="300" y="18" text-anchor="middle">Piccolo circolo (polmonare)</text>' +
    '<text class="titolo-vista" x="300" y="594" text-anchor="middle">Grande circolo (sistemico)</text>' +
    '<rect data-part="polmoni" class="tono-3" x="200" y="30" width="200" height="80" rx="30"/>' +
    '<rect data-part="tessuti" class="tono-3" x="200" y="490" width="200" height="80" rx="30"/>' +
    '<path data-part="arterie-polmonari" class="tratto venoso w10" d="' + P_CIRC['p-out-polm'] + '"/>' +
    '<path data-part="vene-polmonari" class="tratto arterioso w10" d="' + P_CIRC['p-rit-polm'] + '"/>' +
    '<path data-part="aorta-arterie" class="tratto arterioso w10" d="' + P_CIRC['p-out-sist'] + '"/>' +
    '<path data-part="vene-cave" class="tratto venoso w10" d="' + P_CIRC['p-rit-sist'] + '"/>' +
    '<path data-part="circolazione-coronarica" class="tratto arterioso tratteggiato w6" d="' + P_CIRC['p-coron'] + '"/>' +
    '<rect data-part="cuore-destro" class="venoso" x="200" y="240" width="95" height="130" rx="14"/>' +
    '<rect data-part="cuore-sinistro" class="arterioso" x="305" y="240" width="95" height="130" rx="14"/>' +
    percorsi(P_CIRC) +
    etichette(
      et(300, 78, 'Polmoni', { per: 'polmoni', ancora: 'middle' }) +
      et(300, 538, 'Tessuti', { per: 'tessuti', ancora: 'middle' }) +
      et(247, 298, 'Cuore|destro', { per: 'cuore-destro', ancora: 'middle' }) +
      et(352, 298, 'Cuore|sinistro', { per: 'cuore-sinistro', ancora: 'middle' }) +
      et(140, 140, 'Arterie|polmonari', { per: 'arterie-polmonari', ancora: 'end' }) +
      et(465, 140, 'Vene|polmonari', { per: 'vene-polmonari' }) +
      et(505, 440, 'Aorta e|arterie', { per: 'aorta-arterie' }) +
      et(80, 440, 'Vene|cave', { per: 'vene-cave', ancora: 'end' }) +
      et(300, 455, 'Circolo|coronarico', { per: 'circolazione-coronarica', ancora: 'middle' })
    )
  );

  var SCHEMI = [
    {
      id: 'cuore',
      titolo: 'Il cuore in sezione frontale',
      descrizione: 'A sinistra dello schema il cuore **destro** (blu, sangue venoso), a destra il cuore **sinistro** (rosso, sangue arterioso). Premi **Play** per seguire il giro del sangue.',
      svg: CUORE,
      parti: {
        'vena-cava-superiore': { nome: 'Vena cava superiore', descrizione: 'Porta all\'atrio destro il sangue venoso di **testa, collo e arti superiori**.' },
        'vena-cava-inferiore': { nome: 'Vena cava inferiore', descrizione: 'Porta all\'atrio destro il sangue venoso di ciò che sta **sotto il cuore**.' },
        'atrio-destro': { nome: 'Atrio destro', descrizione: 'Riceve le **vene cave** e il **seno coronario**. Parete posteriore liscia; davanti l\'auricola con i muscoli pettinati. Qui si trova la fossa ovale.' },
        'valvola-tricuspide': { nome: 'Valvola tricuspide', descrizione: 'Valvola atrioventricolare **destra**, con **3 lembi**, corde tendinee e muscoli papillari.' },
        'ventricolo-destro': { nome: 'Ventricolo destro', descrizione: 'Spinge il sangue venoso nel **tronco polmonare**. Parete più sottile della sinistra; **3 muscoli papillari**.' },
        'valvola-polmonare': { nome: 'Valvola polmonare', descrizione: 'Valvola **semilunare** all\'uscita del ventricolo destro: 3 lembi, **senza corde tendinee**.' },
        'tronco-polmonare': { nome: 'Tronco polmonare', descrizione: 'Esce dal ventricolo destro con sangue **venoso**: è un\'arteria che porta sangue povero di O₂.' },
        'arterie-polmonari': { nome: 'Arterie polmonari', descrizione: 'Portano il sangue **venoso** ai polmoni (eccezione al nome "arteria").' },
        'polmoni': { nome: 'Polmoni', descrizione: 'Nei polmoni il sangue si **ossigena** e cede CO₂ (circolazione polmonare).' },
        'vene-polmonari': { nome: 'Vene polmonari', descrizione: '**Quattro** (due destre, due sinistre): portano sangue **arterioso** all\'atrio sinistro.' },
        'atrio-sinistro': { nome: 'Atrio sinistro', descrizione: 'Riceve sangue arterioso dalle **quattro vene polmonari**. Non riceve il seno coronario.' },
        'valvola-mitrale': { nome: 'Valvola mitrale (bicuspide)', descrizione: 'Valvola atrioventricolare **sinistra**, con **2 lembi**. Qui il lieve reflusso (soffio benigno) è più frequente.' },
        'ventricolo-sinistro': { nome: 'Ventricolo sinistro', descrizione: 'Parete **più spessa**: spinge il sangue nell\'aorta con pressione maggiore. Stesso volume del destro. **2 muscoli papillari**.' },
        'valvola-aortica': { nome: 'Valvola aortica', descrizione: 'Valvola **semilunare** all\'uscita del ventricolo sinistro. **Subito dietro** nascono le coronarie.' },
        'aorta': { nome: 'Aorta', descrizione: 'Esce dal ventricolo sinistro: arco aortico, rami per testa e arti superiori, ramo discendente (grande circolazione).' },
        'muscoli-papillari': { nome: 'Muscoli papillari', descrizione: '**3 nel ventricolo destro, 2 nel sinistro**. Si contraggono con i ventricoli e tendono le corde.' },
        'corde-tendinee': { nome: 'Corde tendinee', descrizione: 'Collegano i muscoli papillari alle cuspidi delle valvole AV: impediscono il **ribaltamento** dei lembi negli atri.' }
      },
      animazioni: [
        {
          id: 'giro-sangue',
          titolo: 'Il giro del sangue',
          passi: [
            { evidenzia: ['vena-cava-superiore', 'vena-cava-inferiore'], percorso: ['g-vcs', 'g-vci'], colore: 'venoso', didascalia: 'Il sangue **venoso** torna al cuore con le **vene cave** superiore e inferiore.' },
            { evidenzia: ['atrio-destro'], percorso: 'g-ad', colore: 'venoso', didascalia: 'Entra nell\'**atrio destro**, la camera di ingresso del cuore destro.' },
            { evidenzia: ['valvola-tricuspide'], percorso: 'g-tric', colore: 'venoso', didascalia: 'Attraversa la **valvola tricuspide** (3 lembi), aperta durante la sistole atriale.' },
            { evidenzia: ['ventricolo-destro'], percorso: 'g-vd', colore: 'venoso', didascalia: 'Il **ventricolo destro** si contrae dall\'apice verso la base e spinge il sangue verso il cono arterioso.' },
            { evidenzia: ['valvola-polmonare'], percorso: 'g-polm', colore: 'venoso', didascalia: 'Si apre la **valvola polmonare** (semilunare).' },
            { evidenzia: ['tronco-polmonare'], percorso: 'g-tronco', colore: 'venoso', didascalia: 'Il sangue sale nel **tronco polmonare**: un\'arteria che porta sangue **venoso**.' },
            { evidenzia: ['arterie-polmonari', 'polmoni'], percorso: ['g-ap-dx', 'g-ap-sx'], colore: 'venoso', didascalia: 'Le **arterie polmonari** lo portano ai **polmoni**, dove si ossigena e cede CO₂.' },
            { evidenzia: ['vene-polmonari'], percorso: ['g-vp-dx', 'g-vp-sx'], colore: 'arterioso', didascalia: 'Ora è **arterioso**: torna al cuore con le **quattro vene polmonari**.' },
            { evidenzia: ['atrio-sinistro'], percorso: 'g-as', colore: 'arterioso', didascalia: 'Entra nell\'**atrio sinistro**.' },
            { evidenzia: ['valvola-mitrale'], percorso: 'g-mitr', colore: 'arterioso', didascalia: 'Attraversa la **valvola mitrale** (bicuspide, 2 lembi).' },
            { evidenzia: ['ventricolo-sinistro'], percorso: 'g-vs', colore: 'arterioso', didascalia: 'Il **ventricolo sinistro**, dalla parete più spessa, lo spinge con alta pressione.' },
            { evidenzia: ['valvola-aortica'], percorso: 'g-aort', colore: 'arterioso', didascalia: 'Si apre la **valvola aortica**: subito dietro nascono le coronarie.' },
            { evidenzia: ['aorta'], percorso: 'g-aorta', colore: 'arterioso', didascalia: 'Il sangue arterioso entra nell\'**aorta** e raggiunge tutto il corpo (grande circolazione). Poi tornerà alle vene cave.' }
          ]
        }
      ]
    },
    {
      id: 'ciclo',
      titolo: 'Il ciclo cardiaco',
      descrizione: 'Valvole: **verde con varco** = aperta, **rossa piena** = chiusa. Le camere in contrazione si colorano.',
      svg: CICLO,
      parti: {
        'atrio-destro': { nome: 'Atrio destro', descrizione: 'Si contrae nella **sistole atriale** e spinge il sangue nel ventricolo destro.' },
        'atrio-sinistro': { nome: 'Atrio sinistro', descrizione: 'Si contrae nella **sistole atriale** e spinge il sangue nel ventricolo sinistro.' },
        'ventricolo-destro': { nome: 'Ventricolo destro', descrizione: 'Si riempie in diastole; in **sistole** spinge il sangue nel tronco polmonare.' },
        'ventricolo-sinistro': { nome: 'Ventricolo sinistro', descrizione: 'Si riempie in diastole; in **sistole** spinge il sangue nell\'aorta.' },
        'valvola-tricuspide': { nome: 'Valvola tricuspide', descrizione: 'AV destra. **Aperta** in sistole atriale, **chiusa** in sistole ventricolare.' },
        'valvola-mitrale': { nome: 'Valvola mitrale', descrizione: 'AV sinistra. **Aperta** in sistole atriale, **chiusa** in sistole ventricolare.' },
        'valvola-polmonare': { nome: 'Valvola polmonare', descrizione: 'Semilunare. **Aperta** in sistole ventricolare, **chiusa** in diastole.' },
        'valvola-aortica': { nome: 'Valvola aortica', descrizione: 'Semilunare. **Aperta** in sistole ventricolare, **chiusa** in diastole: allora le coronarie si riempiono.' },
        'tronco-polmonare': { nome: 'Tronco polmonare', descrizione: 'Riceve il sangue del ventricolo destro in sistole.' },
        'aorta': { nome: 'Aorta', descrizione: 'Riceve il sangue del ventricolo sinistro in sistole.' },
        'coronarie': { nome: 'Arterie coronarie', descrizione: 'Nascono **subito dietro la valvola aortica**. Si riempiono in **diastole**, quando la valvola è chiusa.' }
      },
      animazioni: [
        {
          id: 'ciclo-cardiaco',
          titolo: 'Sistole e diastole',
          attenua: false,
          passi: [
            { evidenzia: [], stati: { contratta: ['atrio-destro', 'atrio-sinistro'], aperta: ['valvola-tricuspide', 'valvola-mitrale'], chiusa: ['valvola-polmonare', 'valvola-aortica'] },
              percorso: ['k-ad', 'k-as'], colore: ['venoso', 'arterioso'],
              didascalia: '**Sistole atriale** (diastole ventricolare): gli atri si contraggono. Le **AV sono aperte**, le semilunari chiuse: il sangue riempie i ventricoli.' },
            { evidenzia: [], stati: { contratta: ['ventricolo-destro', 'ventricolo-sinistro'], chiusa: TUTTE_VALVOLE },
              didascalia: 'Inizia la **sistole ventricolare**: le **AV si chiudono** → **primo tono**. I muscoli papillari si contraggono e impediscono il ribaltamento dei lembi.' },
            { evidenzia: [], stati: { contratta: ['ventricolo-destro', 'ventricolo-sinistro'], aperta: ['valvola-polmonare', 'valvola-aortica'], chiusa: ['valvola-tricuspide', 'valvola-mitrale'] },
              percorso: ['k-vd', 'k-vs'], colore: ['venoso', 'arterioso'],
              didascalia: '**Sistole ventricolare**: si aprono le **semilunari**; il sangue esce nel tronco polmonare e nell\'aorta. Con la valvola aortica aperta l\'ingresso nelle coronarie è **ostacolato**.' },
            { evidenzia: [], stati: { chiusa: TUTTE_VALVOLE },
              didascalia: 'I ventricoli si rilasciano: le **semilunari si chiudono** → **secondo tono**.' },
            { evidenzia: [], stati: { piena: ['coronarie'], chiusa: ['valvola-polmonare', 'valvola-aortica'], aperta: ['valvola-tricuspide', 'valvola-mitrale'] },
              percorso: ['k-cor-dx', 'k-cor-sx'], colore: 'arterioso',
              didascalia: '**Diastole ventricolare**: valvola aortica chiusa, la differenza di pressione spinge il sangue nelle **coronarie**. Nel **cuore d\'atleta** (circa 60 battiti/min) la diastole è più lunga: miocardio più ossigenato.' }
          ]
        }
      ]
    },
    {
      id: 'conduzione',
      titolo: 'Il sistema di conduzione',
      descrizione: 'Premi **Play** per seguire l\'impulso. Guarda la **pausa** nel nodo atrioventricolare.',
      svg: CONDUZIONE,
      parti: {
        'nodo-senoatriale': { nome: 'Nodo senoatriale (pacemaker)', descrizione: 'Qui **nasce l\'impulso**. Parete posteriore dell\'atrio destro, sotto lo sbocco della **vena cava superiore**.' },
        'vie-internodali': { nome: 'Vie internodali', descrizione: 'Fasci di cellule di conduzione negli atri: portano l\'impulso al nodo AV e all\'**atrio sinistro**. Velocizzano la contrazione atriale.' },
        'nodo-atrioventricolare': { nome: 'Nodo atrioventricolare', descrizione: 'All\'incrocio tra setto interatriale e atrioventricolare. **Rallenta l\'impulso** (isolamento del piano valvolare): gli atri finiscono di svuotarsi.' },
        'fascio-his': { nome: 'Fascio di His', descrizione: 'Scende nel **setto interventricolare** e si divide in branca destra e sinistra.' },
        'branca-destra': { nome: 'Branca destra', descrizione: 'Scende nel setto verso l\'**apice** del ventricolo destro, con rami ai muscoli papillari.' },
        'branca-sinistra': { nome: 'Branca sinistra', descrizione: 'Scende nel setto verso l\'**apice** del ventricolo sinistro.' },
        'fibre-purkinje': { nome: 'Fibre di Purkinje', descrizione: 'Risalgono dall\'apice lungo le pareti: contrazione **dal basso verso l\'alto**. **Più numerose a sinistra**.' },
        'banda-moderatrice': { nome: 'Banda moderatrice (di Leonardo da Vinci)', descrizione: 'Nel ventricolo **destro**: compensa la minore densità di fibre di Purkinje.' }
      },
      animazioni: [
        {
          id: 'impulso',
          titolo: 'Il percorso dell\'impulso',
          passi: [
            { evidenzia: ['nodo-senoatriale'], percorso: 'c-sa', didascalia: 'L\'impulso nasce nel **nodo senoatriale** (pacemaker), nella parete posteriore dell\'atrio destro, sotto lo sbocco della vena cava superiore.' },
            { evidenzia: ['vie-internodali'], percorso: ['c-int1', 'c-int2', 'c-int3'], didascalia: 'Si diffonde agli atri (sincizio funzionale) e percorre le **vie internodali**, che raggiungono anche l\'atrio sinistro: **gli atri si contraggono**.' },
            { evidenzia: ['nodo-atrioventricolare'], percorso: 'c-av', durata: 3000, didascalia: '**Pausa** nel **nodo atrioventricolare**: l\'impulso rallenta per l\'isolamento connettivale del piano valvolare. Intanto il sangue finisce di passare nei ventricoli.' },
            { evidenzia: ['fascio-his'], percorso: 'c-his', didascalia: 'L\'impulso prosegue nel **fascio di His**, dentro il setto interventricolare.' },
            { evidenzia: ['branca-destra', 'branca-sinistra'], percorso: ['c-bdx', 'c-bsx'], didascalia: 'Il fascio si divide in **branca destra** e **branca sinistra**, che scendono fino all\'**apice**.' },
            { evidenzia: ['fibre-purkinje'], percorso: ['c-pdx', 'c-psx1', 'c-psx2'], didascalia: 'Le **fibre di Purkinje** risalgono le pareti: i ventricoli si contraggono **dall\'apice verso l\'alto**. A sinistra le fibre sono più numerose.' },
            { evidenzia: ['banda-moderatrice'], percorso: 'c-banda', didascalia: 'Nel ventricolo destro la **banda moderatrice** (di Leonardo da Vinci) porta l\'impulso alla parete e compensa le minori fibre di Purkinje.' }
          ]
        }
      ]
    },
    {
      id: 'pericardio',
      titolo: 'Pericardio e parete del cuore',
      descrizione: 'In alto gli strati dall\'esterno all\'interno; in basso l\'analogia del **pugno nel palloncino**. Tocca uno strato: si illumina in entrambi i disegni.',
      svg: PERICARDIO,
      parti: {
        'pericardio-fibroso': { nome: 'Pericardio fibroso', descrizione: 'Strato **esterno**, resistente e poco elastico. Ancorato con legamenti a sterno, diaframma e grandi vasi: **tiene il cuore in sede**.' },
        'foglietto-parietale': { nome: 'Foglietto parietale (pericardio sieroso)', descrizione: 'Aderisce al pericardio fibroso. Nell\'analogia è lo **strato esterno del palloncino**.' },
        'cavita-pericardica': { nome: 'Cavità pericardica', descrizione: 'Tra i due foglietti, con il **liquido pericardico**: riduce l\'attrito e ammortizza i battiti. Se si infiamma e si riempie: **pericardite**.' },
        'epicardio': { nome: 'Epicardio (foglietto viscerale)', descrizione: 'Foglietto **viscerale** del sieroso, aderente al cuore: è lo strato più esterno della parete cardiaca. Nell\'analogia è lo strato del palloncino **a contatto con il pugno**.' },
        'miocardio': { nome: 'Miocardio', descrizione: 'Componente **muscolare contrattile**, la più **spessa** della parete.' },
        'endocardio': { nome: 'Endocardio', descrizione: 'Strato **interno** sottile: monostrato pavimentoso in continuità con l\'**endotelio** dei vasi.' }
      }
    },
    {
      id: 'circoli',
      titolo: 'I due circoli in parallelo',
      descrizione: 'Premi **Play**: i due pallini si muovono **nello stesso momento**, perché i circoli lavorano in parallelo.',
      svg: CIRCOLI,
      parti: {
        'cuore-destro': { nome: 'Cuore destro', descrizione: 'Atrio e ventricolo destro: sangue **venoso**. Spinge nel **piccolo circolo**.' },
        'cuore-sinistro': { nome: 'Cuore sinistro', descrizione: 'Atrio e ventricolo sinistro: sangue **arterioso**. Spinge nel **grande circolo**.' },
        'polmoni': { nome: 'Polmoni', descrizione: 'Capillari polmonari: il sangue **prende O₂** e **cede CO₂**.' },
        'tessuti': { nome: 'Tessuti periferici', descrizione: 'Capillari dei tessuti: il sangue **cede O₂ e nutrienti** e raccoglie CO₂ e scorie.' },
        'arterie-polmonari': { nome: 'Tronco e arterie polmonari', descrizione: 'Dal ventricolo destro ai polmoni con sangue **venoso**.' },
        'vene-polmonari': { nome: 'Vene polmonari', descrizione: 'Dai polmoni all\'atrio sinistro con sangue **arterioso**.' },
        'aorta-arterie': { nome: 'Aorta e arterie', descrizione: 'Dal ventricolo sinistro ai tessuti con sangue **arterioso**.' },
        'vene-cave': { nome: 'Vene cave', descrizione: 'Dai tessuti all\'atrio destro con sangue **venoso**.' },
        'circolazione-coronarica': { nome: 'Circolazione coronarica', descrizione: 'Dall\'aorta (subito dopo la valvola aortica) al miocardio; le vene coronarie tornano al **seno coronario** nell\'atrio destro.' }
      },
      animazioni: [
        {
          id: 'parallelo',
          titolo: 'Due circoli nello stesso momento',
          attenua: false,
          passi: [
            { evidenzia: ['arterie-polmonari', 'aorta-arterie'], percorso: ['p-out-polm', 'p-out-sist'], colore: ['venoso', 'arterioso'], didascalia: 'Nello **stesso battito**: il ventricolo destro manda sangue venoso ai **polmoni**, il sinistro manda sangue arterioso ai **tessuti**.' },
            { evidenzia: ['polmoni', 'tessuti'], percorso: ['p-cap-polm', 'p-cap-sist'], colore: ['arterioso', 'venoso'], didascalia: 'Negli scambi capillari il sangue cambia: nei polmoni diventa **arterioso**, nei tessuti diventa **venoso**.' },
            { evidenzia: ['vene-polmonari', 'vene-cave'], percorso: ['p-rit-polm', 'p-rit-sist'], colore: ['arterioso', 'venoso'], didascalia: 'Il ritorno: le **vene polmonari** all\'atrio sinistro, le **vene cave** all\'atrio destro. Il circolo è **chiuso e a senso unico**.' },
            { evidenzia: ['circolazione-coronarica'], percorso: 'p-coron', colore: 'arterioso', didascalia: 'La **circolazione coronarica** nutre il cuore stesso e torna all\'atrio destro con il **seno coronario**.' }
          ]
        }
      ]
    }
  ];

  /* ======================================================================
     FLASHCARD
     ====================================================================== */
  var FLASHCARD = [
    { fronte: 'Che differenza c\'è tra arterie e vene?', retro: 'Le **arterie** portano il sangue **dal cuore** alla periferia; le **vene** lo riportano **al cuore**.' },
    { fronte: 'Che sangue portano le arterie polmonari?', retro: 'Sangue **venoso** (povero di O₂): escono dal ventricolo destro verso i polmoni.' },
    { fronte: 'Che sangue portano le vene polmonari?', retro: 'Sangue **arterioso** (ricco di O₂): dai polmoni all\'**atrio sinistro**. Sono **quattro**.' },
    { fronte: 'Dove avvengono gli scambi con le cellule?', retro: '**Solo nei capillari**: pareti sottili e pressione ridotta permettono gli scambi senza danneggiare le cellule.' },
    { fronte: 'Da dove raccolgono il sangue le due vene cave?', retro: '**Superiore**: testa, collo e arti superiori. **Inferiore**: ciò che sta **sotto il cuore**.' },
    { fronte: 'Che cos\'è la grande circolazione?', retro: 'Dal **ventricolo sinistro** con l\'**aorta** ai tessuti, e ritorno con le vene all\'**atrio destro**.' },
    { fronte: 'Che cos\'è la piccola circolazione?', retro: 'Dal **ventricolo destro** con tronco e arterie polmonari ai **polmoni**, e ritorno con le vene polmonari all\'**atrio sinistro**.' },
    { fronte: 'Dove confluiscono le vene coronarie?', retro: 'Nel **seno coronario**, che sbocca nell\'**atrio destro**.' },
    { fronte: 'Come lavorano tra loro circolo polmonare e sistemico?', retro: 'Sono **integrati** e lavorano **in parallelo, nello stesso momento**. Il circolo è chiuso e a senso unico.' },
    { fronte: 'Dove si trova il cuore?', retro: 'Nel **mediastino**, tra i due polmoni (le due pleure), appoggiato sul **diaframma**.' },
    { fronte: 'Come è orientato il cuore?', retro: 'Piramide rovesciata: base in alto, apice in basso. Inclinato **all\'indietro** e ruotato di **circa 15° verso sinistra**.' },
    { fronte: 'Dove si trova l\'apice del cuore secondo il PDF?', retro: '1–2 cm **all\'interno della linea emiclaveare** sinistra, tra la **6ª e la 7ª cartilagine costale** (nei testi spesso: 5° spazio intercostale).' },
    { fronte: 'Quale parte del cuore espone la faccia sterno-costale?', retro: 'Soprattutto il **cuore destro**, per la rotazione verso sinistra. La faccia diaframmatica espone soprattutto il sinistro.' },
    { fronte: 'Perché in gravidanza può cambiare l\'ECG?', retro: 'Il diaframma sale (fino a circa **4 cm**): il cuore si **solleva** e si **orizzontalizza**.' },
    { fronte: 'Che cosa fa il pericardio fibroso?', retro: 'Resistente e poco elastico, ancorato con legamenti: **tiene il cuore in sede**.' },
    { fronte: 'Com\'è fatto il pericardio sieroso?', retro: 'Membrana continua ripiegata alla base dei grandi vasi (**pugno nel palloncino**): **foglietto parietale** + **foglietto viscerale (epicardio)**.' },
    { fronte: 'A che cosa serve il liquido pericardico?', retro: '**Riduce l\'attrito** e **ammortizza** i battiti. L\'infiammazione con accumulo di liquido è la **pericardite**.' },
    { fronte: 'Quali sono gli strati della parete cardiaca?', retro: 'Dall\'esterno: **epicardio**, **miocardio** (il più spesso), **endocardio** (in continuità con l\'endotelio).' },
    { fronte: 'Che cos\'è un\'embolia polmonare?', retro: 'Un **trombo** staccato raggiunge i polmoni attraverso le **arterie polmonari** e occlude un vaso.' },
    { fronte: 'A che cosa serve l\'eparina?', retro: 'A **prevenire la formazione di coaguli**, per esempio dopo interventi chirurgici o fratture.' },
    { fronte: 'Che cosa fanno giunzioni gap e desmosomi nel miocardio?', retro: '**Gap**: passaggio di ioni, comunicazione **elettrica**. **Desmosomi**: adesione **meccanica**. Insieme: **sincizio funzionale**.' },
    { fronte: 'Che cos\'è l\'autocontrattilità del miocardio?', retro: 'Le cellule si contraggono **da sole, senza il sistema nervoso** (cuore trapiantato, embrione, colture in piastra).' },
    { fronte: 'Che cos\'è lo scheletro cardiaco?', retro: 'Impalcatura **connettivale**, addensata nel **piano valvolare** con anelli fibrosi: **isolante elettrico** tra atri e ventricoli.' },
    { fronte: 'Dove decorrono le coronarie maggiori?', retro: 'Nei **solchi** esterni (atrioventricolare e interventricolari), protette dal **grasso pericardico**. Non dentro il setto.' },
    { fronte: 'Da quali coronarie ricevono sangue atri e ventricoli?', retro: 'Ogni **atrio** dalla **propria** coronaria; i **ventricoli** da **entrambe** (spesso prevale la destra).' },
    { fronte: 'Perché l\'occlusione di una coronaria causa infarto?', retro: 'Nel cuore **non c\'è un\'ampia rete di compenso**: la zona a valle resta senza sangue e le cellule muoiono.' },
    { fronte: 'Come funziona l\'angioplastica coronarica?', retro: 'Un **catetere a palloncino** (es. dall\'arteria radiale) schiaccia la placca; poi spesso uno **stent** tiene aperto il lume.' },
    { fronte: 'Che cosa riceve l\'atrio destro?', retro: '**Vena cava superiore**, **vena cava inferiore** e **seno coronario**.' },
    { fronte: 'Che cos\'è l\'auricola?', retro: 'La sacca anteriore dell\'atrio con **muscoli pettinati**: si distende quando si riempie e si appiattisce quando si svuota.' },
    { fronte: 'Quanti muscoli papillari ci sono nei ventricoli?', retro: '**3 a destra** e **2 a sinistra**, collegati alle cuspidi dalle **corde tendinee**.' },
    { fronte: 'Perché il ventricolo sinistro ha la parete più spessa?', retro: 'Deve generare una **pressione maggiore** per il circolo sistemico. Il **volume** pompato è però **uguale** al destro.' },
    { fronte: 'Che cos\'è la fossa ovale?', retro: 'La cicatrice nell\'**atrio destro** del **foro ovale** fetale, che si chiude alla nascita.' },
    { fronte: 'Quali sono le valvole atrioventricolari?', retro: '**Tricuspide** a destra (3 lembi) e **mitrale** o bicuspide a sinistra (2 lembi).' },
    { fronte: 'Perché le valvole semilunari non hanno corde tendinee?', retro: 'Perché arterie e vene **non si contraggono** come i ventricoli: non serve trattenere i lembi.' },
    { fronte: 'Quando si riempiono le coronarie?', retro: 'In **diastole**: la valvola aortica è chiusa e la differenza di pressione spinge il sangue nelle coronarie.' },
    { fronte: 'Perché il cuore d\'atleta è ben ossigenato?', retro: 'Frequenza a riposo più bassa (circa **60 bpm**): la **diastole si allunga** e le coronarie si riempiono di più.' },
    { fronte: 'Che cosa producono il primo e il secondo tono cardiaco?', retro: '**1° tono**: chiusura delle **atrioventricolari**. **2° tono**: chiusura delle **semilunari**.' },
    { fronte: 'Dove si trova il nodo senoatriale?', retro: 'Nella **parete posteriore dell\'atrio destro**, subito sotto lo sbocco della **vena cava superiore**.' },
    { fronte: 'Perché l\'impulso rallenta nel nodo atrioventricolare?', retro: 'Per l\'**isolamento connettivale** del piano valvolare: così il sangue finisce di passare dagli atri ai ventricoli.' },
    { fronte: 'Che cos\'è la banda moderatrice?', retro: 'La banda **di Leonardo da Vinci** nel ventricolo **destro**: compensa la minore densità di fibre di Purkinje.' },
    { fronte: 'In che direzione si contraggono i ventricoli?', retro: '**Dall\'apice verso la base**, con andamento spiralizzato, perché le fibre di Purkinje risalgono dall\'apice.' },
    { fronte: 'Che effetto hanno simpatico e parasimpatico sul cuore?', retro: '**Simpatico**: aumenta la frequenza. **Parasimpatico**: la diminuisce (riposo, sonno).' },
    { fronte: 'Dove si impiantano pacemaker e defibrillatore?', retro: 'In genere in una **tasca sottoclaveare**, collegati al cuore.' }
  ];

  /* ======================================================================
     QUIZ
     ====================================================================== */
  var QUIZ = [
    /* --- multipla --- */
    { tipo: 'multipla', domanda: 'Quale vaso esce dal cuore portando sangue venoso?',
      opzioni: ['Tronco polmonare', 'Aorta', 'Vene polmonari', 'Vena cava superiore'], corretta: 0,
      spiegazione: 'Il **tronco polmonare** esce dal ventricolo destro con sangue **venoso**: è un\'arteria perché va dal cuore verso la periferia.' },
    { tipo: 'multipla', domanda: 'In quale camera arrivano le vene polmonari?',
      opzioni: ['Atrio sinistro', 'Atrio destro', 'Ventricolo sinistro', 'Ventricolo destro'], corretta: 0,
      spiegazione: 'Le **quattro vene polmonari** portano sangue arterioso all\'**atrio sinistro**.' },
    { tipo: 'multipla', domanda: 'Dove sbocca il seno coronario?',
      opzioni: ['Atrio destro', 'Atrio sinistro', 'Aorta', 'Ventricolo destro'], corretta: 0,
      spiegazione: 'Il **seno coronario** raccoglie le vene coronarie e sbocca nell\'**atrio destro**, insieme alle vene cave.' },
    { tipo: 'multipla', domanda: 'Di quanti gradi è ruotato il cuore verso sinistra?',
      opzioni: ['Circa 15°', 'Circa 45°', 'Circa 90°', 'Non è ruotato'], corretta: 0,
      spiegazione: 'Il cuore è inclinato all\'indietro e **ruotato di circa 15° verso sinistra** lungo l\'asse base–apice.' },
    { tipo: 'multipla', domanda: 'Quale strato del pericardio tiene il cuore in sede?',
      opzioni: ['Pericardio fibroso', 'Foglietto parietale', 'Epicardio', 'Endocardio'], corretta: 0,
      spiegazione: 'Il **pericardio fibroso**, resistente e ancorato con legamenti, mantiene il cuore in sede.' },
    { tipo: 'multipla', domanda: 'Che cos\'è l\'epicardio?',
      opzioni: ['Il foglietto viscerale del pericardio sieroso', 'Lo strato esterno del pericardio fibroso', 'Il liquido pericardico', 'Lo strato interno della parete'], corretta: 0,
      spiegazione: 'L\'**epicardio** è il **foglietto viscerale** del pericardio sieroso, aderente al cuore. Lo strato interno della parete è l\'endocardio.' },
    { tipo: 'multipla', domanda: 'Quale struttura cellulare permette la comunicazione elettrica tra cardiomiociti?',
      opzioni: ['Giunzioni gap', 'Desmosomi', 'Sarcomeri', 'Placca motrice'], corretta: 0,
      spiegazione: 'Le **giunzioni gap** lasciano passare gli ioni. I **desmosomi** danno adesione meccanica.' },
    { tipo: 'multipla', domanda: 'Dove nascono le arterie coronarie?',
      opzioni: ['Subito dopo la valvola aortica', 'Dal tronco polmonare', 'Dall\'atrio destro', 'Dall\'arco aortico, dopo i rami per la testa'], corretta: 0,
      spiegazione: 'Le coronarie nascono **subito a valle (dietro) della valvola aortica**.' },
    { tipo: 'multipla', domanda: 'Quanti muscoli papillari ha il ventricolo sinistro?',
      opzioni: ['2', '3', '1', '4'], corretta: 0,
      spiegazione: 'Il ventricolo **sinistro** ha **2** muscoli papillari, il **destro 3**.' },
    { tipo: 'multipla', domanda: 'Che cosa resta del foro ovale dopo la nascita?',
      opzioni: ['La fossa ovale nell\'atrio destro', 'La fossa ovale nell\'atrio sinistro', 'Il seno coronario', 'Il setto interventricolare'], corretta: 0,
      spiegazione: 'Il foro ovale si chiude e lascia nell\'**atrio destro** la **fossa ovale**.' },
    { tipo: 'multipla', domanda: 'Che cosa produce il secondo tono cardiaco?',
      opzioni: ['Chiusura delle valvole semilunari', 'Chiusura delle valvole atrioventricolari', 'Apertura delle semilunari', 'Contrazione degli atri'], corretta: 0,
      spiegazione: 'Il **2° tono** è la chiusura delle **semilunari**; il 1° tono è la chiusura delle **atrioventricolari**.' },
    { tipo: 'multipla', domanda: 'Dove si trova il nodo senoatriale?',
      opzioni: ['Parete posteriore dell\'atrio destro, sotto la vena cava superiore', 'Setto interventricolare', 'Atrio sinistro, vicino alle vene polmonari', 'Apice del cuore'], corretta: 0,
      spiegazione: 'Il **nodo senoatriale** sta nella parete posteriore dell\'**atrio destro**, subito sotto lo sbocco della vena cava superiore.' },
    { tipo: 'multipla', domanda: 'In quale punto della conduzione l\'impulso rallenta?',
      opzioni: ['Nodo atrioventricolare', 'Nodo senoatriale', 'Fascio di His', 'Fibre di Purkinje'], corretta: 0,
      spiegazione: 'Nel **nodo atrioventricolare** l\'impulso rallenta per l\'isolamento del piano valvolare: gli atri finiscono di svuotarsi.' },
    { tipo: 'multipla', domanda: 'Quale parte del sistema nervoso aumenta la frequenza cardiaca?',
      opzioni: ['Simpatico', 'Parasimpatico', 'Sistema nervoso somatico', 'Nessuna: il cuore non è modulato'], corretta: 0,
      spiegazione: 'Il **simpatico** aumenta la frequenza; il **parasimpatico** la diminuisce. Il battito nasce comunque nel miocardio.' },
    { tipo: 'multipla', domanda: 'Che cosa tiene aperta una coronaria dopo l\'angioplastica?',
      opzioni: ['Lo stent', 'L\'eparina', 'Il pacemaker', 'Il palloncino lasciato in sede'], corretta: 0,
      spiegazione: 'Lo **stent** è una rete biocompatibile che mantiene aperto il lume. Il palloncino schiaccia la placca e poi si rimuove.' },

    /* --- vero/falso --- */
    { tipo: 'verofalso', domanda: 'Le arterie portano sempre sangue ricco di ossigeno.', vero: false,
      spiegazione: 'Falso. Le **arterie polmonari** portano sangue **venoso**. Ciò che definisce un\'arteria è la direzione: **dal cuore** alla periferia.' },
    { tipo: 'verofalso', domanda: 'Il ventricolo sinistro pompa un volume di sangue maggiore del destro.', vero: false,
      spiegazione: 'Falso. Il ventricolo sinistro ha la parete **più spessa** perché genera più **pressione**, ma il **volume** è uguale nei due lati.' },
    { tipo: 'verofalso', domanda: 'Le valvole semilunari hanno corde tendinee.', vero: false,
      spiegazione: 'Falso. Le semilunari (aortica e polmonare) hanno 3 lembi ma **nessuna corda tendinea**.' },
    { tipo: 'verofalso', domanda: 'Le coronarie si riempiono soprattutto durante la diastole ventricolare.', vero: true,
      spiegazione: 'Vero. In **diastole** la valvola aortica è chiusa e il sangue entra nelle coronarie. In sistole l\'ingresso è ostacolato.' },
    { tipo: 'verofalso', domanda: 'Le coronarie maggiori decorrono all\'interno del setto interventricolare.', vero: false,
      spiegazione: 'Falso. Decorrono nei **solchi esterni**, protette dal grasso pericardico, **non** dentro il setto.' },
    { tipo: 'verofalso', domanda: 'Le cellule del miocardio possono contrarsi anche senza il sistema nervoso.', vero: true,
      spiegazione: 'Vero. È l\'**autocontrattilità**: succede nel cuore trapiantato, nell\'embrione e nelle colture in piastra.' },
    { tipo: 'verofalso', domanda: 'La valvola mitrale si trova tra atrio destro e ventricolo destro.', vero: false,
      spiegazione: 'Falso. La **mitrale** (2 lembi) è a **sinistra**. A destra c\'è la **tricuspide** (3 lembi).' },
    { tipo: 'verofalso', domanda: 'Le fibre di Purkinje sono più numerose nel ventricolo sinistro.', vero: true,
      spiegazione: 'Vero. A sinistra la massa contrattile è maggiore. A destra aiuta la **banda moderatrice**.' },

    /* --- associa --- */
    { tipo: 'associa', domanda: 'Abbina ogni camera al vaso che la riempie o che ne esce.',
      coppie: [
        { sinistra: 'Atrio destro', destra: 'Vene cave e seno coronario' },
        { sinistra: 'Ventricolo destro', destra: 'Tronco polmonare' },
        { sinistra: 'Atrio sinistro', destra: 'Quattro vene polmonari' },
        { sinistra: 'Ventricolo sinistro', destra: 'Aorta' }
      ],
      spiegazione: 'Ingressi: vene cave e seno coronario → **atrio dx**; vene polmonari → **atrio sx**. Uscite: tronco polmonare dal **ventricolo dx**, aorta dal **ventricolo sx**.' },
    { tipo: 'associa', domanda: 'Abbina ogni strato alla sua descrizione.',
      coppie: [
        { sinistra: 'Pericardio fibroso', destra: 'Resistente, tiene il cuore in sede' },
        { sinistra: 'Epicardio', destra: 'Foglietto viscerale del sieroso' },
        { sinistra: 'Miocardio', destra: 'Strato muscolare, il più spesso' },
        { sinistra: 'Endocardio', destra: 'Monostrato in continuità con l\'endotelio' }
      ],
      spiegazione: 'Dall\'esterno: pericardio **fibroso**, poi la parete: **epicardio**, **miocardio**, **endocardio**.' },
    { tipo: 'associa', domanda: 'Abbina ogni tappa della conduzione alla sua caratteristica.',
      coppie: [
        { sinistra: 'Nodo senoatriale', destra: 'Origine dell\'impulso (pacemaker)' },
        { sinistra: 'Nodo atrioventricolare', destra: 'Rallentamento dell\'impulso' },
        { sinistra: 'Fascio di His', destra: 'Nel setto, si divide in due branche' },
        { sinistra: 'Fibre di Purkinje', destra: 'Risalgono dall\'apice lungo le pareti' }
      ],
      spiegazione: 'SA = **origine**; AV = **pausa**; His = **setto e branche**; Purkinje = **risalita** dall\'apice.' },
    { tipo: 'associa', domanda: 'Abbina ogni evento del ciclo cardiaco a ciò che succede.',
      coppie: [
        { sinistra: 'Primo tono', destra: 'Chiusura delle valvole atrioventricolari' },
        { sinistra: 'Secondo tono', destra: 'Chiusura delle valvole semilunari' },
        { sinistra: 'Sistole ventricolare', destra: 'Semilunari aperte, coronarie ostacolate' },
        { sinistra: 'Diastole ventricolare', destra: 'Riempimento delle coronarie' }
      ],
      spiegazione: '1° tono = AV chiuse; 2° tono = semilunari chiuse. In **sistole** il sangue va in aorta; in **diastole** riempie le coronarie.' },
    { tipo: 'associa', domanda: 'Abbina ogni circolazione al suo percorso.',
      coppie: [
        { sinistra: 'Grande circolazione', destra: 'Ventricolo sinistro → tessuti → atrio destro' },
        { sinistra: 'Piccola circolazione', destra: 'Ventricolo destro → polmoni → atrio sinistro' },
        { sinistra: 'Circolazione coronarica', destra: 'Aorta → miocardio → seno coronario' }
      ],
      spiegazione: 'Sistemica dal **ventricolo sx**, polmonare dal **ventricolo dx**, coronarica dall\'aorta al **seno coronario**.' },

    /* --- clicca --- */
    { tipo: 'clicca', domanda: 'Indica la valvola mitrale.', schema: 'cuore', parte: 'valvola-mitrale',
      spiegazione: 'La **mitrale** sta tra atrio e ventricolo **sinistro** e ha 2 lembi.' },
    { tipo: 'clicca', domanda: 'Indica il vaso che esce dal cuore con sangue venoso.', schema: 'cuore', parte: 'tronco-polmonare',
      spiegazione: 'Il **tronco polmonare** esce dal ventricolo destro con sangue venoso verso i polmoni.' },
    { tipo: 'clicca', domanda: 'Indica i muscoli papillari.', schema: 'cuore', parte: 'muscoli-papillari',
      spiegazione: 'I **muscoli papillari** sporgono nei ventricoli (3 a destra, 2 a sinistra) e tendono le corde tendinee.' },
    { tipo: 'clicca', domanda: 'Indica le arterie che si riempiono in diastole.', schema: 'ciclo', parte: 'coronarie',
      spiegazione: 'Le **coronarie** si riempiono in **diastole**, quando la valvola aortica è chiusa.' },
    { tipo: 'clicca', domanda: 'Indica il nodo senoatriale.', schema: 'conduzione', parte: 'nodo-senoatriale',
      spiegazione: 'Il **nodo senoatriale** è nell\'atrio destro, sotto lo sbocco della vena cava superiore.' },
    { tipo: 'clicca', domanda: 'Indica la struttura dove l\'impulso rallenta.', schema: 'conduzione', parte: 'nodo-atrioventricolare',
      spiegazione: 'Il **nodo atrioventricolare** rallenta l\'impulso tra atri e ventricoli.' },
    { tipo: 'clicca', domanda: 'Indica la banda moderatrice.', schema: 'conduzione', parte: 'banda-moderatrice',
      spiegazione: 'La **banda moderatrice** attraversa il ventricolo **destro**.' },
    { tipo: 'clicca', domanda: 'Indica lo spazio che contiene il liquido pericardico.', schema: 'pericardio', parte: 'cavita-pericardica',
      spiegazione: 'Il liquido sta nella **cavità pericardica**, tra foglietto parietale ed epicardio.' },
    { tipo: 'clicca', domanda: 'Indica i vasi che riportano sangue arterioso al cuore.', schema: 'circoli', parte: 'vene-polmonari',
      spiegazione: 'Le **vene polmonari** portano sangue **arterioso** dai polmoni all\'atrio sinistro.' }
  ];

  /* ======================================================================
     DOMANDE D'ESAME
     ====================================================================== */
  var ESAME = [
    {
      domanda: 'Descrivi le tre circolazioni e la differenza tra arterie e vene.',
      risposta: 'Il sangue scorre in un **sistema chiuso**. Le **arterie** portano il sangue dal cuore alla periferia, le **vene** lo riportano al cuore. Di solito le arterie hanno sangue arterioso (ricco di O₂) e le vene sangue venoso, ma nella circolazione polmonare i nomi si invertono: **tronco e arterie polmonari** portano sangue **venoso**, le **vene polmonari** sangue **arterioso**. Gli scambi avvengono solo nei **capillari**. La **grande circolazione** parte dal ventricolo sinistro con l\'aorta, raggiunge i tessuti e torna all\'atrio destro con le vene cave (la superiore da testa, collo e arti superiori, l\'inferiore dal resto). La **piccola circolazione** parte dal ventricolo destro, porta il sangue ai polmoni e lo riporta ossigenato all\'atrio sinistro con le quattro vene polmonari. La **circolazione coronarica** irrora il cuore e torna al seno coronario. I circoli sono **in parallelo** e il flusso è a senso unico.',
      puntiChiave: ['Arterie = dal cuore; vene = al cuore', 'Eccezione polmonare', 'Scambi solo nei capillari', 'Sistemica: VS → aorta → tessuti → vene cave → AD', 'Polmonare: VD → polmoni → 4 vene polmonari → AS', 'Coronarica → seno coronario; circoli in parallelo']
    },
    {
      domanda: 'Descrivi posizione, orientamento, facce e rivestimenti del cuore.',
      risposta: 'Il cuore è grande circa come un **pugno** e sta nel **mediastino**, tra le pleure, appoggiato sul **diaframma**. Ha forma di **piramide rovesciata**: base in alto, con atri e grandi vasi, rivolta indietro (faccia posteriore); apice in basso, avanti e a sinistra, secondo il PDF 1–2 cm dentro la linea emiclaveare tra 6ª e 7ª cartilagine costale. È inclinato all\'indietro e **ruotato di circa 15° a sinistra**: per questo la **faccia sterno-costale** espone soprattutto il cuore destro e la **faccia diaframmatica** il sinistro. È avvolto dal **pericardio fibroso**, resistente e ancorato, e dal **pericardio sieroso**, che come un palloncino attorno a un pugno ha un **foglietto parietale** e uno **viscerale** (epicardio). Tra i due c\'è la **cavità pericardica** con il liquido che riduce l\'attrito; la sua infiammazione è la pericardite. La parete è formata da **epicardio**, **miocardio** ed **endocardio**.',
      puntiChiave: ['Mediastino, sul diaframma', 'Base/apice; rotazione 15° a sinistra', 'Facce sterno-costale (dx) e diaframmatica (sx)', 'Apice: dato del PDF vs testi', 'Pericardio fibroso e sieroso (parietale, viscerale), liquido', 'Epicardio, miocardio, endocardio']
    },
    {
      domanda: 'Descrivi le camere cardiache e le valvole.',
      risposta: 'Il cuore ha due **atri** e due **ventricoli**, separati dai setti interatriale, interventricolare e atrioventricolare. L\'**atrio destro** riceve le vene cave e il seno coronario; ha la parete posteriore liscia e l\'auricola con i muscoli pettinati; contiene la **fossa ovale**, residuo del foro ovale fetale. L\'**atrio sinistro** riceve le quattro vene polmonari. I **ventricoli** hanno trabecole carnee e **muscoli papillari** (3 a destra, 2 a sinistra) collegati alle cuspidi dalle **corde tendinee**; verso l\'uscita la parete è liscia. Il **ventricolo sinistro** ha la parete più spessa, ma pompa lo stesso volume del destro. Le valvole **atrioventricolari** sono la **tricuspide** a destra e la **mitrale** a sinistra: si aprono in sistole atriale e si chiudono in sistole ventricolare, quando i papillari impediscono il ribaltamento dei lembi. Le **semilunari** (polmonare e aortica) hanno 3 lembi senza corde: si aprono in sistole ventricolare e si chiudono in diastole. Un lieve reflusso è il soffio benigno; le insufficienze gravi richiedono riparazione o protesi.',
      puntiChiave: ['Atri: ingressi, auricola, fossa ovale', 'Ventricoli: trabecole, papillari 3/2, corde', 'VS più spesso, stesso volume', 'Tricuspide dx, mitrale sx: apertura/chiusura', 'Semilunari senza corde', 'Soffio e sostituzione valvolare']
    },
    {
      domanda: 'Descrivi il ciclo cardiaco: valvole, toni cardiaci e irrorazione coronarica.',
      risposta: 'Nella **sistole atriale** (diastole ventricolare) gli atri si contraggono, le **valvole atrioventricolari sono aperte** e le semilunari chiuse: il sangue riempie i ventricoli. All\'inizio della **sistole ventricolare** le AV **si chiudono**: è il **primo tono**; i muscoli papillari si contraggono e impediscono il ribaltamento dei lembi. Poi si aprono le **semilunari** e il sangue esce in aorta e tronco polmonare; la contrazione va dall\'apice verso la base. Quando i ventricoli si rilasciano le semilunari **si chiudono**: è il **secondo tono**. Le **coronarie** nascono subito dietro la valvola aortica: in sistole, con la valvola aperta, il loro ingresso è ostacolato; in **diastole**, con la valvola chiusa, la differenza di pressione le riempie. Nel **cuore d\'atleta** la frequenza bassa allunga la diastole e migliora l\'ossigenazione del miocardio.',
      puntiChiave: ['Sistole atriale: AV aperte', '1° tono = chiusura AV', 'Sistole ventricolare: semilunari aperte', '2° tono = chiusura semilunari', 'Coronarie riempite in diastole', 'Cuore d\'atleta: diastole più lunga']
    },
    {
      domanda: 'Descrivi il miocardio e il sistema di conduzione, con il controllo nervoso.',
      risposta: 'Il **miocardio** è muscolo striato cardiaco: i **cardiomiociti** sono piccoli, con uno o due nuclei, uniti da **giunzioni gap** (comunicazione elettrica) e **desmosomi** (adesione meccanica). Si comportano come un **sincizio funzionale** e hanno **autocontrattilità**. Lo **scheletro cardiaco** isola elettricamente atri e ventricoli. L\'impulso nasce nel **nodo senoatriale**, nella parete posteriore dell\'atrio destro sotto la vena cava superiore; si diffonde agli atri e lungo le **vie internodali**; arriva al **nodo atrioventricolare**, dove **rallenta** per permettere il riempimento dei ventricoli; scende nel **fascio di His** e nelle **branche** destra e sinistra fino all\'apice; risale con le **fibre di Purkinje**, più numerose a sinistra, aiutate a destra dalla **banda moderatrice**. Così i ventricoli si contraggono dall\'apice verso l\'alto. Il **simpatico** aumenta la frequenza, il **parasimpatico** la riduce. **Pacemaker** e **defibrillatore**, impiantati sotto la clavicola, correggono i disturbi del ritmo.',
      puntiChiave: ['Gap, desmosomi, sincizio funzionale', 'Autocontrattilità', 'Scheletro cardiaco isolante', 'SA → internodali → AV (pausa) → His → branche → Purkinje', 'Banda moderatrice', 'Simpatico/parasimpatico; pacemaker e defibrillatore']
    }
  ];

  /* ======================================================================
     TRAPPOLE
     ====================================================================== */
  var TRAPPOLE = [
    { a: 'Arterie polmonari', b: 'Vene polmonari',
      differenza: 'Le **arterie polmonari** escono dal cuore con sangue **venoso**. Le **vene polmonari** entrano nel cuore con sangue **arterioso**. "Arteria" e "vena" indicano la **direzione**, non il tipo di sangue.' },
    { a: 'Tricuspide (destra)', b: 'Mitrale (sinistra)',
      differenza: 'La **tricuspide** ha **3 lembi** ed è a **destra**. La **mitrale** (bicuspide) ha **2 lembi** ed è a **sinistra**: qui il lieve reflusso è più frequente.' },
    { a: 'Papillari a destra: 3', b: 'Papillari a sinistra: 2',
      differenza: 'Il ventricolo **destro** ha **3** muscoli papillari (come i lembi della tricuspide); il **sinistro** ne ha **2** (come i lembi della mitrale).' },
    { a: 'Valvole atrioventricolari', b: 'Valvole semilunari',
      differenza: 'Le **AV** hanno **corde tendinee** e muscoli papillari. Le **semilunari** (aortica e polmonare) hanno 3 lembi ma **niente corde tendinee**.' },
    { a: 'Ventricolo sinistro più spesso', b: 'Stesso volume del destro',
      differenza: 'Il sinistro ha la parete più spessa perché genera più **pressione**. Il **volume** di sangue che entra ed esce è però **uguale** nei due ventricoli.' },
    { a: 'Coronarie in sistole', b: 'Coronarie in diastole',
      differenza: 'In **sistole** la valvola aortica è aperta e l\'ingresso nelle coronarie è **ostacolato**. In **diastole** la valvola è chiusa e le coronarie **si riempiono**.' },
    { a: 'Seno coronario', b: 'Vene polmonari',
      differenza: 'Il **seno coronario** porta il sangue venoso del cuore nell\'**atrio destro**. Le vene polmonari vanno all\'**atrio sinistro**: l\'atrio sinistro non riceve il seno coronario.' },
    { a: 'Primo tono', b: 'Secondo tono',
      differenza: '**1° tono** = chiusura delle **atrioventricolari**, all\'inizio della sistole ventricolare. **2° tono** = chiusura delle **semilunari**, all\'inizio della diastole.' },
    { a: 'Pericardio fibroso', b: 'Pericardio sieroso',
      differenza: 'Il **fibroso** è esterno, resistente, tiene il cuore in sede. Il **sieroso** ha due foglietti (parietale e viscerale = epicardio) con il liquido in mezzo: serve allo **scorrimento**.' },
    { a: 'Giunzioni gap', b: 'Desmosomi',
      differenza: 'Le **gap** fanno passare gli **ioni**: collegamento **elettrico**. I **desmosomi** tengono unite le cellule: collegamento **meccanico**.' },
    { a: 'Nodo senoatriale', b: 'Nodo atrioventricolare',
      differenza: 'Il **SA** è il **pacemaker**: genera l\'impulso. L\'**AV** lo **rallenta** prima che passi ai ventricoli.' },
    { a: 'Foro ovale', b: 'Fossa ovale',
      differenza: 'Il **foro ovale** è l\'apertura **fetale** tra gli atri. La **fossa ovale** è la **cicatrice** che resta nell\'atrio destro dopo la chiusura alla nascita.' },
    { a: 'Simpatico', b: 'Parasimpatico',
      differenza: 'Il **simpatico** **aumenta** la frequenza (attività, bisogno di O₂). Il **parasimpatico** la **diminuisce** (riposo, sonno).' }
  ];

  ANATOMIA.registra({
    id: 'cardiovascolare',
    numero: 3,
    titolo: 'Apparato cardiovascolare',
    colore: '#c53030',
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>',
    teoria: TEORIA,
    schemi: SCHEMI,
    flashcard: FLASHCARD,
    quiz: QUIZ,
    domandeEsame: ESAME,
    trappole: TRAPPOLE
  });
})();
