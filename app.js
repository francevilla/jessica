(() => {
  "use strict";

  // Inserire qui il link reale al calendario quando sarà disponibile.
  // Lasciando la stringa vuota, il pulsante resta una richiesta manuale via email.
  const CALENDAR_URL = "";

  const STEP_META = [
    {
      eyebrow: "PASSO 1 DI 3",
      title: "Inquadriamo il progetto",
      description: "Bastano tre risposte per iniziare."
    },
    {
      eyebrow: "PASSO 2 DI 3",
      title: "Affiniamo la verifica",
      description: "Vedrai solo i controlli collegati al tuo obiettivo."
    },
    {
      eyebrow: "PASSO 3 DI 3",
      title: "Prepariamo il riepilogo",
      description: "Un ultimo controllo, poi vedrai il tuo punto di partenza."
    }
  ];

  const LABELS = {
    applicant: {
      impresa: "Impresa già costituita",
      start: "Nuova attività",
      "ente-formazione": "Ente di formazione",
      "pa-ats": "PA o ATS"
    },
    calabria: { yes: "Sì, già presente", activate: "Sede da attivare", no: "No" },
    dimension: {
      micro: "Microimpresa",
      small: "Piccola impresa",
      medium: "Media impresa",
      large: "Media/grande impresa",
      "not-sure": "Dimensione da verificare"
    },
    objective: {
      investimenti: "Investimento produttivo o innovazione",
      digital: "Digitalizzazione aziendale",
      works: "Opere edili e ristrutturazione",
      energy: "Efficienza energetica o rinnovabili",
      tourism: "Struttura ricettiva",
      hiring: "Nuove assunzioni",
      gender: "Certificazione della parità di genere",
      startup: "Avvio di lavoro autonomo o impresa",
      "training-hiring": "Formazione prima dell’assunzione",
      "construction-training": "Formazione per l’edilizia",
      tis: "Assunzione di tirocinanti TIS nella PA",
      stabilize: "Stabilizzare contratti a termine",
      disability: "Centro polivalente per disabilità"
    },
    accommodation: { hotel: "Albergo", extra: "Struttura extra-alberghiera", second: "Seconde case da qualificare" },
    yesNo: { yes: "Sì", no: "No", unsure: "No / da verificare" }
  };

  // Il catalogo curato dal portale Calabria Europa è caricato da catalog.js.
  // CHECKUP_PROMPTS conserva i controlli orientativi del questionario; le schede ufficiali
  // vengono selezionate dopo l'esito e mostrano sempre stato, fonte e verifica.
  const OFFICIAL_CATALOG = window.CALABRIA_BANDI || { checkedAt: "non disponibile", entries: [] };

  const CHECKUP_PROMPTS = {
    investimenti: {
      title: "Investimenti produttivi e innovazione",
      description: "Un percorso da verificare quando il progetto punta a macchinari, processi, tecnologie o capacità produttiva.",
      checks: ["Sede o intervento localizzato in Calabria", "Spese ammissibili e soglie dell’avviso vigente", "Anzianità, copertura finanziaria e dimensione dell’impresa"]
    },
    digital: {
      title: "Digitalizzazione aziendale",
      description: "Il punto di partenza per progetti che introducono software, servizi digitali o tecnologie per rendere più efficiente l’attività.",
      checks: ["Connessione tra spesa prevista e attività dell’impresa", "Fornitori, tempi e documentazione tecnica", "Limiti e intensità dell’aiuto previsti dall’avviso"]
    },
    works: {
      title: "Opere edili e ristrutturazione",
      description: "Un percorso da approfondire quando i lavori sono funzionali a un investimento, a una struttura o a un’attività ammissibile.",
      checks: ["Funzionalità delle opere rispetto al progetto finanziato", "Titoli edilizi, preventivi e voci di spesa", "Eventuali requisiti aggiuntivi per soggetto e territorio"]
    },
    energy: {
      title: "Efficienza energetica e rinnovabili",
      description: "Per interventi che riducono i consumi o introducono impianti e tecnologie per l’energia.",
      checks: ["Diagnosi, baseline dei consumi e risultato atteso", "Caratteristiche tecniche dell’intervento", "Cumulo con altri incentivi e spese ammissibili"]
    },
    tourism: {
      title: "Strutture ricettive e ospitalità",
      description: "Un percorso da verificare per realizzare, migliorare o qualificare una struttura destinata all’accoglienza.",
      checks: ["Tipologia di struttura e destinazione dell’immobile", "Requisiti territoriali e autorizzativi", "Eventuale partenariato o ATS richiesto dall’avviso"]
    },
    hiring: {
      title: "Nuove assunzioni",
      description: "Per progetti di inserimento lavorativo in cui contratto, categoria della persona e settore fanno la differenza.",
      checks: ["Tipo e durata del contratto", "Profilo della persona da assumere", "Eventuali condizioni per filiera e territorio"]
    },
    gender: {
      title: "Parità di genere",
      description: "Un percorso dedicato all’adozione o al mantenimento di un sistema di certificazione della parità di genere.",
      checks: ["Dimensione e struttura dell’impresa", "Certificazione già presente o da ottenere", "Spese, soglie e documentazione richieste"]
    },
    startup: {
      title: "Avvio di lavoro autonomo o impresa",
      description: "Per chi sta trasformando un’idea in una nuova attività e deve verificare profilo, sede e spese di avvio.",
      checks: ["Condizione del proponente", "Forma e sede dell’attività", "Piano di spesa e requisiti personali previsti"]
    },
    "training-hiring": {
      title: "Formazione prima dell’assunzione",
      description: "Per percorsi in cui la formazione è legata a un successivo inserimento lavorativo.",
      checks: ["Aderenza ai requisiti del programma regionale", "Profilo e residenza dei partecipanti", "Impegno all’assunzione e documentazione dell’impresa"]
    },
    "construction-training": {
      title: "Formazione per l’edilizia",
      description: "Un percorso per enti e partenariati che organizzano formazione collegata al comparto edile.",
      checks: ["Accreditamento del soggetto proponente", "Presenza e ruolo dell’impresa partner", "Programma, destinatari e requisiti dell’avviso"]
    },
    tis: {
      title: "Assunzione di tirocinanti TIS nella PA",
      description: "Per le amministrazioni che valutano l’assunzione di persone provenienti dal percorso TIS.",
      checks: ["Profilo del tirocinante e titolo richiesto", "Soggetto pubblico e modalità di assunzione", "Dotazione e termini del programma vigente"]
    },
    stabilize: {
      title: "Stabilizzazione dei contratti a termine",
      description: "Per trasformare rapporti a termine in rapporti a tempo indeterminato, verificando persone e condizioni dell’avviso.",
      checks: ["Numero e storia dei rapporti da trasformare", "Tipo di trasformazione e termini", "Requisiti dell’impresa e della persona"]
    },
    disability: {
      title: "Centro polivalente per disabilità",
      description: "Per progetti presentati da un Comune capofila o da un’ATS che realizza un servizio territoriale.",
      checks: ["Composizione e ruolo dell’ATS", "Comune capofila e destinatari del servizio", "Intervento, autorizzazioni e spese previste"]
    }
  };

  const form = document.getElementById("questionnaire");
  if (!form) return;

  const steps = [...document.querySelectorAll(".form-step")];
  const projectDetails = document.getElementById("project-details");
  const reviewSummary = document.getElementById("review-summary");
  const results = document.getElementById("results");
  const resultContent = document.getElementById("result-content");
  const formErrors = document.getElementById("form-errors");
  const nextButton = document.getElementById("next-button");
  const submitButton = document.getElementById("submit-button");
  const backButton = document.getElementById("back-button");
  const toast = document.getElementById("toast");
  const state = { step: 1, draft: {}, summaryText: "" };

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function selectedValue(name) {
    const element = form.elements[name];
    if (!element) return "";
    if (element instanceof RadioNodeList) return element.value || "";
    return element.value || "";
  }

  function snapshotForm() {
    const formData = new FormData(form);
    const draft = {};
    for (const [key, value] of formData.entries()) {
      if (key !== "privacyConsent") draft[key] = value;
    }
    state.draft = { ...state.draft, ...draft };
    return state.draft;
  }

  function restoreDraft() {
    Object.entries(state.draft).forEach(([name, value]) => {
      const field = form.elements[name];
      if (!field) return;
      if (field instanceof RadioNodeList) {
        const radio = [...field].find((item) => item.value === value);
        if (radio) radio.checked = true;
      } else {
        field.value = value;
      }
    });
  }

  function getData() {
    const formData = new FormData(form);
    return Object.fromEntries(formData.entries());
  }

  function optionMarkup(name, label, options, help = "", required = true) {
    return `
      <div class="field-group">
        <label for="${name}">${label} ${required ? '<span class="required-mark" aria-hidden="true">*</span>' : '<span class="optional-label">facoltativo</span>'}</label>
        ${help ? `<p class="field-help">${help}</p>` : ""}
        <label class="select-wrap" data-field="${name}">
          <select id="${name}" name="${name}" ${required ? "required" : ""}>
            <option value="">Seleziona</option>
            ${options.map(([value, text]) => `<option value="${value}">${text}</option>`).join("")}
          </select>
          <span class="select-chevron" aria-hidden="true">⌄</span>
        </label>
        <p class="field-error" data-error-for="${name}" hidden></p>
      </div>`;
  }

  function radioMarkup(name, label, options, help = "", required = true) {
    return `
      <fieldset class="field-group">
        <legend>${label} ${required ? '<span class="required-mark" aria-hidden="true">*</span>' : '<span class="optional-label">facoltativo</span>'}</legend>
        ${help ? `<p class="field-help">${help}</p>` : ""}
        <div class="choice-stack" data-field="${name}">
          ${options.map(([value, text, note]) => `<label class="choice-line"><input type="radio" name="${name}" value="${value}" ${required ? "required" : ""} /><span><strong>${text}</strong>${note ? `<small>${note}</small>` : ""}</span></label>`).join("")}
        </div>
        <p class="field-error" data-error-for="${name}" hidden></p>
      </fieldset>`;
  }

  function renderDetails() {
    const objective = selectedValue("objective");
    const applicant = selectedValue("applicant");
    updateDimensionVisibility(applicant, objective);

    if (!objective || !CHECKUP_PROMPTS[objective]) {
      projectDetails.innerHTML = '<div class="empty-details"><span aria-hidden="true">↳</span><p>Scegli l’obiettivo nel passo precedente: qui vedrai solo i controlli utili per il tuo progetto.</p></div>';
      return;
    }

    let html = `
      <div class="project-details-heading">
        <span aria-hidden="true">02</span>
        <div><h4>${CHECKUP_PROMPTS[objective].title}</h4><p>${CHECKUP_PROMPTS[objective].description}</p></div>
      </div>
      <div class="details-callout">Le risposte servono a orientare il riepilogo. Un “da verificare” non esclude il progetto: segnala soltanto un punto da approfondire.</div>`;

    switch (objective) {
      case "investimenti":
        html += `<div class="field-grid field-grid-2">
          ${radioMarkup("stepTech", "Tecnologie critiche STEP?", [["yes", "Sì", "Digitale, pulite o biotecnologie critiche"], ["no", "No / non so", "Da approfondire in call"]], "", true)}
          ${radioMarkup("bankResolutions", "Delibere positive di CDP e banca?", [["yes", "Sì", "Già disponibili"], ["no", "No", "Non ancora disponibili"]], "Necessarie solo per alcune misure di finanza agevolata.", true)}
        </div>
        ${radioMarkup("closedYears", "La società ha almeno due esercizi chiusi?", [["yes", "Sì", ""], ["no", "No / da verificare", ""]], "", true)}`;
        break;
      case "works":
        html += `<div class="field-grid field-grid-2">
          ${optionMarkup("workPurpose", "A cosa servono le opere?", [["productive", "Stabilimento o investimento produttivo"], ["energy", "Efficienza energetica o rinnovabili"], ["tourism", "Struttura ricettiva extra-alberghiera"], ["second", "Qualificazione di seconde case"], ["other", "Altra finalità"]], "Le opere devono essere funzionali al progetto finanziato.")}
          ${radioMarkup("workStep", "Il progetto riguarda tecnologie critiche STEP?", [["yes", "Sì", ""], ["no", "No / da verificare", ""]], "", true)}
          ${radioMarkup("workBank", "Hai le delibere positive di CDP e banca?", [["yes", "Sì", ""], ["no", "No", ""]], "", true)}
          ${radioMarkup("workClosedYears", "L’impresa ha due esercizi chiusi?", [["yes", "Sì", ""], ["no", "No / da verificare", ""]], "", true)}
        </div>
        <div id="work-ats-wrap">${optionMarkup("workAtsMembers", "Seconde case: quanti soggetti nell’ATS?", [["less3", "Meno di 3"], ["3plus", "Almeno 3"], ["unsure", "Da verificare"]], "Il requisito si applica solo se hai scelto la qualificazione di seconde case.", false)}</div>`;
        break;
      case "tourism":
        html += `<div class="field-grid field-grid-2">
          ${optionMarkup("accommodation", "Che struttura vuoi realizzare o migliorare?", [["hotel", "Albergo"], ["extra", "Extra-alberghiero"], ["second", "Seconde case da qualificare"]], "", true)}
          ${radioMarkup("tourismChain", "L’impresa opera nella filiera turistica?", [["yes", "Sì", ""], ["no", "No / da verificare", ""]], "", true)}
        </div>
        <div id="tourism-ats-wrap">${optionMarkup("atsMembers", "Seconde case: quanti soggetti nell’ATS?", [["less3", "Meno di 3"], ["3plus", "Almeno 3"], ["unsure", "Da verificare"]], "Il bando può richiedere almeno tre soggetti.", false)}</div>`;
        break;
      case "hiring":
        html += `<div class="field-grid field-grid-2">
          ${radioMarkup("tourismChain", "L’azienda opera nella filiera turistica?", [["yes", "Sì", ""], ["no", "No", ""]], "", true)}
          ${optionMarkup("contractType", "Tipo di contratto", [["permanent", "Tempo indeterminato"], ["fixed3", "Tempo determinato di almeno 3 mesi"], ["other", "Altro / da definire"]], "", true)}
        </div>
        ${optionMarkup("workerCategory", "Categoria del lavoratore", [["disadvantaged", "Svantaggiato"], ["very-disadvantaged", "Molto svantaggiato"], ["disability", "Con disabilità"], ["none", "Nessuna / da verificare"]], "", true)}`;
        break;
      case "gender":
        html += `<div class="field-grid field-grid-2">
          ${radioMarkup("hasEmployee", "L’impresa ha almeno un dipendente?", [["yes", "Sì", ""], ["no", "No", ""]], "", true)}
          ${radioMarkup("hasCertification", "Hai già la certificazione UNI/PdR 125:2022?", [["yes", "Sì", ""], ["no", "No", ""]], "", true)}
        </div>`;
        break;
      case "startup":
        html += radioMarkup("unemployedStatus", "Il proponente è disoccupato svantaggiato o molto svantaggiato?", [["yes", "Sì", ""], ["no", "No / da verificare", ""]], "", true);
        break;
      case "training-hiring":
        html += radioMarkup("recruitingDay", "L’impresa aderisce ai Recruiting Day regionali e intende assumere giovani disoccupati under 35 residenti in Calabria?", [["yes", "Sì", ""], ["no", "No / da verificare", ""]], "", true);
        break;
      case "construction-training":
        html += `<div class="field-grid field-grid-2">
          ${radioMarkup("bilateralEntity", "Il proponente è un ente bilaterale edile accreditato?", [["yes", "Sì", ""], ["no", "No", ""]], "", true)}
          ${radioMarkup("constructionPartner", "È presente almeno un’impresa edile partner?", [["yes", "Sì", ""], ["no", "No", ""]], "", true)}
        </div>`;
        break;
      case "tis":
        html += radioMarkup("tisWorker", "La persona da assumere è un tirocinante TIS ex percettore di mobilità in deroga?", [["yes", "Sì", ""], ["no", "No / da verificare", ""]], "", true);
        break;
      case "stabilize":
        html += `<div class="field-grid field-grid-2">
          ${radioMarkup("hasFixedTerm", "Sono presenti contratti a termine da trasformare?", [["yes", "Sì", ""], ["no", "No", ""]], "", true)}
          <div class="field-group"><label for="stabilizationCount">Quante persone vuoi stabilizzare? <span class="required-mark" aria-hidden="true">*</span></label><input id="stabilizationCount" name="stabilizationCount" type="number" min="1" step="1" inputmode="numeric" placeholder="es. 2" required /><p class="field-error" data-error-for="stabilizationCount" hidden></p></div>
        </div>`;
        break;
      case "disability":
        html += radioMarkup("atsMunicipality", "La domanda è presentata dall’ATS tramite il Comune capofila?", [["yes", "Sì", ""], ["no", "No / da verificare", ""]], "", true);
        break;
      case "digital":
        html += '<div class="details-callout">Per la digitalizzazione sarà importante collegare ogni spesa a un bisogno concreto dell’impresa e all’avviso vigente. Tieni a portata di mano preventivi e descrizione del progetto.</div>';
        break;
      case "energy":
        html += '<div class="details-callout">Per gli interventi energetici sarà utile documentare consumi attuali, risultato atteso e caratteristiche tecniche dell’impianto o dei lavori.</div>';
        break;
      default:
        html += '<div class="details-callout">Nessun controllo aggiuntivo per questo percorso. La verifica puntuale avverrà sulla scheda ufficiale vigente.</div>';
    }

    projectDetails.innerHTML = html;
    restoreDraft();
    updateConditionalDetailVisibility();
  }

  function updateDimensionVisibility(applicant = selectedValue("applicant"), objective = selectedValue("objective")) {
    const group = document.getElementById("dimension-group");
    const select = document.getElementById("dimension");
    const requiredMark = document.querySelector(".dimension-required");
    const notApplicable = ["pa-ats", "ente-formazione"].includes(applicant) || objective === "startup";
    if (!group || !select) return;
    group.hidden = notApplicable;
    select.required = !notApplicable;
    if (requiredMark) requiredMark.hidden = notApplicable;
    if (notApplicable) {
      select.value = "";
      delete state.draft.dimension;
    }
  }

  function updateConditionalDetailVisibility() {
    const objective = selectedValue("objective");
    const accommodation = selectedValue("accommodation");
    const workPurpose = selectedValue("workPurpose");
    const tourismAts = document.getElementById("tourism-ats-wrap");
    const workAts = document.getElementById("work-ats-wrap");
    if (tourismAts) {
      const show = objective === "tourism" && accommodation === "second";
      tourismAts.hidden = !show;
      const field = tourismAts.querySelector("select");
      if (field) field.required = show;
      if (!show && field) field.value = "";
    }
    if (workAts) {
      const show = objective === "works" && workPurpose === "second";
      workAts.hidden = !show;
      const field = workAts.querySelector("select");
      if (field) field.required = show;
      if (!show && field) field.value = "";
    }
  }

  function updateReview() {
    const data = getData();
    const budget = data.budget ? `${Number(data.budget).toLocaleString("it-IT")} €` : "Da indicare";
    const items = [
      ["Profilo", LABELS.applicant[data.applicant] || "Da indicare"],
      ["Obiettivo", LABELS.objective[data.objective] || "Da indicare"],
      ["Investimento", budget],
      ["Territorio", LABELS.calabria[data.calabria] || "Da indicare"],
      ["Dimensione", LABELS.dimension[data.dimension] || (data.applicant === "start" ? "Nuova attività" : "Da verificare")],
      ["Passo successivo", "Leggi l’esito orientativo"]
    ];
    reviewSummary.innerHTML = items.map(([label, value]) => `<div class="review-item"><span class="review-label">${label}</span><span class="review-value">${escapeHtml(value)}</span></div>`).join("");
  }

  function updateStep() {
    const meta = STEP_META[state.step - 1];
    document.getElementById("step-eyebrow").textContent = meta.eyebrow;
    document.getElementById("step-title").textContent = meta.title;
    document.getElementById("step-description").textContent = meta.description;
    document.getElementById("step-current").textContent = String(state.step);
    document.getElementById("progress-bar").style.width = `${(state.step / STEP_META.length) * 100}%`;
    document.getElementById("progress-announcement").textContent = `${meta.title}, ${meta.eyebrow}`;
    steps.forEach((step) => {
      const active = Number(step.dataset.step) === state.step;
      step.hidden = !active;
      step.classList.toggle("is-hidden", !active);
    });
    backButton.hidden = state.step === 1;
    nextButton.hidden = state.step === STEP_META.length;
    submitButton.hidden = state.step !== STEP_META.length;
    if (state.step === 2) renderDetails();
    if (state.step === 3) updateReview();
  }

  function clearErrors() {
    form.querySelectorAll(".has-error").forEach((element) => element.classList.remove("has-error"));
    form.querySelectorAll(".field-error").forEach((element) => {
      element.hidden = true;
      element.textContent = "";
    });
    formErrors.hidden = true;
    formErrors.textContent = "";
  }

  function setFieldError(fieldName, message) {
    const field = form.querySelector(`[data-field="${fieldName}"]`) || form.elements[fieldName];
    const group = field?.closest(".field-group") || field?.closest(".consent-row");
    if (group) group.classList.add("has-error");
    const error = form.querySelector(`[data-error-for="${fieldName}"]`);
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
  }

  function validateStep(stepNumber) {
    clearErrors();
    const data = getData();
    const errors = [];
    const add = (name, message) => { errors.push(message); setFieldError(name, message); };

    if (stepNumber === 1) {
      if (!data.applicant) add("applicant", "Scegli chi presenta la domanda.");
      if (!data.calabria) add("calabria", "Indica se il progetto riguarda la Calabria.");
      if (!data.objective) add("objective", "Scegli l’obiettivo principale.");
    }

    if (stepNumber === 2) {
      if (!data.budget || Number(data.budget) < 0) add("budget", "Inserisci un budget indicativo.");
      const dimensionRequired = !["pa-ats", "ente-formazione"].includes(data.applicant) && data.objective !== "startup";
      if (dimensionRequired && !data.dimension) add("dimension", "Indica la dimensione dell’impresa o scegli “Da verificare”.");
      const requiredFields = [...projectDetails.querySelectorAll("[required]")];
      requiredFields.forEach((field) => {
        if (field.type === "radio") return;
        if (!field.value) add(field.name, "Completa questo campo per continuare.");
      });
      const radioGroups = new Set([...projectDetails.querySelectorAll("input[type=radio][required]")].map((input) => input.name));
      radioGroups.forEach((name) => {
        if (!data[name]) add(name, "Scegli una risposta per continuare.");
      });
      if (data.objective === "tourism" && data.accommodation === "second" && !data.atsMembers) add("atsMembers", "Indica la composizione prevista dell’ATS.");
      if (data.objective === "works" && data.workPurpose === "second" && !data.workAtsMembers) add("workAtsMembers", "Indica la composizione prevista dell’ATS.");
    }

    if (stepNumber === 3) {
      if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) add("email", "Controlla il formato dell’email.");
      if (!form.elements.privacyConsent.checked) add("privacyConsent", "Leggi e accetta l’informativa per vedere l’esito.");
    }

    if (errors.length) {
      formErrors.hidden = false;
      formErrors.textContent = errors.length === 1 ? errors[0] : `Mancano ${errors.length} risposte: controlla i campi evidenziati.`;
      const firstInvalid = form.querySelector(".has-error input, .has-error select");
      firstInvalid?.focus();
      return false;
    }
    return true;
  }

  function collectAttentionPoints(data) {
    const points = [];
    if (data.calabria === "activate") points.push("La sede è da attivare: va verificato il momento in cui il requisito territoriale deve essere posseduto.");
    if (data.calabria === "no") points.push("Hai indicato un progetto fuori dalla Calabria: questo check-up è pensato per misure regionali calabresi.");
    if (["investimenti", "works"].includes(data.objective) && ["no"].includes(data.closedYears || data.workClosedYears)) points.push("L’anzianità dell’impresa può incidere sull’ammissibilità: portala in verifica.");
    if (data.objective === "tourism" && data.accommodation === "second" && data.atsMembers !== "3plus") points.push("Per le seconde case la composizione dell’ATS va verificata con particolare attenzione.");
    if (data.objective === "works" && data.workPurpose === "second" && data.workAtsMembers !== "3plus") points.push("Per la qualificazione delle seconde case il numero dei soggetti dell’ATS può essere decisivo.");
    if (data.objective === "gender" && data.hasEmployee === "no") points.push("Hai indicato che non ci sono dipendenti: verifica che il percorso scelto sia quello corretto.");
    if (data.objective === "stabilize" && data.hasFixedTerm === "no") points.push("Hai indicato che non sono presenti contratti a termine da trasformare.");
    if (["construction-training", "disability"].includes(data.objective) && data.applicant !== "pa-ats" && data.applicant !== "ente-formazione") points.push("Il profilo del soggetto proponente merita una verifica puntuale.");
    return points;
  }

  function matchesCatalogEntry(entry, data) {
    if (!entry.objectives?.includes(data.objective)) return false;
    if (entry.audiences?.length && !entry.audiences.includes(data.applicant)) return false;
    if (entry.dimensions?.length && data.dimension && !entry.dimensions.includes(data.dimension)) return false;
    if (entry.id === "turismo-qualita" && data.accommodation === "second") return false;
    if (entry.id === "seconde-case" && !["second"].includes(data.accommodation) && !["second"].includes(data.workPurpose)) return false;
    return true;
  }

  function getOfficialEntries(data) {
    if (data.calabria === "no") return [];
    const direct = OFFICIAL_CATALOG.entries.filter((entry) => matchesCatalogEntry(entry, data));
    const fallback = OFFICIAL_CATALOG.entries.filter((entry) => entry.objectives?.includes(data.objective));
    const entries = direct.length ? direct : fallback;
    return entries.slice().sort((a, b) => {
      const statusOrder = { open: 0, preinfo: 1, review: 2, closed: 3 };
      return (statusOrder[a.status] ?? 9) - (statusOrder[b.status] ?? 9);
    });
  }

  function getResults(data) {
    if (data.calabria === "no") return { official: [], attention: collectAttentionPoints(data) };
    return { official: getOfficialEntries(data), attention: collectAttentionPoints(data) };
  }

  function listMarkup(items) {
    return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  function officialStatusLabel(entry) {
    const labels = { open: "Aperto", preinfo: "Pre-informazione / programmazione", review: "In valutazione", closed: "Chiuso / concluso" };
    return labels[entry.status] || entry.statusLabel || "Da verificare";
  }

  function officialCard(entry, main = false) {
    const applicationLink = entry.applicationUrl
      ? `<a href="${escapeHtml(entry.applicationUrl)}"${entry.applicationUrl.startsWith("mailto:") ? "" : " target=\"_blank\" rel=\"noopener noreferrer\""}>${entry.applicationUrl.startsWith("mailto:") ? "Apri canale di domanda" : "Apri piattaforma domanda"} <span aria-hidden="true">↗</span></a>`
      : "";
    const checks = entry.checks?.length ? `<div><h4>Punti da verificare</h4>${listMarkup(entry.checks)}</div>` : "";
    return `<article class="official-card ${main ? "official-card-main" : ""}">
      <div class="official-card-heading"><div><p class="result-card-kicker">${main ? "Scheda più vicina alle tue risposte" : "Altra scheda pertinente"}</p><h3>${escapeHtml(entry.title)}</h3></div><span class="status-chip status-${escapeHtml(entry.status)}">${escapeHtml(officialStatusLabel(entry))}</span></div>
      <p class="official-summary">${escapeHtml(entry.summary)}</p>
      <dl class="official-facts">
        <div><dt>Beneficiari</dt><dd>${escapeHtml(entry.beneficiaries)}</dd></div>
        <div><dt>Importi e soglie</dt><dd>${escapeHtml(entry.amount)}${entry.budget ? ` · ${escapeHtml(entry.budget)}` : ""}</dd></div>
        <div><dt>Termine / condizione di chiusura</dt><dd>${escapeHtml(entry.deadline)}</dd></div>
        <div><dt>Ultima verifica locale</dt><dd>${escapeHtml(entry.lastVerified)} · stato scheda: ${escapeHtml(entry.statusUpdated)}</dd></div>
      </dl>
      <div class="official-card-lower">${checks}<div class="official-links"><a href="${escapeHtml(entry.sourceUrl)}" target="_blank" rel="noopener noreferrer">Apri scheda ufficiale <span aria-hidden="true">↗</span></a>${applicationLink}</div></div>
    </article>`;
  }

  function buildSummary(data, result) {
    const attention = result.attention.length ? result.attention.map((item) => `- ${item}`).join("\n") : "- Nessun punto di attenzione automatico; resta necessaria la verifica dell’avviso vigente.";
    return [
      "RIEPILOGO CHECK-UP BANDI REGIONE CALABRIA",
      "===========================================",
      `Profilo: ${LABELS.applicant[data.applicant] || "Da indicare"}`,
      `Territorio: ${LABELS.calabria[data.calabria] || "Da indicare"}`,
      `Obiettivo: ${LABELS.objective[data.objective] || "Da indicare"}`,
      `Budget indicativo: ${data.budget ? `${Number(data.budget).toLocaleString("it-IT")} €` : "Da indicare"}`,
      `Dimensione: ${LABELS.dimension[data.dimension] || "Non applicabile / da verificare"}`,
      "",
      `Schede ufficiali trovate: ${result.official.length}`,
      result.official.slice(0, 3).map((entry) => `- ${entry.title} — ${officialStatusLabel(entry)}; verifica ${entry.statusUpdated}`).join("\n"),
      "",
      "PUNTI DA VERIFICARE",
      attention,
      "",
      "NOTA",
      "Esito orientativo: non è una verifica definitiva di ammissibilità e non garantisce un contributo.",
      "Generato localmente nel browser; il sito non invia automaticamente le risposte allo Studio."
    ].join("\n");
  }

  function renderResults() {
    const data = getData();
    const result = getResults(data);
    state.summaryText = buildSummary(data, result);
    const attention = result.attention;
    let html = "";
    if (data.calabria === "no") {
      html += `<div class="no-match"><h3>Serve un altro perimetro.</h3><p>Con le risposte date, il progetto non rientra nel perimetro regionale calabrese di questo check-up. Puoi comunque copiare il riepilogo e usarlo per una verifica più ampia.</p></div>`;
    } else {
      html += `<div class="result-alert"><span class="result-alert-icon" aria-hidden="true">✓</span><div><strong>Abbiamo un punto di partenza.</strong><span>Abbiamo cercato nel catalogo regionale curato da schede ufficiali. “Da approfondire” significa che servono ancora requisiti, documenti e controllo della versione vigente.</span></div></div>`;
      if (result.official.length) {
        const statusLegend = (OFFICIAL_CATALOG.statusLegend || []).map((status) => `<span class="catalog-status-item"><span class="status-chip status-${escapeHtml(status.id)}">${escapeHtml(status.label)}</span><small>${escapeHtml(status.description)}</small></span>`).join("");
        html += `<section class="official-catalog" aria-labelledby="official-catalog-title"><div class="catalog-heading"><div><p class="result-card-kicker">Catalogo regionale verificato</p><h3 id="official-catalog-title">Le schede ufficiali più vicine al tuo progetto</h3></div><span class="catalog-checked">Controllato il ${escapeHtml(OFFICIAL_CATALOG.checkedAt)}</span></div><p class="catalog-disclaimer">Queste schede sono un orientamento informativo, non una dichiarazione di ammissibilità. Stato, requisiti, importi e scadenze vanno ricontrollati nella fonte ufficiale prima di fare domanda.</p><div class="catalog-status-legend" aria-label="Legenda degli stati del catalogo">${statusLegend}</div><div class="official-list">${result.official.slice(0, 4).map((entry, index) => officialCard(entry, index === 0)).join("")}</div></section>`;
      } else {
        html += `<div class="catalog-empty"><strong>Nessuna scheda ufficiale associata automaticamente.</strong><span>Porta il riepilogo in call: il catalogo non sostituisce una ricerca puntuale per attività e documenti.</span></div>`;
      }
    }
    if (attention.length) {
      html += `<div class="result-attention"><h3>Tre cose da non lasciare al caso</h3>${listMarkup(attention.slice(0, 4))}</div>`;
    }
    resultContent.innerHTML = html;
    results.hidden = false;
    results.classList.remove("is-hidden");
    document.getElementById("results-intro").textContent = data.calabria === "no" ? "Il check-up regionale si ferma qui, ma hai comunque un riepilogo da portare in consulenza." : "Abbiamo messo in ordine i percorsi più vicini alle risposte che hai dato.";
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => { toast.hidden = true; }, 3200);
  }

  function copySummary() {
    if (!state.summaryText) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(state.summaryText).then(() => showToast("Riepilogo copiato."), () => showToast("Non riesco a copiare automaticamente: usa il download."));
    } else {
      const area = document.createElement("textarea");
      area.value = state.summaryText;
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      showToast("Riepilogo copiato.");
    }
  }

  function downloadSummary() {
    if (!state.summaryText) return;
    const blob = new Blob([state.summaryText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "riepilogo-check-up-bandi-calabria.txt";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Download pronto.");
  }

  function configureBookingLink() {
    const link = document.getElementById("booking-link");
    if (!link || !CALENDAR_URL) return;
    link.href = CALENDAR_URL;
    link.textContent = "Apri il calendario ";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    link.append(arrow);
    const note = document.querySelector(".booking-note");
    if (note) note.textContent = "Scegli uno slot di 45 minuti, dal lunedì al venerdì.";
  }

  document.addEventListener("change", (event) => {
    if (event.target.name === "objective" || event.target.name === "applicant") {
      snapshotForm();
      renderDetails();
    }
    if (["accommodation", "workPurpose"].includes(event.target.name)) updateConditionalDetailVisibility();
    clearErrors();
  });

  nextButton.addEventListener("click", () => {
    if (!validateStep(state.step)) return;
    snapshotForm();
    if (state.step < STEP_META.length) {
      state.step += 1;
      updateStep();
      document.getElementById("checkup").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  backButton.addEventListener("click", () => {
    snapshotForm();
    if (state.step > 1) {
      state.step -= 1;
      updateStep();
      document.getElementById("checkup").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateStep(3)) return;
    snapshotForm();
    renderResults();
  });

  document.getElementById("copy-summary").addEventListener("click", copySummary);
  document.getElementById("download-summary").addEventListener("click", downloadSummary);
  document.getElementById("edit-answers").addEventListener("click", () => {
    results.hidden = true;
    results.classList.add("is-hidden");
    state.step = 1;
    updateStep();
    document.getElementById("checkup").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  configureBookingLink();
  updateStep();
})();

(() => {
  "use strict";

  const catalog = window.ITALY_OBSERVATORY;
  const form = document.getElementById("observatory-filters");
  if (!catalog || !form) return;

  const regionSelect = document.getElementById("obs-region");
  const provinceSelect = document.getElementById("obs-province");
  const cityInput = document.getElementById("obs-city");
  const capInput = document.getElementById("obs-cap");
  const statusSelect = document.getElementById("obs-status");
  const queryInput = document.getElementById("obs-query");
  const results = document.getElementById("observatory-results");
  const empty = document.getElementById("observatory-empty");
  const count = document.getElementById("observatory-count");
  const checked = document.getElementById("observatory-checked");
  const locationNote = document.getElementById("observatory-location-note");
  const legend = document.getElementById("observatory-legend");

  const STATUS_LABELS = Object.fromEntries(catalog.statusLegend.map((status) => [status.id, status.label]));
  const STATUS_ORDER = { open: 0, preinfo: 1, review: 2, closed: 3 };

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalize(value) {
    return String(value ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[’'`-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function populateRegions() {
    Object.keys(catalog.regions).sort((a, b) => a.localeCompare(b, "it")).forEach((region) => {
      const option = document.createElement("option");
      option.value = region;
      option.textContent = region;
      regionSelect.append(option);
    });
    catalog.statusLegend.forEach((status) => {
      const option = document.createElement("option");
      option.value = status.id;
      option.textContent = status.label;
      statusSelect.append(option);
    });
  }

  function updateProvinces() {
    const region = regionSelect.value;
    provinceSelect.replaceChildren(new Option("Tutte le province", ""));
    provinceSelect.disabled = !region;
    if (!region) return;
    catalog.regions[region].slice().sort((a, b) => a.localeCompare(b, "it")).forEach((province) => {
      provinceSelect.append(new Option(province, province));
    });
  }

  function readFilters() {
    return {
      region: regionSelect.value,
      province: provinceSelect.value,
      city: cityInput.value.trim(),
      cap: capInput.value.trim(),
      status: statusSelect.value,
      query: queryInput.value.trim()
    };
  }

  function matchesGeography(entry, filters) {
    const geo = entry.eligibility || { level: "national", regions: [], provinces: [], cities: [], capPrefixes: [] };
    const hasPointLocation = Boolean(filters.city || filters.cap);

    // A city or CAP without a selected region cannot be inferred from this
    // static catalog. Keep the national measures, but do not claim that a
    // regional measure matches an unverified locality.
    if (!filters.region && hasPointLocation && geo.level !== "national") return false;
    if (filters.region && geo.level !== "national" && !geo.regions.includes(filters.region)) return false;
    if (filters.province && geo.provinces?.length && !geo.provinces.includes(filters.province)) return false;
    if (filters.city && geo.cities?.length && !geo.cities.some((city) => normalize(city) === normalize(filters.city))) return false;
    if (filters.cap && geo.capPrefixes?.length && !geo.capPrefixes.some((prefix) => filters.cap.startsWith(String(prefix)))) return false;
    return true;
  }

  function matchesEntry(entry, filters) {
    if (!matchesGeography(entry, filters)) return false;
    if (filters.status && entry.status !== filters.status) return false;
    if (filters.query) {
      const searchable = normalize([
        entry.title,
        entry.category,
        entry.summary,
        entry.beneficiaries,
        entry.sourceName
      ].join(" "));
      if (!searchable.includes(normalize(filters.query))) return false;
    }
    return true;
  }

  function geographyLabel(entry) {
    const geo = entry.eligibility || {};
    if (geo.level === "national") return "Italia";
    if (geo.regions?.length === 1) return geo.regions[0];
    if (geo.regions?.length) return geo.regions.join(", ");
    return "Perimetro da verificare nella scheda";
  }

  function officialCard(entry) {
    const statusLabel = STATUS_LABELS[entry.status] || "Da verificare";
    const applicationLink = entry.applicationUrl
      ? `<a href="${escapeHtml(entry.applicationUrl)}"${entry.applicationUrl.startsWith("mailto:") ? "" : " target=\"_blank\" rel=\"noopener noreferrer\""}>${entry.applicationUrl.startsWith("mailto:") ? "Apri canale di domanda" : "Apri piattaforma / accesso"} <span aria-hidden="true">↗</span></a>`
      : "";
    const checks = entry.checks?.length ? `<div class="observatory-checks"><h4>Da verificare</h4><ul>${entry.checks.map((check) => `<li>${escapeHtml(check)}</li>`).join("")}</ul></div>` : "";
    return `<article class="observatory-card">
      <div class="observatory-card-heading"><div><p class="observatory-card-source">${escapeHtml(entry.sourceName)} · ${escapeHtml(entry.category)}</p><h3>${escapeHtml(entry.title)}</h3></div><span class="status-chip status-${escapeHtml(entry.status)}">${escapeHtml(statusLabel)}</span></div>
      <p class="observatory-card-summary">${escapeHtml(entry.summary)}</p>
      <dl class="observatory-facts">
        <div><dt>Beneficiari</dt><dd>${escapeHtml(entry.beneficiaries)}</dd></div>
        <div><dt>Importi / soglie</dt><dd>${escapeHtml(entry.amount)}</dd></div>
        <div><dt>Termine / condizione</dt><dd>${escapeHtml(entry.deadline)}</dd></div>
        <div><dt>Perimetro</dt><dd>${escapeHtml(geographyLabel(entry))}${entry.eligibility?.provinces?.length ? ` · Province: ${escapeHtml(entry.eligibility.provinces.join(", "))}` : ""}${entry.eligibility?.cities?.length ? ` · Città: ${escapeHtml(entry.eligibility.cities.join(", "))}` : ""}${entry.eligibility?.note ? `<small class="observatory-fact-note">${escapeHtml(entry.eligibility.note)}</small>` : ""}</dd></div>
      </dl>
      <div class="observatory-card-footer">${checks}<div class="observatory-links"><a href="${escapeHtml(entry.sourceUrl)}" target="_blank" rel="noopener noreferrer">Apri fonte ufficiale <span aria-hidden="true">↗</span></a>${applicationLink}<small>Controllo locale: ${escapeHtml(catalog.checkedAt)} · aggiornamento fonte: ${escapeHtml(entry.statusUpdated)}</small></div></div>
    </article>`;
  }

  function renderLegend() {
    legend.innerHTML = catalog.statusLegend.map((status) => `<span class="observatory-legend-item"><span class="status-chip status-${escapeHtml(status.id)}">${escapeHtml(status.label)}</span><small>${escapeHtml(status.description)}</small></span>`).join("");
  }

  function renderLocationNote(filters, invalidCap) {
    const messages = [];
    const hasCityData = catalog.entries.some((entry) => entry.eligibility?.cities?.length);
    const hasCapData = catalog.entries.some((entry) => entry.eligibility?.capPrefixes?.length);

    if (invalidCap) messages.push("Il CAP deve contenere 5 cifre: il filtro CAP non è stato applicato.");
    if (filters.city && !hasCityData) messages.push("La città non è stata usata per escludere le schede regionali: il catalogo non contiene ancora abbinamenti puntuali e la località non è una prova di ammissibilità.");
    if (filters.cap && !invalidCap && !hasCapData) messages.push("Il CAP non è stato usato per escludere le schede regionali: il catalogo non contiene ancora abbinamenti puntuali e il CAP non consente un abbinamento affidabile.");
    if ((filters.city || filters.cap) && !filters.region) messages.push("Seleziona prima una regione per valutare anche le misure regionali; in assenza di questo dato restano visibili solo le misure nazionali.");
    if (filters.province && catalog.entries.some((entry) => entry.eligibility?.level !== "national" && !entry.eligibility?.provinces?.length)) {
      messages.push("La provincia restringe la regione selezionata. Le schede regionali senza elenco provinciale restano visibili perché la fonte indica un perimetro regionale.");
    }

    locationNote.textContent = messages.join(" ");
    locationNote.hidden = !messages.length;
  }

  function render() {
    const filters = readFilters();
    const invalidCap = filters.cap && !/^\d{5}$/.test(filters.cap);
    const filtersForMatch = invalidCap ? { ...filters, cap: "" } : filters;
    capInput.setAttribute("aria-invalid", invalidCap ? "true" : "false");
    const filtered = catalog.entries
      .filter((entry) => matchesEntry(entry, filtersForMatch))
      .sort((a, b) => (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9) || a.title.localeCompare(b.title, "it"));

    checked.textContent = `Fonti controllate il ${catalog.checkedAt}`;
    count.textContent = invalidCap
      ? "Inserisci un CAP di 5 cifre per applicare il filtro."
      : `${filtered.length} ${filtered.length === 1 ? "misura trovata" : "misure trovate"}`;
    renderLocationNote(filters, invalidCap);
    results.innerHTML = filtered.map(officialCard).join("");
    empty.hidden = Boolean(filtered.length) || Boolean(invalidCap);
  }

  populateRegions();
  renderLegend();
  updateProvinces();
  render();

  [regionSelect, provinceSelect, statusSelect].forEach((field) => field.addEventListener("change", () => {
    if (field === regionSelect) updateProvinces();
    render();
  }));
  [cityInput, capInput, queryInput].forEach((field) => field.addEventListener("input", render));
  form.addEventListener("reset", () => window.setTimeout(() => {
    updateProvinces();
    render();
  }, 0));
})();
