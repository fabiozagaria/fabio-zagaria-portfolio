<h1 align="center">Fabio Zagaria · Portfolio</h1>

<p align="center">
  <strong>Junior Backend Developer con visione full stack</strong><br />
  Java · Spring Boot · REST API · PostgreSQL · Angular · TypeScript
</p>

<p align="center">
  <a href="https://fabiozagaria.com/"><strong>Portfolio live</strong></a>
  ·
  <a href="./portfolio-angular/src/assets/documents/CV.pdf">CV italiano</a> · <a href="./portfolio-angular/src/assets/documents/CV-en.pdf">English CV</a>
  ·
  <a href="./portfolio-angular/src/assets/documents/Attestato_LabForWeb_Fabio_Zagaria.pdf">Attestato LabForWeb</a>
  ·
  <a href="./portfolio-angular/src/assets/documents/Attestato_PCAcademy_Fabio_Zagaria.pdf">Attestato P.C. Academy</a>
  ·
  <a href="https://www.linkedin.com/in/fabiozagaria">LinkedIn</a>
</p>

<p align="center">
  <a href="https://github.com/fabiozagaria/fabio-zagaria-portfolio/actions/workflows/ci.yml">
    <img src="https://github.com/fabiozagaria/fabio-zagaria-portfolio/actions/workflows/ci.yml/badge.svg" alt="Stato CI" />
  </a>
  <img src="https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white" alt="Angular 21" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5.9" />
  <img src="https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white" alt="Deploy Vercel" />
</p>

Questo repository contiene il codice sorgente del mio portfolio professionale, un progetto Angular con componenti standalone, caricamento differito delle rotte, dati tipizzati e test automatici.

## Stato del portfolio

Il portfolio è concluso dal **1° dicembre 2026**. Continuerò ad aggiornare i contenuti quando aggiungerò nuovi progetti o cambieranno le schede, il CV o le informazioni professionali.

## Come ho usato l’AI

Ho usato agenti AI per realizzare **circa il 95% dell’implementazione**. È una mia stima. Ho definito gli obiettivi, scelto quali modifiche integrare e partecipato alle verifiche. Mi assumo la responsabilità delle scelte, dei contenuti pubblicati e del risultato finale.

Volevo rendere il portfolio più curato, veloce, accessibile e facile da trovare. Ho usato il progetto anche per approfondire, insieme agli agenti, tecniche che non avevo mai studiato o applicato, comprese alcune funzionalità di Angular. Tra gli interventi più recenti:

- **Rendering Angular.** Prerendering delle pagine durante la build, usando il rendering lato server per generare HTML statico. Nel browser Angular idrata la pagina e riproduce le interazioni avvenute prima che l’app fosse pronta.
- **SEO e indicizzazione.** Titoli, URL canonici e metadati per pagina, dati strutturati JSON-LD, sitemap e risposte HTTP 404 per le pagine inesistenti. Ho verificato la lettura della sitemap e l’indicizzazione della home in Google Search Console.
- **Prestazioni e grafica.** Cielo interattivo in Canvas 2D con pausa e supporto alla preferenza di movimento ridotto. Abbiamo ridotto i ricalcoli del layout e ottimizzato il caricamento di stili e immagini. Ho usato Lighthouse per controllare la stabilità del layout.
- **Accessibilità.** Menu adattivo, navigazione da tastiera, gestione del focus e titoli semantici. Le prove con NVDA in Chrome hanno verificato gli annunci di titoli e link, compresa la separazione del badge «Commit recente» dal nome del progetto.

## English overview

Fabio Zagaria’s Angular portfolio showcases Java, Spring Boot, and full-stack projects. The source demonstrates standalone components, typed project data, and lazy routing. The portfolio was completed on **December 1, 2026**, and will receive content updates as new projects are added or professional information changes.

AI agents carried out approximately 95% of the implementation, by my own estimate. I used the project to explore Angular prerendering and hydration, technical SEO, rendering performance, and accessibility. I set the goals, helped verify the results, and take responsibility for what I published.

[Live portfolio](https://fabiozagaria.com/) · [Selected projects](#progetti-in-evidenza) · [Local setup](#avvio-locale)

## Profilo in 30 secondi

|                            |                                                                                                                                                                                               |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ruoli di interesse**     | Junior Java Backend Developer · Junior Full Stack Developer                                                                                                                                   |
| **Linguaggi**              | Java 21 · SQL · TypeScript · JavaScript · HTML · CSS                                                                                                                                          |
| **Framework backend**      | Spring Boot · Spring MVC · Spring Security · Spring Data JPA · Hibernate · MapStruct                                                                                                          |
| **Framework frontend**     | Angular 21 · RxJS · Signals · Reactive Forms · PrimeNG                                                                                                                                        |
| **Architettura**           | Livelli controller, service e repository con DTO; API REST documentate con OpenAPI; sicurezza stateless con JWT; eventi interni e worker asincroni in JobFlow; cache Redis in Expense Tracker |
| **Database**               | PostgreSQL, studiato da autodidatta e usato con migrazioni Flyway in Expense Tracker, AccessDesk e JobFlow; Redis per la cache; MySQL nel percorso LabForWeb e nei primi progetti             |
| **Test**                   | JUnit · Mockito · Testcontainers · test di integrazione con Spring Boot                                                                                                                       |
| **Strumenti e DevOps**     | Git · GitHub · GitHub Actions (CI) · Maven · Docker · Postman · Vercel · Render · Neon                                                                                                        |
| **Altri studi autonomi**   | Utilizzo dell'AI nello sviluppo e architettura software                                                                                                                                       |
| **Formazione recente**     | Percorso Full Stack Web LabForWeb di 650 ore, concluso il 7 agosto 2026                                                                                                                       |
| **Apprendimento continuo** | Metodo CARAC: richiamo attivo, esercizi autonomi e progetti reali                                                                                                                             |
| **Lingue**                 | Italiano madrelingua · inglese B1                                                                                                                                                             |
| **Progetti principali**    | Expense Tracker, prodotto full stack; JobFlow, backend asincrono alla versione 0.1.0; AccessDesk, progetto di studio concluso su sicurezza e autorizzazioni                                   |
| **Disponibilità**          | Roma · modalità ibrida · remoto in Italia · assunzione o collaborazioni su singoli progetti                                                                                                   |

## Progetti in evidenza

| Progetto                                                                                                                                                                                             | Stato                                         | Cosa dimostra                                                                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nocturna Parfumes: codice privato                                                                                                                                                                    | In sviluppo — V1 prevista, nessun rilascio    | E-commerce headless: Angular 21 e Shopify Headless previsti per la sola V1; architettura successiva non definita.                                                                                                                    |
| Expense Tracker: [demo](https://gestionale-spese.vercel.app/) · [frontend](https://github.com/fabiozagaria/expense-tracker-angular) · [backend](https://github.com/fabiozagaria/expense-tracker-api) | Scope attuale concluso                        | Angular 21, PrimeNG/Aura, Spring Boot, JWT/refresh token, JPA/PostgreSQL, CRUD spese/entrate, dashboard, ricerca, filtri e paginazione                                                                                               |
| AccessDesk: [repository](https://github.com/fabiozagaria/accessdesk-api)                                                                                                                             | Progetto di studio concluso — v0.1.0          | API REST a livelli con filtro JWT personalizzato, ruoli e permessi con Spring Security, locking ottimistico, JPA, MapStruct e PostgreSQL con Flyway; tre test delle API su H2                                                        |
| Spring Scaffold CLI: [repository](https://github.com/fabiozagaria/spring-scaffold-cli)                                                                                                               | MVP DTO presente — nuove funzionalità sospese | CLI Java 17 con Picocli, record DTO vuoti, validazione del naming e controllo dei file esistenti.                                                                                                                                    |
| JobFlow: [Swagger UI](https://jobflow-dbnm.onrender.com/swagger-ui.html) · [repository](https://github.com/fabiozagaria/job-flow)                                                                    | In sviluppo — versione 0.1.0                  | Un endpoint per ogni tipo di lavoro (PDF, immagine, audio), worker asincrono avviato dopo il commit, `Processor` scelto da un registro, esito o errore salvati su PostgreSQL con Flyway, immagine Docker. L'elaborazione è simulata. |
| LabTV `1.0.0`: [demo](https://lab-tv.vercel.app/) · [repository](https://github.com/fabiozagaria/labtv-angular)                                                                                      | Concluso                                      | Applicazione Angular frontend con integrazione TMDB API, HttpClient, RxJS, modelli tipizzati e routing parametrico                                                                                                                   |

Lo scope funzionale attuale di Expense Tracker è concluso: CRUD completo di spese ed entrate, dashboard e grafici, ricerca, filtro mensile, ordinamento e liste paginate. Registrazione pubblica e verifica email tramite API Brevo HTTPS sono operative. Il frontend è su Vercel, il backend su Render e PostgreSQL su Neon. Gli ultimi ampliamenti sono integrati su `master`; collaudo del deploy e regressioni restano distinti dal completamento funzionale.

JobFlow è alla versione 0.1.0 dal 24 dicembre 2026: porta un job da `CREATED` a `COMPLETED` o `FAILED` e salva il risultato o il motivo dell'errore. Restano da fare il recupero dei job dopo un riavvio, i test automatici sulle pull request e la verifica online della nuova versione.

AccessDesk è un progetto di studio backend, concluso il 3 dicembre 2026 con la release v0.1.0: login JWT, filtro personalizzato `OncePerRequestFilter`, ruoli/permessi e `@PreAuthorize`. Gli errori del filtro vengono delegati a `HandlerExceptionResolver`. Usa JPA/Hibernate, MapStruct, paginazione e PostgreSQL. I tre test delle API, su H2, coprono isolamento delle richieste, permessi e seconda decisione. Fuori dalla consegna: le stesse prove su PostgreSQL, le decisioni concorrenti e i test automatici del flusso JWT.

Student Management API, Fakeflix e gli esercizi formativi restano consultabili dal
[profilo GitHub](https://github.com/fabiozagaria?tab=repositories), ma non sono presentati
come progetti principali. Task Manager con JPA e Spring Security resta un laboratorio: rinnovo,
rotazione e revoca esplicita/logout dei refresh token sono implementati; cookie HttpOnly/Secure,
test comportamentali e documentazione restano da completare prima di un'eventuale promozione.

## Ruolo dei repository

La classificazione corrente, i repository esclusi e le indicazioni per mantenerla aggiornata sono raccolti in [structure-repo.md](./structure-repo.md).

Expense Tracker consolida il prodotto full stack, JobFlow introduce l'elaborazione asincrona e AccessDesk approfondisce sicurezza e autorizzazioni. I CRUD didattici e i laboratori Security restano consultabili senza essere tutti promossi a prodotti paralleli.

Questa descrizione documenta i repository collegati. Le schede del sito sono contenuti separati e possono richiedere un aggiornamento dedicato; una modifica al README non aggiorna automaticamente UI o PDF del CV.

## Come lavoro

Parto da vertical slice piccoli e verificabili, separo le responsabilità e uso test,
debugging e revisione del codice per consolidare le scelte. Le schede dei progetti
mostrano problema, soluzione, compromesso e stato reale; gli obiettivi futuri restano
distinti dalle funzionalità implementate. Il laboratorio guidato ha uno spazio
secondario rispetto ai progetti.

Uso agenti AI come **Claude Code e Codex**, con skill, plugin e integrazioni MCP, per
**generare e verificare codice** quando lavoro su concetti già acquisiti.
Quando apprendo un nuovo concetto, un’architettura o una specifica, non delego agli
agenti la generazione e la verifica del codice: le svolgo in prima persona per
costruire comprensione e autonomia.

## Cosa dimostra questa repository

| Area                     | Implementazione                                                                                                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Architettura Angular** | Componenti standalone, route caricate in modo lazy e dati dei progetti centralizzati e tipizzati                                                                                        |
| **Qualità del codice**   | TypeScript strict, `ChangeDetectionStrategy.OnPush`, Prettier e test Vitest                                                                                                             |
| **Accessibilità**        | HTML semantico, gerarchia dei titoli, skip link, focus visibile e focus sull’intestazione dopo il cambio pagina; navigazione da tastiera                                                |
| **Performance**          | Immagini WebP con `srcset`, CSS bloccante, prerendering statico con idratazione e canvas inizializzato dal browser                                                                      |
| **SEO**                  | HTML e metadati specifici per route, canonical, Open Graph e Twitter Card, dati strutturati sul profilo, sitemap, robots.txt, llms.txt e 404 reali                                      |
| **AI-ready**             | Versione Markdown di ogni pagina, `llms.txt` e `llms-full.txt` generati dall'HTML pubblicato, discovery con `<link>` e header `Link`, test di parità ([architettura](docs/AI-READY.md)) |
| **Delivery**             | CI su GitHub Actions e deploy automatico su Vercel                                                                                                                                      |

## Scelte tecniche principali

- Portfolio in italiano e in inglese. Le bandiere nell’header cambiano lingua sulla pagina corrente e il browser ricorda la preferenza.
- Il profilo professionale mostra lo stack su due righe di loghi che scorrono in direzioni opposte, con pausa e supporto per il movimento ridotto. [Fonti dei loghi e delle bandiere](docs/ASSET-SOURCES.md).

- Le pagine sono caricate solo quando vengono visitate, riducendo il JavaScript iniziale.
- I dati dei progetti sono separati dai componenti e verificati tramite tipi TypeScript.
- La pagina di ogni progetto mostra, subito dopo la descrizione, le tecnologie usate e l’architettura ricavata dal codice.
- I componenti statici usano `OnPush` per evitare controlli non necessari.
- I CV italiano e inglese sono PDF testuali a pagina singola, generati con Career Ops.
- La navigazione mantiene titoli di pagina specifici e ripristina la posizione di scroll tra le route.
- Angular genera gli HTML canonici e la 404 durante la build. `vercel.json` serve il file di ogni pagina o risorsa pubblicata e risponde 404 con il documento dedicato agli altri percorsi. I test confrontano rotte Angular, rewrite, sitemap e HTML della build.
- Dopo la build `scripts/generate-ai-files.mjs` ricava dall'HTML prerenderizzato il Markdown di ogni pagina, `llms.txt` e `llms-full.txt`; `scripts/check-ai-files.mjs` verifica in CI che HTML, Markdown, indice e header raccontino la stessa cosa.

## Stack

| Categoria      | Tecnologie                              |
| -------------- | --------------------------------------- |
| Frontend       | Angular 21, TypeScript 5.9, HTML5, CSS3 |
| Test e qualità | Vitest, Angular TestBed, Prettier       |
| Tooling        | Angular CLI, npm, Git, GitHub Actions   |
| Hosting        | Vercel                                  |

## Struttura essenziale

- `portfolio-angular/src/app/core`: shell applicativa, navigazione e routing. I cataloghi in `core/locales` contengono le traduzioni.
- `portfolio-angular/src/app/data`: modelli e contenuti tipizzati dei progetti.
- `portfolio-angular/src/app/features`: pagine standalone del portfolio.
- `portfolio-angular/src/assets`: documenti, immagini ottimizzate (compresa l'infografica del flusso API di Expense Tracker) e il video di Expense Tracker (`video/`).
- `portfolio-angular/src/app/data/portfolio-repositories.json`: allowlist ordinata dei repository curati interrogati da GitHub Actions. Gli altri repository restano raggiungibili dal link «Altri repository su GitHub».
- `portfolio-angular/src/assets/data/repository-updates.json`: ultimi commit, release stabili GitHub e tag SemVer di versione più alta dei repository in elenco. GitHub Actions li aggiorna ogni giorno o su avvio manuale; Vercel pubblica i dati del deploy.
- `portfolio-angular/scripts/cv-career-ops.json` e `cv-career-ops.en.json`: contenuti dei due CV, impaginati con Career Ops.
- `portfolio-angular/vercel.json`: pagine servite, 404, redirect e intestazioni dei documenti.
- `portfolio-angular/src/assets/seo`: `sitemap.xml` e `robots.txt`, pubblicati nella radice del sito. `llms.txt` non è un sorgente: si genera nella build.
- `.github/workflows/ci.yml`: controlli automatici di qualità, test e build.
- La pagina Progetti include un indice per raggiungere le sezioni e un collegamento fisso per tornarvi rapidamente; gli esercizi e gli altri repository pubblici sono raggiungibili dal link GitHub in fondo alla pagina.
- `.github/workflows/update-repository-commits.yml`: sincronizzazione programmata e manuale di commit, release e tag mostrati in Progetti.

## Avvio locale

Usa Node.js 22 (almeno 22.12) e npm, come in CI e su Vercel.

```bash
git clone https://github.com/fabiozagaria/fabio-zagaria-portfolio.git
cd fabio-zagaria-portfolio/portfolio-angular
npm ci
npm start
```

L'applicazione sarà disponibile su `http://localhost:4200`.

## Verifiche

```bash
npm run format:check
npm run test:ci
npm run build:static
npm run test:prerender
```

La stessa sequenza viene eseguita automaticamente sulle pull request e sui push verso `master`.

## Contatti

- Email: [zagariafabio1999@gmail.com](mailto:zagariafabio1999@gmail.com)
- LinkedIn: [linkedin.com/in/fabiozagaria](https://www.linkedin.com/in/fabiozagaria)
- GitHub: [github.com/fabiozagaria](https://github.com/fabiozagaria)
- Instagram: [@zagariafabio.dev](https://www.instagram.com/zagariafabio.dev/)
- Threads: [@zagariafabio.java](https://www.threads.com/@zagariafabio.java)
- TikTok: [@fabiozagaria.dev](https://www.tiktok.com/@fabiozagaria.dev)
- YouTube: [@fabiozagaria](https://www.youtube.com/@fabiozagaria)
- Discord: zaghy_dev (nome utente; nella pagina Contatti un pulsante lo copia)

## Tema della pagina

Il pulsante sole/luna nella navigazione alterna tema chiaro e scuro. Al primo accesso segue il dispositivo; la scelta manuale viene ricordata nel browser.

Lo stile è il «Cielo dipinto»: palette Calm acqua e salvia, font Nunito e un cielo vero dietro l'hero e i titoli. Col tema scuro è una notte stellata, con galassie, un pianeta con gli anelli e costellazioni che si accendono sotto il puntatore o il dito; col tema chiaro c'è il sole tra le nuvole. Cambiando tema i due cieli si sfumano uno nell'altro. Il cielo ha il pulsante «Ferma il cielo» e, con la riduzione del movimento attiva nel sistema, resta fermo.

## Versione del CV

Home e Contatti collegano il PDF della lingua selezionata e mostrano la relativa data dei contenuti. `portfolio-angular/src/app/data/cv.data.ts` registra data e SHA-256 di ogni PDF. Il parametro `?v=` deriva dall’impronta.

In `portfolio-angular`, `npm run cv:install` installa Career Ops in una cartella locale dedicata. Dopo aver rigenerato `CV.pdf` o `CV-en.pdf`, registrare l’impronta con `npm run cv:meta -- AAAA-MM-GG it` oppure `npm run cv:meta -- AAAA-MM-GG en` e sincronizzare il PDF con l’archivio del curriculum. `npm run cv:check` verifica entrambi i file durante la CI. [Procedura completa](./docs/CV-DA-RIGENERARE.md)

## Contenuti del CV — 24 dicembre 2026

I CV italiano e inglese presentano Nocturna Parfumes (codice privato, in sviluppo), Expense Tracker, JobFlow e AccessDesk. Per ogni progetto dicono cosa fa, com'è fatto e con quali tecnologie. Le competenze sono divise in linguaggi, framework backend, framework frontend, architettura, database, test, strumenti e sviluppo assistito da AI. Il CV indica anche il ruolo cercato, Junior Java Backend o Full Stack, la disponibilità per collaborazioni su progetto, le lingue e il consenso al trattamento dei dati personali. I PDF sono generati con Career Ops ([procedura](./docs/CV-DA-RIGENERARE.md)).

## Stato del portfolio

Il portfolio è **concluso dal 21 novembre 2026**: stile, sezioni e animazioni sono definitivi, per scelta del proprietario. Si modifica soltanto per cambiamenti importanti, come un nuovo progetto o un dato che cambia. La sua scheda nella pagina Progetti riporta lo stato «Concluso» e, a differenza dei progetti principali, non ha storico dei commit. Dal 25 novembre 2026 il menu ha anche la voce «Intelligenza Umana», una pagina dedicata al laboratorio tecnologico indipendente, orientato a software, ricerca applicata e collaborazione. Dal 26 novembre foundation e quattro repository di strumenti risultano trasferiti nell’organizzazione [Intelligenza-Umana](https://github.com/Intelligenza-Umana). Dal 29 novembre la pagina del portfolio non ripete l’elenco degli strumenti: la loro presentazione e le informazioni aggiornate sono sul [sito di Intelligenza Umana](https://intelligenza-umana-web.vercel.app/). La pagina del portfolio mantiene i link alla foundation, all’organizzazione e al [server Discord](https://discord.gg/Zt85ZYEXAA), con il simbolo ufficiale Discord. Fabio ha verificato i test di Project Lifecycle Skill e ne ha confermato il funzionamento.

## Pagine del sito

Navigazione: Home, Profilo professionale, Percorso professionale, Progetti software, Intelligenza Umana, Idle Project Blackhole e Contatti. La rotta `/gioco` (28 novembre 2026, su richiesta di Fabio) presenta il gioco idle in sviluppo con uno stile 8/16 bit isolato in quella pagina; il repository del gioco è privato e non è collegato. Gli URL esistenti restano invariati. Ogni progetto ha ora anche una pagina propria (`/projects/<id>`) con la scheda completa; l'elenco e la Home mostrano card brevi. Le pagine si aprono con una discesa morbida degli elementi (disattivata con «riduci movimento») e il tema chiaro è meno luminoso. Il 26 novembre 2026, su richiesta di Fabio, la Home mostra il ritratto nella scheda di presentazione e, sotto l’hero, la motivazione in inglese tratta da Intelligenza Umana; spaziature e leggibilità di Progetti e Intelligenza Umana sono state riordinate.

## Privacy

L’[informativa bilingue](https://fabiozagaria.com/assets/privacy.html) è nel footer. Le preferenze di lingua e tema rimangono nel browser. La [documentazione dell’audit](docs/PRIVACY.md) descrive i controlli in Chromium e le verifiche di hosting ancora aperte.
