## Tecnologie, architettura e CV — 2026-12-24

- Branch `agent/practical-ptolemy-2qvtxv`. Richieste di Fabio dopo il controllo di CV e portfolio: tecnologie, framework e architettura più chiari, lingue anche nel sito, CV corretto, C++ tolto, MedTransit eliminato.
- Sito: campo `architecture` in `projects.data.ts`; pagina del progetto con «Tecnologie» e «Architettura» dopo la descrizione; stack del profilo diviso per categoria e sezione «Lingue»; schede di JobFlow (0.1.0) e AccessDesk (concluso) riscritte leggendo il codice; immagine della scheda Portfolio rifatta perché mostrava ancora MySQL. Nessun redesign.
- MedTransit tolto da schede, rotte, traduzioni, sitemap, `vercel.json` e allowlist. Finché resta nell'allowlist, `update-repository-commits.yml` non aggiorna nessun progetto: lo script si ferma se un repository non risponde.
- CV: italiano `19037128`, inglese `7a7827ff`, generati con Career Ops nel cloud. Una pagina A4, ATS 81 e 85/100, link e testo verificati; controllo dei fatti di Career Ops non eseguito (manca `cv.md`). Archivio nel repository del curriculum in PR separata; il tag `cv-2026-12-24` va creato dal PC di Fabio.
- Verificati: 179 test Angular, `cv:check`, test degli script, Prettier, build statica, prerender (14 pagine e la 404, `llms.txt` con 40 voci), 17 test privacy in Chromium, pagine cambiate viste in chiaro e scuro a 390 e 1280 px, nessuno scorrimento orizzontale da 320 px in su nelle due lingue. Suite di JobFlow: 66 test superati con PostgreSQL 16 temporaneo.
- Non verificati: produzione dopo il merge, telefoni reali, screen reader, deploy online di JobFlow 0.1.0.
- La PR #140 (scheda JobFlow 0.1.0, da un'altra sessione) è confluita in questo branch. Resta la sua regola «Notion non si usa più»; per la scheda di JobFlow vale il testo di questo branch, che collega soltanto il tag esistente `v0.1.0-alpha.1`: non serve aspettare il tag `v0.1.0`.
- Aperto: il README dice in apertura che il portfolio è concluso dal 1° dicembre 2026, gli altri documenti e il sito dicono 21 novembre 2026. Sceglie Fabio.

## JobFlow v0.1.0 — 2026-12-24

- Branch `feature/jobflow-v0.1.0`. Scheda, storico e testi inglesi di JobFlow allineati alla v0.1.0; stato lasciato «In sviluppo» perché Fabio valuta una v0.2.
- Prima del merge deve esistere su GitHub il tag `v0.1.0` di `job-flow`, altrimenti il link della versione dà 404.
- CV non modificato: la voce JobFlow dice «Autonomo, in sviluppo», ancora vero.

## Aggiornamento quotidiano dei repository — 2026-12-24

- Su richiesta di Fabio, `update-repository-commits.yml` passa da lunedì, mercoledì e venerdì a ogni giorno (`17 6 * * *`, UTC), con avvio manuale invariato. GitHub può avviare in ritardo le esecuzioni programmate. Il commit, e quindi il deploy Vercel, parte solo se i dati cambiano.
- README e `docs/CONTEXT.md` aggiornati.
- La CI su `master` falliva dal 22 dicembre per la formattazione di `README.md` e `en-data.ts`: applicato Prettier, senza cambiare i testi. Elenco dei repository, dati, script, stile e CV invariati.

## Collaborazioni e Nocturna Parfumes — 2026-12-15

- Branch `agent/gracious-heisenberg-u7pxd6`. Contatti: seconda frase sulle collaborazioni su singoli progetti (IT/EN), senza partita IVA. Progetti: scheda «Nocturna Parfumes» sopra Expense Tracker in Full Stack, solo dettagli tecnici, codice privato senza link. Rotta, `vercel.json` (rewrite e header `Link`) e `sitemap.xml` aggiornati.
- Verificati: 164 test, build statica, prerender e file per agenti (15 pagine), Prettier, screenshot di scheda e Contatti.
- CV: rigenerati IT (`82e71f86`) e EN (`fc78e0eb`) con Career Ops nel cloud (Chromium locale tramite `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`, perché la rete blocca il download di Playwright). MedTransit tolto su richiesta di Fabio. Una pagina A4, ATS 81 e 85/100, link verificati; controllo dei fatti di Career Ops non eseguito (manca `cv.md`). Archiviazione nel repository del curriculum in PR separata.
- Notion: scheda del portfolio aggiornata.

## Header e accessibilità delle schede — 2026-12-01

## Audit privacy del 10 dicembre 2026

- Aggiornata l’informativa bilingue, rimossi gli iframe scollegati e l’inizializzazione Vercel Analytics, aggiunta la regressione in Chromium per tutte le pagine canoniche e per le preferenze.
- [Audit privacy](docs/PRIVACY.md) contiene fonti, verifiche e punti da confermare nel progetto Vercel prima di riattivare la misurazione.

- Header compatto sotto 85 em. Sopra la soglia le voci rimangono su una riga, con iniziali maiuscole nelle parole principali in italiano e inglese.
- Il badge «Commit recente» è visibile accanto al titolo e separato dall’intestazione. NVDA in Chrome ha annunciato «Expense Tracker, intestazione, livello 3» nella build locale.
- Verificati 166 test, build statica e prerendering. Header verificato in Chrome a sei larghezze in entrambe le lingue. La prova sul telefono del sito pubblico è stata confermata da Fabio.

## AI-ready, prima fase — 2026-12-01

- Branch `feat/ai-ready-representations` da `master` (`c2c12be`). Fatto: Markdown di ogni pagina, `llms.txt` e `llms-full.txt` generati dall'HTML prerenderizzato; discovery con `<link>` e header `Link`; `data-agent-skip` sul badge relativo; `data-link-kind` su demo, documentazione API e repository; test di parità `check-ai-files.mjs`; `docs/AI-READY.md`.
- Decisioni di Fabio: rappresentazioni solo in italiano; turndown come dipendenza di sviluppo. Unita con la PR #119 (merge `96e2785`) e verificata in produzione: `.md` in `text/markdown` con `noindex`, `llms.txt` e `llms-full.txt` senza `noindex`, header `Link` sulle pagine.
- `robots.txt` per categoria (branch `feat/robots-ai-policy`): ricerca AI, fetcher utente e addestramento permessi per scelta esplicita di Fabio, con test in `seo-files.spec.ts`.
- Aperta: Playwright in CI per i test con l'accessibility tree. Prossime fasi: semantica di competenze ed esperienze (classificazione da Fabio), JSON-LD dei progetti, WebMCP sperimentale, test agentici nel browser.

## Manutenzione tecnica — 2026-12-01

- Branch locale `fix/manutenzione-tecnica-2026-12` da `master` (`438646d`), cinque commit: routing e 404 (`5770f59`), prestazioni (`468256f`), contrasto (`8413c50`), SEO e `llms.txt` (`c8b2d24`), documentazione. Fabio ha unito la PR #115 con il merge `06a709e`.
- Fatto: 404 reali con pagina dedicata e `noindex`; CLS da foglio di stile tardivo (0,402 → 0,0004 in locale) con `inlineCritical: false`; ritratti con `srcset`; meno reflow forzati all'avvio; footer e badge mai semitrasparenti da fermi; JSON-LD WebSite + ProfilePage + Person; `llms.txt`; nessun manifest ARD. Dettagli, misure e cause in `docs/CONTEXT.md` («Manutenzione tecnica — 2026-12-01») e decisioni in `docs/DECISIONS.md`.
- Verificato: 165 test (`npm run test:ci`), build, Prettier su clone LF, server locale con la tabella di route di Vercel, axe e Lighthouse in locale.
- Dopo il merge: anteprima Vercel e produzione verificate (200 sulle pagine, 404 sugli indirizzi inesistenti, 308 sugli alias, `llms.txt` servito come `text/plain`) e scheda Notion del portfolio aggiornata. Restano da fare PageSpeed Insights su produzione (la quota dell'API era esaurita) e Rich Results Test.
- Decisioni di Fabio: nuova disposizione interna di nuvole e galassie approvata; email in `llms.txt`: sì.
- CV: nessun aggiornamento necessario secondo l'agente (nessuna competenza, progetto o dato nuovo); Fabio ha confermato che non serve.

## Contatti e documenti — 2026-12-01

- Impaginazione compatta dei documenti, azioni su una riga dove c’è spazio e sotto il titolo sugli schermi stretti. Curriculum Vitae con entrambe le iniziali maiuscole e download dedicato per P.C. Academy.
- Home e Contatti usano la data del 1 dicembre 2026 per entrambi i CV, già pubblicati con la PR #113.

## Handoff — SEO e accessibilità — 2026-12-01

- Branch locale `feat/seo-accessibility`, basata sul merge `175924b` in `master`. Modifiche non pubblicate.
- Metadati description localizzati per le route principali; Open Graph/Twitter Card completi con immagine e testo alternativo.
- Dopo le navigazioni SPA complete il focus va all’H1, con scroll invariato e gestione dei fragment preservata. Gerarchia dei titoli dei dettagli progetto corretta.
- `npm run test:ci`: 149 test superati. `npm run build`: superata. Prettier eseguito sui file modificati; controllo selettivo dei file passato. Il controllo completo di formato è già segnalato come non pulito su file preesistenti.
- Non verificati manualmente screen reader, dispositivo mobile reale o Lighthouse. Notion da allineare. Nessun aggiornamento del CV richiesto/eseguito. Nessun commit, push o merge.

## Pagina Intelligenza Umana — elenco progetti rimosso (2026-11-29)

- Su richiesta di Fabio, rimossi dalla pagina del portfolio l’intestazione «Repository e Progetti» e l’elenco dei quattro strumenti.
- La presentazione dei progetti è demandata al sito ufficiale di Intelligenza Umana. Il portfolio mantiene i collegamenti alla foundation, al profilo e registro GitHub, al sito e al server Discord.
- Allineati il riepilogo pubblico, contesto, regole, struttura, prodotto, design, decisioni, traduzione inglese e test del componente.
- Nessun aggiornamento del CV: la modifica riguarda dove viene mostrata la vetrina dei progetti IU, non i contenuti professionali o le competenze dichiarate.

## CV inglese e pagina Intelligenza Umana — 2026-11-26

## Pagina del gioco Idle Project Blackhole — 2026-11-28

- Menu desktop (richiesta di Fabio): le pillole delle voci, attiva e al passaggio del mouse, avevano il testo attaccato al bordo. Aggiunto padding laterale compensato da margine negativo e sfondo al hover (`styles.css`); verificata la riga unica da 1280 px in su, 146 test e Prettier. Il ritorno a capo delle voci sotto i 1100 px circa c'era già prima e non è stato toccato. Non verificato: telefono reale. Modifica non committata.

- Nuova rotta `/gioco`, componente `GiocoComponent`, voce di menu «Idle Project Blackhole» (il «nome provvisorio» è dichiarato nella pagina e nel titolo della scheda, non nel menu), sitemap aggiornata. Stile 8/16 bit isolato nella pagina; italiano e inglese. Il repository del gioco è privato e non è citato. Design: `docs/superpowers/specs/2026-11-28-pagina-gioco-design.md`; piano: `docs/superpowers/plans/2026-11-28-pagina-gioco.md`.
- Verificato: test Angular, build, formato (vedi report di sessione). Non verificato: telefono reale, screen reader, Lighthouse, preview online (da fare prima del merge).
- Revisione del 28 novembre su richiesta di Fabio: racconto più basico (niente fasi né elenco dei finali, solo «diversi finali»), costruzione con il sostegno dell’IA, uscita per ora soltanto su Android senza data, nessuna versione iOS, loghi di Godot e Android in pixel art forniti da lui, con le attribuzioni delle licenze.
- Seconda revisione del 28 novembre su richiesta di Fabio: testi in paragrafi discorsivi e ordinati, nuova sezione «Come funziona» con le meccaniche del gioco già presenti nel codice (nessun finale nominato o contato, nessuna funzione segreta o pianificata), spazi più ampi tra tag, titolo e riquadri.
- Sfondo universo in pixel art (galassie, nebulose, stelle) aggiunto su richiesta di Fabio, generato da `portfolio-angular/scripts/generate-gioco-background.py`; contrasto del testo misurato nel browser (≥5,3:1 nel 99,5% dell'area dietro il testo, qualche stella da un pixel può coprire una lettera). Merge di Fabio dopo aver visto la preview.
- Aperto per Fabio: conferma palette viola e oro, eventuali screenshot reali del gioco, scheda Notion del portfolio non aggiornata, domanda sul CV.


- Career Ops 1.40.0 al commit `dee72e0` installato nel cloud e in `portfolio-angular/.career-ops`. Il comando ripetibile è `npm run cv:install` da `portfolio-angular`. Le dipendenze del tool restano nella sua cartella locale.
- Il CV inglese (`CV-en.pdf`, SHA-256 breve `4a0446d5`) traduce il CV italiano del 21 novembre. Home e Contatti collegano il PDF e la data della lingua attiva. PDF inglese e copia archiviata coincidono nel checkout del repository curriculum.
- CV inglese verificato su una pagina A4 con testo estraibile e link. Career Ops ha dato 90/100 nel controllo ATS. Il confronto con il CV italiano è stato fatto sui contenuti, perché il controllo dei fatti richiede un `cv.md` non disponibile nel cloud.
- In Intelligenza Umana, il sito ufficiale ha un pulsante primario separato. Titoli e descrizioni usano le maiuscole iniziali. Il nome visibile nel portfolio è «Model Router». Fabio ha verificato i test di Project Lifecycle Skill e ne ha confermato il funzionamento.
- Verifiche locali: 127 test Angular, build, formato e Chromium per i due CV e la pagina Intelligenza Umana. Aggiornati README, contesto, struttura, design, prodotto, istruzioni e procedura CV nei repository pertinenti. Il riepilogo resta nel repository. Le modifiche attendono pubblicazione.

## Portfolio bilingue e stack animato — 2026-11-26

- Il selettore delle bandiere cambia la lingua sulla pagina corrente. Italiano al primo accesso, preferenza in `localStorage`, titoli e metadati client aggiornati con la lingua. Le traduzioni vivono in `core/locales`. Il CV, gli attestati, i media dei progetti e i contenuti esterni mantengono la lingua originale.
- Lo stack del profilo professionale scorre su due righe in direzioni opposte, con 29 loghi e la voce testuale REST API. La pausa, la stampa e l’impostazione di movimento ridotto mostrano l’elenco statico. C++ è indicato come studio previsto.
- Verifiche locali superate: build di produzione, Prettier e 126 test. Chromium ha verificato le 13 pagine in inglese, il cambio lingua e la persistenza dopo il ricaricamento, i loghi, la pausa e l’header fino a 320 px. Axe non ha segnalato violazioni sul profilo nelle configurazioni desktop e mobile verificate.
- Aggiornati `README.md`, `docs/CONTEXT.md`, `structure-repo.md`, `PRODUCT.md`, `DESIGN.md`, `AGENTS.md`, la mappa documentale e il registro decisioni. Le fonti delle immagini sono in `docs/ASSET-SOURCES.md`. Il riepilogo resta nel repository su scelta di Fabio. Modifiche nella copia di lavoro, in attesa di pubblicazione.

# Handoff — 2026-11-25
Portfolio professionale concluso dal 21 novembre, salvo aggiornamenti significativi richiesti dal proprietario. Angular 21, routing lazy, Vitest, CI e deploy Vercel documentati. Rotte verificate nel sorgente: /, /about, /experience, /projects, /intelligenza-umana, /contact; alias /home. La pagina IU è già presente. Nessuna modifica applicativa in questa sessione.
## Handoff conversazione — 2026-11-26

### Stato del lavoro

- Pagina Progetti: mostra quattro sezioni curate, in ordine fisso. Plugin e skill trasferiti in Intelligenza Umana e raccolte di esercizi sono stati tolti dai contenuti e dai dati della pagina. Home ridotta alle aree Backend e Progetti del corso.
- Repository: allowlist ordinata in `portfolio-angular/src/app/data/portfolio-repositories.json`, con GET individuale dei 10 repository mostrati. Il workflow GitHub Actions è settimanale e avviabile manualmente. Il pulsante finale apre tutte le repository pubbliche su GitHub.
- Navigazione Progetti: link dell’indice e ritorno all’indice usano fragment Angular con ID reali sulle sezioni.
- Pagina Intelligenza Umana: foundation e quattro repository di strumenti pubblici MIT ora trasferiti in `Intelligenza-Umana`: Learning Ledger, Spring Security Advisor, Project Lifecycle Skill v0.3.0 e Model Router v0.1.0. Collegamenti della pagina aggiornati ai nuovi owner. Il repository del sito resta privato e non è collegato. Installazione e compatibilità degli strumenti restano da verificare; il progetto principale è ancora da scegliere.

### Fonti aggiornate

- Foundation trasferita: [Intelligenza-Umana/intelligenza-umana](https://github.com/Intelligenza-Umana/intelligenza-umana), README, `docs/PROJECT_REGISTRY.md` e licenza. Il registro e il profilo pubblico riportano ancora i vecchi URL sotto `fabiozagaria`; GitHub li reindirizza, ma le fonti vanno riallineate.
- Organizzazione: [Intelligenza-Umana](https://github.com/Intelligenza-Umana), con profilo pubblico in `Intelligenza-Umana/.github/profile/README.md`.
- Scheda Notion «Portfolio personale» aggiornata con il riepilogo e verificata con data 26 novembre 2026.

### Verifiche e prossimi passi

- PR #89 e PR #90 sono mergiate in `master`. La CI della PR #90 ha superato formato, test e build.
- I link della pagina IU puntano all’owner `Intelligenza-Umana`. Il branch `chore/update-iu-organization-links` contiene la versione integrata.
- Resta aperta la domanda se aggiornare anche il CV, secondo la regola di `AGENTS.md`.

### Aggiornamento — trasferimento repository IU (2026-11-26)

- L’API GitHub conferma l’owner `Intelligenza-Umana` per la foundation e i quattro strumenti presentati. Sono stati aggiornati la pagina IU, il test dei link e i documenti di contesto e catalogo.
- La repository `intelligenza-umana-web` risulta privata; il portfolio continua a collegare solo il sito pubblico.
- `docs/PROJECT_REGISTRY.md` nella foundation e il profilo `.github` hanno contenuti ancora non riallineati ai trasferimenti. Le modifiche locali non includono quei repository esterni.
- La CI della PR #90 è passata prima del merge.

2026-11-26: Aggiornata la pagina Intelligenza Umana con fonti della foundation e dell’organizzazione pubblica `Intelligenza-Umana`: quattro repository canonici pubblici MIT, Project Lifecycle Skill v0.3.0, Model Router v0.1.0, link a foundation, organizzazione, profilo e registro. In seguito i repository risultano trasferiti nell’organizzazione; vedi la nota «Aggiornamento — trasferimento repository IU» sopra. Notion riallineato con una voce datata. Test Angular non eseguiti.

2026-11-26: Rimossi dalla pagina Progetti i plugin e le skill spostati in Intelligenza Umana, insieme alle schede e ai dati degli esercizi. Home aggiornata a due aree; allowlist e JSON commit ridotti ai repository mostrati. Indice ridotto a quattro sezioni; documentazione e test aggiornati.
Integrato metodo di integrità documentale in AGENTS, mappa, definition of done e registro decisioni; CLAUDE importa AGENTS e resta invariato. README, CONTEXT, PRODUCT, DESIGN e structure-repo non richiedono cambi di contenuto applicativo per questa integrazione; verifiche complete di PRODUCT, DESIGN e structure-repo ancora da effettuare prima di interventi pertinenti. Nessuna copia integrale della skill privata. Nessun test software eseguito. Prossimo passo facoltativo: concordare etichette di navigazione, preservando URL, design e contenuti. Nessuna modifica CV.

## Navigazione
Aggiornate solo le tre etichette del menu; URL, titoli SEO, CSS, contenuti e CV invariati. Aggiunto test di regressione per etichette e destinazioni, non eseguito. PRODUCT e DESIGN consultati: vincoli preservati, da verificare resa responsive con etichette più lunghe. structure-repo invariato (classificazione progetti immutata). README e CONTEXT aggiornati con distinzione etichette/route. Sincronizzazione Notion non effettuata; da verificare CI e deploy.

## Aggiornamento — 2026-11-26
La pagina Intelligenza Umana e la descrizione SEO sono state allineate alla foundation v0.2.0, senza modificare layout, route o animazioni. La pubblicazione delle modifiche deve essere verificata. Build e suite `npm run test:ci` eseguite; la foundation è aperta ai contributi e le verifiche dei prodotti restano aperte. Il sito collegato potrebbe mostrare ancora la pagina precedente fino al rilascio del nuovo portale.

2026-11-26: Aggiornato il numero e l’elenco dei progetti Intelligenza Umana per includere Model Router. Test della pagina eseguito; il CV non è stato modificato.

2026-11-26: Aggiunto aggiornamento GitHub Actions dei commit per i repository classificati nelle schede Progetti, con JSON servito come asset Angular e workflow giornaliero/manuale che committa solo le variazioni per attivare Vercel. Esercizi, portfolio e repository esclusi restano fuori. Verificati sintassi Node e configurazione; rete GitHub non disponibile in locale e dipendenze Angular non installate, quindi generazione live e build non verificate. Notion non sincronizzato.

2026-11-26: Aggiunto indice delle sei sezioni alla pagina Progetti e collegamento fisso per ritornare all’indice, con scroll margin sui titoli. Nessuna libreria aggiunta. Diff CSS verificato; build e controlli visuali non eseguiti perché le dipendenze Angular non sono installate. Notion non sincronizzato.

2026-11-26: Revisione del catalogo Progetti richiesta da Fabio. Allowlist JSON ordinata per aggiornamento commit tramite GET per singolo repository; la UI usa commit aggiornati per le schede curate. Rimossa la sezione Esercizi e rinominato il link finale «Altri repository su GitHub». Indice e ritorno usano RouterLink con fragment `/projects`; gli ID sono assegnati ai gruppi di sezione, così gli anchor hanno un target reale. Workflow impostato settimanale e manuale. Verifiche Angular da eseguire dopo installazione dipendenze.

2026-11-26: Ritmo verticale di Progetti e Intelligenza Umana sistemato, ritratto nell’hero e motivazione (da `docs/MOTIVATION.md`) sotto la presentazione (Home). `npm run test:ci` (112 test) e build eseguiti; verifica visiva su desktop e telefono emulato. CV non modificato.

2026-11-26: Pagina dedicata per ogni progetto (`/projects/<id>`), card brevi in elenco e Home, tag delle tecnologie come pillole tonali, riquadro «Ultimo aggiornamento» ridisegnato, ritratto al posto di «FZ» nell'header. `npm run test:ci` (116 test) e build eseguiti; controllo visivo in tema chiaro/scuro e su telefono emulato. CV non modificato.

2026-11-26: Controllo degli spazi su tutte le pagine (verifica automatica dei blocchi consecutivi e screenshot desktop/telefono): corretti storico «Implementazioni importanti» (spazi, gerarchia, larghezza del testo) e vuoto eccessivo tra descrizione e stato nelle card sperimentali. Altre pagine senza elementi attaccati.

2026-11-26: Discesa morbida degli elementi (all'apertura e allo scroll, rispetta «riduci movimento»), tema chiaro meno luminoso, tema scuro con colori attenuati. `npm run test:ci` (120 test) e build eseguiti; controllo visivo in entrambi i temi. Non verificato: l'effetto su dispositivi reali e con CPU lenta. CV non modificato.

2026-11-26: Leggibilità dei testi (grassetti, corsivi, interlinea, misura), palette senza marroni, discesa su tutto il portfolio, freccia di ritorno nella pagina del progetto e ritratto meno ravvicinato. `npm run test:ci` (124 test) e build eseguiti; verifica visiva in entrambi i temi; scorrimento di tutte le pagine senza elementi bloccati. Non fatto: ritratto e palette del sito di Intelligenza Umana. CV non modificato.

2026-11-26: Nome mostrato «IU Model Router» cambiato in «Model Router» (pagina Intelligenza Umana, test e documenti). Repository e URL `iu-model-router` invariati, come richiesto da Fabio. CV non modificato.

2026-11-27: Added the official Discord server invitation to the Intelligenza Umana page, using Discord's unmodified symbol. Sources and the maintenance exception are recorded in `docs/ASSET-SOURCES.md` and `AGENTS.md`; README, CONTEXT, structure, PRODUCT, DESIGN and the Notion project page were aligned. No CV changes. Tests and build were not run in this session.

2026-11-28: Aggiunto alla pagina Intelligenza Umana il widget Discord ufficiale (iframe `discord.com/widget`, componente `shared/discord-widget`, test aggiunto). Build e `ng test` (146 test) riusciti; verifica visiva nel browser non eseguita. README, CONTEXT, PRODUCT, DESIGN e AGENTS aggiornati; `structure-repo.md` aggiornato; scheda Notion e CV non toccati (il CV non cambia: ritocco minore). Nessun commit o push.

2026-11-28 (riordino widget): il widget non è più un blocco isolato; sta in un pannello «Community Discord» con testo, pulsante d’invito e iframe affiancati (colonna unica su mobile). Il collegamento al server è passato dai pulsanti a pillola al pannello. Verificato con screenshot locali a 1280 e 390 px (iframe sostituito da un segnaposto, perché discord.com non è raggiungibile da qui) e `ng test`. DESIGN aggiornato; README, CONTEXT, PRODUCT, AGENTS e structure-repo invariati: contenuti e file non cambiano.

2026-11-28 (brand): la pagina Intelligenza Umana usa il nuovo wordmark ufficiale (`img/intelligenza-umana-wordmark.svg`, da `assets/brand/` della repo madre) su riquadro bianco al posto del vecchio logo con monogramma; alt tradotto aggiornato; fonte registrata in `docs/ASSET-SOURCES.md`. DESIGN e AGENTS aggiornati; README, CONTEXT, PRODUCT e structure-repo invariati (nessun cambio di contenuti o struttura). CV non toccato: ritocco minore.
## Revisione indipendente della PR #115 — 2026-12-01

- La favicon FZ da 96×96 è già in produzione tramite la PR #116, merge `0df20d3`. Il dominio ufficiale serve il nuovo ICO.
- Branch `fix/portfolio-review-findings`: prerendering delle 14 pagine e della 404, contratto HTTP e SEO, correzioni di accessibilità e del canvas, `llms.txt` v2.1 e pulizia di `dist`.
- Verifiche locali: 168 test, build, controllo HTML senza JavaScript, Prettier, 8 combinazioni axe su Progetti, Chrome e 12 misure Lighthouse. Dati e compromessi in `docs/CONTEXT.md` e `docs/DECISIONS.md`.
- Verifiche aggiornate: 169 test. La revisione autonoma di Claude Code ha trovato gli screenshot dei progetti coperti dallo shimmer e con `aria-busy="true"` nell'HTML prerenderizzato. Corretto in `loading-image.directive.ts` e protetto da `npm run test:prerender`. Restano aperti tre rilievi minori: date relative dei badge calcolate in build, `/%5F%5Fpages/404.html` con status 200 su Vercel, routing di Netlify diverso da quello di Vercel.
- Fabio ha unito la PR #117 con il merge `d89682a`. Verificato in produzione su `fabiozagaria.com`: 200 con titolo e canonical propri su `/`, `/about` (con ProfilePage) e `/projects/jobflow`. 404 su `/zzz`, `/404`, `/about;test=1`, `/projects/%6Aobflow` e `/ABOUT`. 308 su `/about/`, `/home`, `/index.html`, `/index.csr.html` e `/__pages/about.html`. `llms.txt`, sitemap, favicon e CV rispondono 200 con il tipo di contenuto corretto. Non è servito alcun rollback.
- Da fare: PageSpeed Insights in produzione, Rich Results Test, invio della sitemap in Search Console, telefoni reali e screen reader. I tre rilievi minori sono lavoro successivo. Le date relative vanno sistemate prima di riattivare il banner di disponibilità, che userebbe lo stesso calcolo in build.
- Il CV e la classificazione dei progetti non richiedono modifiche.
