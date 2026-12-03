/* 6 — Sistema nervoso
   Fonte principale: materiale/neuro.pdf (documento "neuro", 5 paragrafi).
   ECCEZIONE (solo questa sezione, vedi CLAUDE.md): il testo è integrato con argomenti da altre fonti affidabili.
   Ogni blocco, flashcard, domanda e trappola ha fonte 'testo' (predefinita) oppure 'integrazione' (➕).
   Dove il materiale diverge dai manuali c'è un box "verifica" con le due versioni. */
(function () {
  'use strict';

  var S = ANATOMIA.svgUtil, svg = S.svg, et = S.et, guida = S.guida, etichette = S.etichette;
  var INT = 'integrazione';
  function f1(n) { return Math.round(n * 10) / 10; }

  /* ======================================================================
     TEORIA
     ====================================================================== */
  var TEORIA = [
    {
      titolo: 'Organizzazione del sistema nervoso',
      blocchi: [
        { tipo: 'p', testo: "Il sistema nervoso gestisce **risposte rapide e integrate** nell'organismo. Ha tre componenti che lavorano insieme." },
        { tipo: 'lista', voci: [
          "**Sistema nervoso centrale (SNC)**: **encefalo** e **midollo spinale**. È il centro di elaborazione e l'esecutore centrale.",
          "**Sistema nervoso periferico (SNP)**: l'insieme di tutti i **nervi** (assoni e prolungamenti in entrata e in uscita dal SNC) e dei **gangli** che stanno fuori da encefalo e midollo.",
          "**Sistema nervoso autonomo (SNA)**: distinto ma strettamente integrato con il resto. Si occupa del **controllo involontario**."
        ] },
        { tipo: 'p', testo: "Dall'encefalo escono **12 paia di nervi cranici**, uno destro e uno sinistro: si dividono il controllo dei due **emisomi** e gestiscono soprattutto **motricità e sensibilità della testa**, oltre ad altre strutture." },
        { tipo: 'p', testo: "Il midollo spinale è diviso in segmenti, i **metameri**. Secondo il testo ne escono **33 paia di nervi spinali**, uno a destra e uno a sinistra per ogni metamero. Ogni nervo spinale serve una precisa regione del corpo **dal collo in giù**." },
        { tipo: 'verifica', testo: '**33 paia** di nervi spinali.', testi: 'Nei manuali sono **31 paia**: 8 cervicali, 12 toracici, 5 lombari, 5 sacrali e 1 coccigeo.' },
        { tipo: 'sottotitolo', testo: 'Sensibilità e motricità' },
        { tipo: 'lista', voci: [
          "**Sensibilità**: i **recettori** raccolgono gli stimoli in periferia. Sono come **interruttori specifici** per ogni tipo di stimolo. L'informazione va verso il centro lungo le **vie ascendenti** (dalla periferia a encefalo e corteccia), con una **staffetta** tra più neuroni.",
          "**Motricità**: la risposta viene elaborata al centro e mandata ai **muscoli** lungo le **vie discendenti**. Il percorso centrale è spesso **più diretto** di quello sensitivo. La motricità è sempre una **risposta a una sensibilità** recepita."
        ] },
        { tipo: 'sottotitolo', testo: 'Le tre proprietà fondamentali' },
        { tipo: 'lista', ordinata: true, voci: [
          "**Eccitabilità**: recettori e neuroni si attivano con uno stimolo e lo passano nella staffetta.",
          "**Conduzione**: l'impulso si propaga lungo le vie nervose.",
          "**Integrazione**: le informazioni vengono analizzate e si elabora una risposta. Avviene soprattutto nell'**encefalo**, ma anche nel **midollo spinale** per i **riflessi rapidi**."
        ] },
        { tipo: 'ricorda', testo: 'SNC = encefalo + midollo. SNP = nervi + gangli fuori dal SNC. SNA = controllo involontario. Proprietà: **eccitabilità, conduzione, integrazione**.' },

        { tipo: 'sottotitolo', fonte: INT, testo: 'I 12 nervi cranici' },
        { tipo: 'p', fonte: INT, testo: "I nervi cranici si indicano con numeri romani, dall'alto verso il basso. Possono essere **sensitivi** (portano informazioni al SNC), **motori** (comandano muscoli) o **misti** (tutte e due le cose)." },
        { tipo: 'tabella', fonte: INT, titolo: 'Nervi cranici', intestazioni: ['N°', 'Nome', 'Tipo', 'Funzione'], righe: [
          ['I', '**Olfattivo**', 'Sensitivo', 'Olfatto'],
          ['II', '**Ottico**', 'Sensitivo', 'Vista'],
          ['III', '**Oculomotore**', 'Motorio', 'Quasi tutti i muscoli dell\'occhio; restringe la pupilla (fibre parasimpatiche)'],
          ['IV', '**Trocleare**', 'Motorio', 'Muscolo obliquo superiore dell\'occhio'],
          ['V', '**Trigemino**', 'Misto', 'Sensibilità del viso; muscoli masticatori'],
          ['VI', '**Abducente**', 'Motorio', 'Muscolo retto laterale: porta l\'occhio in fuori'],
          ['VII', '**Faciale**', 'Misto', 'Muscoli mimici; gusto dei 2/3 anteriori della lingua; ghiandole lacrimali e salivari'],
          ['VIII', '**Vestibolococleare**', 'Sensitivo', 'Udito ed equilibrio'],
          ['IX', '**Glossofaringeo**', 'Misto', 'Gusto del 1/3 posteriore della lingua; deglutizione; parotide'],
          ['X', '**Vago**', 'Misto', 'Parasimpatico di cuore, polmoni e gran parte del digerente; faringe e laringe'],
          ['XI', '**Accessorio**', 'Motorio', 'Sternocleidomastoideo e trapezio'],
          ['XII', '**Ipoglosso**', 'Motorio', 'Muscoli della lingua']
        ] },
        { tipo: 'ricorda', fonte: INT, testo: 'Solo sensitivi: **I, II, VIII**. Misti: **V, VII, IX, X**. Gli altri sono motori. Il **vago** (X) è il grande nervo del **parasimpatico**.' },
        { tipo: 'sottotitolo', fonte: INT, testo: 'Simpatico e parasimpatico' },
        { tipo: 'p', fonte: INT, testo: "Il SNA ha due divisioni con effetti quasi sempre **opposti** sullo stesso organo. Il **sistema nervoso simpatico** prepara a **«lotta o fuga»**: parte dal midollo **toracico e lombare** (T1–L2) e ha una catena di gangli accanto alla colonna. Il **sistema nervoso parasimpatico** governa **«riposo e digestione»**: parte da alcuni **nervi cranici** (III, VII, IX e soprattutto X) e dal midollo **sacrale** (S2–S4)." },
        { tipo: 'tabella', fonte: INT, titolo: 'Effetti sugli organi', intestazioni: ['Organo', 'Simpatico', 'Parasimpatico'], righe: [
          ['Cuore', 'Aumenta frequenza e forza', 'Diminuisce la frequenza (vago)'],
          ['Polmoni', 'Dilata i bronchi', 'Restringe i bronchi'],
          ['Pupilla', 'La dilata (**midriasi**)', 'La restringe (**miosi**)'],
          ['Digerente', 'Rallenta peristalsi e secrezioni', 'Stimola peristalsi e secrezioni'],
          ['Vescica', 'Rilassa la parete, chiude lo sfintere: trattiene', 'Contrae la parete: svuota'],
          ['Midollare del surrene', 'Rilascio di adrenalina e noradrenalina', '—']
        ] },
        { tipo: 'collegamento', fonte: INT, testo: "Nel cuore il battito nasce nel miocardio, ma il **simpatico** ne aumenta la frequenza e il **parasimpatico** la diminuisce.", link: 'cardiovascolare/teoria/11', etichetta: 'Cardiovascolare: il sistema di conduzione' }
      ]
    },
    {
      titolo: 'Lo sviluppo embrionale',
      blocchi: [
        { tipo: 'p', testo: "Il sistema nervoso si forma **subito dopo l'avvio della formazione del cuore**: dalla **terza settimana** fino al periodo tra la **settima e la sedicesima settimana** di gestazione. Nasce dal foglietto embrionale esterno, l'**ectoderma**, con un processo chiamato **neurulazione**." },
        { tipo: 'lista', ordinata: true, voci: [
          "L'ectoderma forma una **piastra pluristratificata** (piastra neurale).",
          "La piastra si **invagina**. Secondo il testo si creano **due creste neurali** che si avvicinano e si fondono.",
          "Si forma il **tubo neurale**, che ha una **cavità interna**."
        ] },
        { tipo: 'verifica', testo: "**Due creste neurali** si avvicinano e si fondono formando il tubo neurale.", testi: "Si fondono le **pieghe neurali** (i bordi della doccia). Le **creste neurali** sono **cellule** che si staccano dai bordi durante la chiusura e formano **gangli** e altre strutture del **SNP**." },
        { tipo: 'p', testo: "Nella parte **craniale** il tubo neurale forma prima **tre vescicole** e poi **cinque vescicole encefaliche**. Nella parte **caudale** forma il **midollo spinale**." },
        { tipo: 'p', testo: "Dalla nascita e durante la crescita la **colonna vertebrale si allunga più in fretta del midollo spinale**. Così, nel tratto finale del canale vertebrale, le radici dei nervi scendono a formare la **cauda equina** (coda di cavallo)." },
        { tipo: 'sottotitolo', fonte: INT, testo: 'Da 3 a 5 vescicole' },
        { tipo: 'tabella', fonte: INT, intestazioni: ['3 vescicole', '5 vescicole', 'Diventano', 'Cavità'], righe: [
          ['**Prosencefalo**', '**Telencefalo**', 'Emisferi cerebrali: corteccia e gangli della base', 'Ventricoli laterali'],
          ['Prosencefalo', '**Diencefalo**', 'Talamo, ipotalamo, epitalamo…', 'III ventricolo'],
          ['**Mesencefalo**', 'Mesencefalo', 'Mesencefalo (parte alta del tronco)', 'Acquedotto'],
          ['**Rombencefalo**', '**Metencefalo**', 'Ponte e cervelletto', 'IV ventricolo'],
          ['Rombencefalo', '**Mielencefalo**', 'Bulbo (midollo allungato)', 'IV ventricolo']
        ] },
        { tipo: 'ricorda', fonte: INT, testo: 'Il prosencefalo si divide in **due** (tele- e diencefalo), il mesencefalo **resta uno**, il rombencefalo si divide in **due** (met- e mielencefalo): 3 → 5.' },
        { tipo: 'sottotitolo', fonte: INT, testo: 'Dove finisce il midollo e la puntura lombare' },
        { tipo: 'p', fonte: INT, testo: "Nell'adulto il midollo finisce all'altezza di **L1–L2** con una punta a cono, il **cono midollare**. Da lì prosegue solo un filo di pia madre, il **filum terminale**, che si attacca al coccige. Sotto L2 il canale contiene le radici della **cauda equina**." },
        { tipo: 'p', fonte: INT, testo: "Per questo la **puntura lombare** (prelievo di liquor) si fa **sotto L3**, di solito tra L3–L4 o L4–L5. L'ago entra nello spazio pieno di liquor dove ci sono solo radici: le radici galleggiano e si spostano, il midollo non c'è più." }
      ]
    },
    {
      titolo: 'Ventricoli, liquor, meningi e barriera ematoencefalica',
      blocchi: [
        { tipo: 'p', testo: "Le cavità del tubo neurale passano da **sistema vescicolare** a **sistema ventricolare**, pieno di **liquido cefalorachidiano** (o **liquor**)." },
        { tipo: 'lista', voci: [
          "**Ventricoli laterali**: due, dentro gli emisferi. Sono collegati al **terzo ventricolo** da **piccoli forami**.",
          "**Terzo ventricolo**: centrale, nel **diencefalo**.",
          "Dal terzo ventricolo un **sottile canale** porta al **quarto ventricolo**, tra **tronco encefalico e cervelletto**.",
          "Il quarto ventricolo continua in basso nel **canale centrale del midollo spinale** e si **apre verso le meningi**. Così il liquor ha una **circolazione continua dall'interno verso l'esterno**."
        ] },
        { tipo: 'p', fonte: INT, testo: "I nomi dei passaggi: i piccoli forami sono i **forami interventricolari di Monro**; il sottile canale è l'**acquedotto di Silvio** (acquedotto cerebrale), nel mesencefalo; il quarto ventricolo si apre nello spazio subaracnoideo con l'**apertura mediana di Magendie** e le due **aperture laterali di Luschka**." },
        { tipo: 'p', testo: "Secondo il testo il liquor è prodotto dalle **cellule ependimali**, a livello dei ventricoli, e si **rinnova completamente in 24 ore**. Serve per la **protezione meccanica** e il **nutrimento** del SNC." },
        { tipo: 'verifica', testo: "Liquor prodotto dalle **cellule ependimali** e rinnovato completamente nell'arco delle 24 ore.", testi: "È prodotto dai **plessi corioidei** (ependima specializzato più capillari), circa **500 ml al giorno**, e si **rinnova 3–4 volte al giorno** (il volume totale è circa 150 ml)." },
        { tipo: 'p', fonte: INT, testo: "I **plessi corioidei** sono ciuffi di capillari rivestiti da ependima, dentro i ventricoli. Il liquor viene **riassorbito** nei **villi aracnoidei** (granulazioni), che sporgono nei seni venosi della dura madre: così torna nel sangue venoso." },
        { tipo: 'sottotitolo', testo: 'La barriera ematoencefalica' },
        { tipo: 'p', testo: "La **barriera ematoencefalica** isola il SNC dal circolo sanguigno generale. Lascia passare **molecole molto piccole**, come alcune vitamine. Blocca invece **elementi corpuscolati** e **molecole grandi**." },
        { tipo: 'p', testo: "Tra le molecole bloccate ci sono molti **farmaci chemioterapici**. Per questo a volte servono la **radioterapia** oppure **dispositivi o diffusori impiantati nei ventricoli**. Anche i **globuli bianchi** del SNC stanno in un **compartimento protetto**, separato dal circolo del sangue, per evitare contaminazioni." },
        { tipo: 'sottotitolo', fonte: INT, testo: 'Le meningi e i loro spazi' },
        { tipo: 'p', fonte: INT, testo: "Encefalo e midollo sono avvolti da tre membrane, le **meningi**. Dall'esterno verso l'interno:" },
        { tipo: 'lista', fonte: INT, ordinata: true, voci: [
          "**Dura madre**: la più esterna, **spessa e resistente**.",
          "**Aracnoide**: sottile, con filamenti a **ragnatela** verso la pia.",
          "**Pia madre**: sottilissima, **aderisce** al tessuto nervoso e ne segue solchi e pieghe."
        ] },
        { tipo: 'lista', fonte: INT, voci: [
          "**Spazio epidurale**: tra osso e dura. Nel canale vertebrale contiene grasso e vene: è lo spazio dell'**anestesia epidurale**. Nel cranio la dura aderisce all'osso.",
          "**Spazio subdurale**: tra dura e aracnoide. Normalmente è solo **virtuale**.",
          "**Spazio subaracnoideo**: tra aracnoide e pia. Contiene il **liquor**."
        ] },
        { tipo: 'ricorda', fonte: INT, testo: 'Dall\'esterno: osso → **epidurale** → **dura** → subdurale → **aracnoide** → **subaracnoideo (liquor)** → **pia** → tessuto nervoso.' }
      ]
    },
    {
      titolo: "L'encefalo",
      blocchi: [
        { tipo: 'p', testo: "L'**encefalo** è formato da tronco encefalico, diencefalo, cervelletto e corteccia cerebrale." },
        { tipo: 'sottotitolo', testo: 'Il tronco encefalico' },
        { tipo: 'p', testo: "Il **tronco encefalico** continua il midollo spinale a partire dal **forame magno** dell'**osso occipitale**. Il passaggio è graduale: il limite è fissato **per convenzione** a quel livello. Dal basso verso l'alto comprende **bulbo** (o **midollo allungato**), **ponte** e **mesencefalo**." },
        { tipo: 'p', testo: "Secondo il testo il bulbo **origina dalla stessa vescicola del midollo spinale**." },
        { tipo: 'verifica', testo: "Il bulbo origina dalla **stessa vescicola** del midollo spinale.", testi: "Il bulbo deriva dal **mielencefalo** (parte caudale del rombencefalo); il midollo deriva dalla porzione **caudale del tubo neurale**, che non forma vescicole. Le due parti sono comunque in **continuità**." },
        { tipo: 'p', fonte: INT, testo: "Nel tronco ci sono i **centri vitali** del respiro e del battito (soprattutto nel bulbo) e i **nuclei** della maggior parte dei nervi cranici (dal III al XII)." },
        { tipo: 'sottotitolo', testo: 'Il diencefalo' },
        { tipo: 'p', testo: "Il **diencefalo** sta nel cuore dell'encefalo, **attorno al terzo ventricolo** e subito **sopra il mesencefalo**. Comprende **talamo, ipotalamo, epitalamo, subtalamo e metatalamo**." },
        { tipo: 'p', testo: "Gestisce informazioni sensitive e motorie **non coscienti**: **funzioni vitali** e **blocco o modulazione dei movimenti indesiderati**. Secondo il testo, quando questa funzione si altera compaiono per esempio i **tremori del Parkinson**." },
        { tipo: 'verifica', testo: 'Tremori del Parkinson attribuiti a un\'alterazione del **diencefalo**.', testi: 'La causa è la degenerazione della **sostanza nera** (nel **mesencefalo**), che altera il circuito dei **gangli della base**. Il talamo e il subtalamo fanno parte di quel circuito.' },
        { tipo: 'sottotitolo', testo: 'Il cervelletto' },
        { tipo: 'p', testo: "Il **cervelletto** sta **dietro il tronco encefalico** ed è collegato **solo al tronco**, con **tre paia di peduncoli cerebellari**. Gestisce soprattutto **equilibrio** e **coordinazione motoria**." },
        { tipo: 'lista', voci: [
          "**Peduncoli superiori** → **mesencefalo**.",
          "**Peduncoli medi** (intermedi) → **ponte**.",
          "**Peduncoli inferiori** → **bulbo**."
        ] },
        { tipo: 'sottotitolo', testo: 'La corteccia cerebrale' },
        { tipo: 'p', testo: "La **corteccia cerebrale** (telencefalo) riveste l'encefalo all'esterno. In profondità racchiude anche gruppi di corpi cellulari dei neuroni, chiamati **nuclei**." },
        { tipo: 'sottotitolo', fonte: INT, testo: 'Lobi, scissure e aree del linguaggio' },
        { tipo: 'p', fonte: INT, testo: "Ogni emisfero ha quattro **lobi** visibili: **frontale**, **parietale**, **temporale** e **occipitale** (più l'insula, nascosta in profondità). La **scissura centrale di Rolando** separa il lobo frontale da quello parietale. La **scissura laterale di Silvio** separa il lobo temporale da frontale e parietale." },
        { tipo: 'p', fonte: INT, testo: "Davanti alla scissura centrale c'è il **giro precentrale** (motorio), dietro il **giro postcentrale** (sensitivo)." },
        { tipo: 'lista', fonte: INT, voci: [
          "**Area di Broca**: lobo frontale, in basso, di solito a sinistra. Serve a **produrre** il linguaggio. Se è lesa la persona capisce ma **parla a fatica**.",
          "**Area di Wernicke**: lobo temporale, in alto e indietro. Serve a **capire** il linguaggio. Se è lesa la persona parla in modo fluido ma **senza senso** e non capisce."
        ] },
        { tipo: 'p', fonte: INT, testo: "I **gangli della base** sono nuclei profondi del telencefalo (nucleo caudato, putamen, globo pallido), collegati alla **sostanza nera** e al subtalamo. Aiutano ad **avviare i movimenti voluti** e a **frenare quelli indesiderati**." }
      ]
    },
    {
      titolo: 'Il midollo spinale',
      blocchi: [
        { tipo: 'p', testo: "In **sezione trasversale** il midollo mostra una parte centrale grigia e una periferica bianca." },
        { tipo: 'sottotitolo', testo: 'Sostanza grigia' },
        { tipo: 'p', testo: "La **sostanza grigia** sta al **centro** ed è fatta dai **corpi cellulari** dei neuroni. Ha una zona **posteriore** o **dorsale** (**sensitiva**), una zona **anteriore** o **ventrale** (**motoria**) e **due aree intermedie**: **sensitiva viscerale** e **viscero-motrice**." },
        { tipo: 'p', testo: "Davanti il midollo ha la **fessura mediana anteriore**, segno della **chiusura del tubo neurale**. Dietro ha il **solco mediano posteriore**. Al centro c'è il **canale centrale**." },
        { tipo: 'sottotitolo', testo: 'Sostanza bianca' },
        { tipo: 'p', testo: "La **sostanza bianca** circonda la grigia. È biancastra per la **mielina** che riveste gli assoni. Le radici la dividono in **tre regioni pari**: **funicolo posteriore**, **funicolo laterale** e **funicolo anteriore**." },
        { tipo: 'sottotitolo', testo: 'Radici e nervo misto' },
        { tipo: 'lista', voci: [
          "**Radice posteriore (dorsale)**: porta **in ingresso** gli assoni centrali del **primo neurone sensitivo**. Il corpo cellulare di questo neurone sta nel **ganglio della radice dorsale**, che fa parte del **SNP**.",
          "**Radice anteriore (ventrale)**: porta **in uscita** gli assoni dei **motoneuroni** diretti ai muscoli.",
          "All'uscita dal **forame intervertebrale** le due radici si uniscono nel **nervo spinale misto**: dentro va **nei due sensi**, ma ingresso e uscita sono **a senso unico** e separati."
        ] },
        { tipo: 'sottotitolo', testo: 'Organizzazione somatotopica' },
        { tipo: 'p', testo: "Neuroni e assoni non sono messi a caso: seguono una **mappa ordinata** delle regioni del corpo (**organizzazione somatotopica**). Nel **corno anteriore**, dall'**esterno verso l'interno**, ci sono i motoneuroni per **mano, avambraccio, braccio, spalla e tronco**; i **flessori** stanno **sopra** e gli **estensori sotto**. La stessa logica vale per i fasci dentro un nervo." },
        { tipo: 'p', testo: "Salendo dal basso verso l'alto si **aggiungono** i fasci di tutti i metameri. Per questo una **lesione alta**, per esempio cervicale fino a **C1** (dove passano anche fibre legate alla **respirazione** e al **nervo vago**), è **molto più grave** di una lesione lombare." },
        { tipo: 'sottotitolo', testo: 'Vie dirette e vie crociate' },
        { tipo: 'p', testo: "Le **vie dirette** controllano lo **stesso lato** del corpo (**omolaterali**). La **maggior parte** delle vie invece **incrocia la linea mediana** (**vie crociate**) e controlla il **lato opposto** (**controlaterali**)." },
        { tipo: 'ricorda', testo: 'Dietro **entra** (sensitivo), davanti **esce** (motorio). Il ganglio dorsale è nel **SNP**. Lesione più alta = più metameri persi = più grave.' },
        { tipo: 'sottotitolo', fonte: INT, testo: 'Rigonfiamenti, plessi e dermatomi' },
        { tipo: 'p', fonte: INT, testo: "Il midollo ha due **rigonfiamenti**: **cervicale** (circa C4–T1) e **lombare** (circa L1–S2). Lì ci sono più motoneuroni, perché partono i nervi degli **arti**." },
        { tipo: 'p', fonte: INT, testo: "I rami anteriori dei nervi spinali si intrecciano nei **plessi**, da cui escono i nervi periferici. I nervi toracici invece restano separati (nervi intercostali)." },
        { tipo: 'lista', fonte: INT, voci: [
          "**Plesso cervicale** (C1–C4): collo; da qui nasce il **nervo frenico** (C3–C5) che innerva il **diaframma**.",
          "**Plesso brachiale** (C5–T1): **arto superiore**. Nervi principali: muscolocutaneo, ascellare, radiale, **mediano** e ulnare.",
          "**Plesso lombare** (L1–L4): parete addominale bassa e coscia (nervo femorale).",
          "**Plesso sacrale** (L4–S4): gluteo e arto inferiore (nervo **sciatico**, il più grande del corpo)."
        ] },
        { tipo: 'collegamento', fonte: INT, testo: "Il **nervo frenico** fa contrarre il diaframma; se è irritato provoca il singhiozzo. Una lesione del midollo **sopra C3–C5** può bloccare il respiro.", link: 'respiratorio/teoria/7', etichetta: 'Respiratorio: il diaframma e il nervo frenico' },
        { tipo: 'collegamento', fonte: INT, testo: "I nervi del **plesso brachiale** comandano i muscoli della spalla e del braccio (per esempio la cuffia dei rotatori).", link: 'arto-superiore/teoria/7', etichetta: 'Arto superiore: i muscoli della spalla' },
        { tipo: 'collegamento', fonte: INT, testo: "Il **nervo mediano** passa nel **tunnel carpale**. Se è compresso (**sindrome del tunnel carpale**) dà formicolio a pollice, indice e medio e debolezza nella presa.", link: 'arto-superiore/teoria/10', etichetta: 'Arto superiore: il polso e il tunnel carpale' },
        { tipo: 'p', fonte: INT, testo: "Un **dermatomo** è la zona di cute servita dalle fibre sensitive di **un solo nervo spinale**. I dermatomi formano fasce ordinate: per esempio **C6** pollice, **T4** capezzoli, **T10** ombelico. Servono a capire a che livello è una lesione; anche l'herpes zoster segue un dermatomo." }
      ]
    },
    {
      titolo: 'Neuroni e cellule gliali',
      blocchi: [
        { tipo: 'p', testo: "Il **neurone** ha un **corpo cellulare** ricco di **mitocondri** (consuma molta energia), i **dendriti** e di solito un solo **assone**." },
        { tipo: 'p', testo: "Ogni neurone fa **un solo lavoro** (**monotasking**): è **eccitatorio**, **inibitorio** o legato a un preciso neurotrasmettitore, per esempio **adrenergico** o **GABAergico**." },
        { tipo: 'sottotitolo', testo: 'Tipi di neuroni' },
        { tipo: 'lista', voci: [
          "**Pseudounipolare**: è il tipico **primo neurone sensitivo**. Ha un **prolungamento periferico** che arriva al recettore e un **prolungamento centrale mielinizzato** che entra nel SNC.",
          "**Motoneurone**: ha una forma caratteristica e finisce con **bottoni sinaptici** sulle fibre muscolari, formando la **placca motrice** (**giunzione neuromuscolare**).",
          "**Neurone anassonico**: piccolo **interneurone locale**, **senza un assone evidente** e **non mielinizzato**."
        ] },
        { tipo: 'p', fonte: INT, testo: "Nei manuali i neuroni si classificano anche per numero di prolungamenti: **multipolare** (tanti dendriti e un assone: è il tipo più comune, come il motoneurone) e **bipolare** (un dendrite e un assone: nella **retina**, nell'epitelio olfattivo e nell'orecchio interno)." },
        { tipo: 'sottotitolo', testo: 'La mielina e la conduzione saltatoria' },
        { tipo: 'p', testo: "Alcune cellule di supporto formano la **guaina mielinica**, un isolante attorno all'assone: le **cellule di Schwann** nel **SNP** e gli **oligodendrociti** nel **SNC**. Un solo oligodendrocita avvolge **più assoni**." },
        { tipo: 'p', testo: "La guaina è interrotta dai **nodi di Ranvier**. L'impulso salta da un nodo all'altro: è la **conduzione saltatoria**, molto più rapida. Più è grande il **diametro dell'assone** e più sono lunghi i **tratti mielinizzati**, più la conduzione è **veloce**." },
        { tipo: 'p', fonte: INT, testo: "Una **cellula di Schwann** invece avvolge **un tratto di un solo assone**: lungo un nervo ce ne sono molte, una dopo l'altra." },
        { tipo: 'sottotitolo', fonte: INT, testo: 'Le altre cellule gliali' },
        { tipo: 'lista', fonte: INT, voci: [
          "**Astrociti**: a forma di stella. Sostengono i neuroni, regolano l'ambiente attorno a loro e con i loro «piedi» attorno ai capillari partecipano alla **barriera ematoencefalica**.",
          "**Microglia**: cellule di **difesa**, fanno da macrofagi del SNC.",
          "**Cellule ependimali**: rivestono **ventricoli** e **canale centrale**; nei plessi corioidei partecipano alla produzione del liquor."
        ] },
        { tipo: 'sottotitolo', fonte: INT, testo: 'Sinapsi e potenziale d\'azione in breve' },
        { tipo: 'p', fonte: INT, testo: "A riposo l'interno del neurone è **negativo** (circa −70 mV). Se uno stimolo supera la **soglia**, si aprono i canali del **sodio**: il sodio entra e l'interno diventa positivo (**depolarizzazione**). Poi si aprono i canali del **potassio**: il potassio esce e la membrana torna negativa (**ripolarizzazione**). È il **potenziale d'azione**: o parte tutto o niente, e si propaga lungo l'assone." },
        { tipo: 'p', fonte: INT, testo: "Nella **sinapsi chimica** l'impulso arriva al bottone sinaptico, che libera un **neurotrasmettitore** nella **fessura sinaptica**. Il neurotrasmettitore si lega ai **recettori** del neurone dopo e lo eccita o lo inibisce. Esempi: **acetilcolina** (placca motrice), **noradrenalina**, **GABA** (inibitorio), **glutammato** (eccitatorio), **dopamina**." }
      ]
    },
    {
      titolo: 'La plasticità sinaptica',
      blocchi: [
        { tipo: 'p', testo: "Alla nascita abbiamo già il **numero massimo di neuroni**. Quello che cambia per tutta la vita sono le **sinapsi**." },
        { tipo: 'p', testo: "Con l'**apprendimento** e l'**esperienza** si creano **nuove sinapsi** e si eliminano quelle **inutilizzate**: è la **potatura sinaptica** (nel testo «potamento sinaptico»), secondo il principio **use it or lose it**. È molto intensa nel **primo anno di vita** e nell'**adolescenza**, fino alla maturazione completa della **corteccia prefrontale** e della **valutazione del rischio**, intorno ai **25 anni**." },
        { tipo: 'verifica', testo: '«**Potamento** sinaptico».', testi: '**Potatura sinaptica** (in inglese **pruning**).' },
        { tipo: 'p', testo: "Un **eccesso di sinapsi** e di scariche non selezionate è associato a condizioni come **autismo** e **schizofrenia**." },
        { tipo: 'sottotitolo', testo: 'Arto fantasma e gesso' },
        { tipo: 'p', testo: "La plasticità spiega l'**arto fantasma** negli amputati. Spiega anche la **perdita temporanea di percezione** dopo un'immobilizzazione con il **gesso**, che si recupera con **massaggi** e **stimolazione propriocettiva**." },
        { tipo: 'p', fonte: INT, testo: "Una spiegazione dell'arto fantasma: la zona della corteccia sensitiva che serviva l'arto amputato non riceve più segnali e viene «occupata» dalle aree vicine dell'homunculus (per esempio quella del viso). Toccando il viso, alcune persone sentono anche la mano che non c'è più." },
        { tipo: 'ricorda', testo: 'Neuroni: numero massimo alla nascita. Sinapsi: cambiano sempre. **Use it or lose it**; maturazione prefrontale circa **25 anni**.' }
      ]
    },
    {
      titolo: 'I riflessi midollari',
      blocchi: [
        { tipo: 'p', testo: "I **riflessi midollari** sono risposte motorie **automatiche e istantanee**, gestite a livello del **singolo metamero**. Proteggono l'organismo **prima** che la corteccia ne prenda coscienza. In parallelo un **secondo segnale sale comunque alla corteccia**." },
        { tipo: 'sottotitolo', testo: 'Riflesso monosinaptico' },
        { tipo: 'p', testo: "Ha **una sola sinapsi centrale**, diretta, tra **neurone sensitivo** e **motoneurone**. L'esempio classico è il **riflesso patellare** (rotuleo)." },
        { tipo: 'lista', ordinata: true, voci: [
          "Si percuote il **legamento patellare**: il **quadricipite femorale** si allunga.",
          "Il recettore dentro il muscolo, il **fuso neuromuscolare**, sente l'allungamento.",
          "Il neurone sensitivo attiva **direttamente** il **motoneurone**.",
          "Il quadricipite si contrae e la **gamba si estende**. Questo meccanismo automatico aiuta anche a **mantenere il passo**."
        ] },
        { tipo: 'sottotitolo', testo: 'Riflesso polisinaptico' },
        { tipo: 'p', testo: "Coinvolge **uno o più interneuroni** nel midollo. Esempio: tocchi una **superficie bollente**." },
        { tipo: 'lista', ordinata: true, voci: [
          "Il **nocicettore** attiva il **primo neurone sensitivo**.",
          "Il primo neurone stimola un **interneurone eccitatorio**: il **bicipite** si contrae e l'arto si ritrae.",
          "Insieme stimola un **interneurone inibitorio**, che secondo il testo rilassa il **muscolo antagonista controlaterale**.",
          "Contemporaneamente l'informazione **dolorifica** sale alla **corteccia**."
        ] },
        { tipo: 'verifica', testo: 'L\'interneurone inibitorio rilassa l\'**antagonista controlaterale**.', testi: 'Nell\'**inibizione reciproca** si rilassa l\'antagonista dello **stesso lato** (qui il **tricipite**). Dal **lato opposto** c\'è invece il **riflesso estensore crociato**.' },
        { tipo: 'sottotitolo', fonte: INT, testo: 'Inibizione reciproca ed estensore crociato' },
        { tipo: 'p', fonte: INT, testo: "**Inibizione reciproca**: quando un muscolo si contrae per riflesso, un interneurone inibitorio rilassa il suo **antagonista sullo stesso lato**. Nel patellare: il quadricipite si contrae e gli ischiocrurali si rilassano. Nella retrazione: il bicipite si contrae e il tricipite si rilassa." },
        { tipo: 'p', fonte: INT, testo: "**Riflesso estensore crociato**: se pesti un chiodo, **ritrai** il piede ferito e nello stesso istante **estendi** l'altra gamba per reggere il peso. Gli interneuroni **incrociano** la linea mediana nel midollo e attivano gli estensori del lato opposto." },
        { tipo: 'ricorda', testo: 'Monosinaptico = **1 sinapsi**, nessun interneurone (patellare, fuso). Polisinaptico = **interneuroni** (retrazione, nocicettore).' }
      ]
    },
    {
      titolo: 'La classificazione della sensibilità',
      blocchi: [
        { tipo: 'lista', voci: [
          "**Sensibilità specifica**: i recettori sono concentrati in **organi di senso** dedicati: **olfattiva** (naso), **ottica** (retina), **acustica e vestibolare** (orecchio interno), **gustativa**.",
          "**Sensibilità generale**: i recettori sono sparsi in **tutto il corpo**. Si divide in **viscerale** (organi interni: per esempio il **dolore viscerale** e le **coliche**) e **somatica** (cute e apparato locomotore)."
        ] },
        { tipo: 'sottotitolo', testo: 'La sensibilità somatica' },
        { tipo: 'p', testo: "La **propriocezione** informa su **postura** e **orientamento nello spazio**. Usa i **fusi neuromuscolari**, che sentono lo stato di **contrazione e allungamento** dei muscoli, e gli **organi tendinei**, che sentono la **tensione dei tendini**." },
        { tipo: 'p', testo: "L'**esterocezione** si divide in due:" },
        { tipo: 'lista', voci: [
          "**Epicritica**: **fine e discriminativa**. Ha un'**alta densità di recettori**, come nei **polpastrelli** e sulla **lingua**. Si prova facendo distinguere **due punte vicine**.",
          "**Protopatica**: **grossolana** e poco discriminativa. Prevale per esempio sul **dorso**. Spesso è associata alla sensibilità **termica** e **dolorifica**."
        ] },
        { tipo: 'p', testo: "I **recettori termici** usano neuroni **separati**: alcuni per gli aumenti **sopra i 37 gradi**, altri per le diminuzioni **sotto i 37 gradi**." },
        { tipo: 'p', fonte: INT, testo: "Nei manuali gli organi tendinei si chiamano **organi tendinei del Golgi**. I **fusi** stanno **in parallelo** alle fibre e misurano la **lunghezza**; gli **organi tendinei** stanno **in serie**, nel tendine, e misurano la **tensione**." },
        { tipo: 'ricorda', testo: 'Specifica (organi di senso) vs generale (tutto il corpo: viscerale + somatica). Somatica = **propriocezione** (fusi, organi tendinei) + **esterocezione** (epicritica, protopatica).' }
      ]
    },
    {
      titolo: 'La corteccia: gerarchia sensitiva e motoria',
      blocchi: [
        { tipo: 'sottotitolo', testo: 'Versante sensitivo (lobo parietale)' },
        { tipo: 'lista', ordinata: true, voci: [
          "**Area sensitiva primaria**: il **giro postcentrale**, subito **dietro la scissura centrale**. Riceve le informazioni **una a una** e genera la **consapevolezza** dello stimolo.",
          "**Area sensitiva secondaria**: qui i singoli dati vengono **integrati**.",
          "**Aree associative sensitive**: le informazioni si uniscono a **vista, memoria, linguaggio ed emozioni**."
        ] },
        { tipo: 'p', testo: "La mappa dell'area primaria è proporzionale alla **densità dei recettori**: è l'**homunculus sensitivo**. **Mani e viso** sono molto estesi rispetto al **dorso**. La mappa cambia per ogni tipo di sensibilità ed è **modificabile con l'esperienza**." },
        { tipo: 'sottotitolo', testo: 'Versante motorio (lobo frontale)' },
        { tipo: 'p', testo: "Segue una **gerarchia inversa**, **dal generale allo specifico**." },
        { tipo: 'lista', ordinata: true, voci: [
          "**Aree associative motorie**: **pianificano** l'azione.",
          "**Area premotoria**: **recluta** i gruppi muscolari necessari e intanto **inibisce** quelli inutili, con circuiti inibitori **GABAergici** profondi.",
          "**Area motoria primaria**: il **giro precentrale**, accanto all'area sensitiva primaria. Manda i **singoli comandi** lungo i motoneuroni, ognuno diretto a una specifica **unità motoria** (un fascio di fibre muscolari)."
        ] },
        { tipo: 'ricorda', testo: 'Sensitiva: **specifico → generale** (primaria → secondaria → associativa). Motoria: **generale → specifico** (associativa → premotoria → primaria). Post-centrale = sensitivo, pre-centrale = motorio.' },
        { tipo: 'p', fonte: INT, testo: "Le aree hanno anche un numero, secondo la mappa di **Brodmann**: **aree 3-1-2** = sensitiva primaria; **area 4** = motoria primaria; **area 6** = premotoria. Anche l'area motoria ha il suo **homunculus motorio**, con **mani, labbra e lingua** molto grandi." }
      ]
    },
    {
      titolo: 'Lamine di Rexed e vie nervose',
      blocchi: [
        { tipo: 'p', testo: "La sostanza grigia del midollo è divisa in **10 lamine di Rexed**: dalla **1 alla 9** in senso **dorso-ventrale** (da dietro in avanti), più la **10** attorno al canale centrale." },
        { tipo: 'lista', voci: [
          "**Lamina 1**: secondo il testo è una **zona marginale di passaggio**, con fibre mielinizzate sovrapposte alla sostanza grigia.",
          "**Lamina 2** (**sostanza gelatinosa di Rolando**): contiene soprattutto **secondi neuroni sensitivi dolorifici**. Ricevono la sinapsi dal **primo neurone** (del ganglio dorsale) e mandano l'assone nella sostanza bianca verso **talamo e corteccia**.",
          "**Lamine 3 e 4** (**nucleo proprio** del corno posteriore): secondi neuroni per la sensibilità **tattile epicritica, protopatica e dolorifica**. La lamina 4 è legata anche a un dolore **più superficiale** rispetto a quello lento e profondo.",
          "**Lamine 5 e 6**: neuroni **viscerocettivi** e **interneuroni** (spesso **inibitori**) che modulano le connessioni.",
          "**Lamina 7**: **zona intermedia**, con nuclei e vie che si studiano con i fasci.",
          "**Lamine 8 e 9**: nel **corno anteriore**, con i **motoneuroni** disposti in modo somatotopico.",
          "**Lamina 10**: attorno al **canale centrale**, nella **commessura grigia**: zona di **passaggio e decussazione** delle fibre da un lato all'altro."
        ] },
        { tipo: 'verifica', testo: 'Lamina 1 «zona di passaggio»; motoneuroni nelle lamine **8 e 9**.', testi: 'La lamina 1 contiene anche **neuroni** (nucleo marginale) per **dolore e temperatura**. I motoneuroni stanno soprattutto nella **lamina 9**; la **lamina 8** contiene soprattutto **interneuroni**.' },
        { tipo: 'p', testo: "Nelle lamine 3 e 4 neuroni tattili e dolorifici stanno insieme. Questo spiega perché **massaggiare** o accarezzare una zona contusa **attenua il dolore**: lo stimolo tattile più forte sposta l'attivazione centrale verso la **via tattile**." },
        { tipo: 'p', testo: "Da qui partono fasci ascendenti come il **fascio spinotalamico**. Secondo il testo porta **separatamente**, con neuroni distinti nello stesso fascio, sensibilità **tattile, termica e dolorifica**." },
        { tipo: 'verifica', testo: 'Il fascio spinotalamico porta anche il tatto (compreso quello epicritico, dalle lamine 3–4).', testi: 'Lo spinotalamico porta **dolore, temperatura e tatto protopatico**. Il tatto **epicritico** sale nelle **colonne dorsali** (via del lemnisco mediale).' },
        { tipo: 'sottotitolo', fonte: INT, testo: 'La teoria del cancello' },
        { tipo: 'p', fonte: INT, testo: "**Melzack e Wall** (1965) hanno proposto la **teoria del cancello**. Le grosse fibre del **tatto** attivano interneuroni inibitori della **sostanza gelatinosa**, che «chiudono il cancello» ai segnali delle fibre sottili del **dolore**. È la spiegazione classica del **massaggio** sulla contusione." },
        { tipo: 'sottotitolo', fonte: INT, testo: 'La staffetta: le tre vie principali' },
        { tipo: 'p', fonte: INT, testo: "Le vie sensitive sono una **staffetta di tre neuroni**: **1° neurone** nel ganglio dorsale → **2° neurone** nel midollo o nel bulbo (il suo assone **incrocia**) → **3° neurone** nel **talamo** → **corteccia sensitiva primaria**." },
        { tipo: 'lista', fonte: INT, voci: [
          "**Colonne dorsali – lemnisco mediale**: tatto **epicritico**, vibrazione e **propriocezione cosciente**. Il 1° neurone sale **dallo stesso lato** nel funicolo posteriore fino al **bulbo**; lì c'è il 2° neurone, che **incrocia nel bulbo** e sale come **lemnisco mediale** fino al talamo.",
          "**Spinotalamica**: **dolore, temperatura** e tatto **protopatico**. Il 2° neurone sta nel **corno posteriore** e **incrocia subito nel midollo** (commessura, lamina 10); sale nel funicolo antero-laterale fino al talamo.",
          "**Corticospinale** (piramidale): **motricità volontaria**. Il 1° motoneurone sta nel **giro precentrale**; il suo assone scende nel tronco e nel bulbo per lo più **incrocia** nella **decussazione delle piramidi**. Fa sinapsi con il 2° motoneurone nel **corno anteriore**, che va al muscolo."
        ] },
        { tipo: 'ricorda', fonte: INT, testo: 'Dove incrociano: colonne dorsali e corticospinale nel **bulbo**; spinotalamica **nel midollo**, subito. Ecco perché una lesione di metà midollo toglie il tatto fine da un lato e il dolore dall\'altro.' }
      ]
    },
    {
      titolo: 'Neuroingegneria: tecnologie per il sistema nervoso',
      fonte: INT,
      blocchi: [
        { tipo: 'p', testo: "Come nelle altre sezioni, ecco le applicazioni di **ingegneria biomedica** legate a questo apparato." },
        { tipo: 'sottotitolo', testo: 'Elettroencefalogramma (EEG)' },
        { tipo: 'p', testo: "L'**EEG** registra con **elettrodi sul cuoio capelluto** l'attività elettrica **sommata** di milioni di neuroni della corteccia. I segnali sono di pochi **microvolt**: servono amplificatori molto sensibili e filtri contro i disturbi. Si usa per l'**epilessia**, lo studio del **sonno** e l'accertamento della morte cerebrale." },
        { tipo: 'sottotitolo', testo: 'Stimolazione cerebrale profonda (DBS)' },
        { tipo: 'p', testo: "Nella **DBS** si impiantano elettrodi in un nucleo profondo (di solito il **nucleo subtalamico** o il globo pallido), collegati a un **generatore sotto la pelle del torace**, come un pacemaker. La stimolazione continua riduce **tremore e rigidità** nel **Parkinson**, agendo sul circuito dei **gangli della base**." },
        { tipo: 'collegamento', testo: "Il generatore della DBS funziona come il **pacemaker** del cuore: è impiantato sotto la pelle e manda impulsi elettrici regolari.", link: 'cardiovascolare/teoria/11', etichetta: 'Cardiovascolare: pacemaker e defibrillatore' },
        { tipo: 'sottotitolo', testo: 'Interfacce cervello-computer (BCI)' },
        { tipo: 'p', testo: "Una **BCI** registra i segnali del cervello (con EEG o con elettrodi impiantati nella **corteccia motoria**) e li traduce in **comandi**: muovere un cursore, un **braccio robotico** o una sedia a rotelle. Serve a persone **paralizzate**: il comando parte dall'area motoria anche se la via corticospinale è interrotta." },
        { tipo: 'sottotitolo', testo: 'Neuroprotesi e impianto cocleare' },
        { tipo: 'p', testo: "L'**impianto cocleare** ha un microfono e un processore esterni e un filo di **elettrodi dentro la coclea**. Gli elettrodi stimolano direttamente le fibre del **nervo vestibolococleare** (VIII) e saltano le cellule sensoriali danneggiate. Altre **neuroprotesi** sono gli **arti bionici** comandati dai segnali di nervi e muscoli." },
        { tipo: 'sottotitolo', testo: 'Stimolazione midollare' },
        { tipo: 'p', testo: "Nella **stimolazione midollare** gli elettrodi stanno nello **spazio epidurale**, sopra le **colonne dorsali**. Si usa per il **dolore cronico**: stimolare le vie del tatto riduce il dolore, come prevede la **teoria del cancello**." },
        { tipo: 'ricorda', testo: 'Problemi da ingegnere: **biocompatibilità** (la glia forma una cicatrice attorno all\'elettrodo), segnali **piccolissimi** e rumorosi, **energia** e batterie per dispositivi impiantati.' }
      ]
    }
  ];

  /* ======================================================================
     SCHEMI — disegni SVG originali
     ====================================================================== */

  /* ---------- 1. Neurulazione (slider: piastra → doccia → tubo) ---------- */
  var NEURULAZIONE = svg('0 0 600 300', 'Neurulazione in sezione trasversale',
    '<text class="titolo-vista" x="300" y="30" text-anchor="middle">Sezione trasversale dell\'embrione</text>' +
    '<rect class="deco-scuro" x="20" y="214" width="560" height="10" rx="5"/>' +
    '<path data-part="ectoderma" class="tratto colore-2 w10" d="M40 196 L180 196 M420 196 L560 196"/>' +
    '<path data-part="piastra-neurale" class="tratto colore-1 w14" d="M180 196 L420 196"/>' +
    '<g data-part="pieghe-neurali" class="colore-4"><circle cx="180" cy="196" r="11"/><circle cx="420" cy="196" r="11"/></g>' +
    '<g data-part="creste-neurali" class="colore-5"></g>' +
    etichette(
      et(40, 250, 'Ectoderma', { per: 'ectoderma' }) +
      '<text x="300" y="258" text-anchor="middle" data-label-for="piastra-neurale" class="et-piastra">Piastra neurale</text>' +
      '<text x="434" y="176" data-label-for="pieghe-neurali" class="et-pieghe">Pieghe neurali</text>' +
      '<text x="170" y="150" text-anchor="end" data-label-for="creste-neurali" class="et-creste">Creste neurali</text>'
    )
  );
  function applicaNeurulazione(el, v) {
    var t = v / 100, L = 240, cx = 300, yb = 196;
    var th = Math.max(1e-4, 2 * Math.PI * t * 0.985), R = L / th, cy = yb - R;
    var pts = [];
    for (var i = 0; i <= 48; i++) {
      var ph = -th / 2 + th * i / 48;
      pts.push([cx + R * Math.sin(ph), cy + R * Math.cos(ph)]);
    }
    var tL = pts[0], tR = pts[48];
    el.querySelector('[data-part="piastra-neurale"]').setAttribute('d', 'M' + pts.map(function (p) { return f1(p[0]) + ' ' + f1(p[1]); }).join(' L'));
    var sy = Math.min(tL[1], tR[1]) - 18 * t;
    var sL = [t > 0.97 ? 300 : tL[0] - 6 * t, sy], sR = [t > 0.97 ? 300 : tR[0] + 6 * t, sy];
    el.querySelector('[data-part="ectoderma"]').setAttribute('d',
      'M40 ' + yb + ' C110 ' + yb + ' ' + f1(sL[0] - 70) + ' ' + f1(sL[1]) + ' ' + f1(sL[0]) + ' ' + f1(sL[1]) +
      ' M560 ' + yb + ' C490 ' + yb + ' ' + f1(sR[0] + 70) + ' ' + f1(sR[1]) + ' ' + f1(sR[0]) + ' ' + f1(sR[1]));
    var k = Math.max(0, Math.min(1, (t - 0.7) / 0.3)); k = k * k * (3 - 2 * k);
    var pieghe = el.querySelector('[data-part="pieghe-neurali"]');
    pieghe.innerHTML = '<circle cx="' + f1(tL[0]) + '" cy="' + f1(tL[1]) + '" r="11"/><circle cx="' + f1(tR[0]) + '" cy="' + f1(tR[1]) + '" r="11"/>';
    pieghe.style.opacity = String(1 - 0.85 * k);
    var aL = [tL[0] - 8 + (300 - 62 - tL[0] + 8) * k, tL[1] - 10 + (150 - tL[1] + 10) * k];
    var aR = [tR[0] + 8 + (300 + 62 - tR[0] - 8) * k, tR[1] - 10 + (150 - tR[1] + 10) * k];
    function grappolo(c) {
      return [[0, 0], [-11, 7], [9, 9], [-2, -11]].map(function (d) {
        return '<circle cx="' + f1(c[0] + d[0]) + '" cy="' + f1(c[1] + d[1]) + '" r="6"/>';
      }).join('');
    }
    el.querySelector('[data-part="creste-neurali"]').innerHTML = grappolo(aL) + grappolo(aR);
    var eC = el.querySelector('.et-creste'), eP = el.querySelector('.et-pieghe'), eT = el.querySelector('.et-piastra');
    eC.setAttribute('x', f1(Math.min(aL[0] - 22, 230))); eC.setAttribute('y', f1(Math.min(aL[1] - 12, 160)));
    eP.setAttribute('x', f1(Math.max(tR[0] + 20, 330))); eP.setAttribute('y', f1(Math.min(tR[1] - 14, 176)));
    eP.style.opacity = String(1 - k);
    eT.textContent = t < 0.15 ? 'Piastra neurale' : t < 0.97 ? 'Doccia neurale' : 'Tubo neurale';
    if (t < 0.15) return '**Piastra neurale**: l\'ectoderma forma una piastra pluristratificata. Muovi lo slider o premi **Anima**.';
    if (t < 0.6) return 'La piastra si **invagina**: si forma la **doccia neurale**, con i bordi (le **pieghe neurali**) che si sollevano.';
    if (t < 0.97) return 'Le **pieghe neurali** si avvicinano. Ai loro bordi ci sono le cellule delle **creste neurali**.';
    return '**Tubo neurale** chiuso, con la sua cavità. L\'ectoderma si richiude sopra. Le cellule delle **creste neurali** si sono staccate: formeranno **gangli** e altre parti del **SNP**.';
  }

  /* ---------- 2. Da 3 a 5 vescicole e strutture adulte ---------- */
  var VESCICOLE = svg('0 0 600 720', 'Vescicole encefaliche e strutture adulte',
    '<text class="titolo-vista" x="20" y="30">3 vescicole</text>' +
    '<text class="titolo-vista" x="20" y="226">5 vescicole</text>' +
    '<text class="titolo-vista" x="20" y="418">Adulto (sezione sagittale)</text>' +
    '<text class="deco-testo piccolo" x="20" y="200">← testa</text>' +
    '<text class="deco-testo piccolo" x="580" y="200" text-anchor="end">coda →</text>' +
    // riga 1
    '<ellipse data-part="prosencefalo" class="colore-1" cx="125" cy="98" rx="88" ry="46"/>' +
    '<ellipse data-part="mesencefalo" class="colore-2" cx="256" cy="98" rx="44" ry="34"/>' +
    '<ellipse data-part="rombencefalo" class="colore-3" cx="372" cy="98" rx="74" ry="40"/>' +
    '<rect data-part="midollo-spinale" class="colore-5" x="444" y="85" width="136" height="26" rx="13"/>' +
    // riga 2
    '<ellipse data-part="telencefalo" class="colore-1" cx="92" cy="292" rx="64" ry="46"/>' +
    '<ellipse data-part="diencefalo" class="colore-6" cx="186" cy="292" rx="38" ry="31"/>' +
    '<ellipse data-part="mesencefalo" class="colore-2" cx="256" cy="292" rx="36" ry="30"/>' +
    '<ellipse data-part="metencefalo" class="colore-3" cx="334" cy="292" rx="44" ry="36"/>' +
    '<ellipse data-part="mielencefalo" class="colore-4" cx="410" cy="292" rx="36" ry="26"/>' +
    '<rect data-part="midollo-spinale" class="colore-5" x="444" y="279" width="136" height="26" rx="13"/>' +
    // riga 3: adulto, faccia a sinistra
    '<path data-part="emisferi" class="colore-1" d="M70 590 C34 520 70 448 190 440 C300 434 372 474 372 540 C372 566 352 582 326 584 L300 588 C270 594 240 598 200 600 C140 602 92 604 70 590 Z"/>' +
    '<ellipse data-part="talamo" class="colore-6" cx="236" cy="548" rx="34" ry="20"/>' +
    '<path data-part="mesencefalo" class="colore-2" d="M250 576 L292 572 L298 606 L258 612 Z"/>' +
    '<g data-part="ponte-cervelletto" class="colore-3"><ellipse cx="290" cy="630" rx="30" ry="21"/><ellipse cx="372" cy="612" rx="52" ry="34"/></g>' +
    '<path data-part="bulbo" class="colore-4" d="M274 650 L306 650 L302 680 L280 682 Z"/>' +
    '<rect data-part="midollo-spinale" class="colore-5" x="280" y="682" width="22" height="34" rx="6"/>' +
    etichette(
      et(125, 172, 'Prosencefalo', { per: 'prosencefalo', ancora: 'middle' }) +
      et(256, 52, 'Mesencefalo', { per: 'mesencefalo', ancora: 'middle' }) +
      et(372, 172, 'Rombencefalo', { per: 'rombencefalo', ancora: 'middle' }) +
      et(512, 74, 'Midollo', { per: 'midollo-spinale', ancora: 'middle' }) +
      et(92, 366, 'Telencefalo', { per: 'telencefalo', ancora: 'middle' }) +
      et(186, 250, 'Diencefalo', { per: 'diencefalo', ancora: 'middle' }) +
      et(256, 366, 'Mesencefalo', { per: 'mesencefalo', ancora: 'middle' }) +
      et(334, 250, 'Metencefalo', { per: 'metencefalo', ancora: 'middle' }) +
      et(424, 366, 'Mielencefalo', { per: 'mielencefalo', ancora: 'middle' }) +
      et(512, 268, 'Midollo', { per: 'midollo-spinale', ancora: 'middle' }) +
      et(170, 512, 'Emisferi', { per: 'emisferi', ancora: 'middle' }) +
      et(60, 660, 'Talamo,|ipotalamo', { per: 'talamo' }) + guida('150,646 224,562') +
      et(440, 600, 'Ponte e|cervelletto', { per: 'ponte-cervelletto' }) +
      et(320, 698, 'Bulbo', { per: 'bulbo' }) + guida('316,690 302,670')
    )
  );

  /* ---------- 3. Encefalo in sezione sagittale mediana ---------- */
  var SAGITTALE = svg('0 0 640 560', 'Encefalo in sezione sagittale mediana',
    '<text class="deco-testo piccolo" x="20" y="30">← davanti (fronte)</text>' +
    '<text class="deco-testo piccolo" x="620" y="30" text-anchor="end">dietro (nuca) →</text>' +
    '<path data-part="corteccia" class="colore-1" d="M120 330 C82 240 140 92 310 78 C470 66 590 150 592 262 C594 312 566 340 520 344 L470 340 C446 314 410 302 380 312 L352 326 C300 344 230 354 180 352 C150 350 130 344 120 330 Z"/>' +
    '<path data-part="ventricolo-laterale" class="fondo velato" d="M230 218 C262 170 372 160 430 190 C452 202 448 220 426 216 C376 198 292 200 258 228 C242 240 222 232 230 218 Z"/>' +
    '<ellipse data-part="diencefalo" class="colore-6" cx="344" cy="268" rx="56" ry="32"/>' +
    '<path data-part="terzo-ventricolo" class="fondo" d="M336 242 C330 262 332 282 344 296 C356 282 358 262 352 242 Z"/>' +
    '<path data-part="mesencefalo" class="colore-2" d="M346 300 L398 296 L408 346 L358 354 Z"/>' +
    '<path data-part="acquedotto" class="tratto marcato w6" d="M372 300 C376 316 380 330 386 350"/>' +
    '<path data-part="ponte" class="colore-3" d="M356 358 C378 350 428 352 436 368 C444 392 432 414 408 420 C384 424 362 414 356 396 Z"/>' +
    '<path data-part="bulbo" class="colore-4" d="M366 424 L418 422 L410 470 L378 472 Z"/>' +
    '<path data-part="midollo-spinale" class="tono-3" d="M380 474 L408 472 L404 540 L384 540 Z"/>' +
    '<ellipse data-part="cervelletto" class="colore-5" cx="518" cy="404" rx="72" ry="52"/>' +
    '<path class="deco-linea" d="M470 380 C500 372 540 372 570 386 M466 404 C500 396 548 398 580 410 M472 428 C506 422 540 424 572 434"/>' +
    '<path data-part="quarto-ventricolo" class="fondo" d="M436 378 L456 402 L424 428 Z"/>' +
    '<path data-part="peduncoli-superiori" class="tratto colore-5 w8" d="M470 368 C450 348 428 336 404 328"/>' +
    '<path data-part="peduncoli-medi" class="tratto colore-5 w8" d="M462 400 C452 396 444 392 434 390"/>' +
    '<path data-part="peduncoli-inferiori" class="tratto colore-5 w8" d="M468 432 C448 444 432 448 414 446"/>' +
    etichette(
      et(300, 140, 'Corteccia (telencefalo)', { per: 'corteccia', ancora: 'middle' }) +
      et(118, 196, 'Ventricolo|laterale', { per: 'ventricolo-laterale', ancora: 'end' }) + guida('122,200 232,222') +
      et(290, 400, 'Diencefalo', { per: 'diencefalo', ancora: 'end' }) + guida('294,394 318,288') +
      et(290, 440, 'III ventricolo', { per: 'terzo-ventricolo', ancora: 'end' }) + guida('294,434 342,286') +
      et(290, 480, 'Mesencefalo', { per: 'mesencefalo', ancora: 'end' }) + guida('294,474 362,340') +
      et(290, 520, 'Acquedotto', { per: 'acquedotto', ancora: 'end' }) + guida('294,514 380,334') +
      et(396, 393, 'Ponte', { per: 'ponte', ancora: 'middle' }) +
      et(420, 500, 'Bulbo', { per: 'bulbo' }) + guida('418,494 404,462') +
      et(430, 540, 'Midollo spinale', { per: 'midollo-spinale' }) + guida('428,534 404,526') +
      et(540, 410, 'Cervelletto', { per: 'cervelletto', ancora: 'middle' }) +
      et(632, 500, 'IV ventricolo', { per: 'quarto-ventricolo', ancora: 'end' }) + guida('548,486 440,410') +
      et(600, 300, 'Peduncoli|superiori', { per: 'peduncoli-superiori', ancora: 'end' }) + guida('520,320 450,350') +
      et(612, 372, 'medi', { per: 'peduncoli-medi', ancora: 'end' }) + guida('566,366 460,398') +
      et(632, 470, 'inferiori', { per: 'peduncoli-inferiori', ancora: 'end' }) + guida('556,462 452,442')
    )
  );

  /* ---------- 4. Circolazione del liquor ---------- */
  var LIQUOR = svg('0 0 620 600', 'Circolazione del liquor',
    '<path class="deco" d="M90 360 C50 240 120 70 300 56 C480 44 584 160 580 300 C578 360 548 410 470 420 L430 424 L430 590 L330 590 L330 424 L260 420 C170 414 110 400 90 360 Z"/>' +
    '<path data-part="seno-venoso" class="venoso" d="M286 34 L334 34 L310 58 Z"/>' +
    '<path data-part="spazio-subaracnoideo" class="tratto colore-6 w18 velato" d="M120 352 C84 250 140 96 300 84 C470 72 556 172 552 296 C550 352 520 386 466 394 L410 398 L410 588 M350 588 L350 398 L270 394 C190 390 134 380 120 352"/>' +
    '<path class="deco" d="M140 340 C110 250 160 110 300 100 C460 90 534 184 532 290 C530 340 506 370 460 376 L398 378 L398 590 L362 590 L362 378 L280 376 C200 372 152 362 140 340 Z"/>' +
    '<path data-part="villi-aracnoidei" class="colore-6" d="M296 86 C296 70 302 62 310 62 C318 62 324 70 324 86 Z"/>' +
    '<path data-part="ventricoli-laterali" class="colore-1" d="M180 236 C216 164 384 150 450 198 C472 214 466 238 442 232 C380 208 252 214 214 250 C196 266 168 258 180 236 Z"/>' +
    '<circle data-part="forame-monro" class="colore-4" cx="318" cy="222" r="9"/>' +
    '<path data-part="terzo-ventricolo" class="colore-1" d="M306 232 C300 256 302 284 318 300 C334 284 336 256 330 232 Z"/>' +
    '<path data-part="acquedotto" class="tratto colore-1 w8" d="M322 302 C330 322 344 340 356 352"/>' +
    '<path data-part="quarto-ventricolo" class="colore-1" d="M352 350 L394 368 L376 406 L360 404 Z"/>' +
    '<path data-part="canale-centrale" class="tratto colore-1 w6" d="M376 408 L378 584"/>' +
    '<circle data-part="aperture" class="colore-4" cx="396" cy="396" r="9"/>' +
    '<g data-part="plessi-corioidei" class="colore-5"><path d="M230 236 q8 -10 16 0 q8 10 16 0 q8 -10 16 0"/><path d="M362 374 q6 -8 12 0 q6 8 12 0"/><rect class="hit" x="222" y="222" width="64" height="26"/></g>' +
    '<path id="lq-1" class="percorso" d="M244 236 C270 222 296 220 318 222"/>' +
    '<path id="lq-2" class="percorso" d="M318 222 C318 250 316 276 318 298"/>' +
    '<path id="lq-3" class="percorso" d="M320 300 C332 322 344 340 360 360"/>' +
    '<path id="lq-4" class="percorso" d="M360 360 C372 374 384 386 396 396"/>' +
    '<path id="lq-5" class="percorso" d="M376 408 L378 580"/>' +
    '<path id="lq-6" class="percorso" d="M396 396 C430 400 470 396 500 380 C548 350 556 300 552 250 C540 160 450 84 330 82"/>' +
    '<path id="lq-7" class="percorso" d="M330 82 C320 80 312 74 310 58 L310 40"/>' +
    etichette(
      et(310, 20, 'Seno venoso (dura madre)', { per: 'seno-venoso', ancora: 'middle' }) +
      et(150, 76, 'Villi|aracnoidei', { per: 'villi-aracnoidei', ancora: 'end' }) + guida('154,80 294,78') +
      et(80, 140, 'Ventricolo|laterale', { per: 'ventricoli-laterali', ancora: 'middle' }) + guida('100,166 190,226') +
      et(20, 290, 'Plessi|corioidei', { per: 'plessi-corioidei' }) + guida('110,286 234,240') +
      et(330, 128, 'Forame di Monro', { per: 'forame-monro', ancora: 'middle' }) + guida('330,136 328,208') +
      et(60, 430, 'III ventricolo', { per: 'terzo-ventricolo' }) + guida('190,420 310,282') +
      et(60, 470, 'Acquedotto', { per: 'acquedotto' }) + guida('180,462 334,326') +
      et(60, 510, 'IV ventricolo', { per: 'quarto-ventricolo' }) + guida('196,502 362,382') +
      et(60, 550, 'Canale centrale', { per: 'canale-centrale' }) + guida('230,544 374,540') +
      et(460, 470, 'Magendie|e Luschka', { per: 'aperture' }) + guida('456,462 404,402') +
      et(612, 540, 'Spazio|subaracnoideo', { per: 'spazio-subaracnoideo', ancora: 'end' }) + guida('540,516 530,384')
    )
  );

  /* ---------- 5. Midollo spinale in sezione (tre viste) ---------- */
  function specchia(d) {   // specchia un path rispetto a x = 300
    return d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, function (_, x, y) { return f1(600 - +x) + ' ' + y; });
  }
  var CP_SX = 'M262 238 C258 210 250 176 236 150 C230 138 246 132 254 142 C266 162 278 204 288 238 Z';
  var CA_SX = 'M254 276 C232 290 212 312 214 336 C216 356 246 360 264 346 C280 334 292 308 298 284 Z';
  var ZI = 'M246 234 C270 228 330 228 354 234 L358 282 C330 292 270 292 242 282 Z';
  function ellisse(a1, a2) {   // spicchio di sostanza bianca tra due angoli (gradi, 0 = destra, 90 = giù)
    var cx = 300, cy = 250, rx = 150, ry = 125, d = 'M' + cx + ' ' + cy, n = 24;
    for (var i = 0; i <= n; i++) {
      var a = (a1 + (a2 - a1) * i / n) * Math.PI / 180;
      d += ' L' + f1(cx + rx * Math.cos(a)) + ' ' + f1(cy + ry * Math.sin(a));
    }
    return d + ' Z';
  }
  /* lamine del corno posteriore destro: bande lungo l'asse del corno */
  function lamineCornoPosteriore() {
    var base = [312, 236], punta = [356, 146], out = '';
    var bande = [[1, 0.9, 1], [2, 0.74, 0.9], [3, 0.6, 0.74], [4, 0.45, 0.6], [5, 0.25, 0.45], [6, 0.04, 0.25]];
    var ax = punta[0] - base[0], ay = punta[1] - base[1], L = Math.sqrt(ax * ax + ay * ay), nx = -ay / L, ny = ax / L;
    function p(s, lato) {
      var w = 12 + 6 * (1 - s);
      return f1(base[0] + ax * s + lato * w * nx) + ' ' + f1(base[1] + ay * s + lato * w * ny);
    }
    bande.forEach(function (b) {
      out += '<path data-part="lamina-' + b[0] + '" class="ns ' + (b[0] % 2 ? 'colore-1' : 'colore-6') + '" d="M' + p(b[1], -1) + ' L' + p(b[2], -1) + ' L' + p(b[2], 1) + ' L' + p(b[1], 1) + ' Z"/>';
    });
    return out;
  }
  var SEZIONE_MIDOLLO =
    '<g data-part="funicolo-posteriore" class="colore-4 velato"><path d="' + ellisse(-120, -60) + '"/></g>' +
    '<g data-part="funicolo-laterale" class="colore-3 velato"><path d="' + ellisse(-60, 52) + '"/><path d="' + ellisse(128, 240) + '"/></g>' +
    '<g data-part="funicolo-anteriore" class="colore-2 velato"><path d="' + ellisse(52, 128) + '"/></g>' +
    '<path data-part="solco-mediano-posteriore" class="tratto marcato w4" d="M300 126 L300 176"/>' +
    '<path data-part="fessura-mediana-anteriore" class="fondo" d="M290 378 L300 330 L310 378 Z"/>' +
    '<g data-part="corno-posteriore" class="tono-3"><path d="' + CP_SX + '"/><path d="' + specchia(CP_SX) + '"/></g>' +
    '<g data-part="corno-anteriore" class="scuro"><path d="' + CA_SX + '"/><path d="' + specchia(CA_SX) + '"/></g>' +
    '<path data-part="zona-intermedia" class="tono-2" d="' + ZI + '"/>' +
    '<circle data-part="canale-centrale" class="fondo" cx="300" cy="260" r="8"/>';
  var MIDOLLO = svg('0 0 680 540', 'Midollo spinale in sezione trasversale',
    '<g transform="translate(40 10)">' +
    /* vista 1: anatomia */
    '<g data-vista="anatomia">' +
    '<text class="deco-testo piccolo" x="300" y="78" text-anchor="middle">dietro (dorsale)</text>' +
    '<text class="deco-testo piccolo" x="300" y="520" text-anchor="middle">davanti (ventrale)</text>' +
    SEZIONE_MIDOLLO +
    '<path data-part="radice-posteriore" class="tratto colore-1 w8" d="M238 144 C210 130 160 130 120 142 M74 160 C60 180 56 206 62 232"/>' +
    '<ellipse data-part="ganglio-dorsale" class="colore-1" cx="98" cy="150" rx="28" ry="19"/>' +
    '<path data-part="radice-anteriore" class="tratto colore-2 w8" d="M220 346 C180 360 110 330 72 252"/>' +
    '<path data-part="nervo-misto" class="tratto marcato w14" d="M66 240 C40 262 0 268 -30 268"/>' +
    etichette(
      et(300, 108, 'Solco mediano posteriore', { per: 'solco-mediano-posteriore', ancora: 'middle' }) +
      et(470, 150, 'Funicolo|posteriore', { per: 'funicolo-posteriore' }) + guida('466,156 322,168') +
      et(470, 214, 'Corno|posteriore', { per: 'corno-posteriore' }) + guida('466,220 352,190') +
      et(470, 280, 'Funicolo|laterale', { per: 'funicolo-laterale' }) + guida('466,286 430,262') +
      et(470, 346, 'Corno|anteriore', { per: 'corno-anteriore' }) + guida('466,346 372,320') +
      et(470, 412, 'Funicolo|anteriore', { per: 'funicolo-anteriore' }) + guida('466,410 330,362') +
      et(300, 412, 'Fessura|mediana ant.', { per: 'fessura-mediana-anteriore', ancora: 'middle' }) +
      et(180, 470, 'Zona intermedia', { per: 'zona-intermedia', ancora: 'middle' }) + guida('214,452 262,282') +
      et(420, 470, 'Canale centrale', { per: 'canale-centrale', ancora: 'middle' }) + guida('392,452 306,266') +
      et(96, 56, 'Radice|posteriore', { per: 'radice-posteriore', ancora: 'middle' }) + guida('110,86 150,110') +
      et(-20, 120, 'Ganglio|dorsale', { per: 'ganglio-dorsale' }) +
      et(-20, 330, 'Nervo|misto', { per: 'nervo-misto' }) + guida('10,312 30,270') +
      et(70, 400, 'Radice|anteriore', { per: 'radice-anteriore', ancora: 'middle' }) + guida('100,384 140,334')
    ) +
    '</g>' +
    /* vista 2: lamine di Rexed (metà destra ingrandita) */
    '<g data-vista="rexed" class="vista-nascosta">' +
    '<text class="titolo-vista" x="300" y="20" text-anchor="middle">Metà destra, ingrandita ×2</text>' +
    '<g transform="translate(300 250) scale(2) translate(-300 -250)">' +
    '<path class="deco ns" d="M300 126 L300 176 M300 330 L300 378"/>' +
    '<path class="deco-evidenza ns" d="' + specchia(CP_SX) + specchia(CA_SX) + 'M300 230 L354 234 L358 282 L300 290 Z"/>' +
    lamineCornoPosteriore() +
    '<path data-part="lamina-7" class="ns colore-3" d="M314 236 L354 234 L358 282 L330 288 L318 270 Z"/>' +
    '<path data-part="lamina-8" class="ns colore-2" d="M302 286 L326 286 L332 330 L340 346 C326 340 312 320 304 300 Z"/>' +
    '<g data-part="lamina-9" class="ns colore-5"><path class="ns" d="M330 288 L350 280 C368 292 386 312 386 334 C384 352 360 358 342 348 L334 330 Z"/></g>' +
    '<circle data-part="lamina-10" class="ns colore-4" cx="304" cy="260" r="14"/>' +
    '<circle class="deco-scuro" cx="300" cy="260" r="5"/>' +
    '</g>' +
    etichette(
      et(140, 72, 'Lamina 1', { per: 'lamina-1', ancora: 'end' }) + guida('144,66 400,40') +
      et(140, 106, 'Lamina 2|(gelatinosa)', { per: 'lamina-2', ancora: 'end' }) + guida('144,118 386,78') +
      et(140, 164, 'Lamina 3', { per: 'lamina-3', ancora: 'end' }) + guida('144,158 368,114') +
      et(140, 204, 'Lamina 4', { per: 'lamina-4', ancora: 'end' }) + guida('144,198 354,148') +
      et(140, 244, 'Lamina 5', { per: 'lamina-5', ancora: 'end' }) + guida('144,238 340,184') +
      et(140, 284, 'Lamina 6', { per: 'lamina-6', ancora: 'end' }) + guida('144,278 330,222') +
      et(540, 260, 'Lamina 7', { per: 'lamina-7' }) + guida('536,254 390,262') +
      et(140, 324, 'Lamina 10', { per: 'lamina-10', ancora: 'end' }) + guida('144,318 296,270') +
      et(140, 404, 'Lamina 8', { per: 'lamina-8', ancora: 'end' }) + guida('144,398 330,380') +
      et(540, 430, 'Lamina 9', { per: 'lamina-9' }) + guida('536,424 430,400')
    ) +
    '</g>' +
    /* vista 3: somatotopia del corno anteriore (sinistro, ingrandito) */
    '<g data-vista="somatotopia" class="vista-nascosta">' +
    '<text class="titolo-vista" x="300" y="20" text-anchor="middle">Corno anteriore sinistro, ingrandito</text>' +
    '<path class="deco-evidenza" d="M150 140 C90 210 70 330 120 410 C170 480 330 470 420 420 C500 370 520 250 470 170 C440 120 210 90 150 140 Z"/>' +
    '<g data-part="col-mano" class="colore-1"><rect x="96" y="190" width="62" height="96" rx="12"/><rect x="96" y="296" width="62" height="96" rx="12" fill-opacity=".55"/></g>' +
    '<g data-part="col-avambraccio" class="colore-6"><rect x="168" y="180" width="62" height="96" rx="12"/><rect x="168" y="286" width="62" height="96" rx="12" fill-opacity=".55"/></g>' +
    '<g data-part="col-braccio" class="colore-3"><rect x="240" y="176" width="62" height="96" rx="12"/><rect x="240" y="282" width="62" height="96" rx="12" fill-opacity=".55"/></g>' +
    '<g data-part="col-spalla" class="colore-2"><rect x="312" y="180" width="62" height="96" rx="12"/><rect x="312" y="286" width="62" height="96" rx="12" fill-opacity=".55"/></g>' +
    '<g data-part="col-tronco" class="colore-4"><rect x="384" y="190" width="62" height="96" rx="12"/><rect x="384" y="296" width="62" height="96" rx="12" fill-opacity=".55"/></g>' +
    '<text class="deco-testo" x="-20" y="244">Flessori</text>' +
    '<text class="deco-testo" x="-20" y="350">Estensori</text>' +
    '<path class="deco-linea" d="M120 470 L430 470 M120 470 l12 -8 M120 470 l12 8 M430 470 l-12 -8 M430 470 l-12 8"/>' +
    '<text class="deco-testo piccolo" x="110" y="500">esterno (laterale)</text>' +
    '<text class="deco-testo piccolo" x="450" y="500" text-anchor="end">interno (mediale)</text>' +
    etichette(
      et(127, 172, 'Mano', { per: 'col-mano', ancora: 'middle' }) +
      et(199, 136, 'Avambr.', { per: 'col-avambraccio', ancora: 'middle' }) +
      et(271, 160, 'Braccio', { per: 'col-braccio', ancora: 'middle' }) +
      et(343, 136, 'Spalla', { per: 'col-spalla', ancora: 'middle' }) +
      et(415, 172, 'Tronco', { per: 'col-tronco', ancora: 'middle' })
    ) +
    '</g>' +
    '</g>'
  );
  function applicaMidollo(el, i) {
    var viste = ['anatomia', 'rexed', 'somatotopia'];
    viste.forEach(function (v, k) { el.querySelector('[data-vista="' + v + '"]').classList.toggle('vista-nascosta', k !== i); });
    if (i === 1) return '**Lamine di Rexed** (metà destra ingrandita): dalla **1** alla **9** da dietro in avanti, la **10** attorno al canale centrale. Tocca una lamina.';
    if (i === 2) return '**Somatotopia del corno anteriore**: dall\'**esterno** verso l\'**interno** mano → avambraccio → braccio → spalla → tronco; **flessori sopra**, **estensori sotto**.';
    return 'Sezione trasversale: **dietro** entra la radice sensitiva, **davanti** esce la radice motoria. Prova gli altri pulsanti.';
  }

  /* ---------- 6. Tipi di neuroni e conduzione ---------- */
  var NODI = [70, 170, 270, 370, 470, 570];
  function mielina() {
    var out = '';
    for (var i = 0; i < NODI.length - 1; i++) {
      var x = NODI[i] + 10, w = NODI[i + 1] - NODI[i] - 20;
      out += '<rect x="' + x + '" y="514" width="' + w + '" height="32" rx="14"/>';
    }
    return out;
  }
  var SALTI = 'M' + NODI[0] + ' 530' + NODI.slice(1).map(function (x, i) { return ' Q' + (NODI[i] + 50) + ' 470 ' + x + ' 530'; }).join('');
  var NEURONI = svg('0 0 620 600', 'Tipi di neuroni e conduzione dell\'impulso',
    '<text class="titolo-vista" x="20" y="28">Tipi di neuroni</text>' +
    /* pseudounipolare */
    '<g data-part="pseudounipolare" class="colore-1">' +
      '<path class="ns" fill="none" stroke-width="5" d="M14 96 L190 96 M100 96 L100 126"/>' +
      '<path fill="none" stroke-width="10" stroke-dasharray="20 7" d="M112 96 L188 96"/>' +
      '<circle cx="100" cy="146" r="22"/>' +
      '<rect class="hit" x="10" y="80" width="186" height="96"/>' +
    '</g>' +
    '<g data-part="recettore" class="colore-5"><path d="M6 80 L22 96 L6 112 Z"/><rect class="hit" x="0" y="74" width="30" height="44"/></g>' +
    /* motoneurone */
    '<g data-part="motoneurone" class="colore-2">' +
      '<path fill="none" stroke-width="5" d="M310 116 L276 80 M310 116 L344 78 M310 116 L262 122 M310 116 L360 124 M286 90 L270 68 M338 88 L356 66 M310 140 L310 236"/>' +
      '<path d="M310 92 L334 108 L332 136 L310 148 L288 136 L286 108 Z"/>' +
      '<rect class="hit" x="250" y="60" width="120" height="180"/>' +
    '</g>' +
    '<g data-part="placca-motrice" class="colore-4"><path d="M286 252 L310 236 L334 252 Z"/><circle cx="292" cy="254" r="5"/><circle cx="310" cy="256" r="5"/><circle cx="328" cy="254" r="5"/></g>' +
    '<rect data-part="fibra-muscolare" class="arterioso velato" x="230" y="262" width="160" height="30" rx="12"/>' +
    /* anassonico */
    '<g data-part="anassonico" class="colore-3">' +
      '<path fill="none" stroke-width="4" d="M510 120 L486 96 M510 120 L534 94 M510 120 L482 132 M510 120 L540 140 M510 120 L506 156 M494 104 L482 108 M528 102 L540 104"/>' +
      '<circle cx="510" cy="120" r="13"/>' +
      '<rect class="hit" x="470" y="84" width="80" height="80"/>' +
    '</g>' +
    /* conduzione */
    '<text class="titolo-vista" x="20" y="352">Senza mielina: conduzione continua</text>' +
    '<path data-part="assone-amielinico" class="tratto colore-3 w10" d="M40 400 L590 400"/>' +
    '<text class="titolo-vista" x="20" y="458">Con mielina: conduzione saltatoria</text>' +
    '<path data-part="assone-mielinico" class="tratto colore-1 w10" d="M40 530 L590 530"/>' +
    '<g data-part="guaina-mielinica" class="colore-2">' + mielina() + '</g>' +
    '<g data-part="cellula-schwann" class="colore-4"><rect x="280" y="514" width="80" height="32" rx="14"/><ellipse cx="320" cy="554" rx="16" ry="8"/></g>' +
    '<g data-part="nodi-ranvier" class="colore-5">' + NODI.map(function (x) { return '<circle cx="' + x + '" cy="530" r="7"/>'; }).join('') + '</g>' +
    '<path id="imp-continua" class="percorso" d="M40 400 L590 400"/>' +
    '<path id="imp-continua-breve" class="percorso" d="M40 400 L270 400"/>' +
    '<path id="imp-saltatoria" class="percorso" d="' + SALTI + '"/>' +
    etichette(
      et(100, 210, 'Pseudo-|unipolare', { per: 'pseudounipolare', ancora: 'middle' }) +
      et(30, 66, 'Recettore', { per: 'recettore' }) +
      et(258, 140, 'Motoneurone', { per: 'motoneurone', ancora: 'end' }) +
      et(410, 240, 'Placca|motrice', { per: 'placca-motrice' }) + guida('406,236 336,250') +
      et(310, 318, 'Fibra muscolare', { per: 'fibra-muscolare', ancora: 'middle' }) +
      et(510, 196, 'Anassonico', { per: 'anassonico', ancora: 'middle' }) +
      et(310, 436, 'Assone amielinico', { per: 'assone-amielinico', ancora: 'middle' }) +
      et(470, 590, 'Assone', { per: 'assone-mielinico' }) + guida('520,574 540,538') +
      et(120, 590, 'Guaina mielinica', { per: 'guaina-mielinica', ancora: 'middle' }) + guida('120,572 120,548') +
      et(320, 590, 'Cellula di Schwann', { per: 'cellula-schwann', ancora: 'middle' }) +
      et(470, 488, 'Nodi di Ranvier', { per: 'nodi-ranvier', ancora: 'middle' }) + guida('520,494 570,522')
    )
  );

  /* ---------- 7. Riflessi: patellare e retrazione ---------- */
  var RIFLESSI = svg('0 0 620 640', 'Riflesso patellare e riflesso di retrazione',
        '<ellipse class="deco" cx="310" cy="150" rx="92" ry="70"/>' +
    '<path class="deco-evidenza" d="M266 112 C274 124 290 132 296 150 C288 170 266 178 262 196 C274 206 300 182 310 176 C320 182 346 206 358 196 C354 178 332 170 324 150 C330 132 346 124 354 112 C344 106 322 128 310 136 C298 128 276 106 266 112 Z"/>' +
    '<text class="deco-testo piccolo" x="290" y="246" text-anchor="middle">midollo (un metamero)</text>' +
    '<g data-part="gangli-dorsali" class="colore-1"><ellipse cx="190" cy="104" rx="20" ry="14"/><ellipse cx="430" cy="104" rx="20" ry="14"/></g>' +
    /* gamba (sinistra) */
    '<path class="deco" d="M40 300 L150 300 L160 470 L150 600 L110 600 L100 470 L60 330 Z"/>' +
    '<path data-part="quadricipite" class="arterioso" d="M68 316 C90 306 136 306 146 318 L150 450 C132 462 108 462 102 450 Z"/>' +
    '<path data-part="legamento-patellare" class="tratto marcato w8" d="M126 462 L130 520"/>' +
    '<g data-part="fuso-neuromuscolare" class="colore-1"><ellipse cx="118" cy="380" rx="12" ry="30"/><path fill="none" stroke-width="3" d="M108 362 L128 370 L108 378 L128 386 L108 394"/></g>' +
    '<text class="deco-testo piccolo" x="20" y="630">martelletto → legamento patellare</text>' +
    '<path data-part="neurone-sensitivo-patellare" class="tratto colore-1 w6" d="M120 350 C130 260 150 150 190 104 C220 96 254 100 270 116 C280 136 276 160 272 176"/>' +
    '<path data-part="motoneurone-quadricipite" class="tratto colore-2 w6" d="M272 182 C250 210 200 220 170 250 C150 270 140 300 134 330"/>' +
    /* braccio (destra) */
    '<path class="deco" d="M440 300 L540 300 L550 470 L600 560 L560 590 L500 480 L470 470 Z"/>' +
    '<path data-part="bicipite" class="arterioso" d="M456 312 C470 302 500 304 508 314 L506 440 C494 452 474 452 466 440 Z"/>' +
    '<path data-part="tricipite" class="colore-3" d="M512 316 C520 306 534 306 538 318 L544 446 C536 456 522 456 516 446 Z"/>' +
    '<rect class="deco-evidenza" x="540" y="596" width="74" height="16" rx="4"/>' +
    '<text class="deco-testo piccolo" x="600" y="636" text-anchor="end">superficie bollente</text>' +
    '<circle data-part="nocicettore" class="colore-5" cx="578" cy="580" r="10"/>' +
    '<path data-part="neurone-sensitivo-retrazione" class="tratto colore-1 w6" d="M574 572 C540 470 480 220 430 104 C400 96 366 100 350 116 C340 132 342 142 344 150"/>' +
    '<g data-part="interneurone-eccitatorio" class="colore-3"><circle cx="334" cy="158" r="9"/><path fill="none" stroke-width="5" d="M334 166 L340 184"/></g>' +
    '<g data-part="interneurone-inibitorio" class="scuro"><circle cx="360" cy="164" r="9"/><path fill="none" stroke-width="5" d="M360 172 L356 186"/></g>' +
    '<path data-part="motoneurone-bicipite" class="tratto colore-2 w6" d="M340 186 C370 210 420 220 450 250 C470 270 478 296 482 314"/>' +
    '<path data-part="motoneurone-tricipite" class="tratto colore-2 w6 tratteggiato" d="M356 190 C390 226 470 240 500 270 C514 284 522 300 526 316"/>' +
    '<path data-part="via-ascendente" class="tratto colore-5 w6" d="M346 112 C340 80 330 50 318 30"/>' +
    '<path id="pat-1" class="percorso" d="M120 350 C130 260 150 150 190 104 C220 96 254 100 270 116 C280 136 276 160 272 176"/>' +
    '<path id="pat-2" class="percorso" d="M272 182 C250 210 200 220 170 250 C150 270 140 300 134 330"/>' +
    '<path id="ret-1" class="percorso" d="M574 572 C540 470 480 220 430 104 C400 96 366 100 350 116 C340 132 342 142 344 150"/>' +
    '<path id="ret-ecc" class="percorso" d="M344 150 L334 158 L340 184"/>' +
    '<path id="ret-inib" class="percorso" d="M344 150 L360 164 L356 186"/>' +
    '<path id="ret-2" class="percorso" d="M340 186 C370 210 420 220 450 250 C470 270 478 296 482 314"/>' +
    '<path id="ret-asc" class="percorso" d="M346 112 C340 80 330 50 318 30"/>' +
    etichette(
      et(20, 290, 'Quadricipite', { per: 'quadricipite' }) +
      et(150, 548, 'Legamento|patellare', { per: 'legamento-patellare' }) + guida('146,540 132,500') +
      et(20, 420, 'Fuso', { per: 'fuso-neuromuscolare' }) + guida('66,414 106,396') +
      et(150, 76, 'Ganglio dorsale', { per: 'gangli-dorsali', ancora: 'middle' }) +
      et(250, 290, '1° neurone|sensitivo', { per: 'neurone-sensitivo-patellare', ancora: 'middle' }) + guida('206,276 150,220') +
      et(214, 360, 'Moto-|neurone', { per: 'motoneurone-quadricipite' }) + guida('210,350 160,286') +
      et(452, 290, 'Bicipite', { per: 'bicipite', ancora: 'end' }) +
      et(600, 290, 'Tricipite', { per: 'tricipite', ancora: 'end' }) +
      et(456, 540, 'Nocicettore', { per: 'nocicettore', ancora: 'end' }) + guida('460,548 566,578') +
      et(560, 40, 'Interneurone|eccitatorio', { per: 'interneurone-eccitatorio', ancora: 'end' }) + guida('440,52 340,150') +
      et(600, 176, 'Interneurone|inibitorio', { per: 'interneurone-inibitorio', ancora: 'end' }) + guida('500,190 370,166') +
      et(378, 440, 'Neurone|sensitivo', { per: 'neurone-sensitivo-retrazione', ancora: 'end' }) + guida('382,432 520,420') +
      et(380, 330, 'Moto-|neurone', { per: 'motoneurone-bicipite', ancora: 'middle' }) + guida('390,312 440,236') +
      et(616, 246, 'Motoneurone inibito', { per: 'motoneurone-tricipite', ancora: 'end' }) + guida('540,252 506,274') +
      et(300, 30, '↑ Alla corteccia', { per: 'via-ascendente', ancora: 'end' }) + guida('304,24 322,24')
    )
  );

  /* ---------- 8. Corteccia: lobi, scissure, aree; homunculus ---------- */
  /* giro postcentrale approssimato come segmento da (352,72) a (290,286): le barre escono verso dietro */
  var HOMUNCULUS = [['h-gamba', 'Gamba e piede', 46], ['h-tronco', 'Tronco', 34], ['h-braccio', 'Braccio', 52], ['h-mano', 'Mano', 150],
    ['h-viso', 'Viso', 108], ['h-labbra', 'Labbra', 124], ['h-lingua', 'Lingua e gola', 92]];
  function barreHomunculus() {
    var A = [356, 66], B = [286, 300], n = HOMUNCULUS.length, out = '', et2 = '';
    var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), ux = dy / L * -1, uy = dx / L;
    // normale verso dietro (destra, x crescente)
    if (ux < 0) { ux = -ux; uy = -uy; }
    for (var i = 0; i < n; i++) {
      var s = (i + 0.5) / n, bx = A[0] + dx * s, by = A[1] + dy * s, h = HOMUNCULUS[i][2];
      var ex = bx + ux * h, ey = by + uy * h;
      out += '<path data-part="' + HOMUNCULUS[i][0] + '" class="tratto colore-5 w18" d="M' + f1(bx) + ' ' + f1(by) + ' L' + f1(ex) + ' ' + f1(ey) + '"/>';
      et2 += et(f1(ex + 12), f1(ey + 7), HOMUNCULUS[i][1], { per: HOMUNCULUS[i][0] });
    }
    return out + etichette(et2);
  }
  var CORTECCIA = svg('0 0 640 520', 'Corteccia: vista laterale dell\'emisfero sinistro',
    '<text class="deco-testo piccolo" x="20" y="24">← davanti</text>' +
    '<text class="deco-testo piccolo" x="620" y="24" text-anchor="end">dietro →</text>' +
    '<g data-vista="lobi">' +
    '<path data-part="lobo-frontale" class="colore-1" d="M352 70 C260 56 140 80 92 160 C62 212 70 270 110 300 L200 300 C240 290 280 282 300 278 Z"/>' +
    '<path data-part="lobo-parietale" class="colore-3" d="M352 70 C430 80 486 110 512 160 L470 250 C420 256 360 266 300 278 Z"/>' +
    '<path data-part="lobo-occipitale" class="colore-4" d="M512 160 C548 210 560 268 544 318 C532 350 504 358 480 350 L470 250 Z"/>' +
    '<path data-part="lobo-temporale" class="colore-2" d="M110 300 C130 330 170 380 240 400 C320 420 420 394 480 350 L470 250 C420 256 360 266 300 278 C280 282 240 290 200 300 Z"/>' +
    '<ellipse data-part="cervelletto" class="colore-5" cx="470" cy="420" rx="70" ry="40"/>' +
    '<path class="deco" d="M330 404 C350 430 356 470 352 510 L326 510 C326 470 320 430 300 410 Z"/>' +
    '</g>' +
    '<g data-vista="aree">' +
    '<path data-part="area-associativa-motoria" class="colore-1 velato tratteggiato" d="M100 168 C120 120 170 92 220 86 L230 230 C190 244 140 260 110 270 C88 240 88 200 100 168 Z"/>' +
    '<path data-part="area-premotoria" class="colore-6" d="M262 72 L304 70 L272 284 L232 290 Z"/>' +
    '<path data-part="area-motoria-primaria" class="colore-2" d="M306 70 L344 70 L294 280 L274 284 Z"/>' +
    '<path data-part="area-sensitiva-primaria" class="colore-5" d="M360 72 L396 78 L334 274 L302 280 Z"/>' +
    '<path data-part="area-sensitiva-secondaria" class="colore-4 velato" d="M330 268 L376 262 L372 300 L334 304 Z"/>' +
    '<path data-part="area-associativa-sensitiva" class="colore-3 velato tratteggiato" d="M404 84 C450 96 490 126 506 168 L470 246 L382 256 Z"/>' +
    '<ellipse data-part="area-broca" class="colore-4" cx="186" cy="268" rx="40" ry="24"/>' +
    '<ellipse data-part="area-wernicke" class="colore-6" cx="404" cy="300" rx="44" ry="24"/>' +
    '</g>' +
    '<path data-part="scissura-centrale" class="tratto marcato w6" d="M352 70 C340 130 316 200 300 278"/>' +
    '<path data-part="scissura-laterale" class="tratto marcato w6" d="M110 300 C180 296 260 284 300 278 C360 266 420 256 470 250"/>' +
    '<g data-vista="homunculus" class="vista-nascosta">' + barreHomunculus() + '</g>' +
    '<g data-vista="etichette-lobi">' + etichette(
      et(150, 140, 'Frontale', { per: 'lobo-frontale', ancora: 'middle' }) +
      et(440, 150, 'Parietale', { per: 'lobo-parietale', ancora: 'middle' }) +
      et(526, 290, 'Occip.', { per: 'lobo-occipitale', ancora: 'middle' }) +
      et(230, 370, 'Temporale', { per: 'lobo-temporale', ancora: 'middle' }) +
      et(500, 426, 'Cervelletto', { per: 'cervelletto', ancora: 'middle' }) +
      et(20, 340, 'Area di Broca', { per: 'area-broca' }) + guida('104,326 170,284') +
      et(620, 340, 'Area di|Wernicke', { per: 'area-wernicke', ancora: 'end' }) + guida('546,332 446,304') +
      et(20, 90, 'Associativa|motoria', { per: 'area-associativa-motoria' }) +
      et(200, 58, 'Premotoria', { per: 'area-premotoria', ancora: 'end' }) + guida('204,52 270,90') +
      et(290, 26, 'Motoria primaria', { per: 'area-motoria-primaria', ancora: 'middle' }) + guida('300,32 320,78') +
      et(420, 48, 'Sensitiva primaria', { per: 'area-sensitiva-primaria' }) + guida('418,52 382,90') +
      et(620, 120, 'Associativa|sensitiva', { per: 'area-associativa-sensitiva', ancora: 'end' }) +
      et(318, 470, 'Sensitiva|secondaria', { per: 'area-sensitiva-secondaria' }) + guida('350,452 352,300') +
      et(120, 470, 'Scissura laterale|(di Silvio)', { per: 'scissura-laterale' }) + guida('130,452 160,300') +
      et(636, 226, 'Scissura|centrale', { per: 'scissura-centrale', ancora: 'end' }) + guida('552,220 336,140')
    ) + '</g>'
  );
  function applicaCorteccia(el, i) {
    el.querySelector('[data-vista="homunculus"]').classList.toggle('vista-nascosta', i !== 1);
    el.querySelector('[data-vista="aree"]').classList.toggle('vista-nascosta', i === 1);
    el.querySelector('[data-vista="etichette-lobi"]').classList.toggle('vista-nascosta', i === 1);
    el.querySelector('[data-vista="lobi"]').style.opacity = i === 1 ? '.35' : '';
    if (i === 1) return '**Homunculus sensitivo**: ogni barra parte dal **giro postcentrale** ed è lunga quanto lo spazio di corteccia dedicato a quella parte. **Mano, viso, labbra e lingua** sono enormi: lì la densità dei recettori è altissima.';
    return 'Lobi, scissure e aree. Davanti alla **scissura centrale** il versante **motorio** (frontale), dietro il versante **sensitivo** (parietale).';
  }

  /* ---------- 9. Vie ascendenti e discendenti ---------- */
  var VIE = svg('0 0 640 720', 'Vie ascendenti e discendenti',
    '<path class="deco-tratteggio" d="M320 40 L320 690"/>' +
    '<text class="deco-testo piccolo" x="330" y="36">linea mediana</text>' +
    '<text class="deco-testo piccolo" x="20" y="36">Lato SINISTRO</text>' +
    '<text class="deco-testo piccolo" x="620" y="36" text-anchor="end">Lato DESTRO</text>' +
    /* livelli */
    '<path data-part="corteccia-sensitiva-motoria" class="tono-2" d="M70 70 C120 50 250 52 300 80 L300 130 C240 112 120 112 70 130 Z M340 80 C390 52 520 50 570 70 L570 130 C520 112 400 112 340 130 Z"/>' +
    '<g data-part="talamo" class="tono-3"><ellipse cx="262" cy="214" rx="38" ry="22"/><ellipse cx="378" cy="214" rx="38" ry="22"/></g>' +
    '<path data-part="bulbo" class="tono-2" d="M262 330 L378 330 L370 430 L270 430 Z"/>' +
    '<path data-part="midollo-sezione" class="tono-2" d="M320 540 C380 540 420 572 420 610 C420 648 380 676 320 676 C260 676 220 648 220 610 C220 572 260 540 320 540 Z"/>' +
    '<g data-part="gangli-dorsali" class="colore-1"><ellipse cx="490" cy="572" rx="22" ry="14"/></g>' +
    '<text class="deco-testo" x="20" y="104">Corteccia</text>' +
    '<text class="deco-testo" x="20" y="220">Talamo</text>' +
    '<text class="deco-testo" x="20" y="386">Bulbo</text>' +
    '<text class="deco-testo" x="20" y="616">Midollo</text>' +
    /* colonne dorsali (blu) */
    '<path data-part="via-colonne-dorsali" class="tratto colore-1 w6" d="M600 560 L512 570 M468 572 C400 576 350 572 340 560 L340 380 M340 380 C320 372 300 360 290 346 L280 236 M262 200 C240 150 220 120 210 96"/>' +
    /* spinotalamica (arancio) */
    '<path data-part="via-spinotalamica" class="tratto colore-2 w6" d="M600 600 L512 582 M470 580 C420 590 370 600 350 604 M350 604 C330 612 310 616 298 610 L298 446 L298 236 M262 228 C232 180 196 130 180 100"/>' +
    /* corticospinale (rosa) */
    '<path data-part="via-corticospinale" class="tratto colore-5 w6" d="M130 94 C180 140 236 200 246 260 L246 410 C280 430 330 436 362 450 L362 636 M362 636 C430 650 520 664 600 680"/>' +
    '<g data-part="decussazione-piramidi" class="colore-5"><circle cx="304" cy="430" r="10"/></g>' +
    '<path id="cd-1" class="percorso" d="M600 560 L512 570 C490 572 480 572 468 572 C400 576 350 572 340 560 L340 380"/>' +
    '<path id="cd-2" class="percorso" d="M340 380 C320 372 300 360 290 346 L280 236"/>' +
    '<path id="cd-3" class="percorso" d="M262 200 C240 150 220 120 210 96"/>' +
    '<path id="st-1" class="percorso" d="M600 600 L512 582 C490 580 480 580 470 580 C420 590 370 600 350 604"/>' +
    '<path id="st-2" class="percorso" d="M350 604 C330 612 310 616 298 610 L298 446 L298 236"/>' +
    '<path id="st-3" class="percorso" d="M262 228 C232 180 196 130 180 100"/>' +
    '<path id="cs-1" class="percorso" d="M130 94 C180 140 236 200 246 260 L246 410 C280 430 330 436 362 450 L362 636"/>' +
    '<path id="cs-2" class="percorso" d="M362 636 C430 650 520 664 600 680"/>' +
    etichette(
      et(600, 104, 'Giri pre- e|postcentrale', { per: 'corteccia-sensitiva-motoria', ancora: 'end' }) +
      et(456, 220, 'Talamo', { per: 'talamo' }) +
      et(470, 380, 'Bulbo', { per: 'bulbo' }) + guida('466,376 378,380') +
      et(110, 470, 'Decussazione|delle piramidi', { per: 'decussazione-piramidi' }) + guida('230,470 294,434') +
      et(240, 704, 'Midollo spinale', { per: 'midollo-sezione', ancora: 'middle' }) +
      et(600, 530, 'Ganglio dorsale', { per: 'gangli-dorsali', ancora: 'end' }) +
      et(420, 300, 'Colonne dorsali|lemnisco mediale', { per: 'via-colonne-dorsali' }) + guida('416,300 340,450') +
      et(44, 300, 'Spinotalamica', { per: 'via-spinotalamica' }) + guida('190,294 296,330') +
      et(30, 520, 'Corticospinale', { per: 'via-corticospinale' }) + guida('110,500 246,380')
    )
  );

  /* ---------- 10. Meningi ---------- */
  var MENINGI = svg('0 0 640 560', 'Meningi a strati, dal cranio al tessuto nervoso',
    '<rect data-part="cranio" class="tono-3" x="20" y="40" width="400" height="80"/>' +
    '<g class="deco-scuro">' + [[60, 70], [120, 92], [190, 64], [260, 96], [330, 70], [390, 94]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9"/>'; }).join('') + '</g>' +
    '<rect data-part="spazio-epidurale" class="fondo tratteggiato" x="20" y="120" width="400" height="14"/>' +
    '<rect data-part="dura-madre" class="colore-2" x="20" y="134" width="400" height="56"/>' +
    '<path data-part="seno-venoso" class="venoso" d="M330 136 L410 136 L370 180 Z"/>' +
    '<rect data-part="spazio-subdurale" class="fondo" x="20" y="190" width="400" height="10"/>' +
    '<rect data-part="aracnoide" class="colore-3" x="20" y="200" width="400" height="16"/>' +
    '<path data-part="villo-aracnoideo" class="colore-3" d="M356 202 C356 176 384 176 384 202 Z"/>' +
    '<path data-part="spazio-subaracnoideo" class="colore-6 velato" d="M20 216 L420 216 L420 300 C380 300 360 300 330 300 C300 300 290 380 250 380 C210 380 200 300 170 300 L20 300 Z"/>' +
    '<g class="deco-linea">' + [60, 110, 160, 300, 350, 400].map(function (x) { return '<path d="M' + x + ' 216 L' + (x + 6) + ' 298"/>'; }).join('') + '</g>' +
    '<path data-part="pia-madre" class="tratto colore-5 w6" d="M20 302 L170 302 C200 302 210 382 250 382 C290 382 300 302 330 302 L420 302"/>' +
    '<path data-part="tessuto-nervoso" class="tono-2" d="M20 306 L170 306 C196 306 208 386 250 386 C292 386 304 306 330 306 L420 306 L420 520 L20 520 Z"/>' +
    '<text class="deco-testo piccolo" x="250" y="470" text-anchor="middle">corteccia: un solco tra due giri</text>' +
    etichette(
      et(440, 86, 'Cranio (osso)', { per: 'cranio' }) +
      et(440, 130, 'Spazio epidurale', { per: 'spazio-epidurale' }) +
      et(440, 166, 'Dura madre', { per: 'dura-madre' }) +
      et(440, 210, 'Spazio subdurale', { per: 'spazio-subdurale' }) + guida('436,204 420,196') +
      et(440, 246, 'Aracnoide', { per: 'aracnoide' }) + guida('436,240 420,210') +
      et(440, 282, 'Spazio|subaracnoideo', { per: 'spazio-subaracnoideo' }) +
      et(440, 346, 'Pia madre', { per: 'pia-madre' }) + guida('436,340 400,304') +
      et(440, 420, 'Tessuto|nervoso', { per: 'tessuto-nervoso' }) +
      et(240, 30, 'Seno venoso', { per: 'seno-venoso' }) + guida('326,28 360,146') +
      et(20, 552, 'Villo aracnoideo: il liquor torna nel sangue', { per: 'villo-aracnoideo' }) + guida('300,534 370,196')
    )
  );

  /* ---------- 11. Simpatico e parasimpatico ---------- */
  var ORGANI = [
    ['pupilla', 'Pupilla', 'Dilata (midriasi)', 'Restringe (miosi)', 90],
    ['cuore', 'Cuore', '↑ frequenza', '↓ frequenza', 190],
    ['polmoni', 'Polmoni', 'Bronchi larghi', 'Bronchi stretti', 290],
    ['digerente', 'Digerente', 'Rallenta', 'Stimola', 390],
    ['vescica', 'Vescica', 'Trattiene', 'Svuota', 490]
  ];
  var ICONE = {
    pupilla: '<ellipse cx="320" cy="90" rx="40" ry="22"/><circle class="pupilla-foro deco-scuro" cx="320" cy="90" r="9"/>',
    cuore: '<path d="M320 222 C290 202 284 172 304 166 C314 164 320 172 320 178 C320 172 326 164 336 166 C356 172 350 202 320 222 Z"/>',
    polmoni: '<path d="M314 266 C290 270 282 300 286 318 C300 318 314 312 314 300 Z M326 266 C350 270 358 300 354 318 C340 318 326 312 326 300 Z"/>',
    digerente: '<path d="M296 372 C340 362 352 380 334 390 C310 400 300 410 330 414 C354 416 350 404 344 400"/>',
    vescica: '<path d="M300 474 C300 458 340 458 340 474 C344 500 330 510 320 510 C310 510 296 500 300 474 Z"/>'
  };
  var SNA = svg('0 0 640 580', 'Sistema simpatico e parasimpatico',
    '<text class="titolo-vista" x="110" y="30" text-anchor="middle">Simpatico</text>' +
    '<text class="titolo-vista" x="530" y="30" text-anchor="middle">Parasimpatico</text>' +
    '<g data-part="simpatico" class="colore-2"><rect x="30" y="150" width="34" height="250" rx="12"/>' +
      [170, 210, 250, 290, 330, 370].map(function (y) { return '<circle cx="96" cy="' + y + '" r="9"/>'; }).join('') +
      '<path fill="none" stroke-width="3" d="M96 160 L96 380"/></g>' +
    '<text class="deco-testo piccolo" x="20" y="140">midollo T1–L2</text>' +
    '<g data-part="parasimpatico" class="colore-3"><path d="M500 42 L560 42 L552 96 L508 96 Z"/><rect x="514" y="470" width="34" height="60" rx="12"/></g>' +
    '<text class="deco-testo piccolo" x="620" y="124" text-anchor="end">tronco: III, VII, IX, X</text>' +
    '<text class="deco-testo piccolo" x="620" y="560" text-anchor="end">midollo S2–S4</text>' +
    ORGANI.map(function (o) {
      return '<g data-part="' + o[0] + '" class="' + (o[0] === 'cuore' ? 'arterioso' : 'tono-2') + '">' + ICONE[o[0]] + '<rect class="hit" x="276" y="' + (o[4] - 44) + '" width="88" height="88"/></g>';
    }).join('') +
    '<g class="effetti-sim">' + ORGANI.map(function (o) { return '<text class="deco-testo" x="262" y="' + (o[4] + 28) + '" text-anchor="end">' + o[2] + '</text>'; }).join('') + '</g>' +
    '<g class="effetti-para">' + ORGANI.map(function (o) { return '<text class="deco-testo" x="378" y="' + (o[4] + 28) + '">' + o[3] + '</text>'; }).join('') + '</g>' +
    etichette(
      ORGANI.map(function (o) { return et(320, o[4] - 30, o[1], { per: o[0], ancora: 'middle' }); }).join('') +
      et(30, 430, 'Catena|simpatica', { per: 'simpatico' }) +
      et(462, 432, 'Origine|parasimpatica', { per: 'parasimpatico' })
    )
  );
  function applicaSna(el, i) {
    el.querySelector('.effetti-sim').style.display = i === 2 ? 'none' : '';
    el.querySelector('.effetti-para').style.display = i === 1 ? 'none' : '';
    var foro = el.querySelector('.pupilla-foro');
    foro.setAttribute('r', i === 1 ? '16' : i === 2 ? '5' : '9');
    if (i === 1) return '**Simpatico** («lotta o fuga»): pupilla dilatata, cuore più veloce, bronchi aperti; digestione e svuotamento della vescica in pausa.';
    if (i === 2) return '**Parasimpatico** («riposo e digestione»): pupilla stretta, cuore più lento, bronchi più stretti; digerente attivo, vescica che si svuota.';
    return 'A sinistra gli effetti del **simpatico**, a destra quelli del **parasimpatico**: quasi sempre **opposti** sullo stesso organo.';
  }

  var SCHEMI = [
    {
      id: 'neurulazione',
      titolo: 'La neurulazione',
      descrizione: 'Sezione trasversale dell\'embrione. Premi **Play** oppure muovi lo slider: piastra → doccia → tubo neurale.',
      svg: NEURULAZIONE,
      parti: {
        'ectoderma': { nome: 'Ectoderma', descrizione: 'Foglietto embrionale **esterno**: da qui nasce tutto il sistema nervoso. Alla fine si richiude **sopra** il tubo neurale.' },
        'piastra-neurale': { nome: 'Piastra, doccia e tubo neurale', descrizione: 'L\'ectoderma forma una **piastra pluristratificata**, che si **invagina** (doccia) e si chiude nel **tubo neurale**, con una **cavità interna**.' },
        'pieghe-neurali': { nome: 'Pieghe neurali', descrizione: 'I **bordi** della doccia: si sollevano, si avvicinano e si **fondono**. ➕ Nei manuali sono loro a fondersi (il testo parla di «creste»).' },
        'creste-neurali': { nome: 'Cellule delle creste neurali', descrizione: '➕ Cellule ai bordi della doccia che si **staccano** durante la chiusura e formano **gangli** e altre parti del **SNP**.' }
      },
      animazioni: [
        { id: 'neurulazione-passi', titolo: 'Dalla piastra al tubo', attenua: false, passi: [
          { evidenzia: ['ectoderma'], slider: 0, didascalia: 'Terza settimana, **subito dopo l\'avvio del cuore**. Il sistema nervoso nasce dall\'**ectoderma**, il foglietto esterno.' },
          { evidenzia: ['piastra-neurale'], slider: 0, didascalia: 'L\'ectoderma forma la **piastra neurale**, **pluristratificata**.' },
          { evidenzia: ['piastra-neurale'], slider: 45, durataSlider: 1800, didascalia: 'La piastra si **invagina**: è la **doccia neurale**.' },
          { evidenzia: ['pieghe-neurali'], slider: 82, durataSlider: 1800, didascalia: 'I bordi, le **pieghe neurali**, si sollevano e si avvicinano.' },
          { evidenzia: ['creste-neurali'], slider: 100, durataSlider: 1800, didascalia: 'Le pieghe si **fondono**: ecco il **tubo neurale**, con la sua cavità. Le **creste neurali** si staccano (➕ formeranno gangli e SNP).' }
        ] }
      ],
      slider: { etichetta: 'Neurulazione', min: 0, max: 100, passo: 1, valore: 0, unita: '%', estremi: ['Piastra', 'Tubo neurale'], applica: applicaNeurulazione }
    },
    {
      id: 'vescicole',
      titolo: 'Da 3 a 5 vescicole',
      descrizione: '➕ I colori seguono ogni vescicola fino alla struttura adulta. Premi **Play**.',
      svg: VESCICOLE,
      parti: {
        'prosencefalo': { nome: 'Prosencefalo', descrizione: '➕ Prima vescicola. Si divide in **telencefalo** e **diencefalo**.' },
        'mesencefalo': { nome: 'Mesencefalo', descrizione: '➕ Seconda vescicola: **non si divide** e diventa il **mesencefalo** dell\'adulto, la parte alta del tronco. La sua cavità è l\'**acquedotto**.' },
        'rombencefalo': { nome: 'Rombencefalo', descrizione: '➕ Terza vescicola. Si divide in **metencefalo** e **mielencefalo**.' },
        'midollo-spinale': { nome: 'Midollo spinale', descrizione: 'Si forma dalla parte **caudale** del tubo neurale. Cresce meno della colonna: da qui la **cauda equina**.' },
        'telencefalo': { nome: 'Telencefalo', descrizione: '➕ Diventa gli **emisferi cerebrali** (corteccia e gangli della base). Cavità: **ventricoli laterali**.' },
        'diencefalo': { nome: 'Diencefalo', descrizione: '➕ Diventa **talamo, ipotalamo, epitalamo**… Cavità: **III ventricolo**.' },
        'metencefalo': { nome: 'Metencefalo', descrizione: '➕ Diventa **ponte** e **cervelletto**. Cavità: **IV ventricolo**.' },
        'mielencefalo': { nome: 'Mielencefalo', descrizione: '➕ Diventa il **bulbo** (midollo allungato).' },
        'emisferi': { nome: 'Emisferi cerebrali', descrizione: '➕ Derivano dal **telencefalo**.' },
        'talamo': { nome: 'Talamo e ipotalamo (diencefalo)', descrizione: '➕ Derivano dal **diencefalo**, attorno al III ventricolo.' },
        'ponte-cervelletto': { nome: 'Ponte e cervelletto', descrizione: '➕ Derivano dal **metencefalo**.' },
        'bulbo': { nome: 'Bulbo', descrizione: '➕ Deriva dal **mielencefalo**. (Il testo dice: dalla stessa vescicola del midollo; vedi il box ⚠️.)' }
      },
      animazioni: [
        { id: 'vescicole-passi', titolo: 'Da 3 a 5 vescicole', passi: [
          { evidenzia: [], stati: { acceso: ['prosencefalo', 'mesencefalo', 'rombencefalo'] }, didascalia: 'Nella parte **craniale** il tubo neurale forma prima **tre vescicole**.' },
          { evidenzia: [], stati: { acceso: ['midollo-spinale'] }, didascalia: 'La parte **caudale** forma il **midollo spinale**.' },
          { evidenzia: [], stati: { acceso: ['prosencefalo', 'telencefalo', 'diencefalo'] }, didascalia: '➕ Il **prosencefalo** si divide in **telencefalo** e **diencefalo**.' },
          { evidenzia: [], stati: { acceso: ['mesencefalo'] }, didascalia: '➕ Il **mesencefalo** resta uno solo, anche nell\'adulto.' },
          { evidenzia: [], stati: { acceso: ['rombencefalo', 'metencefalo', 'mielencefalo'] }, didascalia: '➕ Il **rombencefalo** si divide in **metencefalo** e **mielencefalo**: ora le vescicole sono **cinque**.' },
          { evidenzia: [], stati: { acceso: ['telencefalo', 'emisferi'] }, didascalia: '➕ Telencefalo → **emisferi cerebrali**.' },
          { evidenzia: [], stati: { acceso: ['diencefalo', 'talamo'] }, didascalia: '➕ Diencefalo → **talamo, ipotalamo** e le altre parti del diencefalo.' },
          { evidenzia: [], stati: { acceso: ['metencefalo', 'ponte-cervelletto'] }, didascalia: '➕ Metencefalo → **ponte** e **cervelletto**.' },
          { evidenzia: [], stati: { acceso: ['mielencefalo', 'bulbo', 'midollo-spinale'] }, didascalia: '➕ Mielencefalo → **bulbo**, che continua nel **midollo spinale**.' }
        ] }
      ]
    },
    {
      id: 'encefalo',
      titolo: 'L\'encefalo in sezione sagittale mediana',
      descrizione: 'Taglio lungo la linea mediana, faccia a sinistra. Tocca le strutture; prova anche **Nascondi etichette**.',
      svg: SAGITTALE,
      parti: {
        'corteccia': { nome: 'Corteccia cerebrale (telencefalo)', descrizione: 'Riveste l\'encefalo all\'esterno; in profondità racchiude i **nuclei**.' },
        'ventricolo-laterale': { nome: 'Ventricolo laterale', descrizione: 'Uno per emisfero (qui in proiezione). Comunica con il **III ventricolo** attraverso piccoli forami (➕ di **Monro**).' },
        'diencefalo': { nome: 'Diencefalo', descrizione: 'Al centro dell\'encefalo, **attorno al III ventricolo** e sopra il mesencefalo: **talamo, ipotalamo, epitalamo, subtalamo, metatalamo**.' },
        'terzo-ventricolo': { nome: 'III ventricolo', descrizione: 'Ventricolo **centrale**, nel diencefalo.' },
        'mesencefalo': { nome: 'Mesencefalo', descrizione: 'La parte **più alta** del tronco encefalico. Qui arrivano i **peduncoli cerebellari superiori**.' },
        'acquedotto': { nome: 'Acquedotto (di Silvio)', descrizione: 'Il **sottile canale** che porta il liquor dal III al **IV ventricolo**.' },
        'ponte': { nome: 'Ponte', descrizione: 'Parte media del tronco. Qui arrivano i **peduncoli cerebellari medi**.' },
        'bulbo': { nome: 'Bulbo (midollo allungato)', descrizione: 'Parte **più bassa** del tronco; continua nel midollo dal **forame magno**. Qui arrivano i **peduncoli inferiori**.' },
        'midollo-spinale': { nome: 'Midollo spinale', descrizione: 'Continua il bulbo sotto il **forame magno** dell\'occipitale (limite fissato per convenzione).' },
        'cervelletto': { nome: 'Cervelletto', descrizione: '**Dietro il tronco**, collegato **solo al tronco** con tre paia di peduncoli. **Equilibrio** e **coordinazione**.' },
        'quarto-ventricolo': { nome: 'IV ventricolo', descrizione: 'Tra **tronco encefalico e cervelletto**. Continua nel canale centrale e si apre verso le meningi.' },
        'peduncoli-superiori': { nome: 'Peduncoli cerebellari superiori', descrizione: 'Collegano il cervelletto al **mesencefalo**.' },
        'peduncoli-medi': { nome: 'Peduncoli cerebellari medi', descrizione: 'Collegano il cervelletto al **ponte**.' },
        'peduncoli-inferiori': { nome: 'Peduncoli cerebellari inferiori', descrizione: 'Collegano il cervelletto al **bulbo**.' }
      },
      animazioni: [
        { id: 'tronco', titolo: 'Dal basso verso l\'alto', passi: [
          { evidenzia: ['midollo-spinale'], didascalia: 'Il **midollo spinale** continua nel tronco a livello del **forame magno**.' },
          { evidenzia: ['bulbo'], didascalia: 'Primo pezzo del tronco: il **bulbo** (midollo allungato).' },
          { evidenzia: ['ponte'], didascalia: 'Poi il **ponte**.' },
          { evidenzia: ['mesencefalo'], didascalia: 'In alto il **mesencefalo**.' },
          { evidenzia: ['diencefalo', 'terzo-ventricolo'], didascalia: 'Sopra il mesencefalo, attorno al **III ventricolo**, il **diencefalo**.' },
          { evidenzia: ['cervelletto', 'peduncoli-superiori', 'peduncoli-medi', 'peduncoli-inferiori'], didascalia: 'Dietro, il **cervelletto**, legato al tronco da **tre paia di peduncoli**: superiori → mesencefalo, medi → ponte, inferiori → bulbo.' },
          { evidenzia: ['corteccia'], didascalia: 'Tutto attorno la **corteccia** (telencefalo).' }
        ] }
      ]
    },
    {
      id: 'liquor',
      titolo: 'La circolazione del liquor',
      descrizione: '➕ Schema semplificato, faccia a sinistra. Premi **Play** e segui la goccia di liquor.',
      svg: LIQUOR,
      parti: {
        'plessi-corioidei': { nome: 'Plessi corioidei', descrizione: '➕ Ciuffi di capillari rivestiti da ependima: **producono il liquor** (circa 500 ml al giorno). Il testo dice «cellule ependimali»: vedi il box ⚠️.' },
        'ventricoli-laterali': { nome: 'Ventricoli laterali', descrizione: 'Due, dentro gli emisferi.' },
        'forame-monro': { nome: 'Forame interventricolare (di Monro)', descrizione: 'Il testo parla di «piccoli forami» tra ventricoli laterali e III ventricolo. ➕ Si chiamano **forami di Monro**.' },
        'terzo-ventricolo': { nome: 'III ventricolo', descrizione: 'Ventricolo centrale, nel **diencefalo**.' },
        'acquedotto': { nome: 'Acquedotto di Silvio', descrizione: 'Il «sottile canale» del testo, tra III e IV ventricolo. ➕ Sta nel **mesencefalo**.' },
        'quarto-ventricolo': { nome: 'IV ventricolo', descrizione: 'Tra **tronco encefalico e cervelletto**.' },
        'canale-centrale': { nome: 'Canale centrale del midollo', descrizione: 'Continua il IV ventricolo verso il basso.' },
        'aperture': { nome: 'Aperture di Magendie e di Luschka', descrizione: '➕ Una **mediana** (Magendie) e due **laterali** (Luschka): il liquor esce dal IV ventricolo verso le meningi.' },
        'spazio-subaracnoideo': { nome: 'Spazio subaracnoideo', descrizione: '➕ Tra aracnoide e pia madre: il liquor avvolge encefalo e midollo e li **protegge**.' },
        'villi-aracnoidei': { nome: 'Villi (granulazioni) aracnoidei', descrizione: '➕ Sporgono nel seno venoso: qui il liquor viene **riassorbito** nel sangue.' },
        'seno-venoso': { nome: 'Seno venoso della dura madre', descrizione: '➕ Canale di sangue venoso nella dura: riceve il liquor riassorbito.' }
      },
      animazioni: [
        { id: 'giro-liquor', titolo: 'Il viaggio del liquor', passi: [
          { evidenzia: ['plessi-corioidei'], didascalia: '➕ Il liquor nasce nei **plessi corioidei**, dentro i ventricoli (il testo dice «cellule ependimali»).' },
          { evidenzia: ['ventricoli-laterali', 'forame-monro'], percorso: 'lq-1', colore: 'liquor', durata: 1800, didascalia: 'Dai **ventricoli laterali** passa per i piccoli forami (➕ di **Monro**)…' },
          { evidenzia: ['terzo-ventricolo'], percorso: 'lq-2', colore: 'liquor', didascalia: '…nel **III ventricolo**, nel diencefalo.' },
          { evidenzia: ['acquedotto'], percorso: 'lq-3', colore: 'liquor', didascalia: 'Un **sottile canale** (➕ **acquedotto di Silvio**) lo porta…' },
          { evidenzia: ['quarto-ventricolo'], percorso: 'lq-4', colore: 'liquor', didascalia: '…al **IV ventricolo**, tra tronco e cervelletto.' },
          { evidenzia: ['canale-centrale'], percorso: 'lq-5', colore: 'liquor', durata: 1800, didascalia: 'In parte scende nel **canale centrale** del midollo.' },
          { evidenzia: ['aperture', 'spazio-subaracnoideo'], percorso: 'lq-6', colore: 'liquor', durata: 3000, didascalia: 'Il IV ventricolo **si apre verso le meningi** (➕ aperture di **Magendie** e **Luschka**): il liquor avvolge tutto nello **spazio subaracnoideo**.' },
          { evidenzia: ['villi-aracnoidei', 'seno-venoso'], percorso: 'lq-7', colore: 'liquor', didascalia: '➕ Nei **villi aracnoidei** viene riassorbito nel **seno venoso**: torna nel sangue. Circolazione continua dall\'interno verso l\'esterno.' }
        ] }
      ]
    },
    {
      id: 'midollo',
      titolo: 'Il midollo spinale in sezione',
      descrizione: 'Sezione trasversale, dietro in alto. Usa i pulsanti per vedere le **lamine di Rexed** e la **somatotopia** del corno anteriore.',
      svg: MIDOLLO,
      parti: {
        'corno-posteriore': { nome: 'Corno posteriore (dorsale)', descrizione: 'Zona **sensitiva** della sostanza grigia: qui arrivano gli assoni del primo neurone sensitivo.' },
        'corno-anteriore': { nome: 'Corno anteriore (ventrale)', descrizione: 'Zona **motoria**: contiene i **motoneuroni**, disposti in modo **somatotopico**.' },
        'zona-intermedia': { nome: 'Zona intermedia', descrizione: 'Le **due aree intermedie** della sostanza grigia: **sensitiva viscerale** e **viscero-motrice**.' },
        'canale-centrale': { nome: 'Canale centrale', descrizione: 'Al centro del midollo: continua il **IV ventricolo**.' },
        'funicolo-posteriore': { nome: 'Funicolo posteriore', descrizione: 'Sostanza bianca tra il solco posteriore e la radice posteriore. ➕ Qui salgono le **colonne dorsali** (tatto epicritico, propriocezione).' },
        'funicolo-laterale': { nome: 'Funicolo laterale', descrizione: 'Sostanza bianca tra le due radici. ➕ Qui scende il fascio **corticospinale** laterale.' },
        'funicolo-anteriore': { nome: 'Funicolo anteriore', descrizione: 'Sostanza bianca tra la radice anteriore e la fessura mediana anteriore.' },
        'solco-mediano-posteriore': { nome: 'Solco mediano posteriore', descrizione: 'Solco sulla linea mediana, **dietro**.' },
        'fessura-mediana-anteriore': { nome: 'Fessura mediana anteriore', descrizione: 'Fessura sulla linea mediana, **davanti**: è il segno della **chiusura del tubo neurale**.' },
        'radice-posteriore': { nome: 'Radice posteriore (dorsale)', descrizione: '**Entrata**: porta gli assoni centrali del **primo neurone sensitivo**.' },
        'ganglio-dorsale': { nome: 'Ganglio della radice dorsale', descrizione: 'Contiene i **corpi cellulari** dei primi neuroni sensitivi (pseudounipolari). Fa parte del **SNP**.' },
        'radice-anteriore': { nome: 'Radice anteriore (ventrale)', descrizione: '**Uscita**: porta gli assoni dei **motoneuroni** verso i muscoli.' },
        'nervo-misto': { nome: 'Nervo spinale misto', descrizione: 'Nasce dall\'unione delle due radici all\'uscita dal **forame intervertebrale**: dentro va nei due sensi.' },
        'lamina-1': { nome: 'Lamina 1', descrizione: 'Secondo il testo: zona **marginale di passaggio**, con fibre mielinizzate. ⚠️ Nei manuali contiene anche neuroni per **dolore e temperatura**.' },
        'lamina-2': { nome: 'Lamina 2: sostanza gelatinosa di Rolando', descrizione: '**Secondi neuroni sensitivi dolorifici**: ricevono dal primo neurone e mandano l\'assone verso talamo e corteccia.' },
        'lamina-3': { nome: 'Lamina 3 (nucleo proprio)', descrizione: 'Secondi neuroni per il tatto **epicritico**, **protopatico** e per il **dolore**.' },
        'lamina-4': { nome: 'Lamina 4 (nucleo proprio)', descrizione: 'Come la 3; legata anche a un dolore **più superficiale**. Tatto e dolore insieme: perché il **massaggio** calma il dolore.' },
        'lamina-5': { nome: 'Lamina 5', descrizione: 'Neuroni **viscerocettivi** e **interneuroni** (spesso inibitori).' },
        'lamina-6': { nome: 'Lamina 6', descrizione: 'Come la 5: neuroni viscerocettivi e **interneuroni** che modulano le connessioni.' },
        'lamina-7': { nome: 'Lamina 7', descrizione: '**Zona intermedia** della sostanza grigia, con nuclei e vie.' },
        'lamina-8': { nome: 'Lamina 8', descrizione: 'Nel **corno anteriore**. Secondo il testo contiene motoneuroni. ⚠️ Nei manuali contiene soprattutto **interneuroni**.' },
        'lamina-9': { nome: 'Lamina 9', descrizione: 'Nel corno anteriore: i **motoneuroni**, disposti in modo **somatotopico**.' },
        'lamina-10': { nome: 'Lamina 10', descrizione: 'Attorno al **canale centrale** (commessura grigia): zona di **passaggio e decussazione** da un lato all\'altro.' },
        'col-mano': { nome: 'Motoneuroni della mano', descrizione: 'I più **esterni** (laterali). **Flessori sopra**, **estensori sotto**.' },
        'col-avambraccio': { nome: 'Motoneuroni dell\'avambraccio', descrizione: 'Dopo quelli della mano, andando verso l\'interno. Flessori sopra, estensori sotto.' },
        'col-braccio': { nome: 'Motoneuroni del braccio', descrizione: 'Al centro della serie. Flessori sopra, estensori sotto.' },
        'col-spalla': { nome: 'Motoneuroni della spalla', descrizione: 'Verso l\'interno. Flessori sopra, estensori sotto.' },
        'col-tronco': { nome: 'Motoneuroni del tronco', descrizione: 'I più **interni** (mediali). Flessori sopra, estensori sotto.' }
      },
      slider: { etichetta: 'Che cosa vuoi vedere?', opzioni: ['Anatomia', 'Lamine di Rexed', 'Somatotopia del corno anteriore'], valore: 0, applica: applicaMidollo }
    },
    {
      id: 'neuroni',
      titolo: 'Tipi di neuroni e conduzione',
      descrizione: 'In alto i tre tipi del testo, in basso due assoni. Premi **Play** per confrontare la conduzione.',
      svg: NEURONI,
      parti: {
        'pseudounipolare': { nome: 'Neurone pseudounipolare', descrizione: 'Il tipico **primo neurone sensitivo**: un prolungamento **periferico** fino al recettore e uno **centrale mielinizzato** verso il SNC.' },
        'recettore': { nome: 'Recettore', descrizione: 'Un **interruttore specifico** per un tipo di stimolo: qui finisce il prolungamento periferico.' },
        'motoneurone': { nome: 'Motoneurone', descrizione: 'Forma caratteristica, con tanti dendriti e un assone che finisce con **bottoni sinaptici** sulla fibra muscolare. ➕ È un neurone **multipolare**.' },
        'placca-motrice': { nome: 'Placca motrice', descrizione: '**Giunzione neuromuscolare**: i bottoni sinaptici del motoneurone sulla fibra muscolare. ➕ Il neurotrasmettitore è l\'**acetilcolina**.' },
        'fibra-muscolare': { nome: 'Fibra muscolare', descrizione: 'Riceve il comando dal motoneurone attraverso la placca motrice.' },
        'anassonico': { nome: 'Neurone anassonico', descrizione: 'Piccolo **interneurone locale**, **senza assone evidente** e **non mielinizzato**.' },
        'assone-amielinico': { nome: 'Assone senza mielina', descrizione: 'L\'impulso avanza punto per punto: conduzione **continua**, più **lenta**.' },
        'assone-mielinico': { nome: 'Assone mielinizzato', descrizione: 'Più grande è il **diametro**, più veloce è la conduzione.' },
        'guaina-mielinica': { nome: 'Guaina mielinica', descrizione: '**Isolante** attorno all\'assone: nel SNP la fanno le **cellule di Schwann**, nel SNC gli **oligodendrociti**.' },
        'cellula-schwann': { nome: 'Cellula di Schwann', descrizione: 'Forma la mielina nel **SNP**. ➕ Ogni cellula avvolge **un tratto di un solo assone**.' },
        'nodi-ranvier': { nome: 'Nodi di Ranvier', descrizione: 'Interruzioni della guaina: l\'impulso **salta** da un nodo all\'altro (**conduzione saltatoria**).' }
      },
      animazioni: [
        { id: 'conduzione', titolo: 'Conduzione continua vs saltatoria', attenua: false, passi: [
          { evidenzia: ['assone-amielinico'], percorso: 'imp-continua', colore: 'impulso', durata: 4200, didascalia: '**Senza mielina** l\'impulso avanza **punto per punto** lungo tutta la membrana: è lento.' },
          { evidenzia: ['nodi-ranvier'], percorso: 'imp-saltatoria', colore: 'impulso', durata: 1600, didascalia: '**Con la mielina** l\'impulso **salta** da un **nodo di Ranvier** all\'altro: conduzione **saltatoria**, molto più rapida.' },
          { evidenzia: [], percorso: ['imp-continua-breve', 'imp-saltatoria'], colore: 'impulso', durata: 2400, didascalia: '**Partenza insieme**: nello stesso tempo l\'impulso saltatorio arriva in fondo, quello continuo è a metà strada.' }
        ] }
      ]
    },
    {
      id: 'riflessi',
      titolo: 'I riflessi: patellare e di retrazione',
      descrizione: 'Al centro un metamero del midollo (dietro in alto). Scegli l\'animazione e premi **Play**.',
      svg: RIFLESSI,
      parti: {
        'gangli-dorsali': { nome: 'Gangli della radice dorsale', descrizione: 'Qui stanno i corpi cellulari dei primi neuroni sensitivi.' },
        'quadricipite': { nome: 'Quadricipite femorale', descrizione: 'Allungato dal colpo sul legamento, si **contrae** e **estende la gamba**.' },
        'legamento-patellare': { nome: 'Legamento patellare', descrizione: 'Si percuote con il martelletto: allunga il quadricipite.' },
        'fuso-neuromuscolare': { nome: 'Fuso neuromuscolare', descrizione: 'Recettore **dentro il muscolo**: sente l\'**allungamento**.' },
        'neurone-sensitivo-patellare': { nome: '1° neurone sensitivo (patellare)', descrizione: 'Dal fuso al midollo, attraverso la radice posteriore: fa **una sola sinapsi**, direttamente con il motoneurone.' },
        'motoneurone-quadricipite': { nome: 'Motoneurone del quadricipite', descrizione: 'Esce dalla radice anteriore e fa contrarre il quadricipite.' },
        'bicipite': { nome: 'Bicipite', descrizione: 'Nel riflesso di retrazione si **contrae**: l\'arto si allontana dal calore.' },
        'tricipite': { nome: 'Tricipite (antagonista)', descrizione: 'Si **rilassa**. ➕ È l\'antagonista dello **stesso lato** (inibizione reciproca).' },
        'nocicettore': { nome: 'Nocicettore', descrizione: 'Recettore del **dolore**: si attiva sulla superficie bollente.' },
        'neurone-sensitivo-retrazione': { nome: '1° neurone sensitivo (retrazione)', descrizione: 'Dal nocicettore al corno posteriore; attiva due interneuroni.' },
        'interneurone-eccitatorio': { nome: 'Interneurone eccitatorio', descrizione: 'Attiva il motoneurone del **bicipite**: l\'arto si ritrae.' },
        'interneurone-inibitorio': { nome: 'Interneurone inibitorio', descrizione: 'Blocca il motoneurone dell\'**antagonista**, che si rilassa. (Il testo dice «controlaterale»: vedi il box ⚠️.)' },
        'motoneurone-bicipite': { nome: 'Motoneurone del bicipite', descrizione: 'Porta il comando di contrazione al bicipite.' },
        'motoneurone-tricipite': { nome: 'Motoneurone del tricipite', descrizione: 'Inibito: nessun comando, il tricipite si rilassa.' },
        'via-ascendente': { nome: 'Segnale verso la corteccia', descrizione: 'In parallelo l\'informazione **dolorifica sale alla corteccia**: prendiamo coscienza del dolore **dopo** il riflesso.' }
      },
      animazioni: [
        { id: 'patellare', titolo: 'Riflesso patellare (monosinaptico)', passi: [
          { evidenzia: ['legamento-patellare'], didascalia: 'Il martelletto percuote il **legamento patellare**: il **quadricipite** si allunga.' },
          { evidenzia: ['fuso-neuromuscolare'], didascalia: 'Il **fuso neuromuscolare** sente l\'allungamento.' },
          { evidenzia: ['neurone-sensitivo-patellare', 'gangli-dorsali'], percorso: 'pat-1', colore: 'impulso', durata: 2200, didascalia: 'Il **1° neurone sensitivo** porta il segnale al midollo, entrando dalla **radice posteriore**.' },
          { evidenzia: ['motoneurone-quadricipite'], percorso: 'pat-2', colore: 'impulso', durata: 1800, didascalia: '**Una sola sinapsi** con il **motoneurone**, che esce dalla radice anteriore.' },
          { evidenzia: ['quadricipite'], stati: { contratta: ['quadricipite'] }, didascalia: 'Il **quadricipite si contrae**: la gamba si estende. Tutto nello **stesso metamero**, senza passare dalla corteccia.' }
        ] },
        { id: 'retrazione', titolo: 'Riflesso di retrazione (polisinaptico)', passi: [
          { evidenzia: ['nocicettore'], didascalia: 'La mano tocca una **superficie bollente**: si attiva il **nocicettore**.' },
          { evidenzia: ['neurone-sensitivo-retrazione', 'gangli-dorsali'], percorso: 'ret-1', colore: 'impulso', durata: 2400, didascalia: 'Il **1° neurone sensitivo** porta il segnale al corno posteriore.' },
          { evidenzia: ['interneurone-eccitatorio', 'interneurone-inibitorio'], percorso: ['ret-ecc', 'ret-inib'], colore: 'impulso', durata: 1200, didascalia: 'Attiva **due interneuroni**: uno **eccitatorio** e uno **inibitorio**.' },
          { evidenzia: ['motoneurone-bicipite', 'bicipite'], percorso: 'ret-2', colore: 'impulso', durata: 1800, stati: { contratta: ['bicipite'], rilassata: ['tricipite'] }, didascalia: 'Il **bicipite si contrae** e l\'arto si ritrae. L\'**antagonista** (tricipite) si **rilassa**: ➕ è quello dello **stesso lato** (il testo dice «controlaterale», vedi ⚠️).' },
          { evidenzia: ['via-ascendente'], percorso: 'ret-asc', colore: 'impulso', durata: 1600, stati: { contratta: ['bicipite'], rilassata: ['tricipite'] }, didascalia: 'Intanto l\'informazione **dolorifica sale alla corteccia**: sentiamo il dolore quando la mano si è già spostata.' }
        ] }
      ]
    },
    {
      id: 'corteccia',
      titolo: 'La corteccia: lobi, aree e homunculus',
      descrizione: 'Emisfero sinistro visto di lato, faccia a sinistra. Usa i pulsanti per l\'**homunculus**; **Play** per le gerarchie.',
      svg: CORTECCIA,
      parti: {
        'lobo-frontale': { nome: 'Lobo frontale', descrizione: 'Versante **motorio**: aree associative motorie, premotoria, motoria primaria. ➕ Davanti alla scissura centrale.' },
        'lobo-parietale': { nome: 'Lobo parietale', descrizione: 'Versante **sensitivo**: area sensitiva primaria, secondaria e associative.' },
        'lobo-temporale': { nome: 'Lobo temporale', descrizione: '➕ Sotto la scissura laterale. Contiene l\'**area di Wernicke**.' },
        'lobo-occipitale': { nome: 'Lobo occipitale', descrizione: '➕ Il lobo più posteriore.' },
        'cervelletto': { nome: 'Cervelletto', descrizione: 'Dietro il tronco, sotto il lobo occipitale: **equilibrio** e **coordinazione**.' },
        'scissura-centrale': { nome: 'Scissura centrale (di Rolando)', descrizione: 'Davanti c\'è il giro **precentrale** (motorio), dietro il giro **postcentrale** (sensitivo). Non confonderla con la **sostanza gelatinosa di Rolando** del midollo!' },
        'scissura-laterale': { nome: 'Scissura laterale (di Silvio)', descrizione: '➕ Separa il lobo **temporale** da frontale e parietale.' },
        'area-motoria-primaria': { nome: 'Area motoria primaria (giro precentrale)', descrizione: 'Manda i **singoli comandi** lungo i motoneuroni, ognuno a una specifica unità motoria. ➕ Area **4** di Brodmann.' },
        'area-premotoria': { nome: 'Area premotoria', descrizione: '**Recluta** i gruppi muscolari necessari e **inibisce** quelli inutili (circuiti GABAergici). ➕ Area **6**.' },
        'area-associativa-motoria': { nome: 'Aree associative motorie', descrizione: '**Pianificano** l\'azione: il livello più **generale** della gerarchia motoria.' },
        'area-sensitiva-primaria': { nome: 'Area sensitiva primaria (giro postcentrale)', descrizione: 'Riceve le informazioni **una a una** e genera la **consapevolezza** dello stimolo. Ospita l\'**homunculus**. ➕ Aree **3-1-2**.' },
        'area-sensitiva-secondaria': { nome: 'Area sensitiva secondaria', descrizione: 'Qui i singoli dati vengono **integrati**.' },
        'area-associativa-sensitiva': { nome: 'Aree associative sensitive', descrizione: 'Uniscono le sensazioni a **vista, memoria, linguaggio ed emozioni**.' },
        'area-broca': { nome: 'Area di Broca', descrizione: '➕ Lobo frontale in basso: **produzione** del linguaggio. Se lesa, si capisce ma si parla a fatica.' },
        'area-wernicke': { nome: 'Area di Wernicke', descrizione: '➕ Lobo temporale in alto e indietro: **comprensione** del linguaggio.' },
        'h-gamba': { nome: 'Homunculus: gamba e piede', descrizione: 'Barra corta: pochi recettori per centimetro. Sta in alto, verso la linea mediana.' },
        'h-tronco': { nome: 'Homunculus: tronco', descrizione: 'Barra corta: il dorso ha sensibilità **protopatica**, poco discriminativa.' },
        'h-braccio': { nome: 'Homunculus: braccio', descrizione: 'Rappresentazione media.' },
        'h-mano': { nome: 'Homunculus: mano', descrizione: 'La barra più lunga: i **polpastrelli** hanno altissima densità di recettori (sensibilità **epicritica**).' },
        'h-viso': { nome: 'Homunculus: viso', descrizione: 'Molto esteso, come la mano.' },
        'h-labbra': { nome: 'Homunculus: labbra', descrizione: 'Grandissimo: altissima densità di recettori.' },
        'h-lingua': { nome: 'Homunculus: lingua e gola', descrizione: 'Molto esteso: la lingua è una zona di sensibilità **epicritica**.' }
      },
      animazioni: [
        { id: 'gerarchia-sensitiva', titolo: 'Gerarchia sensitiva: dallo specifico al generale', passi: [
          { evidenzia: ['area-sensitiva-primaria'], didascalia: '**Area sensitiva primaria** (giro postcentrale): le informazioni arrivano **una a una**. Nasce la consapevolezza dello stimolo.' },
          { evidenzia: ['area-sensitiva-secondaria'], didascalia: '**Area sensitiva secondaria**: i singoli dati vengono **integrati**.' },
          { evidenzia: ['area-associativa-sensitiva'], didascalia: '**Aree associative sensitive**: la sensazione si unisce a **vista, memoria, linguaggio ed emozioni**.' }
        ] },
        { id: 'gerarchia-motoria', titolo: 'Gerarchia motoria: dal generale allo specifico', passi: [
          { evidenzia: ['area-associativa-motoria'], didascalia: '**Aree associative motorie**: si **pianifica** l\'azione.' },
          { evidenzia: ['area-premotoria'], didascalia: '**Area premotoria**: si **reclutano** i muscoli utili e si **inibiscono** quelli inutili.' },
          { evidenzia: ['area-motoria-primaria'], didascalia: '**Area motoria primaria** (giro precentrale): parte il **singolo comando** per ogni unità motoria.' }
        ] }
      ],
      slider: { etichetta: 'Che cosa vuoi vedere?', opzioni: ['Lobi e aree', 'Homunculus sensitivo'], valore: 0, applica: applicaCorteccia }
    },
    {
      id: 'vie',
      titolo: 'Vie ascendenti e discendenti',
      descrizione: '➕ La **staffetta** di neuroni e il punto in cui ogni via **incrocia** la linea mediana. Scegli la via e premi **Play**.',
      svg: VIE,
      parti: {
        'corteccia-sensitiva-motoria': { nome: 'Corteccia (giri pre- e postcentrale)', descrizione: 'Le vie sensitive arrivano al **giro postcentrale**; la via motoria parte dal **giro precentrale**.' },
        'talamo': { nome: 'Talamo', descrizione: '➕ Sede del **3° neurone** delle vie sensitive, che va alla corteccia.' },
        'bulbo': { nome: 'Bulbo', descrizione: '➕ Qui incrociano le **colonne dorsali** (2° neurone) e il fascio **corticospinale** (decussazione delle piramidi).' },
        'decussazione-piramidi': { nome: 'Decussazione delle piramidi', descrizione: '➕ Nel **bulbo** la maggior parte delle fibre corticospinali passa al lato opposto.' },
        'midollo-sezione': { nome: 'Midollo spinale', descrizione: 'Qui entra il 1° neurone sensitivo e qui sta il motoneurone del corno anteriore.' },
        'gangli-dorsali': { nome: 'Ganglio della radice dorsale', descrizione: 'Corpo cellulare del **1° neurone** sensitivo (pseudounipolare), nel SNP.' },
        'via-colonne-dorsali': { nome: 'Colonne dorsali – lemnisco mediale', descrizione: '➕ Tatto **epicritico**, vibrazione, **propriocezione cosciente**. Sale **dallo stesso lato** e **incrocia nel bulbo**.' },
        'via-spinotalamica': { nome: 'Via spinotalamica', descrizione: '**Dolore, temperatura** (➕ e tatto protopatico). ➕ **Incrocia subito nel midollo** e sale dal lato opposto.' },
        'via-corticospinale': { nome: 'Via corticospinale (piramidale)', descrizione: '➕ **Motricità volontaria**: dal giro precentrale al corno anteriore. **Incrocia nel bulbo** (piramidi).' }
      },
      animazioni: [
        { id: 'colonne-dorsali', titolo: 'Colonne dorsali: tatto fine', passi: [
          { evidenzia: ['via-colonne-dorsali', 'gangli-dorsali'], percorso: 'cd-1', colore: 'impulso', durata: 2600, didascalia: '**1° neurone**: dal recettore al ganglio dorsale, poi **sale dallo stesso lato** nel funicolo posteriore fino al **bulbo**.' },
          { evidenzia: ['via-colonne-dorsali', 'bulbo'], percorso: 'cd-2', colore: 'impulso', durata: 1800, didascalia: '**2° neurone** nel bulbo: il suo assone **incrocia** la linea mediana e sale come lemnisco mediale fino al **talamo**.' },
          { evidenzia: ['via-colonne-dorsali', 'talamo', 'corteccia-sensitiva-motoria'], percorso: 'cd-3', colore: 'impulso', didascalia: '**3° neurone**: dal talamo alla **corteccia sensitiva primaria** del lato opposto.' }
        ] },
        { id: 'spinotalamica', titolo: 'Spinotalamica: dolore e temperatura', passi: [
          { evidenzia: ['via-spinotalamica', 'gangli-dorsali'], percorso: 'st-1', colore: 'impulso', durata: 2000, didascalia: '**1° neurone**: dal recettore al **corno posteriore** (lamine 1–2, 4–5).' },
          { evidenzia: ['via-spinotalamica', 'midollo-sezione'], percorso: 'st-2', colore: 'impulso', durata: 2600, didascalia: '**2° neurone**: il suo assone **incrocia subito nel midollo** e sale dal lato opposto fino al **talamo**.' },
          { evidenzia: ['via-spinotalamica', 'talamo', 'corteccia-sensitiva-motoria'], percorso: 'st-3', colore: 'impulso', didascalia: '**3° neurone**: dal talamo alla corteccia sensitiva.' }
        ] },
        { id: 'corticospinale', titolo: 'Corticospinale: il comando volontario', passi: [
          { evidenzia: ['via-corticospinale', 'corteccia-sensitiva-motoria'], percorso: 'cs-1', da: 0, a: 0.45, colore: 'impulso', durata: 2000, didascalia: '**1° motoneurone** nel **giro precentrale**: l\'assone scende nel tronco.' },
          { evidenzia: ['via-corticospinale', 'decussazione-piramidi'], percorso: 'cs-1', da: 0.45, a: 1, colore: 'impulso', durata: 2200, didascalia: 'Nel **bulbo** incrocia nella **decussazione delle piramidi** e scende nel funicolo laterale del lato opposto.' },
          { evidenzia: ['via-corticospinale', 'midollo-sezione'], percorso: 'cs-2', colore: 'impulso', didascalia: '**2° motoneurone** nel **corno anteriore**: esce dalla radice anteriore e va al muscolo.' }
        ] }
      ]
    },
    {
      id: 'meningi',
      titolo: 'Le meningi a strati',
      descrizione: '➕ Dal cranio al tessuto nervoso. La pia segue il solco, l\'aracnoide no.',
      svg: MENINGI,
      parti: {
        'cranio': { nome: 'Cranio', descrizione: 'Osso che protegge l\'encefalo.' },
        'spazio-epidurale': { nome: 'Spazio epidurale', descrizione: '➕ Tra osso e dura. Nel cranio la dura aderisce all\'osso; nel canale vertebrale è uno spazio vero, con grasso e vene (**anestesia epidurale**).' },
        'dura-madre': { nome: 'Dura madre', descrizione: '➕ La meninge più **esterna**, **spessa e resistente**. Contiene i **seni venosi**.' },
        'seno-venoso': { nome: 'Seno venoso', descrizione: '➕ Canale venoso nella dura madre: qui il liquor torna nel sangue.' },
        'spazio-subdurale': { nome: 'Spazio subdurale', descrizione: '➕ Tra dura e aracnoide: normalmente **virtuale**.' },
        'aracnoide': { nome: 'Aracnoide', descrizione: '➕ Meninge intermedia, sottile, con filamenti a **ragnatela**. Non entra nei solchi.' },
        'villo-aracnoideo': { nome: 'Villo aracnoideo', descrizione: '➕ Sporgenza dell\'aracnoide nel seno venoso: **riassorbe il liquor**.' },
        'spazio-subaracnoideo': { nome: 'Spazio subaracnoideo', descrizione: '➕ Tra aracnoide e pia: contiene il **liquor**. È lo spazio raggiunto dalla **puntura lombare**.' },
        'pia-madre': { nome: 'Pia madre', descrizione: '➕ La più **interna**, sottilissima: **aderisce** al tessuto nervoso e segue i solchi.' },
        'tessuto-nervoso': { nome: 'Tessuto nervoso', descrizione: 'Corteccia cerebrale, con un **solco** tra due giri.' }
      },
      animazioni: [
        { id: 'strati', titolo: 'Dall\'esterno all\'interno', passi: [
          { evidenzia: ['cranio'], didascalia: 'Si parte dall\'**osso** del cranio.' },
          { evidenzia: ['spazio-epidurale'], didascalia: '➕ **Spazio epidurale**: nel cranio è virtuale, nella colonna contiene grasso e vene.' },
          { evidenzia: ['dura-madre', 'seno-venoso'], didascalia: '➕ **Dura madre**: spessa e resistente, con i **seni venosi**.' },
          { evidenzia: ['spazio-subdurale'], didascalia: '➕ **Spazio subdurale**: virtuale.' },
          { evidenzia: ['aracnoide'], didascalia: '➕ **Aracnoide**: sottile, a ragnatela.' },
          { evidenzia: ['spazio-subaracnoideo'], didascalia: '➕ **Spazio subaracnoideo**: qui scorre il **liquor**.' },
          { evidenzia: ['pia-madre', 'tessuto-nervoso'], didascalia: '➕ **Pia madre**: aderisce al tessuto nervoso e scende nei solchi.' },
          { evidenzia: ['villo-aracnoideo', 'seno-venoso'], didascalia: '➕ Il **villo aracnoideo** porta il liquor nel **seno venoso**.' }
        ] }
      ]
    },
    {
      id: 'sna',
      titolo: 'Simpatico e parasimpatico',
      descrizione: '➕ Gli effetti delle due divisioni del SNA sugli organi. Usa i pulsanti.',
      svg: SNA,
      parti: {
        'simpatico': { nome: 'Sistema nervoso simpatico', descrizione: '➕ «Lotta o fuga». Parte dal midollo **toracico e lombare** (T1–L2), con la **catena di gangli** accanto alla colonna.' },
        'parasimpatico': { nome: 'Sistema nervoso parasimpatico', descrizione: '➕ «Riposo e digestione». Parte dal **tronco** (nervi III, VII, IX e soprattutto **X, il vago**) e dal midollo **sacrale** (S2–S4).' },
        'pupilla': { nome: 'Pupilla', descrizione: '➕ Simpatico: **dilata** (midriasi). Parasimpatico: **restringe** (miosi).' },
        'cuore': { nome: 'Cuore', descrizione: 'Simpatico: **aumenta** la frequenza. Parasimpatico (vago): la **diminuisce**. Il battito nasce comunque nel miocardio.' },
        'polmoni': { nome: 'Polmoni (bronchi)', descrizione: '➕ Simpatico: **dilata** i bronchi. Parasimpatico: li **restringe**.' },
        'digerente': { nome: 'Apparato digerente', descrizione: '➕ Simpatico: **rallenta** peristalsi e secrezioni. Parasimpatico: le **stimola**.' },
        'vescica': { nome: 'Vescica', descrizione: '➕ Simpatico: **trattiene** (parete rilassata, sfintere chiuso). Parasimpatico: **svuota** (parete contratta).' }
      },
      slider: { etichetta: 'Quale divisione?', opzioni: ['Confronto', 'Simpatico', 'Parasimpatico'], valore: 0, applica: applicaSna }
    }
  ];

  /* ======================================================================
     FLASHCARD
     ====================================================================== */
  var FLASHCARD = [
    // --- dal testo ---
    { fronte: 'Quali sono le tre componenti del sistema nervoso?', retro: '**SNC** (encefalo e midollo spinale), **SNP** (nervi e gangli fuori dal SNC) e **SNA** (controllo involontario).' },
    { fronte: 'Quante paia di nervi cranici e quante di nervi spinali riporta il testo?', retro: '**12 paia** di nervi cranici e **33 paia** di nervi spinali, uno a destra e uno a sinistra per ogni **metamero**. (⚠️ I manuali dicono 31 paia.)' },
    { fronte: 'Che cosa sono i metameri?', retro: 'I **segmenti** del midollo spinale: da ognuno esce un paio di nervi spinali per una regione precisa del corpo.' },
    { fronte: 'Che cosa contiene il SNP?', retro: 'Tutti i **nervi** (assoni in entrata e in uscita dal SNC) e i **gangli** esterni a encefalo e midollo.' },
    { fronte: 'Sensibilità e motricità: in che direzione viaggiano?', retro: '**Sensibilità**: dalla periferia al centro, lungo **vie ascendenti** (staffetta di neuroni). **Motricità**: dal centro ai muscoli, lungo **vie discendenti**.' },
    { fronte: 'Le tre proprietà fondamentali del sistema nervoso?', retro: '**Eccitabilità**, **conduzione**, **integrazione**.' },
    { fronte: 'Dove avviene l\'integrazione?', retro: 'Soprattutto nell\'**encefalo**, ma anche nel **midollo spinale** per i riflessi rapidi.' },
    { fronte: 'Da quale foglietto embrionale nasce il sistema nervoso?', retro: 'Dall\'**ectoderma**, il foglietto esterno, con la **neurulazione** (dalla 3ª settimana, subito dopo l\'avvio del cuore).' },
    { fronte: 'Le tappe della neurulazione?', retro: 'Piastra **pluristratificata** → si **invagina** → i bordi si avvicinano e si **fondono** → **tubo neurale** con cavità interna.' },
    { fronte: 'Perché si forma la cauda equina?', retro: 'Perché la **colonna vertebrale** si allunga **più in fretta** del midollo spinale.' },
    { fronte: 'Il percorso del liquor nei ventricoli?', retro: 'Ventricoli **laterali** → piccoli forami → **III ventricolo** → sottile canale → **IV ventricolo** → canale centrale e **meningi**.' },
    { fronte: 'Chi produce il liquor secondo il testo, e a che cosa serve?', retro: 'Le **cellule ependimali** dei ventricoli. Si rinnova **in 24 ore**. Serve a **protezione meccanica** e **nutrimento** del SNC.' },
    { fronte: 'Che cosa lascia passare la barriera ematoencefalica?', retro: 'Solo **molecole molto piccole** (alcune vitamine). Blocca **elementi corpuscolati** e **molecole grandi**, compresi molti **chemioterapici**.' },
    { fronte: 'Le parti del tronco encefalico, dal basso in alto?', retro: '**Bulbo** (midollo allungato), **ponte**, **mesencefalo**.' },
    { fronte: 'Dove inizia convenzionalmente il tronco encefalico?', retro: 'Al **forame magno** dell\'osso occipitale.' },
    { fronte: 'Che cosa comprende il diencefalo e dove sta?', retro: 'Attorno al **III ventricolo**, sopra il mesencefalo: **talamo, ipotalamo, epitalamo, subtalamo, metatalamo**.' },
    { fronte: 'A che cosa sono collegati i tre peduncoli cerebellari?', retro: 'Superiori → **mesencefalo**. Medi → **ponte**. Inferiori → **bulbo**.' },
    { fronte: 'Che cosa fa il cervelletto?', retro: '**Equilibrio** e **coordinazione motoria**. È collegato **solo al tronco**.' },
    { fronte: 'Le zone della sostanza grigia del midollo?', retro: 'Zona **posteriore** sensitiva, zona **anteriore** motoria, due zone **intermedie** (sensitiva viscerale e viscero-motrice).' },
    { fronte: 'Che cosa indica la fessura mediana anteriore?', retro: 'Il segno della **chiusura del tubo neurale**.' },
    { fronte: 'Radice posteriore e radice anteriore: che cosa portano?', retro: '**Posteriore**: in **entrata**, gli assoni del primo neurone sensitivo. **Anteriore**: in **uscita**, gli assoni dei motoneuroni.' },
    { fronte: 'Dove si trova il corpo del primo neurone sensitivo?', retro: 'Nel **ganglio della radice dorsale**, che fa parte del **SNP**.' },
    { fronte: 'Che cos\'è l\'organizzazione somatotopica nel corno anteriore?', retro: 'Dall\'esterno all\'interno: **mano, avambraccio, braccio, spalla, tronco**. **Flessori sopra**, **estensori sotto**.' },
    { fronte: 'Perché una lesione cervicale è più grave di una lombare?', retro: 'Salendo si **aggiungono i fasci** di tutti i metameri; in alto (fino a C1) passano anche fibre per **respirazione** e **vago**.' },
    { fronte: 'Vie dirette e vie crociate?', retro: '**Dirette**: stesso lato (**omolaterali**). **Crociate**: incrociano la linea mediana e gestiscono il lato opposto (**controlaterali**). Sono la maggioranza.' },
    { fronte: 'Perché il corpo del neurone è ricco di mitocondri?', retro: 'Per l\'**elevato fabbisogno energetico**.' },
    { fronte: 'Che cosa significa che un neurone è «monotasking»?', retro: 'Svolge **una sola funzione**: eccitatoria, inibitoria o legata a un preciso neurotrasmettitore (adrenergico, GABAergico…).' },
    { fronte: 'Com\'è fatto il primo neurone sensitivo?', retro: '**Pseudounipolare**: prolungamento **periferico** fino al recettore e prolungamento **centrale mielinizzato** verso il SNC.' },
    { fronte: 'Che cosa sono i neuroni anassonici?', retro: 'Piccoli **interneuroni locali**, **senza assone evidente** e **non mielinizzati**.' },
    { fronte: 'Chi forma la mielina nel SNP e nel SNC?', retro: 'SNP: **cellule di Schwann**. SNC: **oligodendrociti** (uno avvolge **più assoni**).' },
    { fronte: 'Da che cosa dipende la velocità di conduzione?', retro: 'Dal **diametro** dell\'assone e dalla **lunghezza dei tratti mielinizzati**: la mielina permette la conduzione **saltatoria**.' },
    { fronte: 'Che cosa cambia nel cervello durante la vita?', retro: 'Le **sinapsi**, non il numero dei neuroni (massimo già alla nascita). Principio **use it or lose it**.' },
    { fronte: 'Quando matura la corteccia prefrontale?', retro: 'Intorno ai **25 anni** (con la valutazione del rischio). Potatura intensa nel **primo anno** e nell\'**adolescenza**.' },
    { fronte: 'Due esempi di plasticità dal testo?', retro: 'L\'**arto fantasma** e la perdita di percezione dopo un **gesso** (recuperabile con massaggi e stimolazione propriocettiva).' },
    { fronte: 'Le tappe del riflesso patellare?', retro: 'Colpo sul **legamento patellare** → il quadricipite si allunga → il **fuso** lo sente → **una sinapsi** con il motoneurone → il quadricipite si **contrae**.' },
    { fronte: 'Che cosa succede nel riflesso di retrazione?', retro: 'Nocicettore → 1° neurone → interneurone **eccitatorio** (il bicipite si contrae) + interneurone **inibitorio** (l\'antagonista si rilassa). Intanto il dolore sale alla corteccia.' },
    { fronte: 'Sensibilità specifica e generale?', retro: '**Specifica**: organi di senso (olfatto, vista, udito-equilibrio, gusto). **Generale**: recettori in tutto il corpo, **viscerale** o **somatica**.' },
    { fronte: 'Propriocezione: quali recettori?', retro: '**Fusi neuromuscolari** (contrazione e allungamento del muscolo) e **organi tendinei** (tensione dei tendini).' },
    { fronte: 'Epicritica e protopatica?', retro: '**Epicritica**: fine, discriminativa (polpastrelli, lingua; test delle due punte). **Protopatica**: grossolana (dorso), spesso legata a caldo e dolore.' },
    { fronte: 'Che cos\'è l\'homunculus sensitivo?', retro: 'La mappa dell\'area sensitiva primaria, **proporzionale alla densità dei recettori**: mani e viso grandi, dorso piccolo. Cambia con l\'esperienza.' },
    { fronte: 'La gerarchia sensitiva in corteccia?', retro: 'Area **primaria** (giro postcentrale, dati uno a uno) → **secondaria** (integrazione) → **associative** (vista, memoria, linguaggio, emozioni).' },
    { fronte: 'La gerarchia motoria in corteccia?', retro: 'Aree **associative** (pianificano) → **premotoria** (recluta e inibisce) → **motoria primaria** (giro precentrale, singoli comandi).' },
    { fronte: 'Quante sono le lamine di Rexed e come sono numerate?', retro: '**10**: dalla 1 alla 9 **dal dorso al ventre**, più la **10** attorno al canale centrale.' },
    { fronte: 'Che cosa contiene la lamina 2?', retro: 'È la **sostanza gelatinosa di Rolando**: **secondi neuroni sensitivi del dolore**.' },
    { fronte: 'Perché massaggiare una contusione calma il dolore?', retro: 'Nelle **lamine 3 e 4** convivono neuroni tattili e dolorifici: più stimolo tattile sposta l\'attivazione verso la **via tattile**.' },
    { fronte: 'Lamine 5–6, 7, 8–9, 10?', retro: '5–6: viscerocettivi e **interneuroni**. 7: **zona intermedia**. 8–9: **motoneuroni** (corno anteriore). 10: **decussazione** attorno al canale.' },
    // --- integrazioni ---
    { fonte: INT, fronte: 'Le cinque vescicole encefaliche e che cosa diventano?', retro: '**Telencefalo** → emisferi. **Diencefalo** → talamo e ipotalamo. **Mesencefalo** → mesencefalo. **Metencefalo** → ponte e cervelletto. **Mielencefalo** → bulbo.' },
    { fonte: INT, fronte: 'Dove finisce il midollo nell\'adulto e dove si fa la puntura lombare?', retro: 'Il **cono midollare** è a **L1–L2**; sotto c\'è il **filum terminale**. La puntura si fa **sotto L3** (L3–L4 o L4–L5) per non toccare il midollo.' },
    { fonte: INT, fronte: 'Come si chiamano i forami e i canali del liquor?', retro: '**Forami di Monro** (laterali → III), **acquedotto di Silvio** (III → IV), aperture di **Magendie** (mediana) e **Luschka** (laterali).' },
    { fonte: INT, fronte: 'Dove viene riassorbito il liquor?', retro: 'Nei **villi aracnoidei**, che lo passano nei **seni venosi** della dura madre.' },
    { fonte: INT, fronte: 'Le tre meningi, dall\'esterno?', retro: '**Dura madre** (spessa), **aracnoide** (a ragnatela), **pia madre** (aderisce al tessuto). Il liquor sta nello spazio **subaracnoideo**.' },
    { fonte: INT, fronte: 'I quattro lobi e le due scissure principali?', retro: 'Lobi **frontale, parietale, temporale, occipitale**. Scissura **centrale (di Rolando)** e **laterale (di Silvio)**.' },
    { fonte: INT, fronte: 'Broca e Wernicke?', retro: '**Broca** (lobo frontale): **produzione** del linguaggio. **Wernicke** (lobo temporale): **comprensione**.' },
    { fonte: INT, fronte: 'Che cosa sono i gangli della base?', retro: 'Nuclei profondi del telencefalo che **selezionano** i movimenti e bloccano quelli indesiderati. Nel **Parkinson** perdono dopamina dalla **sostanza nera**.' },
    { fonte: INT, fronte: 'Quali sono i rigonfiamenti del midollo?', retro: '**Cervicale** (per gli arti superiori) e **lombare** (per gli arti inferiori): lì ci sono più motoneuroni.' },
    { fonte: INT, fronte: 'Che cos\'è un dermatomo?', retro: 'La zona di **pelle** innervata dalla **radice sensitiva di un solo nervo spinale**.' },
    { fonte: INT, fronte: 'I plessi nervosi principali?', retro: '**Cervicale** (C1–C4, nervo **frenico**), **brachiale** (C5–T1, arto superiore), **lombare** e **sacrale** (arto inferiore).' },
    { fonte: INT, fronte: 'Tipi di neuroni per forma?', retro: '**Multipolari** (motoneuroni), **bipolari** (retina, olfatto), **pseudounipolari** (primo neurone sensitivo).' },
    { fonte: INT, fronte: 'Le quattro glia del SNC?', retro: '**Astrociti** (sostegno, BEE), **oligodendrociti** (mielina), **microglia** (difesa), **cellule ependimali** (rivestono i ventricoli).' },
    { fonte: INT, fronte: 'Le fasi del potenziale d\'azione?', retro: 'Riposo circa **−70 mV** → soglia → **depolarizzazione** (entra Na⁺) → **ripolarizzazione** (esce K⁺) → iperpolarizzazione. Legge del **tutto o nulla**.' },
    { fonte: INT, fronte: 'Che cosa succede in una sinapsi chimica?', retro: 'L\'impulso arriva al bottone → entra **Ca²⁺** → le vescicole liberano il **neurotrasmettitore** → si lega ai **recettori** del neurone successivo.' },
    { fonte: INT, fronte: 'Che cosa sono inibizione reciproca e riflesso estensore crociato?', retro: '**Inibizione reciproca**: quando un muscolo si contrae, il suo **antagonista dello stesso lato** si rilassa. **Estensore crociato**: l\'arto **opposto** si estende per reggere il peso.' },
    { fonte: INT, fronte: 'Le aree di Brodmann della corteccia sensitiva e motoria?', retro: 'Sensitiva primaria: **3-1-2**. Motoria primaria: **4**. Premotoria: **6**.' },
    { fonte: INT, fronte: 'Che cosa dice la teoria del cancello (gate control)?', retro: 'Le fibre del **tatto** attivano interneuroni inibitori nella **sostanza gelatinosa** che «chiudono il cancello» al dolore.' },
    { fonte: INT, fronte: 'Dove incrociano le tre grandi vie?', retro: '**Colonne dorsali**: nel **bulbo**. **Spinotalamica**: subito nel **midollo**. **Corticospinale**: nel **bulbo** (decussazione delle piramidi).' },
    { fonte: INT, fronte: 'Effetti di simpatico e parasimpatico sul cuore e sulla pupilla?', retro: 'Simpatico: **cuore più veloce**, **pupilla dilatata**. Parasimpatico (vago): **cuore più lento**, **pupilla ristretta**.' },
    { fonte: INT, fronte: 'Che cosa sono EEG, DBS e BCI?', retro: '**EEG**: registra l\'attività elettrica dal cuoio capelluto. **DBS**: elettrodi profondi (es. Parkinson). **BCI**: interfacce cervello-computer.' },
    { fonte: INT, fronte: 'Come funziona l\'impianto cocleare?', retro: 'Un microfono capta il suono; un elettrodo nella **coclea** stimola direttamente il **nervo acustico**, saltando le cellule ciliate danneggiate.' }
  ];

  /* ======================================================================
     QUIZ
     ====================================================================== */
  var QUIZ = [
    // --- multipla, dal testo ---
    { tipo: 'multipla', domanda: 'Che cosa comprende il sistema nervoso centrale?', opzioni: ['Encefalo e midollo spinale', 'Encefalo e nervi cranici', 'Midollo spinale e gangli', 'Nervi e gangli'], corretta: 0, spiegazione: 'Il **SNC** è **encefalo + midollo spinale**. Nervi e gangli fuori da essi formano il **SNP**.' },
    { tipo: 'multipla', domanda: 'Quale NON è una delle tre proprietà fondamentali del sistema nervoso?', opzioni: ['Contrattilità', 'Eccitabilità', 'Conduzione', 'Integrazione'], corretta: 0, spiegazione: 'Le tre proprietà sono **eccitabilità, conduzione e integrazione**. La contrattilità è del muscolo.' },
    { tipo: 'multipla', domanda: 'Da quale foglietto embrionale nasce il sistema nervoso?', opzioni: ['Ectoderma', 'Mesoderma', 'Endoderma', 'Notocorda'], corretta: 0, spiegazione: 'Nasce dall\'**ectoderma**, il foglietto **esterno**, con la neurulazione.' },
    { tipo: 'multipla', domanda: 'Il III ventricolo si trova nel…', opzioni: ['diencefalo', 'cervelletto', 'midollo spinale', 'telencefalo'], corretta: 0, spiegazione: 'Il **III ventricolo** è centrale, nel **diencefalo**. Il IV sta tra tronco e cervelletto.' },
    { tipo: 'multipla', domanda: 'Che cosa blocca la barriera ematoencefalica?', opzioni: ['Elementi corpuscolati e molecole grandi', 'Solo i globuli rossi', 'Tutte le vitamine', 'Solo l\'ossigeno'], corretta: 0, spiegazione: 'Lascia passare **molecole molto piccole** (alcune vitamine) e blocca **elementi corpuscolati** e **molecole grandi**, anche molti chemioterapici.' },
    { tipo: 'multipla', domanda: 'Qual è l\'ordine del tronco encefalico dal basso verso l\'alto?', opzioni: ['Bulbo, ponte, mesencefalo', 'Ponte, bulbo, mesencefalo', 'Mesencefalo, ponte, bulbo', 'Bulbo, mesencefalo, ponte'], corretta: 0, spiegazione: 'Dal forame magno in su: **bulbo**, **ponte**, **mesencefalo**.' },
    { tipo: 'multipla', domanda: 'A quale parte del tronco arrivano i peduncoli cerebellari medi?', opzioni: ['Ponte', 'Bulbo', 'Mesencefalo', 'Diencefalo'], corretta: 0, spiegazione: 'Superiori → **mesencefalo**, medi → **ponte**, inferiori → **bulbo**. Il cervelletto è legato **solo** al tronco.' },
    { tipo: 'multipla', domanda: 'Nel corno anteriore, qual è il motoneurone più esterno?', opzioni: ['Mano', 'Tronco', 'Spalla', 'Braccio'], corretta: 0, spiegazione: 'Dall\'esterno all\'interno: **mano**, avambraccio, braccio, spalla, **tronco**.' },
    { tipo: 'multipla', domanda: 'Che cosa forma la mielina nel SNC?', opzioni: ['Oligodendrociti', 'Cellule di Schwann', 'Cellule ependimali', 'Neuroni anassonici'], corretta: 0, spiegazione: 'Nel **SNC** la mielina la fanno gli **oligodendrociti** (uno avvolge più assoni); nel SNP le **cellule di Schwann**.' },
    { tipo: 'multipla', domanda: 'Quale recettore rileva l\'allungamento nel riflesso patellare?', opzioni: ['Fuso neuromuscolare', 'Organo tendineo', 'Nocicettore', 'Recettore termico'], corretta: 0, spiegazione: 'Il **fuso neuromuscolare**, dentro il quadricipite, sente l\'**allungamento**.' },
    { tipo: 'multipla', domanda: 'Dove si trova l\'area sensitiva primaria?', opzioni: ['Giro postcentrale', 'Giro precentrale', 'Lobo occipitale', 'Cervelletto'], corretta: 0, spiegazione: 'L\'area sensitiva primaria è nel **giro postcentrale**, subito **dietro** la scissura centrale, nel lobo parietale.' },
    { tipo: 'multipla', domanda: 'Che cosa fa l\'area premotoria?', opzioni: ['Recluta i muscoli utili e inibisce quelli inutili', 'Pianifica l\'azione', 'Invia il comando a ogni unità motoria', 'Riceve gli stimoli uno a uno'], corretta: 0, spiegazione: 'La **premotoria** recluta i gruppi muscolari necessari e **inibisce** gli altri con circuiti GABAergici.' },
    { tipo: 'multipla', domanda: 'Quale lamina di Rexed è la sostanza gelatinosa di Rolando?', opzioni: ['Lamina 2', 'Lamina 1', 'Lamina 7', 'Lamina 10'], corretta: 0, spiegazione: 'La **lamina 2** è la sostanza gelatinosa di Rolando: **secondi neuroni del dolore**.' },
    { tipo: 'multipla', domanda: 'Quale sensibilità è tipica dei polpastrelli?', opzioni: ['Epicritica', 'Protopatica', 'Viscerale', 'Specifica'], corretta: 0, spiegazione: 'I polpastrelli hanno alta densità di recettori: sensibilità **epicritica**, fine e discriminativa.' },
    // --- multipla, integrazioni ---
    { fonte: INT, tipo: 'multipla', domanda: 'A che livello termina il midollo spinale nell\'adulto?', opzioni: ['L1–L2', 'T6', 'S2', 'C7'], corretta: 0, spiegazione: '➕ Il **cono midollare** è a **L1–L2**: per questo la puntura lombare si fa **sotto L3**.' },
    { fonte: INT, tipo: 'multipla', domanda: 'Quale canale collega il III al IV ventricolo?', opzioni: ['Acquedotto di Silvio', 'Forame di Monro', 'Apertura di Magendie', 'Canale centrale'], corretta: 0, spiegazione: '➕ È l\'**acquedotto di Silvio**, il «sottile canale» del testo.' },
    { fonte: INT, tipo: 'multipla', domanda: 'Quale area serve a comprendere il linguaggio?', opzioni: ['Wernicke', 'Broca', 'Area 4', 'Area premotoria'], corretta: 0, spiegazione: '➕ **Wernicke** (temporale) = comprensione; **Broca** (frontale) = produzione.' },
    { fonte: INT, tipo: 'multipla', domanda: 'Quale cellula gliale è la «difesa» del SNC?', opzioni: ['Microglia', 'Astrocita', 'Oligodendrocita', 'Cellula ependimale'], corretta: 0, spiegazione: '➕ La **microglia** è il macrofago del SNC.' },
    { fonte: INT, tipo: 'multipla', domanda: 'Dove incrocia la via spinotalamica?', opzioni: ['Subito nel midollo', 'Nel bulbo', 'Nel talamo', 'Non incrocia'], corretta: 0, spiegazione: '➕ La spinotalamica incrocia **subito nel midollo**; colonne dorsali e corticospinale incrociano nel **bulbo**.' },
    { fonte: INT, tipo: 'multipla', domanda: 'Il simpatico sul cuore…', opzioni: ['aumenta la frequenza', 'diminuisce la frequenza', 'blocca il battito', 'non ha effetto'], corretta: 0, spiegazione: '➕ Il **simpatico** accelera il cuore; il **parasimpatico** (vago) lo rallenta.' },
    // --- vero/falso ---
    { tipo: 'verofalso', domanda: 'Alla nascita abbiamo già il numero massimo di neuroni.', vero: true, spiegazione: 'Vero: nel corso della vita cambiano le **sinapsi**, non il numero dei neuroni.' },
    { tipo: 'verofalso', domanda: 'Il cervelletto è collegato direttamente al telencefalo.', vero: false, spiegazione: 'Falso: il cervelletto è collegato **solo al tronco encefalico**, con tre paia di peduncoli.' },
    { tipo: 'verofalso', domanda: 'La radice anteriore porta in entrata gli assoni sensitivi.', vero: false, spiegazione: 'Falso: la radice **anteriore** è in **uscita** (motoneuroni). In entrata è la radice **posteriore**.' },
    { tipo: 'verofalso', domanda: 'Il ganglio della radice dorsale fa parte del SNP.', vero: true, spiegazione: 'Vero: contiene i corpi dei primi neuroni sensitivi ed è **fuori** dal SNC.' },
    { tipo: 'verofalso', domanda: 'La maggior parte delle vie nervose è crociata.', vero: true, spiegazione: 'Vero: la maggior parte delle vie **incrocia** la linea mediana e gestisce il lato **opposto**.' },
    { tipo: 'verofalso', domanda: 'Il riflesso patellare coinvolge almeno un interneurone.', vero: false, spiegazione: 'Falso: è **monosinaptico**: una sola sinapsi diretta tra neurone sensitivo e motoneurone.' },
    { tipo: 'verofalso', domanda: 'Nel riflesso di retrazione l\'informazione dolorifica sale anche alla corteccia.', vero: true, spiegazione: 'Vero: in parallelo un segnale sale alla corteccia; il riflesso però avviene **prima** della presa di coscienza.' },
    { tipo: 'verofalso', domanda: 'La gerarchia motoria va dallo specifico al generale.', vero: false, spiegazione: 'Falso: quella **motoria** va dal **generale allo specifico**; quella **sensitiva** dallo specifico al generale.' },
    { tipo: 'verofalso', domanda: 'Un singolo oligodendrocita può avvolgere più assoni.', vero: true, spiegazione: 'Vero: è una differenza con la cellula di Schwann del SNP.' },
    { fonte: INT, tipo: 'verofalso', domanda: 'La pia madre è la meninge più esterna.', vero: false, spiegazione: '➕ Falso: la più esterna è la **dura madre**; la **pia** è la più interna e aderisce al tessuto.' },
    { fonte: INT, tipo: 'verofalso', domanda: 'Il potenziale d\'azione segue la legge del «tutto o nulla».', vero: true, spiegazione: '➕ Vero: se si supera la soglia parte sempre uguale; altrimenti non parte.' },
    // --- associa ---
    { tipo: 'associa', domanda: 'Associa ogni lamina di Rexed al suo contenuto.', coppie: [
      { sinistra: 'Lamina 2', destra: 'Secondi neuroni del dolore' },
      { sinistra: 'Lamine 3–4', destra: 'Nucleo proprio: tatto e dolore' },
      { sinistra: 'Lamine 5–6', destra: 'Viscerocettivi e interneuroni' },
      { sinistra: 'Lamina 9', destra: 'Motoneuroni somatotopici' },
      { sinistra: 'Lamina 10', destra: 'Decussazione attorno al canale' }
    ], spiegazione: 'Le lamine vanno **dal dorso al ventre**: dolore (2), tatto e dolore (3–4), interneuroni (5–6), motoneuroni (8–9), decussazione (10).' },
    { tipo: 'associa', domanda: 'Associa ogni area corticale alla sua funzione.', coppie: [
      { sinistra: 'Aree associative motorie', destra: 'Pianificano l\'azione' },
      { sinistra: 'Area premotoria', destra: 'Recluta e inibisce i muscoli' },
      { sinistra: 'Area motoria primaria', destra: 'Comando a ogni unità motoria' },
      { sinistra: 'Area sensitiva secondaria', destra: 'Integra i singoli dati' }
    ], spiegazione: 'Versante motorio: dal generale (pianificazione) allo specifico (singolo comando). La secondaria sensitiva **integra**.' },
    { tipo: 'associa', domanda: 'Associa ogni sensibilità alla sua sede.', coppie: [
      { sinistra: 'Specifica', destra: 'Organi di senso' },
      { sinistra: 'Viscerale', destra: 'Organi interni' },
      { sinistra: 'Propriocezione', destra: 'Muscoli e tendini' },
      { sinistra: 'Esterocezione', destra: 'Cute' }
    ], spiegazione: 'Specifica negli organi di senso; generale divisa in **viscerale** e **somatica** (propriocezione + esterocezione).' },
    { tipo: 'associa', domanda: 'Associa ogni peduncolo cerebellare alla parte del tronco.', coppie: [
      { sinistra: 'Superiori', destra: 'Mesencefalo' },
      { sinistra: 'Medi', destra: 'Ponte' },
      { sinistra: 'Inferiori', destra: 'Bulbo' }
    ], spiegazione: 'L\'ordine è lo stesso, dall\'alto in basso: superiori-mesencefalo, medi-ponte, inferiori-bulbo.' },
    { fonte: INT, tipo: 'associa', domanda: 'Associa ogni vescicola secondaria alla struttura adulta.', coppie: [
      { sinistra: 'Telencefalo', destra: 'Emisferi cerebrali' },
      { sinistra: 'Diencefalo', destra: 'Talamo e ipotalamo' },
      { sinistra: 'Metencefalo', destra: 'Ponte e cervelletto' },
      { sinistra: 'Mielencefalo', destra: 'Bulbo' }
    ], spiegazione: '➕ Il prosencefalo dà tele- e diencefalo; il rombencefalo dà meta- e mielencefalo.' },
    { fonte: INT, tipo: 'associa', domanda: 'Associa ogni tecnologia al suo uso.', coppie: [
      { sinistra: 'EEG', destra: 'Registra l\'attività dal cuoio capelluto' },
      { sinistra: 'DBS', destra: 'Elettrodi profondi nel Parkinson' },
      { sinistra: 'Impianto cocleare', destra: 'Stimola il nervo acustico' },
      { sinistra: 'Stimolazione midollare', destra: 'Riduce il dolore cronico' }
    ], spiegazione: '➕ Sono tutte interfacce elettriche con il sistema nervoso: registrano o stimolano.' },
    // --- clicca ---
    { tipo: 'clicca', domanda: 'Tocca la radice da cui **entrano** gli assoni sensitivi.', schema: 'midollo', parte: 'radice-posteriore', spiegazione: 'La **radice posteriore** (dorsale) è la via di **entrata** del primo neurone sensitivo.' },
    { tipo: 'clicca', domanda: 'Tocca dove si trova il corpo del primo neurone sensitivo.', schema: 'midollo', parte: 'ganglio-dorsale', spiegazione: 'Sta nel **ganglio della radice dorsale**, nel SNP.' },
    { tipo: 'clicca', domanda: 'Tocca la zona della sostanza grigia che contiene i motoneuroni.', schema: 'midollo', parte: 'corno-anteriore', spiegazione: 'Il **corno anteriore** è la zona **motoria**, con motoneuroni somatotopici.' },
    { tipo: 'clicca', domanda: 'Tocca il canale che porta il liquor dal III al IV ventricolo.', schema: 'encefalo', parte: 'acquedotto', spiegazione: 'È il «sottile canale» del testo (➕ acquedotto di Silvio).' },
    { tipo: 'clicca', domanda: 'Tocca i peduncoli che collegano il cervelletto al ponte.', schema: 'encefalo', parte: 'peduncoli-medi', spiegazione: 'I peduncoli **medi** vanno al **ponte**.' },
    { tipo: 'clicca', domanda: 'Tocca l\'area che riceve le informazioni sensitive una a una.', schema: 'corteccia', parte: 'area-sensitiva-primaria', spiegazione: 'L\'**area sensitiva primaria**, nel giro postcentrale.' },
    { tipo: 'clicca', domanda: 'Tocca l\'area che invia il singolo comando a ogni unità motoria.', schema: 'corteccia', parte: 'area-motoria-primaria', spiegazione: 'L\'**area motoria primaria**, nel giro precentrale.' },
    { tipo: 'clicca', domanda: 'Tocca i punti da cui l\'impulso «salta» nella conduzione saltatoria.', schema: 'neuroni', parte: 'nodi-ranvier', spiegazione: 'I **nodi di Ranvier**, le interruzioni della guaina mielinica.' },
    { tipo: 'clicca', domanda: 'Tocca il recettore che sente l\'allungamento del quadricipite.', schema: 'riflessi', parte: 'fuso-neuromuscolare', spiegazione: 'Il **fuso neuromuscolare**, dentro il muscolo.' },
    { fonte: INT, tipo: 'clicca', domanda: 'Tocca dove il liquor viene riassorbito nel sangue.', schema: 'liquor', parte: 'villi-aracnoidei', spiegazione: '➕ Nei **villi aracnoidei**, che sporgono nel seno venoso.' },
    { fonte: INT, tipo: 'clicca', domanda: 'Tocca la meninge più esterna.', schema: 'meningi', parte: 'dura-madre', spiegazione: '➕ La **dura madre**, spessa e resistente.' }
  ];

  /* ======================================================================
     DOMANDE D'ESAME
     ====================================================================== */
  var ESAME = [
    { domanda: 'Descrivi l\'organizzazione generale del sistema nervoso e le sue proprietà fondamentali.',
      risposta: 'Il sistema nervoso ha tre componenti: **SNC** (encefalo e midollo spinale, centro di elaborazione), **SNP** (nervi e gangli esterni) e **SNA** (controllo involontario). Dall\'encefalo escono **12 paia di nervi cranici**, dal midollo, diviso in **metameri**, i **nervi spinali** (33 paia secondo il testo). Funzionalmente distinguiamo **sensibilità** (recettori → vie ascendenti a staffetta) e **motricità** (vie discendenti verso i muscoli). Le proprietà sono **eccitabilità**, **conduzione** e **integrazione**, quest\'ultima nell\'encefalo e, per i riflessi, nel midollo.',
      puntiChiave: ['SNC, SNP, SNA', '12 paia cranici, nervi spinali per metamero', 'Sensibilità ascendente, motricità discendente', 'Eccitabilità, conduzione, integrazione'] },
    { domanda: 'Descrivi la sezione trasversale del midollo spinale.',
      risposta: 'Al centro c\'è la **sostanza grigia** (corpi cellulari): zona **posteriore sensitiva**, zona **anteriore motoria** e due **zone intermedie** (sensitiva viscerale e viscero-motrice). Davanti la **fessura mediana anteriore** (chiusura del tubo neurale), dietro il **solco mediano posteriore**, al centro il **canale centrale**. Attorno, la **sostanza bianca** (mielina), divisa dalle radici in funicoli **posteriore, laterale e anteriore**. La **radice posteriore** porta in entrata gli assoni del primo neurone sensitivo, il cui corpo è nel **ganglio dorsale** (SNP); la **radice anteriore** porta in uscita gli assoni dei motoneuroni. Nel forame intervertebrale si uniscono nel **nervo spinale misto**.',
      puntiChiave: ['Grigia: posteriore sensitiva, anteriore motoria, intermedie', 'Fessura, solco, canale centrale', 'Tre funicoli', 'Radici e ganglio dorsale', 'Nervo misto'] },
    { domanda: 'Che cosa sono i riflessi midollari? Confronta il riflesso patellare e quello di retrazione.',
      risposta: 'Sono risposte motorie **automatiche** gestite a livello del **singolo metamero**, che proteggono l\'organismo prima della presa di coscienza; in parallelo un segnale sale alla corteccia. Il **patellare** è **monosinaptico**: la percussione del legamento allunga il quadricipite, il **fuso neuromuscolare** attiva il primo neurone che fa **una sola sinapsi** con il motoneurone, e il quadricipite si contrae. Quello di **retrazione** è **polisinaptico**: il **nocicettore** attiva il primo neurone, che stimola un interneurone **eccitatorio** (il bicipite si contrae) e uno **inibitorio** (l\'antagonista si rilassa); il dolore sale intanto alla corteccia.',
      puntiChiave: ['Singolo metamero, prima della coscienza', 'Monosinaptico: fuso → motoneurone', 'Polisinaptico: interneuroni eccitatorio e inibitorio', 'Segnale parallelo alla corteccia'] },
    { domanda: 'Classifica i tipi di sensibilità.',
      risposta: 'La sensibilità **specifica** ha recettori concentrati negli organi di senso (olfatto, vista, udito ed equilibrio, gusto). Quella **generale** ha recettori diffusi ed è **viscerale** (organi interni, coliche) o **somatica**. La somatica comprende la **propriocezione** (**fusi neuromuscolari** e **organi tendinei**: postura e posizione nello spazio) e l\'**esterocezione**, che è **epicritica** (fine, discriminativa: polpastrelli, lingua, test delle due punte) o **protopatica** (grossolana, ad esempio sul dorso, legata a temperatura e dolore). I recettori termici sono distinti per caldo e freddo rispetto ai **37 °C**.',
      puntiChiave: ['Specifica vs generale', 'Viscerale vs somatica', 'Propriocezione: fusi e organi tendinei', 'Epicritica vs protopatica'] },
    { domanda: 'Spiega la gerarchia sensitiva e motoria della corteccia.',
      risposta: 'Sul versante **sensitivo** (lobo parietale) si va dallo **specifico al generale**: l\'**area sensitiva primaria** (giro **postcentrale**) riceve i dati uno a uno e genera la consapevolezza, con l\'**homunculus** proporzionale alla densità dei recettori; la **secondaria** integra; le **associative** collegano a vista, memoria, linguaggio ed emozioni. Sul versante **motorio** (lobo frontale) si va dal **generale allo specifico**: le **associative motorie** pianificano, la **premotoria** recluta i muscoli utili e inibisce gli altri (circuiti GABAergici), la **motoria primaria** (giro **precentrale**) manda il singolo comando a ogni unità motoria.',
      puntiChiave: ['Sensitiva: primaria → secondaria → associative', 'Homunculus', 'Motoria: associative → premotoria → primaria', 'Postcentrale vs precentrale'] },
    { domanda: 'Descrivi le lamine di Rexed.',
      risposta: 'La sostanza grigia del midollo è divisa in **10 lamine**, dalla 1 alla 9 in senso **dorso-ventrale**, più la 10 attorno al canale centrale. **Lamina 1**: zona marginale di passaggio. **Lamina 2** (**sostanza gelatinosa di Rolando**): secondi neuroni del **dolore**. **Lamine 3–4** (nucleo proprio): secondi neuroni per tatto epicritico, protopatico e dolore; per questo il **massaggio** attenua il dolore; da qui parte lo **spinotalamico**. **Lamine 5–6**: viscerocettivi e **interneuroni**. **Lamina 7**: zona intermedia. **Lamine 8–9**: **motoneuroni** somatotopici. **Lamina 10**: commessura grigia, **decussazione**.',
      puntiChiave: ['10 lamine dorso-ventrali', 'Lamina 2 = gelatinosa di Rolando', 'Lamine 3–4 e massaggio', '8–9 motoneuroni, 10 decussazione'] },
    { fonte: INT, domanda: '➕ Descrivi la circolazione del liquor e le meningi.',
      risposta: 'Il liquor è prodotto nei ventricoli (il testo indica le cellule ependimali; i manuali i **plessi corioidei**). Dai **ventricoli laterali** passa nei **forami di Monro** al **III ventricolo**, poi nell\'**acquedotto di Silvio** al **IV ventricolo**. Da qui scende nel canale centrale ed esce dalle aperture di **Magendie** e **Luschka** nello **spazio subaracnoideo**, tra **aracnoide** e **pia madre**. È riassorbito dai **villi aracnoidei** nei **seni venosi** della **dura madre**. Le meningi, dall\'esterno: dura, aracnoide, pia.',
      puntiChiave: ['Laterali → Monro → III → Silvio → IV', 'Magendie e Luschka', 'Spazio subaracnoideo', 'Villi aracnoidei e seni venosi', 'Dura, aracnoide, pia'] }
  ];

  /* ======================================================================
     TRAPPOLE
     ====================================================================== */
  var TRAPPOLE = [
    { a: 'Radice dorsale (posteriore)', b: 'Radice ventrale (anteriore)', differenza: 'La **dorsale** è **sensitiva** e porta in **entrata**. La **ventrale** è **motoria** e porta in **uscita**. Si uniscono solo dopo, nel nervo misto.' },
    { a: 'Ganglio della radice dorsale', b: 'Corno posteriore', differenza: 'Il **ganglio** sta **fuori** dal midollo, nel **SNP**, e contiene il corpo del 1° neurone. Il **corno posteriore** sta **dentro** il midollo (SNC) e contiene i 2° neuroni.' },
    { a: 'Cellula di Schwann', b: 'Oligodendrocita', differenza: '**Schwann**: mielina nel **SNP**, ➕ un tratto di un solo assone. **Oligodendrocita**: mielina nel **SNC**, avvolge **più assoni**.' },
    { a: 'Riflesso monosinaptico', b: 'Riflesso polisinaptico', differenza: '**Mono**: una sola sinapsi, neurone sensitivo → motoneurone (patellare). **Poli**: uno o più **interneuroni** (retrazione).' },
    { a: 'Sensibilità epicritica', b: 'Sensibilità protopatica', differenza: '**Epicritica**: fine e discriminativa (polpastrelli, lingua). **Protopatica**: grossolana (dorso), legata a temperatura e dolore.' },
    { a: 'Fusi neuromuscolari', b: 'Organi tendinei', differenza: 'I **fusi** stanno nel **muscolo** e sentono **allungamento/contrazione**. Gli **organi tendinei** stanno nel **tendine** e sentono la **tensione**.' },
    { a: 'Giro postcentrale', b: 'Giro precentrale', differenza: '**Post**centrale = **dietro** la scissura centrale = area **sensitiva** primaria. **Pre**centrale = **davanti** = area **motoria** primaria.' },
    { a: 'Gerarchia sensitiva', b: 'Gerarchia motoria', differenza: '**Sensitiva**: dallo **specifico al generale** (primaria → secondaria → associative). **Motoria**: dal **generale allo specifico** (associative → premotoria → primaria).' },
    { termini: ['Peduncoli superiori', 'Peduncoli medi', 'Peduncoli inferiori'], differenza: 'Stesso ordine dall\'alto: **superiori → mesencefalo**, **medi → ponte**, **inferiori → bulbo**.' },
    { a: 'Vie omolaterali (dirette)', b: 'Vie controlaterali (crociate)', differenza: '**Omolaterali**: gestiscono lo **stesso lato**. **Controlaterali**: incrociano la linea mediana e gestiscono il lato **opposto**; sono la **maggioranza**.' },
    { a: 'Sostanza gelatinosa di Rolando', b: 'Scissura di Rolando', differenza: 'La **sostanza gelatinosa** è la **lamina 2** del **midollo** (dolore). La **scissura** è il solco **centrale** della **corteccia**, tra giro pre- e postcentrale.' },
    { a: 'III ventricolo', b: 'IV ventricolo', differenza: 'Il **III** sta nel **diencefalo**. Il **IV** sta tra **tronco e cervelletto** e continua nel canale centrale.' },
    { termini: ['SNC', 'SNP', 'SNA'], differenza: '**SNC**: encefalo e midollo. **SNP**: nervi e gangli fuori dal SNC. **SNA**: controllo **involontario**, integrato con gli altri.' },
    { fonte: INT, a: 'Broca', b: 'Wernicke', differenza: '➕ **Broca** (frontale): **produrre** il linguaggio. **Wernicke** (temporale): **capire** il linguaggio.' },
    { fonte: INT, a: 'Simpatico', b: 'Parasimpatico', differenza: '➕ **Simpatico** (T1–L2): lotta o fuga, cuore veloce, pupilla dilatata. **Parasimpatico** (tronco e S2–S4): riposo e digestione, cuore lento, pupilla ristretta.' },
    { fonte: INT, a: 'Inibizione reciproca', b: 'Riflesso estensore crociato', differenza: '➕ **Inibizione reciproca**: si rilassa l\'antagonista dello **stesso lato**. **Estensore crociato**: si estende l\'arto del lato **opposto**.' }
  ];

  ANATOMIA.registra({
    id: 'nervoso',
    numero: 6,
    titolo: 'Sistema nervoso',
    colore: '#5f7d14',
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17c-2.5 0-4-2-4-4.5 0-1.5.7-2.7 1.8-3.4C5 6.6 7 4.5 9.5 4.5c.9-1 2.3-1.6 3.9-1.6 2.6 0 4.8 1.8 5.3 4.3 1.5.7 2.3 2.1 2.3 3.8 0 2.5-2 4.5-4.5 4.5H13"/><path d="M13 15.5V21"/><path d="M8.5 9.5c1.2 0 2.2.7 2.5 1.8M14 7c.9.6 1.3 1.7 1 2.8"/></svg>',
    integrazioni: true,
    fonti: [
      { nome: '📘 Il tuo testo', dettaglio: 'Documento «neuro» (materiale/neuro.pdf), 5 paragrafi: è la parte principale di ogni capitolo.' },
      { nome: 'Conoscenze di anatomia e fisiologia di livello universitario', dettaglio: 'Usate per tutte le integrazioni ➕: nomi dei nervi cranici, vescicole, forami e meningi, lobi e aree (Broca, Wernicke, Brodmann), glia, sinapsi e potenziale d\'azione, plessi e dermatomi, vie e decussazioni, simpatico e parasimpatico, neuroingegneria.' },
      { nome: 'OpenStax, Anatomy and Physiology 2e, capitoli 12–16', dettaglio: 'Testo di riferimento consigliato per controllare le integrazioni.', url: 'https://openstax.org/details/books/anatomy-and-physiology-2e' },
      { nome: 'Wikipedia (voci italiane e inglesi sul sistema nervoso)', dettaglio: 'Per un controllo rapido di nomi e numeri.', url: 'https://it.wikipedia.org/wiki/Sistema_nervoso' }
    ],
    notaFonti: 'Onestà sulle fonti: durante la preparazione OpenStax e Wikipedia non erano raggiungibili dalla rete. Le integrazioni ➕ sono quindi scritte da conoscenze standard di anatomia di primo anno, non copiate da una pagina precisa. Sono nozioni classiche, ma controllale sul tuo libro o su OpenStax prima dell\'esame.',
    teoria: TEORIA,
    schemi: SCHEMI,
    flashcard: FLASHCARD,
    quiz: QUIZ,
    domandeEsame: ESAME,
    trappole: TRAPPOLE
  });
})();
