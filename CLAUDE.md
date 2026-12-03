# Parziale di Anatomia — sito di studio

Sito statico per preparare il parziale di Anatomia. Fonte dei contenuti: `materiale/anatomia.pdf`;
per la sezione `nervoso` la fonte principale è `materiale/neuro.pdf` (vedi l'eccezione più sotto).

## Come si apre
- Doppio clic su `index.html` (protocollo `file://`), oppure
- `python3 -m http.server 8000` nella cartella del progetto → http://localhost:8000

## Vincoli tecnici (non negoziabili)
- Solo HTML, CSS e JavaScript vanilla. Niente framework, npm, build, CDN o font esterni: deve funzionare offline.
- Niente `fetch` (non funziona con `file://`) e niente moduli ES. Gli script si caricano con `<script src>` classici, in ordine, da `index.html`.
- I dati stanno in file `.js` che si registrano con `ANATOMIA.registra({...})` (definito in `js/data/_registro.js`).
- Gli schemi interattivi sono stringhe SVG **dentro i file dati**, non file esterni: un SVG caricato con `<img>` non è cliccabile e con `file://` non si può leggere via fetch. `assets/svg/` contiene solo grafica statica (es. favicon).

## Struttura
```
index.html
css/style.css
js/data/_registro.js        crea window.ANATOMIA e ANATOMIA.registra()
js/data/<argomento>.js      un file per apparato (vedi formato sotto)
js/components/progresso.js  localStorage (sempre in try/catch) + calcolo percentuali
js/components/diagramma.js  schemi cliccabili, nascondi etichette, animazioni a passi
js/components/quiz.js       quiz: multipla, verofalso, associa, clicca
js/components/flashcard.js  mazzo con flip, "Lo so" / "Da ripassare"
js/components/ricerca.js    ricerca, glossario (dai grassetti della teoria), note del prof, evidenziazione
js/components/esame.js      simulazione d'esame (estrazione bilanciata, timer, voto, revisione)
js/pwa.js                   manifest + service worker, solo se http(s) (con file:// non fa nulla)
js/app.js                   router a hash + rendering pagine (caricato per ultimo)
manifest.webmanifest, sw.js  app installabile; sw.js elenca i file da tenere offline
assets/svg/, assets/icone/  grafica statica
materiale/anatomia.pdf      fonte dei contenuti
materiale/neuro.pdf         fonte della sezione nervoso
```
Rotte: `#/` (home), `#/<id>` (= teoria), `#/<id>/<scheda>` con scheda ∈ `teoria | schemi | flashcard | quiz | esame | trappole`,
`#/<id>/teoria/<capitolo>?q=<termine>` (salto ed evidenziazione), `#/<id>/flashcard/<indice>`,
`#/esame` (simulazione), `#/ripasso`, `#/cerca/<termine>`, `#/glossario`, `#/note`.
I nomi `esame`, `ripasso`, `cerca`, `glossario`, `note` sono riservati: non usarli come id di sezione.
Glossario e note si costruiscono da soli dai dati: i grassetti della teoria diventano voci del glossario,
i blocchi `verifica` finiscono nelle Note del prof. Istruzioni per l'utente e per aggiungere domande: `README.md`.
Per aggiungere un argomento: crea `js/data/<id>.js` e aggiungi il suo `<script>` in `index.html` prima di `js/app.js`;
aggiungilo anche all'elenco `FILE` di `sw.js`. Dopo ogni modifica ai file del sito aumenta `VERSIONE` in `sw.js`.
Pubblicazione: repository GitHub `fiof-07/anatomia` (GitHub Pages, ramo `main`), senza `materiale/`.

## Regole sui contenuti (valide per tutti i passi)
1. **I contenuti vengono solo dal PDF.** Non aggiungere argomenti, strutture o dettagli che non ci sono.
2. **Se un dato del PDF diverge dai testi standard**, riporta il dato del PDF e aggiungi un box `verifica` ("⚠️ Da verificare sul libro") con la versione dei testi.
3. **Ignora i refusi di trascrizione che il PDF stesso segnala** (es. "processo psicoideo", "onda addominale", "vela a casa", "timore", "C2 C3"): usa sempre la forma corretta.
4. **Italiano, tono da professore chiaro, frasi brevi, termini chiave in grassetto** (`**così**` nei testi dei dati).
5. **Schemi SVG originali e semplici.** Ogni struttura ha `data-part` in kebab-case. Etichette leggibili su telefono (testo ≥ 18 unità in un viewBox largo ~400–600, tratto spesso, contrasto alto).
6. **Ogni domanda di quiz ha una `spiegazione`** coerente con la teoria dello stesso argomento.

### Eccezione: sezione `nervoso` (Sistema nervoso)
Solo per questa sezione il testo (`materiale/neuro.pdf`) può essere **integrato** con altre fonti affidabili
(conoscenze universitarie di anatomia; OpenStax Anatomy and Physiology 2e e Wikipedia se raggiungibili).
- Ogni blocco ha un badge **📘 Dal tuo testo** o **➕ Integrazione**: si ottiene con `fonte: 'integrazione'` sul blocco
  (o sul capitolo, come valore predefinito); senza campo vale "testo". La sezione ha `integrazioni: true`.
- In cima alla sezione un filtro permette di vedere tutto o solo il testo.
- Le integrazioni completano e collegano il testo: livello primo anno, frasi brevi, mai la parte principale.
- Anche flashcard, quiz, domande d'esame e trappole hanno `fonte`; la simulazione d'esame può escludere le integrazioni.
- Le fonti usate stanno in `fonti: [{ nome, dettaglio, url }]` (+ `notaFonti`) e compaiono nella pagina Note del prof.
- Le regole 2–6 restano valide; dove il testo diverge dai manuali resta il box `verifica`.

## Formato dati
Tutti i campi testuali accettano `**grassetto**`. L'HTML viene sempre fatto escape: non inserire tag nei testi (tranne `svg` e `icona`, che sono markup SVG).

```js
ANATOMIA.registra({
  id: 'digerente',                 // kebab-case, usato nell'URL
  numero: 1,                       // ordine in home e sidebar
  titolo: 'Apparato digerente',
  colore: '#c2621a',               // accento dell'apparato (testo bianco sopra deve restare leggibile)
  icona: '<svg viewBox="0 0 24 24">…</svg>',  // usa currentColor

  teoria: [                        // capitoli
    { titolo: 'Lo stomaco', blocchi: [
      { tipo: 'p', testo: '…' },
      { tipo: 'sottotitolo', testo: '…' },             // titoletto interno al capitolo
      { tipo: 'lista', ordinata: false, voci: ['…', '…'] },
      { tipo: 'ricorda', testo: '…' },                 // box "Ricorda"
      { tipo: 'verifica', testo: 'dato del PDF', testi: 'versione dei testi standard' }, // box ⚠️
      { tipo: 'tabella', titolo: '…', intestazioni: ['A', 'B'], righe: [['…', '…']] },   // su telefono diventa a schede
      { tipo: 'collegamento', testo: '…', link: 'cardiovascolare/teoria/11', etichetta: '…' } // rimando a un'altra sezione
    ]}
  ],

  schemi: [
    { id: 'stomaco', titolo: '…', descrizione: '…',
      svg: '<svg viewBox="…">… <path data-part="fondo" …/> … <g class="etichette"><text data-label-for="fondo">Fondo</text></g></svg>',
      parti: { 'fondo': { nome: 'Fondo', descrizione: '…' } },  // una voce per ogni data-part
      animazioni: [                                              // opzionali
        { id: 'percorso-cibo', titolo: '…', passi: [
          { evidenzia: ['esofago'], didascalia: '…' },
          { evidenzia: ['corpo'], percorso: 'path-cibo', didascalia: '…' },  // pallino lungo <path id="path-cibo">
          { evidenzia: ['x'], percorso: ['p1', 'p2'], da: 0.2, a: 0.6, didascalia: '…' }, // più pallini insieme, tratto 20%→60%
          { evidenzia: ['x'], slider: 60, durataSlider: 1500, didascalia: '…' },  // porta lo slider (o l'interruttore: indice) a quel valore
          { evidenzia: [], percorso: ['p1', 'p2'], colore: ['venoso', 'arterioso'], // colore del pallino (uno o per pallino)
            durata: 3000,                                   // ms del movimento (pause visibili); Play aspetta di conseguenza
            stati: { aperta: ['valvola-x'], chiusa: ['valvola-y'], contratta: ['atrio-z'], piena: ['coronarie'] },
            didascalia: '…' }                               // stati → classi CSS "stato-<nome>" sulle parti, solo per quel passo
        ], attenua: false }                                 // attenua: false → non sbiadire le parti non evidenziate
      ],
      slider: {                                             // opzionale: animazione continua controllata da uno slider
        etichetta: 'Pronazione', min: 0, max: 100, passo: 1, valore: 0, unita: '%', estremi: ['Supinazione', 'Pronazione'],
        applica: function (svg, valore) { /* modifica l'SVG */ return 'didascalia per questo valore'; }
      }
      // in alternativa all'intervallo, un interruttore a pulsanti:
      // slider: { etichetta: 'Che cosa sto facendo?', opzioni: ['Respiro', 'Deglutisco'], valore: 0, applica: function (svg, indice) {…} }
    }
  ],
  // descrizione delle parti: "\n" va a capo (es. Origine / Inserzione / Azione).
  // Valvole con stati aperta/chiusa: aggiungere pathLength="100" al path (il varco usa stroke-dasharray).
  // Colori dei pallini (campo `colore`): venoso, arterioso, o2, co2, preurina, p-rbc, p-prot, p-alb, p-acqua, liquor, impulso.
  // Stati extra: acceso (bordo spesso + alone), rilassata (tratteggio). Viste alternative nello stesso SVG:
  // gruppi <g data-vista="…"> mostrati/nascosti da applica con la classe `vista-nascosta`.
  // Percorsi di flusso sempre animati: <path class="flusso aria|bolo"> + classe "visibile" (es. impostata da applica).
  // Nell'SVG: le etichette stanno in <g class="etichette"> (vengono nascoste in modalità autointerrogazione);
  // i path delle animazioni hanno un id e class="percorso" (invisibili finché non servono).
  // Classi delle parti (vedi css/style.css): forme piene `tono-2`, `tono-3`, `scuro`, `fondo`,
  // colori di categoria `colore-1…6`, sangue `venoso` / `arterioso`, `velato` (semitrasparente), `tratteggiato`;
  // parti fatte di solo tratto (tubi, dotti, pieghe) `tratto` + spessore `w3…w34` (+ `marcato` per tratti scuri);
  // margini tratteggiati `linea`. Un <g data-part> colora tutti i figli; dentro un <g> si può aggiungere
  // <rect class="hit"> trasparente per allargare l'area di tocco.
  // Decorazioni non interattive: `deco`, `deco-scuro`, `deco-evidenza`, `deco-linea`, `deco-tratteggio`,
  // testi `deco-testo` e `titolo-vista` (fuori da .etichette: restano visibili anche in autointerrogazione).
  // Helper condivisi in ANATOMIA.svgUtil: svg(), et(x, y, 'riga1|riga2', {per, ancora}), guida('x1,y1 x2,y2'), etichette(), puntini().

  flashcard: [ { fronte: '…', retro: '…' } ],

  quiz: [
    { tipo: 'multipla',  domanda: '…', opzioni: ['A', 'B', 'C', 'D'], corretta: 0, spiegazione: '…' },
    { tipo: 'verofalso', domanda: '…', vero: false, spiegazione: '…' },
    { tipo: 'associa',   domanda: '…', coppie: [ { sinistra: '…', destra: '…' } ], spiegazione: '…' },
    { tipo: 'clicca',    domanda: '…', schema: 'stomaco', parte: 'piloro', spiegazione: '…' }
  ],

  domandeEsame: [ { domanda: '…', risposta: 'risposta modello', puntiChiave: ['…'] } ],

  trappole: [
    { a: 'concetto A', b: 'concetto B', differenza: '…' },
    { termini: ['A', 'B', 'C', 'D'], differenza: '…' }   // gruppo di più concetti
  ]
});
```
`corretta` è l'indice nell'array originale: le opzioni vengono mescolate a runtime.

## Stile e animazioni
- Sfondo chiaro, font di sistema 17–18px, un colore accento per apparato (variabile CSS `--accento`), card arrotondate.
- Responsive: sidebar su desktop, menu a scomparsa su telefono. Tema scuro automatico (`prefers-color-scheme`).
- Animazioni leggere (comparsa allo scroll, flip flashcard, evidenziazione parti, feedback verde/rosso, barre animate). Tutte disattivate con `prefers-reduced-motion`.

## Controlli di qualità dei dati
- Ogni `data-part` ha una voce in `parti` e un'etichetta; ogni `clicca` punta a uno schema e a un `data-part` esistenti.
- `multipla`: opzioni tutte diverse, una sola corretta; `associa`: voci di sinistra e di destra tutte diverse.
- Le spiegazioni non devono contraddire la teoria della stessa sezione.

## Verifica prima di chiudere un passo
Avvia `python3 -m http.server 8000`, apri ogni scheda di ogni argomento e le pagine trasversali, controlla zero errori in console. Prova anche l'apertura con `file://`, la larghezza 390px (nessuno scorrimento orizzontale), il tema scuro e `prefers-reduced-motion`.
