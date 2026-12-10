# Applicazione Angular del portfolio

Questa cartella contiene l'applicazione web del [portfolio di Fabio Zagaria](../README.md).

## Requisiti

- Node.js 22, almeno 22.12.
- npm `10+`.

La versione Node consigliata per sviluppo e CI è indicata nel file [`.nvmrc`](../.nvmrc).

## Comandi disponibili

| Comando                  | Funzione                                                             |
| ------------------------ | -------------------------------------------------------------------- |
| `npm start`              | Avvia il server di sviluppo su `http://localhost:4200`               |
| `npm run build`          | Genera gli HTML e i bundle Angular                                   |
| `npm run build:static`   | Prepara gli HTML interni e l’output statico per Vercel               |
| `npm run test:ci`        | Esegue i test una volta e termina il processo                        |
| `npm run test:privacy`   | Verifica rete, cookie e storage con Chromium dopo la build           |
| `npm run test:prerender` | Verifica contenuti e metadati degli HTML dopo la build               |
| `npm run format:check`   | Controlla la formattazione di TypeScript, HTML, CSS e configurazioni |
| `npm run watch`          | Ricompila in modalità development a ogni modifica                    |

## Organizzazione del codice

- `src/app/core`: layout principale, routing e configurazione applicativa.
- `src/app/data`: modelli e dataset condivisi.
- `src/app/features`: pagine standalone caricate in modo lazy.
- `src/main.server.ts`: configurazione Angular usata durante il prerendering.
- `src/assets/documents`: CV e attestato distribuiti con il sito.
- `src/assets/img`: immagini sorgente e versioni WebP ottimizzate.
- `scripts/cv-career-ops.json`: contenuti del CV generato con Career Ops; seguire il flusso in `../AGENTS.md`.

## Asset di produzione

La configurazione Angular copia nella build soltanto:

- i documenti PDF;
- il favicon;
- le immagini WebP utilizzate dall'interfaccia.

Le immagini PNG originali restano disponibili come sorgenti ma non aumentano le dimensioni del deploy.

## Controlli prima di una modifica

```bash
npm ci
npm run format:check
npm run test:ci
npm run build:static
npm run test:prerender
```

I controlli vengono replicati dal workflow GitHub Actions presente in `.github/workflows/ci.yml`.

Per installare Chromium e riprodurre le verifiche di privacy, vedi [audit privacy](../docs/PRIVACY.md).
