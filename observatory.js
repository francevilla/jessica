/*
 * Osservatorio iniziale dei principali incentivi italiani.
 *
 * È un catalogo statico curato da fonti istituzionali, non un elenco esaustivo
 * e non una verifica automatica dell'ammissibilità. La geografia descrive il
 * perimetro territoriale della misura: per gli strumenti nazionali la scheda
 * resta visibile anche quando l'utente compila regione, provincia, città o CAP.
 */
(() => {
  "use strict";

  const CHECKED_AT = "10 dicembre 2026";

  const REGIONS = {
    Abruzzo: ["Chieti", "L'Aquila", "Pescara", "Teramo"],
    Basilicata: ["Matera", "Potenza"],
    Calabria: ["Catanzaro", "Cosenza", "Crotone", "Reggio Calabria", "Vibo Valentia"],
    Campania: ["Avellino", "Benevento", "Caserta", "Napoli", "Salerno"],
    "Emilia-Romagna": ["Bologna", "Ferrara", "Forlì-Cesena", "Modena", "Parma", "Piacenza", "Ravenna", "Reggio Emilia", "Rimini"],
    "Friuli-Venezia Giulia": ["Gorizia", "Pordenone", "Trieste", "Udine"],
    Lazio: ["Frosinone", "Latina", "Rieti", "Roma", "Viterbo"],
    Liguria: ["Genova", "Imperia", "La Spezia", "Savona"],
    Lombardia: ["Bergamo", "Brescia", "Como", "Cremona", "Lecco", "Lodi", "Mantova", "Milano", "Monza e della Brianza", "Pavia", "Sondrio", "Varese"],
    Marche: ["Ancona", "Ascoli Piceno", "Fermo", "Macerata", "Pesaro e Urbino"],
    Molise: ["Campobasso", "Isernia"],
    Piemonte: ["Alessandria", "Asti", "Biella", "Cuneo", "Novara", "Torino", "Verbano-Cusio-Ossola", "Vercelli"],
    Puglia: ["Bari", "Barletta-Andria-Trani", "Brindisi", "Foggia", "Lecce", "Taranto"],
    Sardegna: ["Cagliari", "Nuoro", "Oristano", "Sassari", "Sud Sardegna"],
    Sicilia: ["Agrigento", "Caltanissetta", "Catania", "Enna", "Messina", "Palermo", "Ragusa", "Siracusa", "Trapani"],
    Toscana: ["Arezzo", "Firenze", "Grosseto", "Livorno", "Lucca", "Massa-Carrara", "Pisa", "Pistoia", "Prato", "Siena"],
    "Trentino-Alto Adige": ["Bolzano", "Trento"],
    Umbria: ["Perugia", "Terni"],
    "Valle d'Aosta": ["Aosta"],
    Veneto: ["Belluno", "Padova", "Rovigo", "Treviso", "Venezia", "Verona", "Vicenza"]
  };

  const SOUTH_REGIONS = ["Abruzzo", "Basilicata", "Calabria", "Campania", "Molise", "Puglia", "Sardegna", "Sicilia"];
  // Per il credito ZES 2026 la fonte include le zone assistite di dieci regioni:
  // l'elenco regionale non significa che ogni comune o CAP sia automaticamente ammesso.
  const ZES_REGIONS = [...SOUTH_REGIONS, "Marche", "Umbria"];

  const STATUS_LEGEND = [
    { id: "open", label: "Aperto", description: "sportello o misura attiva" },
    { id: "preinfo", label: "Pre-informazione", description: "misura annunciata, termini da confermare" },
    { id: "review", label: "In valutazione", description: "domande o istruttoria in corso" },
    { id: "closed", label: "Chiuso / concluso", description: "presentazione terminata o sportello chiuso" }
  ];

  function nationalGeo() {
    return {
      level: "national",
      regions: [],
      provinces: [],
      cities: [],
      capPrefixes: [],
      note: "Territorio nazionale; restano da verificare i requisiti soggettivi e di progetto."
    };
  }

  function regionalGeo(regions, note = "Perimetro regionale: la scheda non indica un abbinamento puntuale per città o CAP.") {
    return { level: "regional", regions, provinces: [], cities: [], capPrefixes: [], note };
  }

  const NATIONAL_ENTRIES = [
    {
      id: "smart-start-italia",
      title: "Smart&Start Italia",
      status: "open",
      statusUpdated: "Attivo nella scheda Invitalia",
      sourceName: "Invitalia · MIMIT",
      category: "Startup e innovazione",
      beneficiaries: "Startup innovative di piccola dimensione, team e imprese estere che aprono una sede in Italia",
      amount: "Piani da €100.000 a €1,5 milioni; finanziamento a tasso zero fino all’80%, con maggiorazioni previste",
      deadline: "A sportello, senza scadenza indicata; domande in ordine di arrivo",
      summary: "Avvio e sviluppo di startup innovative ad alto contenuto tecnologico in tutte le regioni italiane.",
      checks: ["Startup iscritta o da costituire", "Contenuto tecnologico e innovativo", "Piano d’impresa e spese ammissibili"],
      eligibility: nationalGeo(),
      sourceUrl: "https://www.invitalia.it/incentivi-e-strumenti/smartstart-italia",
      applicationUrl: "https://invitalia-areariservata-fe.npi.invitalia.it/"
    },
    {
      id: "resto-al-sud-2",
      title: "Resto al Sud 2.0",
      status: "open",
      statusUpdated: "Attivo · apertura 15 ottobre 2025",
      sourceName: "Invitalia · Ministero del Lavoro",
      category: "Autoimpiego e nuove attività",
      beneficiaries: "Giovani tra 18 e 35 anni non compiuti inattivi, inoccupati, disoccupati, GOL o working poor",
      amount: "Voucher fino a €40.000, elevabile a €50.000; contributo dal 70% al 75% fino a €200.000",
      deadline: "A sportello, nei limiti delle risorse disponibili",
      summary: "Nuove iniziative di lavoro autonomo, impresa e libera professione nel Mezzogiorno.",
      checks: ["Età e condizione occupazionale", "Sede dell’iniziativa nel Mezzogiorno", "Settore non agricolo, pesca o acquacoltura"],
      eligibility: regionalGeo(SOUTH_REGIONS),
      sourceUrl: "https://www.invitalia.it/incentivi-e-strumenti/resto-al-sud-20",
      applicationUrl: "https://invitalia-areariservata-fe.npi.invitalia.it/"
    },
    {
      id: "nuova-sabatini",
      title: "Beni strumentali – Nuova Sabatini",
      status: "open",
      statusUpdated: "Ultima modifica della scheda: 16 novembre 2026",
      sourceName: "MIMIT",
      category: "Investimenti produttivi e digitale",
      beneficiaries: "Micro, piccole e medie imprese con sede legale o unità locale in Italia",
      amount: "Finanziamento da €20.000 a €4 milioni; contributo ministeriale calcolato su tassi convenzionali",
      deadline: "Fino a esaurimento delle risorse; rifinanziata per 2026 e 2027",
      summary: "Acquisto o leasing di macchinari, impianti, beni produttivi, hardware, software e tecnologie digitali.",
      checks: ["PMI regolarmente costituita", "Beni nuovi e correlati all’attività", "Finanziamento bancario o leasing aderente"],
      eligibility: nationalGeo(),
      sourceUrl: "https://www.mimit.gov.it/it/incentivi/agevolazioni-per-gli-investimenti-delle-pmi-in-beni-strumentali-nuova-sabatini",
      applicationUrl: "https://benistrumentali.dgiai.gov.it/"
    },
    {
      id: "zes-unica-2026",
      title: "Credito d’imposta per investimenti nella ZES unica 2026",
      status: "review",
      statusUpdated: "Comunicazione ordinaria chiusa il 30 maggio 2026; integrazione 2026 prevista dal 3 al 17 gennaio 2027 per chi ha comunicato l’investimento",
      sourceName: "Agenzia delle Entrate",
      category: "Investimenti e credito d’imposta",
      beneficiaries: "Imprese che realizzano investimenti in beni strumentali per strutture produttive nelle zone assistite della ZES unica",
      amount: "Progetti da almeno €200.000; limite massimo per progetto €100 milioni; plafond 2026 €2,3 miliardi",
      deadline: "Investimenti dal 1 gennaio al 31 dicembre 2026; comunicazione 31 marzo–30 maggio 2026; integrativa 3–17 gennaio 2027 per chi ha già inviato la comunicazione",
      summary: "Credito d’imposta per strutture produttive nelle zone assistite ZES e nelle aree ammesse dalla Carta degli aiuti.",
      checks: ["Comune o area ricompresa nelle zone assistite", "Investimento e struttura produttiva ammissibili", "Comunicazione già inviata, certificazione delle spese e comunicazione integrativa"],
      eligibility: regionalGeo(ZES_REGIONS, "Solo zone assistite individuate dalla Carta degli aiuti a finalità regionale 2022-2027; non tutti i comuni o CAP delle regioni elencate."),
      sourceUrl: "https://www.agenziaentrate.gov.it/portale/credito-d-imposta-per-investimenti-nella-zes-unica-zes-2026-/che-cos-imprese",
      applicationUrl: "https://www.agenziaentrate.gov.it/portale/credito-d-imposta-per-investimenti-nella-zes-unica-zes-2026-/"
    },
    {
      id: "transizione-5-0",
      title: "Nuovo Piano Transizione 5.0 – Iperammortamento",
      status: "open",
      statusUpdated: "Misura presente tra gli incentivi MIMIT 2026",
      sourceName: "MIMIT · GSE",
      category: "Transizione digitale ed energetica",
      beneficiaries: "Imprese che investono in beni strumentali tecnologicamente avanzati e autoproduzione da rinnovabili",
      amount: "Agevolazione fiscale e misure collegate: aliquote e requisiti da calcolare sul progetto",
      deadline: "Investimenti e comunicazioni secondo la disciplina vigente e la piattaforma GSE",
      summary: "Sostegno alla trasformazione digitale, all’efficienza energetica e alle tecnologie avanzate.",
      checks: ["Progetto di trasformazione misurabile", "Beni e risparmio energetico ammissibili", "Comunicazioni e certificazioni tecniche"],
      eligibility: nationalGeo(),
      sourceUrl: "https://www.mimit.gov.it/it/incentivi/nuovo-piano-transizione-5.0-iperammortamento",
      applicationUrl: "https://www.gse.it/servizi-per-te/imprese/nuovo-piano-transizione-5-0"
    },
    {
      id: "isi-2025",
      title: "Bando Isi 2025",
      status: "review",
      statusUpdated: "Calendario aggiornato; elenchi definitivi previsti il 26 gennaio 2027",
      sourceName: "INAIL",
      category: "Sicurezza sul lavoro",
      beneficiaries: "Imprese, anche individuali, e ETS limitatamente all’Asse 1.1 indicato dall’avviso",
      amount: "Fondo perduto da €5.000 a €130.000; 65%, 80% o aliquota prevista dall’asse",
      deadline: "Presentazione domande chiusa; perfezionamento e graduatorie secondo calendario regionale/provinciale",
      summary: "Progetti per migliorare salute e sicurezza sul lavoro, macchinari, amianto, modelli organizzativi e agricoltura.",
      checks: ["Asse di finanziamento", "Regole dell’avviso regionale/provinciale", "Punteggio soglia e documentazione"],
      eligibility: nationalGeo(),
      sourceUrl: "https://www.inail.it/portale/prevenzione-e-sicurezza/it/prevenzione-e-sicurezza/finanziamenti-per-la-sicurezza/incentivi-alle-imprese/bando-isi-2025.html",
      applicationUrl: "https://www.inail.it/nso-access-page/"
    },
    {
      id: "generazione-terra-2026",
      title: "Generazione Terra 2026",
      status: "review",
      statusUpdated: "Sportello chiuso il 19 giugno 2026; istruttoria successiva alla chiusura",
      sourceName: "ISMEA",
      category: "Agricoltura e ricambio generazionale",
      beneficiaries: "Giovani imprenditori agricoli e giovani startupper fino a 41 anni, con requisiti diversi per esperienza o titolo",
      amount: "Fino al 100% dell’acquisto del terreno; intervento massimo €1,5 milioni o €500.000 per startupper con titolo",
      deadline: "Domande 22 aprile–19 giugno 2026; pagina ufficiale da monitorare per la prossima edizione",
      summary: "Acquisto di terreni per ampliare un’azienda agricola o avviare una nuova iniziativa.",
      checks: ["Età e qualifica agricola", "Terreno e progetto aziendale", "Aree interne o montane e dotazione disponibile"],
      eligibility: nationalGeo(),
      sourceUrl: "https://www.ismea.it/Startup/GenerazioneTerra",
      applicationUrl: "https://sportello.ismea.it/"
    },
    {
      id: "facility-parco-agrisolare-2026",
      title: "Facility Parco Agrisolare",
      status: "closed",
      statusUpdated: "Avviso pubblicato il 24 febbraio 2026",
      sourceName: "GSE · MASAF",
      category: "Energia e agroindustria",
      beneficiaries: "Imprese agricole, zootecniche e agroindustriali secondo l’avviso PNRR",
      amount: "Dotazione €789 milioni; massimale di spesa per beneficiario fino a €2,26 milioni",
      deadline: "Domande 10 marzo–9 aprile 2026; termine scaduto",
      summary: "Impianti fotovoltaici su edifici a uso produttivo agricolo, zootecnico e agroindustriale.",
      checks: ["Settore agricolo, zootecnico o agroindustriale", "Impianto e spese ammissibili", "Completamento entro le scadenze PNRR"],
      eligibility: nationalGeo(),
      sourceUrl: "https://www.gse.it/servizi-per-te/news/facility-parco-agrisolare-pubblicati-l-avviso-e-il-regolamento-della-nuova-misura",
      applicationUrl: "https://areaclienti.gse.it/"
    },
    {
      id: "investimenti-sostenibili-4",
      title: "Investimenti sostenibili 4.0 – Bando 2026",
      status: "closed",
      statusUpdated: "Sportello chiuso il 7 ottobre 2026 per esaurimento delle risorse",
      sourceName: "MIMIT · Invitalia",
      category: "Digitale, green e competitività",
      beneficiaries: "Micro, piccole e medie imprese di Basilicata, Calabria, Campania, Molise, Puglia, Sicilia e Sardegna",
      amount: "Programmi da €750.000 a €5 milioni; agevolazione fino al 75% tra contributo e finanziamento agevolato",
      deadline: "Precompilazione dal 10 settembre 2026; invio dal 6 ottobre 2026; sportello chiuso il 7 ottobre 2026",
      summary: "Programmi innovativi, sostenibili e tecnologici per la trasformazione digitale e green delle PMI nelle regioni meno sviluppate del Mezzogiorno.",
      checks: ["La presentazione è chiusa; monitorare eventuali scorrimenti o nuove edizioni", "PMI localizzata in una regione ammessa", "Tecnologie abilitanti, sostenibilità e obbligo assicurativo da verificare"],
      eligibility: regionalGeo(SOUTH_REGIONS),
      sourceUrl: "https://www.mimit.gov.it/it/incentivi/investimenti-sostenibili-4-0-2026",
      applicationUrl: "https://www.invitalia.it/incentivi-e-strumenti/investimenti-sostenibili-40-bando-2026"
    },
    {
      id: "fondo-garanzia-pmi",
      title: "Fondo di garanzia per le PMI",
      status: "open",
      statusUpdated: "Misura presente tra gli incentivi MIMIT",
      sourceName: "MIMIT · Fondo di garanzia",
      category: "Garanzie e accesso al credito",
      beneficiaries: "PMI e professionisti secondo le regole del Fondo e della singola operazione",
      amount: "Garanzia pubblica sul finanziamento; percentuali e condizioni dipendono dall’operazione",
      deadline: "Operativo secondo le disposizioni vigenti e la banca o il confidi aderente",
      summary: "Facilita l’accesso al credito attraverso una garanzia pubblica, non è un contributo diretto.",
      checks: ["Dimensione e settore del richiedente", "Tipo di finanziamento", "Istruttoria della banca o del confidi"],
      eligibility: nationalGeo(),
      sourceUrl: "https://www.mimit.gov.it/it/incentivi/fondo-di-garanzia-per-le-pmi",
      applicationUrl: "https://www.fondidigaranzia.it/"
    }
  ];

  function fromCalabriaCatalog() {
    const entries = window.CALABRIA_BANDI?.entries || [];
    return entries.map((entry) => ({
      id: `calabria-${entry.id}`,
      title: entry.title,
      status: entry.status,
      statusUpdated: entry.statusUpdated,
      sourceName: "Calabria Europa · Regione Calabria",
      category: "Misura regionale Calabria",
      beneficiaries: entry.beneficiaries,
      amount: `${entry.amount}${entry.budget ? ` · ${entry.budget}` : ""}`,
      deadline: entry.deadline,
      summary: entry.summary,
      checks: entry.checks || [],
      eligibility: regionalGeo(["Calabria"]),
      sourceUrl: entry.sourceUrl,
      applicationUrl: entry.applicationUrl || ""
    }));
  }

  window.ITALY_OBSERVATORY = {
    checkedAt: CHECKED_AT,
    sourceIndex: "https://www.mimit.gov.it/it/incentivi-mise/incentivi-in-evidenza",
    regions: REGIONS,
    statusLegend: STATUS_LEGEND,
    entries: [...NATIONAL_ENTRIES, ...fromCalabriaCatalog()]
  };
})();
