# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Recruiter e responsabili tecnici che valutano Fabio Zagaria per ruoli Junior Java / Full Stack Developer.

## Product Purpose
Presentare profilo, competenze dimostrabili, progetti e documenti professionali; permettere di esaminare codice, demo e CV e di contattare Fabio.

## Capabilities and Constraints
Angular 21 e TypeScript 5.9 esistenti. Preservare route, tema chiaro/scuro, documenti, link e dati tipizzati. La sezione Progetti mostra solo i repository dichiarati nell’allowlist ordinata, aggiornati con GET GitHub per singolo repository; la pagina Intelligenza Umana rimanda al sito e alle fonti ufficiali; i singoli progetti sono presentati dal sito di Intelligenza Umana, senza duplicare schede nel portfolio. Esercizi e repository non dichiarati sono raggiungibili dal link agli altri repository. Le schede curate restano in posizione fissa e conservano i propri media. La pagina offre un indice delle sezioni e un collegamento fisso per tornarvi. Nessuna nuova libreria applicativa oltre al font Nunito e, solo per la pagina del gioco, ai font Press Start 2P e VT323 (`@fontsource`, in locale), nessuna esperienza o competenza inventata. Commit, push e deploy richiedono approvazione esplicita.

La pagina «Intelligenza Umana» collega alla foundation, al sito e al server Discord dell’iniziativa tramite collegamenti esterni.

La pagina «Idle Project Blackhole» (`/gioco`, nome provvisorio) racconta il gioco idle in sviluppo, senza link al repository privato e senza promettere date o download.

Un indirizzo che non esiste risponde 404 e mostra una pagina dedicata con il tema del sito e i collegamenti a Home, Progetti e Contatti, senza reindirizzare alla home. Per assistenti AI e agenti ogni pagina ha una versione Markdown allo stesso indirizzo seguito da `.md`. `llms.txt` riassume profilo, pagine, progetti con il loro stato reale, demo, repository e documenti; `llms-full.txt` aggiunge il testo di tutte le pagine. Sono generati dalle pagine pubblicate a ogni build, quindi usano solo informazioni già presenti nel sito.

## Brand Commitments
Testi in italiano e inglese, con selettore nell’header e italiano al primo accesso. Gli identificatori tecnici mantengono la grafia originale. Il PDF del curriculum segue la lingua scelta nell’header. Stile «Cielo dipinto», confermato dal proprietario il 20 novembre 2026: calmo, tenue e morbido, palette Calm acqua e salvia, Nunito, dark mode curata, animazioni lente e continue che rilassano (cielo stellato di notte e sole tra le nuvole di giorno, con pausa; risposte morbide al tocco), ispirate alla passione del proprietario per l'universo, quasi identico su smartphone e desktop. Nome e ruolo restano immediati e i progetti tecnici al centro.

## Evidence on Hand
README.md, docs/CONTEXT.md, src/app/data sotto portfolio-angular, CV e attestato nei documenti pubblici. Il portfolio è concluso dal 21 novembre 2026 (modifiche solo per cambiamenti importanti, per scelta del proprietario). Nocturna Parfumes (e-commerce headless, codice privato; V1 prevista con Angular 21 e Shopify Headless) è in sviluppo dal 12 dicembre 2026; Expense Tracker ha scope funzionale concluso; JobFlow è in sviluppo, alla versione 0.1.0 con elaborazione simulata; AccessDesk è concluso come progetto di studio dal 3 dicembre 2026. Il collaudo dei progetti collegati non è attestato dal redesign.

## Product Principles
- Il portfolio è concluso: non si ritocca, salvo cambiamenti importanti. Evitare nuovi redesign e rifiniture non richieste.
- Mostrare prove tecniche concrete e lo stato reale di ciascun progetto.
- Presentare lo stack nel profilo professionale con i marchi delle tecnologie già citate, diviso in linguaggi, framework, architettura, database, test e strumenti.
- Dire per ogni progetto con quali tecnologie è fatto e come è strutturato, subito dopo la descrizione e con fatti ricavati dal codice.
- Distinguere lavoro autonomo, formazione e laboratori assistiti.
- Conservare architettura e funzionalità che già funzionano.
- Tenere il CV allineato al portfolio: dopo ogni modifica importante si propone di aggiornarlo (regola in `docs/CV-DA-RIGENERARE.md`).
- Rendere rapida la consultazione del CV e dei contatti, dichiarando la data dell'ultimo aggiornamento dei contenuti del CV.

## Accessibility & Inclusion
HTML semantico con gerarchia dei titoli, navigazione da tastiera, focus visibile e focus sull’intestazione dopo il cambio di route, contrasto WCAG AA, reduced motion e leggibilità su smartphone. Metadati SEO coerenti con la lingua attiva e immagini social dotate di testo alternativo.

L'HTML iniziale di ogni URL canonica contiene pagina e metadati in italiano. Il selettore della lingua aggiorna contenuti e metadati nel browser. Il profilo professionale in `/about` è la pagina identificata come `ProfilePage`.
