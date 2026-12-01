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
- 2026-12-01: `llms.txt` in inglese, solo con fatti già pubblicati nel sito, con l'indirizzo email pubblico della pagina Contatti (scelta di Fabio). JSON-LD statico in `index.html` con `@graph` WebSite, ProfilePage e Person, senza date non verificabili.
