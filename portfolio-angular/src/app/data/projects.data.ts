export type ProjectStatus =
  | 'Concluso'
  | 'In sviluppo'
  | 'In progettazione'
  | 'Laboratorio attivo'
  | 'Demo frontend';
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
      '{b}Software proprietario full stack{/b} per un {b}e-commerce{/b}: vetrina pubblica, pannello di amministrazione e backend. Il progetto è partito il 12 dicembre 2026 e il codice è privato, quindi la scheda descrive {i}solo le scelte tecniche{/i}.',
    highlights: [
      '{b}Architettura approvata:{/b} backend Java e Spring Boot come monolite modulare, vetrina e pannello di amministrazione Angular separati, PostgreSQL come unica fonte dei dati',
      '{b}Già presente:{/b} struttura del backend in Spring Boot con Java 25, configurazione di PostgreSQL con Flyway e un’anteprima Angular 21 della vetrina con dati fittizi',
      '{b}Checkout progettato lato server:{/b} prezzi e disponibilità ricalcolati dal backend, riserva atomica dei pezzi, chiave idempotente verso il provider di pagamento e conferma solo tramite webhook firmato',
      '{i}Previsti:{/i} autenticazione OAuth 2.0 / OIDC con Auth0 e MFA per gli amministratori, autorizzazione con Spring Security e pannello di amministrazione protetto da Cloudflare Zero Trust',
    ],
    technologies: [
      'Java 25',
      'Spring Boot',
      'PostgreSQL',
      'Flyway',
      'OpenAPI',
      'Angular 21',
      'TypeScript',
      'Spring Security (previsto)',
      'Auth0 (previsto)',
      'Stripe Checkout (previsto)',
      'Cloudflare R2 (previsto)',
      'Brevo (previsto)',
      'Sentry (previsto)',
      'Testcontainers (previsto)',
    ],
    decision: {
      problem:
        'Un e-commerce deve gestire identità, pagamenti, immagini ed email senza reinventare servizi critici, ma tenere sotto controllo dati e regole di vendita.',
      solution:
        'Backend Java proprietario per catalogo, magazzino, carrello, ordini e autorizzazioni; autenticazione, pagamenti, media ed email delegati a servizi specializzati (Auth0, Stripe, Cloudflare R2, Brevo).',
      tradeoff:
        'Più integrazioni da configurare e verificare (webhook, token, rete privata dell’amministrazione) rispetto a una piattaforma pronta, in cambio del controllo completo sulla logica e sui dati.',
    },
    flow: {
      title: 'Dal carrello all’ordine',
      steps: [
        {
          label: 'Carrello',
          detail: 'Vetrina Angular, usabile anche senza account',
          pending: true,
        },
        {
          label: 'Checkout',
          detail: 'Il backend ricalcola prezzi e disponibilità e riserva i pezzi',
          pending: true,
        },
        {
          label: 'Pagamento',
          detail: 'Stripe Checkout, con chiave idempotente legata all’ordine',
          pending: true,
        },
        {
          label: 'Conferma',
          detail: 'Webhook firmato e riconciliazione: il browser non può dichiarare il pagamento',
          pending: true,
        },
        {
          label: 'Evasione',
          detail: 'Pannello di amministrazione: preparazione, spedizione e tracking',
          pending: true,
        },
      ],
      note: 'Flusso previsto dall’architettura approvata il 15 dicembre 2026. Nessun passaggio è ancora realizzato.',
    },
    status: 'In sviluppo',
    statusDetail: {
      summary:
        'Partito il 12 dicembre 2026; l’architettura è approvata dal 15 dicembre. Esistono la struttura del backend e un’anteprima della vetrina con dati fittizi, senza API collegate, account né pagamenti. Nessun rilascio.',
      pending: [
        'Lettura del catalogo da Angular fino a PostgreSQL, passando per controller, service e repository',
        'Autenticazione e autorizzazione',
        'Pannello di amministrazione',
        'Carrello, magazzino, ordini e pagamenti',
        'Test di concorrenza, ambiente di staging e messa in produzione',
      ],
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
    technologies: [
      'Angular',
      'TypeScript',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Refresh token',
      'Spring Data JPA',
      'PostgreSQL',
      'Redis',
      'REST API',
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
    focus: 'Backend · API e persistenza dei job',
    description:
      '{b}Backend{/b} per creare e consultare job tramite {b}API REST{/b}, con validazione e persistenza {b}JPA{/b} su {b}PostgreSQL{/b}. Il lavoro associato descrive {i}una futura generazione di PDF{/i}.',
    highlights: [
      '{b}Dominio Job{/b} con stati CREATED, PROCESSING, COMPLETED e FAILED',
      '{b}POST /jobs{/b} con DTO validato, risposta 201 Created e header Location; GET /jobs/{id} per la consultazione',
      '{b}Persistenza JPA/PostgreSQL{/b} di Job e GeneratePdfWork con cascade PERSIST; schema versionato con Flyway e Hibernate in validate',
      '{b}JobCreatedEvent{/b} pubblicato dopo il salvataggio e JobWorker asincrono (@Async con @TransactionalEventListener) che porta il job da CREATED a PROCESSING',
      '{b}Immagine Docker{/b} pubblicata su Render con documentazione Swagger UI',
      '{b}Mapping{/b} con MapStruct e test unitari di JobService e JobController',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'REST API',
      'Spring Data JPA',
      'PostgreSQL',
      'Flyway',
      'Docker',
      'Bean Validation',
      'MapStruct',
    ],
    flow: {
      title: 'Dal POST al worker',
      steps: [
        { label: 'POST /jobs', detail: 'DTO validato, 201 Created' },
        { label: 'Job CREATED', detail: 'Persistenza JPA/PostgreSQL' },
        { label: 'JobCreatedEvent', detail: 'Pubblicato dopo il salvataggio' },
        { label: 'JobWorker', detail: '@Async con @TransactionalEventListener' },
        { label: 'PROCESSING', detail: 'Verificato a runtime' },
        { label: 'COMPLETED · FAILED', detail: 'Da realizzare', pending: true },
      ],
      note: 'Schema ricavato dal codice. Il passaggio a PROCESSING è verificato a runtime; COMPLETED e FAILED restano da realizzare.',
    },
    status: 'In sviluppo',
    statusDetail: {
      summary:
        'Pubblicato su Render con Swagger UI (piano gratuito: il primo accesso può richiedere attesa), su PostgreSQL con migrazioni Flyway. In locale sono verificati POST /jobs (201), GET /jobs/{id} (200 e 404) e il passaggio asincrono da CREATED a PROCESSING; online sono verificati Swagger UI e la risposta 404 di GET /jobs/{id}.',
      pending: [
        'Verificare la connessione al database PostgreSQL su Neon e il deploy su Render con il profilo neon, scelto il 19 novembre 2026 al posto del PostgreSQL Free di Render che scadeva dopo 30 giorni',
        'Completamento dei job fino a COMPLETED o FAILED',
        'ProcessorRegistry e generazione PDF',
      ],
    },
    latestUpdate: {
      dateLabel: '19 novembre 2026',
      datetime: '2026-11-19',
      items: [
        {
          kind: 'Backend',
          version: 'v0.1.0-alpha.1',
          hash: '7d4e50e',
          message: 'Database di produzione su Neon al posto del PostgreSQL Free di Render (#8)',
          dateLabel: '19 novembre 2026',
          note: 'Sposta il database di produzione su Neon: profilo neon con TLS verificato e pool ridotto, docker-entrypoint.sh che ricava le credenziali da DATABASE_URL e rifiuta un URL JDBC, render.yaml senza il database di Render, neon.ts per la CLI Neon. La versione nel pom resta 0.1.0-alpha.1 e non ci sono nuovi tag.',
          url: 'https://github.com/fabiozagaria/job-flow/commit/7d4e50ec001f2c3f001fbb701fb62584433a3cb0',
        },
      ],
    },
    decision: {
      problem:
        'Salvare un nuovo job insieme al lavoro che descrive, mantenendo distinte le responsabilità.',
      solution: 'Job possiede GeneratePdfWork; cascade PERSIST salva il nuovo Work insieme al Job.',
      tradeoff:
        'Il cascade è limitato alla creazione: aggiornamenti e rimozioni richiedono una gestione esplicita.',
    },
    apiDocsLink: 'https://jobflow-dbnm.onrender.com/swagger-ui.html',
    repositories: [{ label: 'Repository', url: 'https://github.com/fabiozagaria/job-flow' }],
  },
  {
    id: 'medtransit',
    title: 'MedTransit',
    category: 'Backend',
    icon: 'fas fa-truck-medical',
    focus: 'Backend · microservizi ed eventi con Kafka',
    description:
      '{b}Sistema a microservizi{/b} per le richieste di trasporto interno in un ospedale, con {i}dati fittizi{/i}: un reparto chiede un trasporto, il sistema lo assegna a un operatore per priorità e turno e avvisa tutti a ogni cambio di stato. Il progetto è in fase di progettazione: il design è approvato, il codice non c’è ancora.',
    highlights: [
      '{b}Design approvato:{/b} tre servizi indipendenti (richieste, assegnazione, notifiche), un database per servizio e nessun codice condiviso',
      '{b}Eventi previsti:{/b} richiesta creata, assegnata, presa in carico e completata, con una chiave per richiesta per mantenere l’ordine',
      '{i}Da dimostrare:{/i} outbox pattern, consumer idempotenti, dead-letter topic e tracciamento di una richiesta con correlationId',
      '{i}Test previsti{/i} su evento duplicato, consumer che si ferma e riparte, messaggio in dead-letter e assegnazione concorrente',
    ],
    technologies: [
      'Java (previsto)',
      'Spring Boot (previsto)',
      'Kafka (previsto)',
      'PostgreSQL (previsto)',
      'Docker (previsto)',
    ],
    flow: {
      title: 'Dalla richiesta al completamento',
      steps: [
        {
          label: 'richiesta.creata',
          detail: 'request-service, lato reparto',
          pending: true,
        },
        {
          label: 'richiesta.assegnata',
          detail: 'dispatch-service: operatore libero e in turno, altrimenti coda per priorità',
          pending: true,
        },
        {
          label: 'richiesta.presa-in-carico',
          detail: 'L’operatore agisce su dispatch-service',
          pending: true,
        },
        {
          label: 'richiesta.completata',
          detail: 'Lo stato torna a request-service',
          pending: true,
        },
        {
          label: 'Notifiche',
          detail: 'notification-service consuma gli eventi (simulate)',
          pending: true,
        },
      ],
      note: 'Schema ricavato dal design doc del repository. Nessun passaggio è ancora realizzato.',
    },
    status: 'In progettazione',
    statusDetail: {
      summary:
        'Dal 17 novembre 2026 il design è approvato e documentato nel repository. Non c’è ancora codice né test: l’implementazione parte dopo JobFlow. Autenticazione, interfaccia grafica e notifiche reali restano fuori dalla prima versione.',
    },
    repositories: [{ label: 'Repository', url: 'https://github.com/fabiozagaria/med-transit-msa' }],
  },
  {
    id: 'accessdesk',
    title: 'AccessDesk',
    category: 'Backend',
    icon: 'fas fa-user-shield',
    focus: 'Backend · sicurezza e autorizzazione',
    description:
      '{b}API REST{/b} per richieste di accesso software: i dipendenti creano e consultano le proprie richieste, i manager le approvano o le rifiutano. I dati sono salvati in {b}PostgreSQL{/b} con migrazioni {b}Flyway{/b}.',
    highlights: [
      '{b}Login con JWT HS256{/b} e filtro personalizzato OncePerRequestFilter per il Bearer token',
      '{b}Spring Security stateless{/b}, ruoli e permessi, autorizzazione con @PreAuthorize',
      'Errori del filtro delegati a HandlerExceptionResolver e gestione globale delle eccezioni',
      '{b}JPA/Hibernate{/b}, MapStruct, transazioni, locking ottimistico e paginazione Page/Pageable',
    ],
    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'PostgreSQL',
      'Spring Data JPA',
      'MapStruct',
      'Flyway',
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
      note: 'Schema ricavato dal codice. Registrazione e login verificati sullo stack Docker. I controlli sugli endpoint protetti restano da completare.',
    },
    status: 'Concluso',
    statusDetail: {
      summary:
        'Login JWT, filtro e autorizzazioni sono presenti nel codice. PostgreSQL è l’unico database, con schema gestito da migrazioni Flyway e avvio con Docker Compose (PostgreSQL 18 e API). Secondo il README, sullo stack Docker sono verificati build, migrazione V1, avvio, registrazione e login.',
      pending: [
        'Verifica del flusso JWT e degli altri endpoint',
        'Estendere i test automatici agli endpoint protetti',
        'Verificare la connessione al database PostgreSQL su Neon e il deploy su Render con il profilo neon',
        'Chiusura della consegna: la prova autonoma è ancora da completare',
      ],
    },
    latestUpdate: {
      dateLabel: '19 novembre 2026',
      datetime: '2026-11-19',
      items: [
        {
          kind: 'Backend',
          version: 'v0.1.0-alpha.1',
          hash: '961b920',
          message: 'Progetto Neon collegato (neon.ts) (#9)',
          dateLabel: '19 novembre 2026',
          note: 'Il 19 novembre 2026 il progetto resta solo su PostgreSQL (rimossi profilo, driver e migrazioni MySQL) e aggiunge il profilo neon per una demo persistente, con DemoDataSeeder idempotente e un nuovo test; l’ultimo commit collega il progetto Neon con neon.ts. La versione nel pom resta 0.1.0-alpha.1 e non ci sono nuovi tag.',
          url: 'https://github.com/fabiozagaria/accessdesk-api/commit/961b920f66524b4b93870b586f31f885b45734a5',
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
    technologies: ['Angular', 'TypeScript', 'RxJS', 'Signals', 'TMDB API', 'Bootstrap'],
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
