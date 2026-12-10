# Check-up Bandi Regione Calabria · Osservatorio Italia

Versione statica e mantenibile del portale di orientamento dello Studio Legale Proni. Il sito mantiene il check-up regionale Calabria e affianca un osservatorio iniziale dei principali incentivi nazionali e di alcune misure regionali.

## Cosa contiene

- landing page e questionario Calabria in tre passaggi, con esito motivato e punti da verificare;
- osservatorio separato, raggiungibile da `#osservatorio`, con schede nazionali e schede Calabria importate dal catalogo regionale;
- filtri gerarchici per regione e provincia, più ricerca libera per città e CAP e filtro per stato o parola chiave;
- schede con titolo, ente/fonte, stato, beneficiari, importi o soglie, termine o condizione di chiusura, data di controllo e URL ufficiale;
- misure nazionali mantenute nei risultati anche quando viene selezionato un territorio;
- messaggi espliciti quando una città o un CAP non possono essere abbinati in modo puntuale, oppure quando non ci sono risultati;
- avvertenza costante: l’osservatorio è orientativo e non dichiara l’ammissibilità definitiva né garantisce un contributo;
- copia e download locale del riepilogo del check-up;
- nessun invio automatico, cookie di profilazione, analytics o `localStorage`.

## Catalogo osservatorio

`observatory.js` contiene esclusivamente il dataset e lo schema geografico iniziale ed espone:

```js
window.ITALY_OBSERVATORY = {
  checkedAt,
  sourceIndex,
  regions,
  statusLegend,
  entries
};
```

Ogni voce di `entries` usa, tra gli altri, `title`, `sourceName`, `status`, `beneficiaries`, `amount`, `deadline`, `statusUpdated`, `sourceUrl`, `applicationUrl` e `eligibility`. La geografia è descritta da:

```js
eligibility: {
  level: "national" | "regional",
  regions: [],
  provinces: [],
  cities: [],
  capPrefixes: [],
  note: "..."
}
```

`app.js` legge questo contratto e si occupa di rendering e filtri: aggiornare o aggiungere schede non richiede di riscrivere la logica dell’interfaccia. Il catalogo è locale, curato manualmente e datato: il controllo corrente è **10 dicembre 2026**. Non simula un aggiornamento in tempo reale. Le fonti ufficiali devono essere riaperte prima di presentare una domanda.

Le schede nazionali usano `level: "national"`; quelle regionali indicano il perimetro conosciuto. Se una fonte non arriva al livello di città o CAP, l’osservatorio lo dichiara e non usa il CAP come prova di ammissibilità. Per la ZES 2026, ad esempio, l’elenco delle regioni riguarda le zone assistite della Carta degli aiuti 2022–2027 e non equivale all’ammissione automatica di ogni comune.

I file hanno responsabilità separate:

- `catalog.js`: catalogo ufficiale curato per il check-up Calabria;
- `observatory.js`: dati e fonti dell’osservatorio nazionale;
- `app.js`: questionario Calabria e logica dell’osservatorio;
- `index.html` / `styles.css`: struttura e presentazione delle due esperienze.

## Avvio locale

Non ci sono dipendenze da installare. Dalla root del repository:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Poi aprire `http://localhost:4173`.

## Prima della pubblicazione

1. Riesaminare `catalog.js` e `observatory.js` a ogni aggiornamento delle fonti istituzionali. Mantenere stato, URL ufficiale e data di controllo coerenti con la pagina consultata.
2. Verificare in particolare termini, zone assistite e condizioni delle misure territoriali: una regione, una provincia o un CAP non dimostrano da soli l’ammissibilità.
3. Impostare `CALENDAR_URL` in `app.js` con il link reale del calendario dello Studio. Se resta vuoto, il pulsante propone una richiesta manuale via email: non viene simulata alcuna prenotazione.
4. Validare con lo Studio il testo privacy, il titolare, i tempi di conservazione e i servizi esterni coinvolti.
5. Eseguire test su mobile, tastiera, lettore di schermo e sui link ufficiali prima di sostituire il portale pubblico.

Il motore resta volutamente trasparente: offre una prima bussola, mostra le fonti e indica cosa controllare; non sostituisce l’avviso vigente, l’istruttoria dell’ente o una verifica professionale.
