# Audit privacy del portfolio

Verifica del 10 dicembre 2026. L’informativa pubblica è in
[`src/assets/privacy.html`](../portfolio-angular/src/assets/privacy.html).

## Inventario della build

| Trattamento | Dati e destinatari | Conservazione |
| --- | --- | --- |
| Consegna delle pagine e sicurezza | Richieste HTTP con IP e metadati tecnici a Vercel. Il portfolio genera file statici e non gestisce un archivio di log applicativo. | Si applicano i criteri del fornitore per i dati d’infrastruttura. La durata effettiva per il progetto va verificata. |
| Lingua e tema | `portfolio-language` (`it`, `en`) e `color-theme` (`light`, `dark`). Solo LocalStorage, tramite scelta esplicita. | Fino a cancellazione dei dati del sito dal browser. |
| Richieste via email | Indirizzo, messaggio, eventuali allegati e corrispondenza. Il link mailto apre il programma dell’utente. La casella pubblicata è Gmail. | Criterio nell’informativa: gestione e seguito della richiesta, salvi obblighi di legge o tutela di diritti. Fabio deve confermare questo criterio e applicarlo alla casella. |
| Link esterni | Destinazioni come LinkedIn, GitHub, Instagram, Threads, TikTok, YouTube e Discord ricevono la richiesta quando si segue il link. Font, immagini, documenti, video e dati dei progetti sono pubblicati con il sito. | Dopo la navigazione si applica l’informativa della destinazione. |

## Analytics, hosting e trasferimenti

- La versione pubblica inizializza `@vercel/analytics` e richiede
  `/_vercel/insights/script.js` dallo stesso dominio. Vercel documenta statistiche aggregate,
  identificazione mediante hash della richiesta con scadenza in 24 ore e assenza di
  identificatori utilizzati fra siti diversi. Le 24 ore riguardano la sessione, mentre la
  conservazione degli eventi e delle statistiche è una questione distinta. La documentazione non
  consente di verificare tutti gli input dell’hash, la minimizzazione preventiva dell’IP o le
  condizioni effettive del progetto. Anche la sola consegna HTTP del sito espone l’IP all’hosting.
  [Privacy Web Analytics](https://vercel.com/docs/analytics/privacy-policy)
- Il DPA pubblico di Vercel, efficace dal 31 marzo 2026, dichiara di applicarsi ai piani Pro ed
  Enterprise. Il piano, l’accordo effettivo, i ruoli per ciascuna finalità, i sub-responsabili,
  le regioni, gli eventuali log drain e la conservazione dei dati di traffico del progetto
  richiedono accesso alle impostazioni e al contratto. La finestra dei Runtime Logs non dimostra
  quanto Vercel conservi i dati dell’infrastruttura. Verificare l’art. 28 GDPR per i trattamenti
  per conto di Fabio e la ripartizione delle responsabilità per le finalità proprie di Vercel.
  [DPA](https://vercel.com/legal/dpa) · [Runtime Logs](https://vercel.com/docs/logs/runtime)
- Vercel descrive il DPF UE-USA e le clausole contrattuali standard. Confermare la copertura
  del trasferimento effettivo, la relativa garanzia e la possibilità di fornirne copia a chi la
  chiede. Verificare anche la configurazione Gmail e i trasferimenti legati alla casella.
  [Informativa Vercel](https://vercel.com/legal/privacy-notice) ·
  [Garanzie dichiarate da Google](https://policies.google.com/privacy/frameworks?hl=it)
- La build rimuove l’SDK Analytics. La riattivazione richiede evidenza della minimizzazione
  preventiva, del perimetro delle statistiche, della conservazione e dei ruoli contrattuali,
  una base giuridica documentata e una nuova valutazione dell’eventuale consenso. Verificare le
  opzioni di misurazione e le integrazioni nel dashboard dopo il deploy. La PR non modifica
  le impostazioni del progetto Vercel né i dati storici.

## Consenso e banner

La configurazione verificata della build usa il terminale solo per le preferenze tecniche
richieste dall’utente. In questo perimetro è sufficiente l’informativa e non serve un banner.
I criteri del Garante per assimilare le statistiche di terzi agli strumenti tecnici riguardano
aggregazione, singolo sito o app, minimizzazione dell’identificazione (ad esempio mascheramento
di parte dell’IP), e limiti al riutilizzo e alla trasmissione. L’assenza di cookie da sola non
esclude l’art. 122 e la disciplina ePrivacy. Un iframe con caricamento differito può comunque
contattare terzi senza un’azione di consenso.

- [GDPR, artt. 5, 6, 13, 21, 28 e 44–49](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=it)
- [Direttiva 2002/58/CE, art. 5(3)](https://eur-lex.europa.eu/eli/dir/2002/58/oj?locale=it)
- [Garante, Linee guida cookie e altri strumenti di tracciamento, §§ 5–7](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876)
- [EDPB, linee guida 2/2023 sul perimetro tecnico dell’art. 5(3)](https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf)

## Risultato sul sito pubblico prima delle modifiche

Chromium ha visitato le 14 pagine canoniche della sitemap, l’informativa e una 404,
con contesti separati, caricamento dei font e scroll. La Home è stata anche provata
con cambio di lingua, tema e navigazione a Contatti. Tutte le richieste osservate
erano sullo stesso dominio. Nessun iframe, cookie, header Set-Cookie o valore in
SessionStorage. LocalStorage era vuoto a preferenze intatte e conteneva solo le
due chiavi previste dopo le selezioni. Le risposte pubbliche riportavano
`x-vercel-id`. Le pagine Angular richiedevano lo script Analytics; la pagina privacy
serviva solo l’HTML. Nel campione non sono stati osservati POST di Analytics.
L’API Vercel ha confermato il progetto associato al dominio, ma la query aggregata
ha risposto `404 Web Analytics not found` e l’endpoint dei log drain ha restituito
`404`. Questi esiti non dimostrano l’assenza di dati storici o di esportazioni.
I metadati restituiti dal connettore non espongono il piano del team o il DPA.
Il browser non può verificare i trattamenti eseguiti dietro il CDN.

## Riproduzione

```sh
cd portfolio-angular
npm ci
npm run build:static
npx playwright install chromium
npm run test:privacy
```

Per usare una copia locale di Chromium, impostare `PRIVACY_CHROMIUM` al relativo
eseguibile. La suite avvia un server locale su porta effimera e usa le riscritture del
progetto per gli HTML. Verifica le URL della sitemap, l’informativa, la 404 e la navigazione
dopo il cambio di lingua e tema. Rileva richieste esterne, endpoint di telemetria Vercel,
metodi diversi da GET, header Set-Cookie, cookie del browser, chiavi di LocalStorage e
SessionStorage e frame incorporati. Il server di test non riproduce i servizi del CDN.
Ripetere il rilievo su produzione a deploy avvenuto per verificare gli header e le integrazioni
aggiunte dall’hosting.
