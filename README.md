# Check-up Bandi Regione Calabria

Versione statica e mantenibile del portale di preselezione dello Studio Legale Proni.

## Cosa cambia

- landing page più chiara, con promessa, tempi e limiti del servizio visibili prima del questionario;
- questionario in tre passaggi, con domande condizionali e progressivo leggibile;
- riepilogo orientativo con motivo del percorso e punti da verificare;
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

1. Sostituire i percorsi descrittivi in `app.js` con il catalogo effettivo dei bandi: denominazione ufficiale, fonte, link, data di aggiornamento, requisiti, scadenza e regole testate.
2. Impostare `CALENDAR_URL` in `app.js` con il link reale del calendario Google Meet dello Studio. Se resta vuoto, il pulsante propone una richiesta manuale via email.
3. Validare con lo Studio il testo privacy, il titolare, i tempi di conservazione e i servizi esterni coinvolti.
4. Eseguire test su mobile, tastiera e lettore di schermo prima di sostituire il portale pubblico.

Il motore presente in questa prima iterazione è volutamente trasparente: suggerisce un **percorso di verifica**, non inventa nomi, importi o scadenze di bandi non ancora collegati a fonti ufficiali.
