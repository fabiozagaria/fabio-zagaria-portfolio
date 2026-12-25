# Decisioni
- 2026-11-21: portfolio concluso; niente redesign o rifiniture non richieste (fonte AGENTS.md).
- 2026-11-25: eccezione pagina Intelligenza Umana già documentata in AGENTS.md.
- 2026-11-25: integrazione selettiva del metodo Project Lifecycle, preservando istruzioni esistenti e senza pubblicare integralmente la skill privata.
- 2026-11-25: approvate etichette Profilo professionale, Percorso professionale e Progetti software; URL, design e titoli SEO invariati.

- 2026-11-26: selettore italiano/inglese sulla pagina corrente, con preferenza locale. Marchi dello stack nel profilo, su due righe in direzioni opposte e con opzione statica.
- 2026-11-28: nuova rotta `/gioco` con la pagina «Idle Project Blackhole» (nome provvisorio), stile 8/16 bit isolato; repository del gioco privato, non citato (eccezione in AGENTS.md).
- 2026-11-28: contenuto della pagina `/gioco` ridotto a un racconto basico (nessun elenco di fasi o finali, nessun numero di test), con uscita solo Android senza data, nessuna versione iOS prevista, costruzione con il sostegno dell’IA e loghi Godot e Android in pixel art con attribuzioni.
- 2026-11-28: seconda revisione della pagina `/gioco`: testi in paragrafi più elaborati, sezione «Come funziona» con le meccaniche già presenti (finali mai nominati né contati), spaziature uniformi tra i blocchi.
- 2026-11-28: tolto il segno «nome provvisorio» dalla voce di menu di `/gioco` (resta nella pagina e nel titolo della scheda); corretto il colore del testo dei tag, che risultava chiaro su giallo.
- 2026-11-28: sfondo dedicato in pixel art (universo con galassie) per `/gioco`, generato da script e attenuato; richiesto da Fabio.

- 2026-11-29: rimuovere dalla pagina del portfolio l’elenco dei quattro strumenti IU e demandare la loro presentazione al sito ufficiale di Intelligenza Umana.

- 2026-12-01 (manutenzione tecnica richiesta da Fabio): 404 reali con allowlist delle pagine in `vercel.json` (`rewrites` + regola finale con `statusCode: 404`) invece di cambiare il preset di Vercel, che rileverebbe comunque Angular; pagina 404 nell'app per mantenere tema, lingua e navigazione.
- 2026-12-01: `inlineCritical: false` in produzione. In una SPA senza contenuto nell'HTML il CSS critico è vuoto e il foglio completo arrivava in ritardo (CLS 0,40); costo accettato: circa 160 ms di FCP simulato su mobile.
- 2026-12-01: preload dei font Nunito provato e scartato (nessun guadagno misurabile su FCP e LCP, regole `@font-face` duplicate da mantenere).
- 2026-12-01: niente manifest ARD (`/.well-known/ard.json`): le bozze IETF di ottobre 2026 descrivono solo risorse agentiche, che il portfolio non pubblica. Da rivalutare se nasce un server MCP, un agente o una skill pubblica.
- 2026-12-01: `llms.txt` in inglese, solo con fatti già pubblicati nel sito, con l'indirizzo email pubblico della pagina Contatti (scelta di Fabio). JSON-LD statico in `index.html` con `@graph` WebSite, ProfilePage e Person, senza date non verificabili. Lingua superata dalla decisione AI-ready sotto.
- 2026-12-01: architettura AI-ready, prima fase (approvata da Fabio). `llms.txt`, `llms-full.txt` e il Markdown di ogni pagina si generano dopo la build dall'HTML prerenderizzato, in italiano come le pagine; il file scritto a mano è rimosso. Il Markdown riporta ciò che resta nell'accessibility tree; `data-agent-skip` esclude contenuti veri solo nel momento della build. Convertitore: turndown 7.2.5 (MIT, dipendenza di sviluppo) invece di uno scritto in casa. I `.md` sono serviti con `X-Robots-Tag: noindex` per non duplicare le pagine nei motori di ricerca; gli agenti li leggono comunque. Header `Link` elencati pagina per pagina in `vercel.json`, perché la documentazione Vercel non garantisce i parametri del percorso nei valori degli header. Non implementati i meccanismi della bozza IETF `llm-context`. Resta aperta la scelta sui test con browser in CI. Dettagli in `docs/AI-READY.md`.
- 2026-12-01: `robots.txt` per categoria di crawler. Ricerca AI, fetcher avviati da utenti e addestramento (`GPTBot`, `ClaudeBot`, `Google-Extended`, `__usage_ai-training`) sono permessi per scelta esplicita di Fabio; il contenuto del file è stato approvato da lui parola per parola. Nessun cambiamento di comportamento rispetto al vecchio `Allow: /`. Le preferenze sull'addestramento cambiano solo con una sua nuova approvazione esplicita; `seo-files.spec.ts` fissa la policy.
- 2026-12-01 (scelta di Fabio): il badge «Commit recente · N giorni fa» resta calcolato durante il prerender. L'HTML statico può mostrare un'età superata fino al deploy successivo; con JavaScript il browser la ricalcola. Scartato il badge mostrato solo nel browser: su mobile spostava il titolo (a 390 px e con JavaScript ritardato, CLS da 0 a 0,193 su `/projects/jobflow`).
- 2026-12-24 (richieste di Fabio): tecnologie, framework e architettura più chiari. Campo `architecture` nei dati dei progetti invece di allungare le descrizioni, così la pagina del progetto e il Markdown per gli agenti lo mostrano come sezione a sé; stack del profilo diviso per categoria. Nessuno stile nuovo.
- 2026-12-24: MedTransit tolto del tutto perché Fabio ha eliminato il progetto. Il vecchio indirizzo risponde 404, senza redirect: non esiste una pagina equivalente. Va tolto anche dall'allowlist, perché lo script dei commit si ferma se un repository non risponde.
- 2026-12-24: C++ tolto dagli studi, nel sito e nel CV.
- 2026-12-24 (scelta di Fabio): Notion non si usa più. Stato, decisioni e regole del portfolio stanno solo in questo repository.
- 2026-12-24: nel CV ruolo cercato, inglese B1, consenso al trattamento dei dati e anno di nascita (solo versione italiana). Le lingue compaiono anche nel portfolio; l'anno di nascita no.

## Prerendering statico dopo la revisione della PR #115

Angular 21 genera durante la build l'HTML delle URL canoniche e un documento per la 404. Vercel pubblica la directory `browser` e associa ogni URL alla pagina corrispondente. L'idratazione conserva il DOM iniziale e le interazioni della SPA. Il JSON-LD usa identificatori stabili per sito e persona. Il nodo `ProfilePage` appartiene a `/about`.

La shell client con soli metadati iniettati lascerebbe il contenuto iniziale vuoto. Un server SSR aggiungerebbe un runtime e lavoro per ogni richiesta, a fronte di contenuti già disponibili in build. Il prerendering aumenta il tempo di build. Il documento iniziale usa la lingua italiana, mentre il browser applica la preferenza locale e inizializza canvas e animazioni.

La politica di routing accetta le URL della sitemap e le risorse pubblicate. Gli alias storici e lo slash finale vengono normalizzati. Percent encoding, parametri matrix e outlet secondari nel percorso non fanno parte degli indirizzi pubblici. Query e frammenti restano utilizzabili. Vercel risponde con lo status 404 e l'HTML dedicato quando il percorso non corrisponde a una pagina o risorsa.

`npm run build:static` impacchetta i documenti interni sotto `/__pages/`. L'anteprima Vercel aveva risolto `/projects/%6Aobflow` sul filesystem prima della rewrite, perché la directory `projects/jobflow` conteneva il suo `index.html`. I file interni separati fanno passare gli indirizzi pubblici dalle rewrite esatte.

[Angular 21 e output statico](https://v21.angular.dev/best-practices/performance/ssr#generate-a-fully-static-application) · [Idratazione Angular](https://v21.angular.dev/guide/hydration) · [Output di Vercel](https://vercel.com/docs/builds/configure-a-build#output-directory)
