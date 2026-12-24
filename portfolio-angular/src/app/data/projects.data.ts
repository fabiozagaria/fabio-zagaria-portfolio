export type ProjectStatus = 'Concluso' | 'In sviluppo' | 'Laboratorio attivo' | 'Demo frontend';
export type ProjectCategory = 'Full stack' | 'Backend' | 'Frontend';

export interface PortfolioRepository {
  readonly label: string;
  readonly url: string;
}

export interface PortfolioUpdateSource {
  readonly label: string;
  readonly url: string;
}

export interface PortfolioVersionTag {
  /** Testo del segmento colorato: «Frontend», «API», «Tag», «Versione». */
  readonly label: string;
  /** Tag Git o versione, per esempio «v1.0.2». */
  readonly tag: string;
  /** Colore del tag, lo stesso dei chip dell'ultimo aggiornamento. */
  readonly kind?: PortfolioUpdateKind;
  /** Link al codice di quella versione su GitHub. */
  readonly url?: string;
}

export type PortfolioUpdateKind = 'API' | 'Frontend' | 'Backend' | 'Plugin' | 'Repository';

export interface PortfolioVersionLink {
  readonly name: string;
  readonly url: string;
}

/** Ultimo commit reale di un repository, con riferimenti di versione separati. */
export interface PortfolioUpdateItem {
  readonly kind: PortfolioUpdateKind;
  /** Tag o versione del repository, per esempio «v1.0.2». */
  readonly version?: string;
  readonly release?: PortfolioVersionLink;
  readonly versionTag?: PortfolioVersionLink;
  /** Hash abbreviato del commit. */
  readonly hash: string;
  /** Prima riga del messaggio del commit, così com'è su GitHub. */
  readonly message: string;
  readonly dateLabel: string;
  /** Una frase in italiano su ciò che il commit porta. */
  readonly note?: string;
  /** Link al commit con l'hash completo. */
  readonly url: string;
}

export interface PortfolioLatestUpdate {
  readonly dateLabel: string;
  readonly datetime: string;
  readonly version?: string;
  /** Formato libero, per le card che non usano ancora `items`. */
  readonly summary?: string;
  readonly sources?: readonly PortfolioUpdateSource[];
  /** Un elemento per repository: nei progetti full stack prima l'API, poi il frontend. */
  readonly items?: readonly PortfolioUpdateItem[];
}

export interface PortfolioScreenshot {
  readonly src: string;
  /** Percorso della pagina fotografata, mostrato dopo il dominio nella barra della cornice. */
  readonly path?: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/** Video che accompagna una scheda: mai in riproduzione automatica, scaricato solo al clic. */
export interface PortfolioVideo {
  readonly src: string;
  readonly poster: string;
  readonly title: string;
  /** Una o due frasi su ciò che il video mostra: è anche l'alternativa testuale. */
  readonly summary: string;
  /** Argomenti trattati, verificati sul codice del progetto. */
  readonly topics: readonly string[];
  readonly durationLabel: string;
  /** Strumento con cui è stato creato, dichiarato accanto al video. */
  readonly credit: string;
  readonly width: number;
  readonly height: number;
}

/** Infografica che accompagna una scheda: il testo accanto è l'alternativa testuale. */
export interface PortfolioDiagram {
  readonly src: string;
  readonly title: string;
  /** Descrizione dell'immagine per chi non la vede. */
  readonly alt: string;
  /** Una o due frasi su ciò che l'infografica mostra. */
  readonly summary: string;
  /** Le tappe nell'ordine dell'immagine, verificate sul codice del progetto. */
  readonly steps: readonly string[];
  /** Strumento con cui è stata creata, dichiarato accanto all'immagine. */
  readonly credit: string;
  readonly width: number;
  readonly height: number;
}

export interface PortfolioFlowStep {
  readonly label: string;
  readonly detail: string;
  /** Passaggio non ancora realizzato: viene disegnato tratteggiato. */
  readonly pending?: boolean;
}

/** Schema del flusso, per i progetti senza interfaccia da fotografare. */
export interface PortfolioFlow {
  readonly title: string;
  readonly steps: readonly PortfolioFlowStep[];
  readonly note: string;
}

/** Stato reale di un progetto: com'è oggi e cosa manca. La cronologia sta in project-history.data.ts. */
export interface PortfolioStatusDetail {
  /** Una o due frasi sullo stato attuale, solo fatti verificati. */
  readonly summary: string;
  /** Cosa manca o non è ancora verificato, una voce per punto. */
  readonly pending?: readonly string[];
}

export interface PortfolioProject {
  readonly id: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly icon: string;
  readonly focus: string;
  readonly description: string;
  readonly highlights: readonly string[];
  /** Com'è costruito il progetto, una parte per voce: «{b}Sicurezza:{/b} …». */
  readonly architecture?: readonly string[];
  readonly technologies: readonly string[];
  readonly status: ProjectStatus;
  readonly statusDetail: PortfolioStatusDetail;
  readonly latestUpdate?: PortfolioLatestUpdate;
  readonly versionTags?: readonly PortfolioVersionTag[];
  readonly decision?: {
    readonly problem: string;
    readonly solution: string;
    readonly tradeoff: string;
  };
  readonly example?: {
    readonly command: string;
    readonly output: string;
  };
  readonly screenshots?: readonly PortfolioScreenshot[];
  readonly video?: PortfolioVideo;
  readonly diagram?: PortfolioDiagram;
  readonly flow?: PortfolioFlow;
  readonly liveLink?: string;
  readonly liveLabel?: string;
  /** Documentazione interattiva dell'API (Swagger UI), distinta dai link GitHub. */
  readonly apiDocsLink?: string;
  readonly repositories?: readonly PortfolioRepository[];
}

export const PROJECTS = [
  {
    id: 'nocturna-parfumes',
    title: 'Nocturna Parfumes',
    category: 'Full stack',
    icon: 'fas fa-store',
    focus: 'Full stack · software proprietario e-commerce',
    description:
      '{b}E-commerce headless{/b} con codice privato, in sviluppo dal 12 dicembre 2026. Per la sola prima versione (V1) è previsto Angular 21 con Shopify Headless; le versioni successive potranno adottare un’architettura diversa.',
    highlights: [],
    architecture: [
      '{b}V1 prevista:{/b} vetrina personalizzata in Angular 21 e funzionalità e-commerce affidate a Shopify in modalità headless',
    ],
    technologies: ['Angular 21', 'TypeScript', 'Shopify Headless (previsto)'],
    flow: {
      title: 'Dal carrello all’ordine',
      steps: [
        { label: 'Carrello', detail: 'Vetrina Angular 21', pending: true },
        { label: 'Checkout', detail: 'Integrazione prevista con Shopify', pending: true },
        { label: 'Pagamento', detail: 'Checkout gestito da Shopify', pending: true },
      ],
      note: 'Flusso previsto per la V1, non attestato come implementato.',
    },
    status: 'In sviluppo',
    statusDetail: {
      summary:
        'In sviluppo. Angular 21 e Shopify Headless sono previsti per la prima versione; nessun rilascio attestato.',
      pending: ['Integrazione e verifica del flusso e-commerce della V1'],
    },
    /** Codice privato: nessun repository né demo da collegare. */
    repositories: [],
  },
  {
    id: 'gestionale-spese',
    title: 'Expense Tracker',
    category: 'Full stack',
    icon: 'fas fa-wallet',
    focus: 'Full stack · Angular e Spring Boot',
    description:
      '{b}Applicazione full stack{/b} per registrare entrate e spese personali, con {b}autenticazione{/b} e {i}dashboard di riepilogo{/i}.',
    video: {
      src: '/assets/video/expense-tracker-backend.mp4',
      poster: '/assets/img/project-expense-tracker-backend-video.webp',
      title: 'Il backend spiegato in video',
      summary:
        'In poco più di un minuto il video percorre i livelli dell’API di Expense Tracker: dove stanno i dati, come si velocizzano le letture, come ci si protegge dagli abusi e come funziona l’autenticazione.',
      topics: [
        'Dati su {b}PostgreSQL serverless di Neon{/b}, con lo schema versionato da Flyway',
        '{b}Cache Redis{/b} separata per utente, con scadenza di 2 minuti',
        '{b}Limite di richieste{/b} per indirizzo IP con Bucket4j, contro brute force e spam',
        '{b}Access token JWT{/b} da 15 minuti e refresh token in un cookie HttpOnly da 7 giorni',
      ],
      durationLabel: '1 minuto e 15 secondi',
      credit: 'Gemini Notebook',
      width: 720,
      height: 1280,
    },
    diagram: {
      src: '/assets/img/project-expense-tracker-flusso-api.webp',
      title: 'Mappa del flusso API',
      alt: 'Infografica a cinque tappe sul ciclo di vita di una richiesta all’API di Expense Tracker: 1. login su /auth/login, con token JWT da 15 minuti e refresh token da 7 giorni; 2. filtro di Spring Security che valida il token Bearer e applica il limite di richieste con Bucket4j; 3. controller REST con validazione dei DTO ed estrazione dell’identità dell’utente; 4. controllo della cache Redis, con scadenza di 2 minuti, sui dati dell’utente; 5. persistenza su PostgreSQL con Spring Data JPA e schema gestito da Flyway.',
      summary:
        'Il percorso di una richiesta dall’accesso fino al database, in cinque tappe: autenticazione, filtri di sicurezza, controller, cache e persistenza.',
      steps: [
        '{b}Autenticazione:{/b} il login su /auth/login restituisce un token JWT da 15 minuti e un refresh token da 7 giorni',
        '{b}Sicurezza:{/b} Spring Security valida il token Bearer e Bucket4j applica il limite di richieste',
        '{b}Controller:{/b} l’endpoint REST valida i dati in ingresso con i DTO ed estrae l’identità dell’utente',
        '{b}Cache:{/b} prima del database si controlla la cache Redis, con scadenza di 2 minuti',
        '{b}Persistenza:{/b} Spring Data JPA salva i dati su PostgreSQL, con lo schema gestito da Flyway',
      ],
      credit: 'Gemini Notebook',
      width: 1116,
      height: 2000,
    },
    highlights: [
      '{b}Frontend Angular{/b} con Signals, Reactive Forms, ricerca, filtro mensile e liste paginate',
      '{b}CRUD completo{/b} di spese ed entrate, dashboard e grafici con persistenza JPA/PostgreSQL',
      '{b}Registrazione online{/b} con verifica email tramite API Brevo HTTPS, JWT e refresh token HttpOnly',
      '{b}Cache Redis{/b} delle liste e della ricerca spese, separata per utente e invalidata dopo le scritture',
    ],
    architecture: [
      '{b}Backend:{/b} API REST in Spring Boot divisa in controller, service e repository; i dati entrano ed escono come DTO, validati in ingresso e convertiti con MapStruct',
      '{b}Frontend:{/b} Angular 21 con componenti standalone e pagine caricate su richiesta; una guard protegge le aree private e un interceptor HTTP aggiunge il token e lo rinnova quando scade',
      '{b}Sicurezza:{/b} Spring Security senza sessioni sul server, con JWT da 15 minuti, refresh token in cookie HttpOnly sostituito a ogni rinnovo e limite di richieste per indirizzo IP',
      '{b}Dati:{/b} PostgreSQL con schema versionato da Flyway; la cache Redis delle spese è nel codice e resta da attivare nella demo online',
      '{b}Distribuzione:{/b} frontend su Vercel, API in un container Docker su Render e database su Neon; GitHub Actions esegue i test del backend con Testcontainers a ogni pull request',
    ],
    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Spring Data JPA',
      'PostgreSQL',
      'Flyway',
      'Redis',
      'Angular 21',
      'TypeScript',
      'PrimeNG',
      'Testcontainers',
      'Docker',
    ],
    status: 'Concluso',
    statusDetail: {
      summary:
        'Frontend 1.2.0 (release v1.2.0) con pagina Impostazioni e API 1.3.0 (release v1.3.0) con GET /api/me; il proprietario ha confermato il cambio password dal sito pubblico. Dal 19 novembre 2026 l’API usa PostgreSQL e, secondo il README del backend, la demo online usa il database Neon con il profilo neon: schema creato da Flyway e un login demo sul backend pubblico ha scritto il refresh token nel database, quindi i dati restano dopo un riavvio.',
      pending: [
        'Configurare la cache Redis remota prima di attivarla nel deploy',
        'Controllo visivo sistematico desktop e mobile nei due temi',
        'Percorso completo in locale con Mailpit',
      ],
    },
    latestUpdate: {
      dateLabel: '21 novembre 2026',
      datetime: '2026-11-21',
      items: [
        {
          kind: 'API',
          version: 'v1.3.0',
          hash: '66fbc7f',
          message: 'Merge pull request #34 from fabiozagaria/ccr-086f78e2-uorltc',
          dateLabel: '21 novembre 2026',
          note: 'Rinomina il package Java in io.github.fabiozagaria.expensetracker (128 file modificati); versione 1.3.0 e contratto REST invariati. Il tag e la release v1.3.0 restano sul commit del 19 novembre.',
          url: 'https://github.com/fabiozagaria/expense-tracker-api/commit/66fbc7f248a2d63341985bfe9e8d519c8eeda65c',
        },
        {
          kind: 'Frontend',
          version: 'v1.2.0',
          hash: '6f2ad3f',
          message: 'Merge pull request #41 from fabiozagaria/ccr-086f78e2-uorltc',
          dateLabel: '21 novembre 2026',
          note: 'Allinea README, FUTURE.md, CONTEXT.md e DEPLOYMENT.md alla release v1.2.0 e al backend 1.3.0 su Neon; nessuna modifica al codice. Il tag e la release v1.2.0 restano invariati.',
          url: 'https://github.com/fabiozagaria/expense-tracker-angular/commit/6f2ad3f69dad081b933e16ac8b007f2ac2bdcb5d',
        },
      ],
    },
    decision: {
      problem: 'Garantire che ogni utente possa accedere soltanto ai propri movimenti.',
      solution:
        'API protette da JWT e controllo del proprietario sul backend, con refresh token in cookie HttpOnly.',
      tradeoff:
        'Cookie, CORS e proxy devono essere coerenti tra frontend e API; il piano gratuito del backend può richiedere attesa al primo accesso.',
    },
    screenshots: [
      {
        src: '/assets/img/project-expense-tracker.webp',
        path: '/dashboard',
        alt: 'Dashboard di Expense Tracker: saldo disponibile 1197,00 €, entrate totali 1200,00 € e spese totali 3,00 €, con il riepilogo dei movimenti e la tabella degli ultimi movimenti.',
        width: 1400,
        height: 640,
      },
      {
        src: '/assets/img/project-expense-tracker-home.webp',
        path: '/',
        alt: 'Home di Expense Tracker nel tema scuro: titolo «Le tue finanze, al posto giusto.», pulsanti Accedi al tuo spazio e Registrati e riquadro con entrate, spese e saldo.',
        width: 1400,
        height: 640,
      },
      {
        src: '/assets/img/project-expense-tracker-login-scuro.webp',
        path: '/login',
        alt: 'Pagina di accesso di Expense Tracker nel tema scuro, con il pulsante Prova la demo, l’avviso sul primo avvio del server e il grafico a barre delle finanze.',
        width: 1400,
        height: 652,
      },
      {
        src: '/assets/img/project-expense-tracker-login-chiaro.webp',
        path: '/login',
        alt: 'Pagina di accesso di Expense Tracker nel tema chiaro, con il pulsante Prova la demo, l’avviso sul primo avvio del server e il grafico a barre delle finanze.',
        width: 1400,
        height: 652,
      },
    ],
    liveLink: 'https://gestionale-spese.vercel.app/',
    liveLabel: 'Demo full stack',
    apiDocsLink: 'https://expense-tracker-api-demo-plb9.onrender.com/swagger-ui.html',
    repositories: [
      {
        label: 'Frontend',
        url: 'https://github.com/fabiozagaria/expense-tracker-angular',
      },
      {
        label: 'Backend',
        url: 'https://github.com/fabiozagaria/expense-tracker-api',
      },
    ],
  },
  {
    id: 'jobflow',
    title: 'JobFlow',
    category: 'Backend',
    icon: 'fas fa-diagram-project',
    focus: 'Backend · job asincroni con Spring Boot',
    description:
      '{b}Backend{/b} che esegue in background i lavori lunghi: l’{b}API REST{/b} registra la richiesta e risponde subito, un {b}worker asincrono{/b} la elabora e il client ne segue lo stato fino al risultato. I tre tipi di lavoro (PDF, immagine, audio) sono {i}simulati{/i}: nessun file viene generato davvero.',
    highlights: [
      '{b}Un endpoint per ogni tipo di lavoro:{/b} POST /jobs/pdf, /jobs/image e /jobs/audio con DTO validato, risposta 201 Created e header Location; GET /jobs/{id} per stato e risultato',
      '{b}Ciclo di vita completo:{/b} da CREATED a PROCESSING, poi COMPLETED con il risultato o FAILED con il motivo; le transizioni non ammesse vengono rifiutate',
      '{b}Carico controllato:{/b} al massimo cinque job in lavorazione insieme, gli altri partono in ordine di arrivo',
      '{b}Test automatici{/b} su API, service, worker e processor, con test di integrazione su PostgreSQL',
      '{b}Immagine Docker{/b} pubblicata su Render con documentazione Swagger UI',
    ],
    architecture: [
      '{b}Livelli:{/b} controller, service e repository separati; DTO validati in ingresso e risposta costruita con MapStruct',
      '{b}Esecuzione asincrona:{/b} il service salva il job e pubblica un evento; il worker lo riceve dopo il commit e lavora su un altro thread (@TransactionalEventListener e @Async)',
      '{b}Processor intercambiabili:{/b} ogni tipo di lavoro ha il suo Processor e un registro sceglie quello giusto in base all’input',
      '{b}Dati:{/b} PostgreSQL con schema versionato da Flyway; input e risultati sono gerarchie JPA, con una tabella per ogni tipo',
    ],
    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Data JPA',
      'Bean Validation',
      'MapStruct',
      'PostgreSQL',
      'Flyway',
      'Docker',
      'Swagger UI',
      'JUnit',
      'Mockito',
    ],
    flow: {
      title: 'Dal POST al risultato',
      steps: [
        { label: 'POST /jobs/pdf', detail: 'DTO validato, 201 Created' },
        { label: 'Job CREATED', detail: 'Persistenza JPA/PostgreSQL' },
        { label: 'JobCreatedEvent', detail: 'Ricevuto dopo il commit' },
        { label: 'JobWorker', detail: '@Async con @TransactionalEventListener' },
        { label: 'PROCESSING', detail: 'Processor scelto dal registro' },
        { label: 'COMPLETED · FAILED', detail: 'Risultato o motivo dell’errore' },
      ],
      note: 'Schema ricavato dal codice; per immagini e audio cambia solo l’endpoint. Il lavoro è simulato: il processor attende cinque secondi e poi riesce o fallisce a caso.',
    },
    status: 'In sviluppo',
    statusDetail: {
      summary:
        'La versione 0.1.0, del 24 dicembre 2026, porta i job fino a COMPLETED o FAILED. Nello stesso giorno i 66 test sono passati tutti, compresi quelli di integrazione su PostgreSQL. L’elaborazione resta simulata e non produce file. La demo con Swagger UI usa il piano gratuito di Render: il primo accesso può richiedere attesa.',
      pending: [
        'Verificare online la versione 0.1.0: deploy su Render e migrazioni Flyway da V2 a V6 sul database Neon',
        'Recuperare i job rimasti in attesa o in lavorazione dopo un riavvio: oggi la coda è in memoria',
        'Eseguire i test in automatico a ogni pull request',
      ],
    },
    latestUpdate: {
      dateLabel: '24 dicembre 2026',
      datetime: '2026-12-24',
      items: [
        {
          kind: 'Backend',
          version: 'v0.1.0',
          hash: '1cd0065',
          message: 'JobFlow v0.1.0: ProcessorRegistry, job immagine e audio (#12)',
          dateLabel: '24 dicembre 2026',
          note: 'Aggiunge i job immagine e audio, un endpoint per ogni tipo di lavoro e ProcessorRegistry. La versione nel pom passa a 0.1.0; il tag v0.1.0 non è ancora pubblicato.',
          url: 'https://github.com/fabiozagaria/job-flow/commit/1cd0065f02a983729cfb2c5a43025125e3288333',
        },
      ],
    },
    decision: {
      problem: 'Aggiungere nuovi tipi di lavoro senza riempire il worker di condizioni.',
      solution:
        'Ogni Processor dichiara il tipo di input che gestisce e ProcessorRegistry li raccoglie all’avvio: il worker chiede quello giusto e non conosce i singoli lavori.',
      tradeoff:
        'Due Processor per lo stesso input fermano l’avvio, ma uno mancante si scopre solo quando arriva un job di quel tipo, che finisce in FAILED.',
    },
    apiDocsLink: 'https://jobflow-dbnm.onrender.com/swagger-ui.html',
    repositories: [{ label: 'Repository', url: 'https://github.com/fabiozagaria/job-flow' }],
  },
  {
    id: 'accessdesk',
    title: 'AccessDesk',
    category: 'Backend',
    icon: 'fas fa-user-shield',
    focus: 'Backend · sicurezza e autorizzazione con Spring Security',
    description:
      '{b}API REST{/b} per richieste di accesso software: i dipendenti creano e consultano le proprie richieste, i manager le approvano o le rifiutano. I dati sono salvati in {b}PostgreSQL{/b} con migrazioni {b}Flyway{/b}.',
    highlights: [
      '{b}Regole coperte dai test:{/b} 404 sulla richiesta di un altro dipendente, 403 se un dipendente prova a decidere, 409 sulla seconda decisione',
      '{b}Login con JWT HS256{/b} e filtro personalizzato OncePerRequestFilter per il Bearer token',
      'Errori del filtro delegati a HandlerExceptionResolver e gestione globale delle eccezioni',
    ],
    architecture: [
      '{b}Livelli:{/b} controller, service e repository separati; DTO come record Java e conversioni con MapStruct',
      '{b}Sicurezza:{/b} Spring Security senza sessioni sul server; un filtro legge il JWT e @PreAuthorize riserva ogni operazione a dipendenti o manager',
      '{b}Dati:{/b} PostgreSQL con schema versionato da Flyway, transazioni, locking ottimistico con @Version ed elenchi paginati',
      '{b}Avvio:{/b} Docker Compose fa partire insieme PostgreSQL 18 e API; Swagger UI documenta gli endpoint',
    ],
    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Spring Data JPA',
      'MapStruct',
      'PostgreSQL',
      'Flyway',
      'Docker',
      'Swagger UI',
    ],
    flow: {
      title: 'Dal login ai dati',
      steps: [
        { label: 'Login', detail: 'JWT HS256' },
        { label: 'OncePerRequestFilter', detail: 'Bearer token' },
        { label: 'Spring Security', detail: 'Stateless, ruoli e permessi' },
        { label: '@PreAuthorize', detail: 'Autorizzazione per metodo' },
        { label: 'JPA · PostgreSQL', detail: 'Schema gestito da Flyway' },
      ],
      note: 'Schema ricavato dal codice. Registrazione e login sono verificati sullo stack Docker con PostgreSQL; i tre test sulle regole usano un database H2 e l’accesso HTTP Basic.',
    },
    status: 'Concluso',
    statusDetail: {
      summary:
        'Concluso come progetto di studio il 3 dicembre 2026, con la release v0.1.0. Registrazione e login sono verificati sullo stack Docker con PostgreSQL 18. Tre test delle API, su database H2 in memoria, coprono isolamento delle richieste, permessi e seconda decisione.',
      pending: [
        'Ripetere su PostgreSQL le prove sulle regole, che oggi usano H2, e provare decisioni concorrenti sulla stessa richiesta: due verifiche lasciate fuori dalla consegna',
        'Test automatici del flusso JWT con token valido, scaduto e alterato',
        'Verificare la connessione al database PostgreSQL su Neon e il deploy su Render con il profilo neon',
      ],
    },
    latestUpdate: {
      dateLabel: '3 dicembre 2026',
      datetime: '2026-12-03',
      items: [
        {
          kind: 'Backend',
          version: 'v0.1.0',
          hash: 'b90c9c0',
          message: 'Merge pull request #15 from fabiozagaria/docs/consegna-finale-v010',
          dateLabel: '3 dicembre 2026',
          note: 'Aggiorna i documenti alla consegna finale: esiti verificati e prove lasciate fuori. Il tag e la release v0.1.0 sono sul commit d0a6d55; la versione nel pom resta 0.1.0-alpha.1.',
          url: 'https://github.com/fabiozagaria/accessdesk-api/commit/b90c9c0cf98fc312836fd7a4836a23cae101aa7a',
        },
      ],
    },
    decision: {
      problem:
        'Gestire gli errori del token nel filtro, prima che la richiesta raggiunga Spring MVC.',
      solution:
        'Il filtro pulisce il SecurityContext e delega le eccezioni a HandlerExceptionResolver per riutilizzare la gestione globale.',
      tradeoff:
        'Il filtro deve interrompere il flusso dopo un errore; autenticazione e autorizzazione richiedono verifiche dedicate.',
    },
    apiDocsLink: 'https://access-desk-api.onrender.com/swagger-ui.html',
    repositories: [{ label: 'Repository', url: 'https://github.com/fabiozagaria/accessdesk-api' }],
  },
  {
    id: 'labtv',
    title: 'LabTV',
    category: 'Frontend',
    icon: 'fas fa-film',
    focus: 'Frontend · progetto del corso LabForWeb',
    description:
      '{b}Applicazione Angular{/b} per esplorare film, cast e titoli simili attraverso i dati della {b}TMDB API{/b}.',
    highlights: [
      '{b}Catalogo dinamico{/b} con HttpClient, RxJS e modelli TypeScript',
      '{b}Routing parametrico{/b} per dettaglio, cast, regista e film simili',
      '{b}Stati di caricamento ed errore{/b} gestiti nei flussi asincroni',
    ],
    architecture: [
      '{b}Struttura:{/b} una route Angular per ogni pagina, con componenti, servizi e modelli TypeScript in cartelle separate',
      '{b}Dati:{/b} MovieService raccoglie le chiamate alla TMDB API e restituisce Observable tipizzati; i componenti tengono caricamento ed errori in Signals',
    ],
    technologies: ['Angular 21', 'TypeScript', 'RxJS', 'Signals', 'TMDB API', 'Bootstrap'],
    status: 'Concluso',
    statusDetail: {
      summary:
        'Release frontend conclusa, realizzata durante il percorso LabForWeb: applicazione Angular che integra la TMDB API per catalogo e dettaglio.',
    },
    latestUpdate: {
      dateLabel: '2 ottobre 2026',
      datetime: '2026-10-02',
      summary:
        'Aggiunto un selettore accessibile per il tema chiaro e scuro, con preferenza salvata nel browser.',
      sources: [
        {
          label: 'Commit',
          url: 'https://github.com/fabiozagaria/labtv-angular/commit/ced103c01b7edf4cd4ae740e6b8a8a5608dddcff',
        },
      ],
    },
    decision: {
      problem:
        'Integrare catalogo e dettagli TMDB senza distribuire le chiamate HTTP nei componenti.',
      solution:
        'MovieService centralizza le richieste e restituisce Observable con modelli TypeScript.',
      tradeoff:
        'La SPA dipende dalla API esterna; credenziali riservate richiederebbero un backend dedicato.',
    },
    screenshots: [
      {
        src: '/assets/img/project-labtv.webp',
        path: '/catalogo',
        alt: 'Catalogo film di LabTV con la navigazione Home, Catalogo, Ricerca e Contatti e una griglia di locandine, tra cui The Dark Knight, Wildwood, Hope e Spider-Man: Brand New Day.',
        width: 1400,
        height: 640,
      },
      {
        src: '/assets/img/project-labtv-home.webp',
        path: '/',
        alt: 'Home di LabTV: logo, titolo Benvenuto su LabTV, pulsante Vai al catalogo e riquadro Film, dettagli e ricerca.',
        width: 1400,
        height: 640,
      },
      {
        src: '/assets/img/project-labtv-ricerca.webp',
        path: '/ricerca',
        alt: 'Ricerca di LabTV: digitando «spi» nel campo di ricerca compare tra i risultati la locandina di Spider-Man: Brand New Day.',
        width: 1400,
        height: 640,
      },
    ],
    liveLink: 'https://lab-tv.vercel.app/',
    liveLabel: 'Demo online',
    repositories: [
      {
        label: 'Repository',
        url: 'https://github.com/fabiozagaria/labtv-angular',
      },
    ],
  },
  {
    id: 'fakeflix',
    title: 'Fakeflix',
    category: 'Frontend',
    icon: 'fas fa-film',
    focus: 'Frontend · progetto del corso LabForWeb / Nerd Academy',
    description:
      '{b}Landing page responsive{/b} dedicata a {i}Stranger Things{/i}, realizzata con HTML, CSS e {b}JavaScript vanilla{/b}. Include schede dinamiche di episodi e trailer e validazione del form email.',
    highlights: [
      '{b}Manipolazione del DOM ed eventi{/b} con JavaScript nativo',
      '{b}Schede dinamiche{/b} per episodi, trailer e piani',
      '{b}Validazione email{/b} e modale trailer riutilizzabile',
    ],
    architecture: [
      '{b}Nessun framework:{/b} una pagina HTML, un foglio di stile e JavaScript nativo; i contenuti stanno in array e le funzioni di rendering li trasformano in elementi della pagina',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript ES6+', 'DOM API'],
    status: 'Demo frontend',
    statusDetail: {
      summary:
        'Progetto realizzato durante il percorso LabForWeb / Nerd Academy per consolidare DOM, eventi e rendering in JavaScript vanilla.',
    },
    latestUpdate: {
      dateLabel: '2 ottobre 2026',
      datetime: '2026-10-02',
      summary:
        'Aggiunto un selettore accessibile per il tema chiaro e scuro, con preferenza salvata nel browser.',
      sources: [
        {
          label: 'Commit',
          url: 'https://github.com/fabiozagaria/fakeflix-vanilla-js/commit/4a305ca7eba361f56d666dd5d79e0fb0b12bbb0a',
        },
      ],
    },
    screenshots: [
      {
        src: '/assets/img/project-fakeflix.webp',
        path: '/',
        alt: 'Pagina di Fakeflix dedicata a Stranger Things: titolo della serie su uno sfondo di foresta scura, descrizione, campo email con il pulsante Inizia a guardare e menu con Info, Trailer, Episodi, Potrebbe piacerti e Piani.',
        width: 1400,
        height: 640,
      },
      {
        src: '/assets/img/project-fakeflix-pagina.webp',
        path: '/',
        alt: 'Fakeflix, sezioni Potrebbe piacerti e Scegli il tuo piano: carosello di serie con Dark, IT, Locke & Key e IT: Capitolo 2, e piani Base, Standard e Premium.',
        width: 1400,
        height: 639,
      },
    ],
    liveLink: 'https://fakeflix-vanilla-js.vercel.app/',
    liveLabel: 'Demo online',
    repositories: [
      {
        label: 'Repository',
        url: 'https://github.com/fabiozagaria/fakeflix-vanilla-js',
      },
    ],
  },
  {
    id: 'portfolio',
    title: 'Portfolio',
    category: 'Frontend',
    icon: 'fas fa-code',
    focus: 'Frontend · progetto del corso',
    description:
      '{b}Portfolio Angular{/b} con componenti standalone, routing lazy e contenuti tipizzati, con attenzione ad {b}accessibilità{/b} e {b}SEO{/b}.',
    highlights: [
      'Componenti standalone e routing lazy',
      '{b}Metadati specifici per route{/b} e dati tipizzati',
      '{b}Cielo disegnato su canvas 2D:{/b} notte stellata col tema scuro, giorno con sole e nuvole col tema chiaro, con pulsante di pausa e movimento ridotto rispettato',
      '{b}Accessibilità controllata{/b} con axe-core su cinque pagine, due temi e due larghezze, senza violazioni',
    ],
    architecture: [
      '{b}Rendering:{/b} durante la build Angular genera l’HTML di ogni pagina; il browser lo mostra subito e poi lo rende interattivo (prerender e hydration)',
      '{b}Struttura:{/b} componenti standalone, pagine caricate su richiesta e contenuti tipizzati in TypeScript, in italiano e in inglese',
      '{b}Pubblicazione:{/b} GitHub Actions esegue test e build a ogni pull request, Vercel pubblica i file statici',
    ],
    technologies: ['Angular 21', 'TypeScript 5.9', 'HTML', 'CSS', 'Canvas 2D', 'Vitest', 'Vercel'],
    status: 'Concluso',
    statusDetail: {
      summary:
        'Progetto frontend del corso, evoluto nel portfolio professionale attuale. Concluso dal 21 novembre 2026, per scelta del proprietario: stile, sezioni e animazioni sono definitivi e si modificano soltanto per cambiamenti importanti.',
      pending: [
        'Controllo su telefoni reali, con screen reader e con Lighthouse dopo il redesign, non eseguito',
      ],
    },
    screenshots: [
      {
        src: '/assets/img/project-portfolio.webp',
        alt: 'Home del portfolio nel tema chiaro: nome su un cielo con il sole e nuvole, scheda con stack, sede e formazione.',
        width: 1120,
        height: 708,
      },
    ],
    liveLink: 'https://fabiozagaria.com/',
    liveLabel: 'Demo online',
    repositories: [
      { label: 'Repository', url: 'https://github.com/fabiozagaria/fabio-zagaria-portfolio' },
    ],
  },
] as const satisfies readonly PortfolioProject[];
