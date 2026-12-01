# Architettura AI-ready

Il portfolio deve poter essere letto, capito e navigato da LLM, crawler AI e agenti, non solo da motori di ricerca e persone. Questo documento descrive cosa è implementato, da quali fonti nasce ogni rappresentazione e con quale livello di standardizzazione. Fonti consultate il 1 dicembre 2026.

## Principio: una fonte, rappresentazioni derivate

```
dati tipizzati (progetti, cronologia, repository, CV) ─┐
                                                       ├─► prerender Angular ─► HTML delle pagine canoniche
template Angular (profilo, percorso, IU, contatti) ───┘                              │
                                                                                     ▼
                                       scripts/generate-ai-files.mjs (dopo la build)
                                         ├─ <pagina>.md  per ogni URL della sitemap
                                         ├─ /llms.txt     indice
                                         └─ /llms-full.txt indice + Markdown di tutte le pagine
                                                                                     ▼
                                       scripts/check-ai-files.mjs (CI): parità tra le rappresentazioni
```

- Nessun file Markdown o JSON si scrive a mano. `llms.txt` non è più un sorgente: si genera dall'HTML prerenderizzato a ogni build, su Vercel (`npm run build:static`) e su Netlify (`npm run ai:generate` dopo la build).
- Il Markdown di una pagina contiene ciò che la pagina espone all'accessibility tree. Sono esclusi `aria-hidden="true"`, `hidden`, immagini con `alt=""`, `nav`, pulsanti, canvas, SVG, iframe e video. Il nome dei link è il loro nome accessibile, senza l'avviso «nuova scheda».
- `data-agent-skip` esclude contenuti veri solo nel momento della build o puramente di interfaccia. Oggi lo usa il badge «Commit recente · N giorni fa», la cui età è calcolata durante il prerender (decisione nella scheda Notion del 1 dicembre 2026). La data assoluta dell'ultimo aggiornamento resta nel Markdown.
- `data-link-kind` (`demo`, `api-docs`, `repository`) e `data-status` sulle schede progetto rendono esplicita la semantica che `llms.txt` riporta.

## Cosa trova un agente

| Esigenza                                      | Dove                                                                                                                                                                       | Note                                                                                                                                                                     |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Capire una pagina con una sola richiesta HTTP | HTML prerenderizzato                                                                                                                                                       | Contenuto, titolo, canonical e metadati presenti senza JavaScript (`check-prerender.mjs`).                                                                               |
| Testo pulito di una pagina                    | `/<pagina>.md`, `/index.html.md` per la home                                                                                                                               | Convenzione llmstxt.org. Servito come `text/markdown; charset=utf-8` con `X-Robots-Tag: noindex`, per non duplicare le pagine nei motori di ricerca.                     |
| Mappa del sito                                | `/llms.txt`                                                                                                                                                                | Riassunto, contatto pubblico, pagine e progetti con lo stato mostrato nelle pagine, demo, documentazione API, repository, documenti, profili. Ogni voce ha un solo link. |
| Tutto il contesto in una richiesta            | `/llms-full.txt`                                                                                                                                                           | `llms.txt` seguito dal Markdown di ogni pagina, con il commento della fonte.                                                                                             |
| Scoperta da una pagina                        | `<link rel="alternate" type="text/markdown" hreflang="it">` e `<link rel="describedby" href="/llms.txt">` nell'HTML; le stesse relazioni nell'header HTTP `Link` su Vercel | L'header è elencato pagina per pagina in `vercel.json`. Un test impone che ogni pagina canonica abbia il suo.                                                            |
| Dati strutturati                              | JSON-LD `WebSite`, `Person`, `ProfilePage` (solo `/about`)                                                                                                                 | Invariati in questa fase.                                                                                                                                                |

Le rappresentazioni sono in italiano, come l'HTML prerenderizzato. L'inglese esiste solo nel browser, con il selettore della lingua, sugli stessi indirizzi.

## Test contro le divergenze

`npm run test:prerender` (in CI dopo la build) esegue `check-prerender.mjs` e `check-ai-files.mjs`. Il secondo verifica:

- stesso elenco di pagine in sitemap e rewrite di `vercel.json`;
- `llms.txt` conforme alla struttura v2.1 (un H1, riassunto in blockquote, sezioni H2 di link singoli, senza duplicati) e link interni verso file pubblicati;
- ogni Markdown pubblicato identico a quello che si ricava dall'HTML pubblicato, con lo stesso H1, senza età relative né immagini senza testo alternativo, presente in `llms-full.txt`;
- per ogni progetto lo stesso stato in HTML, Markdown e `llms.txt`, e ogni demo, documentazione API e repository della pagina presente nel Markdown e nell'indice;
- `<link>` dell'HTML, header `Link` di Vercel e file generati coerenti; nessun Markdown per la 404.

Ogni controllo è stato provato introducendo apposta una divergenza: Markdown modificato a mano, stato diverso in `llms.txt`, badge relativo nel Markdown, header `Link` mancante.

## Livello di standardizzazione

| Elemento                                                               | Stato                                                                                                              | Fonte                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTML semantico, canonical, sitemap, robots.txt                         | Standard consolidati (RFC 9309 per robots.txt)                                                                     | [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309)                                                                                                                                                                                                        |
| `rel="alternate"`, `rel="describedby"`, header `Link`                  | Standard consolidati (HTML, RFC 8288); l'uso per llms.txt è una proposta                                           | [llmstxt.org](https://llmstxt.org/)                                                                                                                                                                                                                       |
| JSON-LD schema.org                                                     | Standard di fatto, vocabolario consolidato                                                                         | [schema.org](https://schema.org/)                                                                                                                                                                                                                         |
| `/llms.txt` e `.md` delle pagine                                       | Proposta informale, la pagina si dichiara v2.1                                                                     | [llmstxt.org](https://llmstxt.org/)                                                                                                                                                                                                                       |
| `/llms-full.txt`                                                       | Convenzione diffusa, non definita dalla proposta v2.1                                                              | citata dalla bozza IETF sotto                                                                                                                                                                                                                             |
| `rel="llm-context"`, `/.well-known/llm-context`, record `LLM-Context:` | Bozza IETF individuale -01, nessuna adozione. Non implementati                                                     | [draft-arsentev-llm-context-discovery](https://datatracker.ietf.org/doc/draft-arsentev-llm-context-discovery/)                                                                                                                                            |
| `data-agent-skip`, `data-link-kind`                                    | Convenzioni di questo progetto, non standard                                                                       | questo documento                                                                                                                                                                                                                                          |
| WebMCP                                                                 | API sperimentale: bozza di Community Group del 29 novembre 2026, flag in Chromium 146+, origin trial da Chrome 149 | [Chrome](https://developer.chrome.com/docs/ai/webmcp), [W3C CG](https://webmachinelearning.github.io/webmcp/)                                                                                                                                             |
| ARD (`/.well-known/ard.json`)                                          | Tre bozze IETF individuali -00, nessun gruppo di lavoro                                                            | [architecture](https://datatracker.ietf.org/doc/draft-bu-dawn-ard-architecture/), [discovery](https://datatracker.ietf.org/doc/draft-bu-dawn-ard-discovery/), [initial contact](https://datatracker.ietf.org/doc/draft-jimenez-dawn-ard-initial-contact/) |

## Crawler AI e robots.txt

Tutto il sito è aperto. `robots.txt` lo dichiara per categoria, secondo le pagine ufficiali dei provider consultate il 1 dicembre 2026:

| Categoria                        | Token                                                                                                                                                                                  | Fonte                                                                                                                                                                                                                                                     |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Indicizzazione per la ricerca AI | `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`                                                                                                                                   | [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Perplexity](https://docs.perplexity.ai/guides/bots) |
| Fetcher avviati da un utente     | `ChatGPT-User`, `Claude-User`, `Perplexity-User`                                                                                                                                       | stesse fonti; OpenAI e Perplexity dichiarano che questi fetcher possono non applicare robots.txt                                                                                                                                                          |
| Addestramento di modelli         | `GPTBot`, `ClaudeBot`, `Google-Extended` (token di controllo senza crawler proprio), `__usage_ai-training` (bozza IETF AIPREF, letta da Bing dal 1 febbraio 2027 e da Google dal 2027) | [Google](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers), [Bing](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/)                                      |

Googlebot e Bingbot ricadono nel gruppo `*`. **L'addestramento è permesso per scelta esplicita di Fabio del 1 dicembre 2026.** Le preferenze sull'addestramento cambiano solo con una sua approvazione esplicita; `seo-files.spec.ts` fissa la policy e fallisce se compare un `Disallow`. Le regole per bot non cambiano il comportamento rispetto al vecchio `Allow: /` generale: rendono la scelta leggibile e verificabile.

## ARD: perché non c'è un manifest

Le bozze ARD descrivono un manifest `application/ard+json` con voci tipizzate da media type di risorse agentiche: MCP server card, A2A agent card, AI skill, registry. Non prevedono pagine web, Markdown, `llms.txt` né strumenti WebMCP, che esistono solo a pagina aperta. Il portfolio non pubblica risorse di quei tipi, quindi un manifest sarebbe vuoto o descriverebbe risorse che il formato non supporta. Da rivalutare se nasce un server MCP pubblico del portfolio o se una skill pubblica di Intelligenza Umana viene pubblicata con un dominio di cui Fabio è editore.

## Prossime fasi

1. Semantica esplicita di competenze (effettive, in studio, previste), esperienze e ruolo in Intelligenza Umana; JSON-LD dei progetti generato dagli stessi dati. Classificazione approvata da Fabio: quella della pagina «Chi sono» pubblicata.
2. Strumenti WebMCP read-only con `document.modelContext.registerTool()`, `readOnlyHint` e rilevamento della funzione: il sito resta identico senza supporto.
3. Test di navigazione agentica con l'accessibility tree in un browser reale (decisione aperta su Playwright in CI).
