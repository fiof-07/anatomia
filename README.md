# Parziale di Anatomia — sito di studio

Sito statico per preparare il parziale di Anatomia. I contenuti vengono da `materiale/anatomia.pdf`;
la sezione **Sistema nervoso** viene da `materiale/neuro.pdf`, con alcune integrazioni da altre fonti (vedi sotto).
Funziona **offline**: niente installazioni, niente internet, niente librerie esterne.

## Come si apre

**Modo 1 — doppio clic.** Apri la cartella e fai doppio clic su `index.html`. Si apre nel browser.

**Modo 2 — piccolo server locale** (utile se il browser blocca qualcosa con il doppio clic):

```bash
cd cartella-del-sito
python3 -m http.server 8000
```

Poi apri <http://localhost:8000> nel browser. Per fermare il server: `Ctrl + C`.

**Sul telefono, come app.** Apri https://fiof-07.github.io/anatomia/ e aggiungilo alla schermata Home:
iPhone (Safari) → pulsante Condividi → "Aggiungi alla schermata Home"; Android (Chrome) → ⋮ → "Installa app"
(o "Aggiungi a schermata Home"). Dopo la prima apertura funziona anche offline.

Il progresso (capitoli letti, flashcard sapute, errori, simulazioni) è salvato nel browser (`localStorage`).
Se cambi browser o cancelli i dati di navigazione, riparti da zero.

## Che cosa c'è

| Pagina | Indirizzo | A che cosa serve |
|---|---|---|
| Home | `#/` | Le 6 sezioni con la percentuale di completamento e gli strumenti |
| Sezione | `#/digerente`, `#/arto-superiore`, `#/cardiovascolare`, `#/respiratorio`, `#/urinario`, `#/nervoso` | Schede Teoria · Schemi · Flashcard · Quiz · Domande d'esame · Trappole |
| Simulazione d'esame | `#/esame` | Scegli argomenti e 15/30/45 domande (puoi escludere le integrazioni ➕); timer con pausa; voto in trentesimi alla consegna, risultato per argomento e revisione con link alla teoria |
| Ripasso mirato | `#/ripasso` | Domande sbagliate (quiz e simulazioni) e flashcard "Da ripassare" di ogni sezione |
| Ricerca | barra in alto · `#/cerca/<termine>` | Cerca in glossario, teoria, flashcard e schemi; il link porta al punto giusto ed evidenzia il termine |
| Glossario A–Z | `#/glossario` | Termini in grassetto della teoria, con la frase in cui compaiono |
| Note del prof | `#/note` | Tutti i box "⚠️ Da verificare sul libro" e l'elenco delle fonti delle integrazioni |

Indirizzi utili: `#/<sezione>/teoria/<n>?q=<termine>` apre il capitolo n (da 0) ed evidenzia il termine;
`#/<sezione>/flashcard/<n>` apre il mazzo partendo dalla carta n.

## Struttura dei file

```
index.html                 pagina unica: carica gli script in ordine
css/style.css              stile (tema chiaro/scuro, telefono, animazioni)
js/data/_registro.js       crea window.ANATOMIA, ANATOMIA.registra() e gli helper per gli SVG
js/data/<sezione>.js       contenuti di una sezione (teoria, schemi, flashcard, quiz, esame, trappole)
js/components/progresso.js salvataggio in localStorage
js/components/diagramma.js schemi cliccabili, animazioni a passi, slider e interruttori
js/components/quiz.js      quiz (multipla, vero/falso, associa, clicca)
js/components/flashcard.js mazzo di flashcard
js/components/ricerca.js   ricerca, glossario, note, evidenziazione
js/components/esame.js     simulazione d'esame
js/pwa.js                  app installabile (solo via http/https)
js/app.js                  router e pagine
manifest.webmanifest       nome e icone dell'app
sw.js                      copia offline del sito (aumenta VERSIONE dopo ogni modifica)
assets/svg/, assets/icone/ grafica statica (favicon, icone dell'app)
materiale/anatomia.pdf     fonte dei contenuti
materiale/neuro.pdf        fonte della sezione Sistema nervoso
```

Le regole sui contenuti (solo dal PDF, box "Da verificare", stile, schemi) e il formato completo dei dati
sono in **`CLAUDE.md`**.

## Sistema nervoso: 📘 testo e ➕ integrazioni

Solo in questa sezione il testo del corso è completato con argomenti presi da altre fonti
(nervi cranici, meningi, lobi, glia, potenziale d'azione, vie nervose, simpatico e parasimpatico, neuroingegneria…).

- Ogni blocco di teoria ha un'etichetta: **📘 Dal tuo testo** oppure **➕ Integrazione**. Lo stesso vale per flashcard, quiz, domande d'esame e trappole.
- In alto nella sezione c'è un filtro: **Tutto** oppure **📘 Solo il mio testo**. La scelta viene ricordata.
- Nella simulazione d'esame puoi spuntare **"Escludi le integrazioni ➕"**.
- Le fonti usate sono elencate nella pagina **Note del prof**.

Per segnare un nuovo elemento come integrazione aggiungi `fonte: 'integrazione'`
(nel file è abbreviato in `fonte: INT`). Senza il campo vale "dal tuo testo".

## Come aggiungere domande

Apri il file della sezione in `js/data/` (es. `js/data/digerente.js`) e cerca l'elenco `QUIZ`.
Aggiungi un oggetto prima della `]` finale, separato da una virgola. Ogni domanda **deve** avere una `spiegazione`.

```js
// risposta multipla: "corretta" è la posizione (da 0) della risposta giusta in "opzioni";
// le opzioni vengono mescolate automaticamente
{ tipo: 'multipla', domanda: 'Dove sbocca il dotto di Wharton?',
  opzioni: ['Caruncola sottolinguale', 'Vestibolo', 'Piega sottolinguale', 'Istmo delle fauci'], corretta: 0,
  spiegazione: 'Il dotto di **Wharton** sbocca alla **caruncola sottolinguale**.' },

// vero o falso
{ tipo: 'verofalso', domanda: 'Il rene sinistro è più alto del destro.', vero: true,
  spiegazione: 'Vero: a destra il **fegato** spinge il rene in basso.' },

// abbina le colonne: ogni voce di destra deve essere diversa
{ tipo: 'associa', domanda: 'Abbina ogni dotto alla ghiandola.',
  coppie: [ { sinistra: 'Stenone', destra: 'Parotide' }, { sinistra: 'Wharton', destra: 'Sottomandibolare' } ],
  spiegazione: '…' },

// clicca sullo schema: "schema" è l'id di uno schema della stessa sezione,
// "parte" è il valore di un data-part presente in quello schema
{ tipo: 'clicca', domanda: 'Indica il piloro.', schema: 'stomaco', parte: 'piloro',
  spiegazione: 'Il **piloro** regola il passaggio del chimo nel duodeno.' }
```

Allo stesso modo si aggiungono flashcard (`{ fronte, retro }` nell'elenco `FLASHCARD`), domande d'esame
(`{ domanda, risposta, puntiChiave: [...] }`) e trappole (`{ a, b, differenza }` oppure `{ termini: [...], differenza }`).
Nei testi `**così**` diventa grassetto; i grassetti della teoria finiscono automaticamente nel glossario.

Le nuove domande entrano da sole nei quiz, nella simulazione d'esame e nel ripasso mirato.
Dopo una modifica ricarica la pagina e controlla che la console del browser (F12) non mostri errori.

## Crediti

Schemi SVG originali, disegnati per questo sito. Nessuna immagine esterna, nessun font esterno.
