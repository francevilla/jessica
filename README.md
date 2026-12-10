# Check-up Bandi Regione Calabria

Versione statica e mantenibile del portale di preselezione dello Studio Legale Proni.

## Cosa cambia

- landing page più chiara, con promessa, tempi e limiti del servizio visibili prima del questionario;
- questionario in tre passaggi, con domande condizionali e progressivo leggibile;
- riepilogo orientativo con motivo del percorso e punti da verificare;
- catalogo curato da schede ufficiali Calabria Europa, con stato, beneficiari, importi/soglie, termini, fonte e data di controllo;
- copia e download locale del riepilogo;
- nessun invio automatico, cookie di profilazione, analytics o `localStorage`;
- informativa privacy riscritta per descrivere il comportamento effettivo della versione statica;
- struttura responsive e controlli di base per tastiera, focus, errori e lettori di schermo.

## Avvio locale

Non ci sono dipendenze da installare. Dalla root del repository:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Poi aprire `http://localhost:4173`.

## Prima della pubblicazione

1. Riesaminare `catalog.js` a ogni aggiornamento del portale Calabria Europa. Ogni scheda espone `status`, `lastVerified`, `sourceUrl`, `applicationUrl`, `beneficiaries`, `amount` e `deadline`; il controllo locale corrente è del 10 dicembre 2026.
2. Impostare `CALENDAR_URL` in `app.js` con il link reale del calendario Google Meet dello Studio. Se resta vuoto, il pulsante propone correttamente una richiesta manuale via email: non viene simulata alcuna prenotazione.
3. Validare con lo Studio il testo privacy, il titolare, i tempi di conservazione e i servizi esterni coinvolti.
4. Eseguire test su mobile, tastiera e lettore di schermo prima di sostituire il portale pubblico.

Il motore resta volutamente trasparente: suggerisce un **percorso di verifica**, mostra le fonti regionali come orientamento e non dichiara l’ammissibilità definitiva né garantisce un contributo.
