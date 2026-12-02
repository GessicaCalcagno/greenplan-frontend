# 🌸 GreenPlan: frontend

**GreenPlan** aiuta chi ha il pollice nero a scegliere e curare le piante giuste per il proprio spazio: balcone, terrazzo, giardino o una stanza di casa. A guidarti c'è **Florì**, il fiore rosa che ti dice cosa fare e quando.

Questo repository contiene il **frontend** (quello che si vede nel browser). I dati e le regole stanno nel **backend**: [greenplan-backend](https://github.com/GessicaCalcagno/greenplan-backend).

Progetto realizzato per il corso **arkemis**.

---

## Cosa puoi fare

- **Registrarti e accedere** con una password controllata (almeno 10 caratteri, maiuscola, minuscola, numero e simbolo; niente sequenze né password comuni) e un'email controllata (niente indirizzi usa e getta).
- **Recuperare la password** con un link a tempo, **cambiarla** e **eliminare il tuo account** dalla pagina «Il mio account».
- **Creare un progetto** per ogni tuo spazio con un questionario a passi: tipo di spazio, animali, orientamento, luce, vento, copertura, zona climatica, superficie. Ogni domanda si può saltare.
- **Cercare piante** tra 50 specie, filtrando per tipo, con un **badge di compatibilità** (alta, parziale, bassa) che spiega i motivi.
- **Leggere la scheda** di ogni pianta: luce, acqua, cura, tossicità per cani e gatti con fonte ASPCA, problemi comuni.
- **Aggiungere piante al progetto** (le hai già, oppure sono nella lista dei desideri) e dare a ognuna un **nome proprio**.
- **Annaffiare e tenere un diario**: «Annaffiata oggi», altri interventi, promemoria con l'intervallo scelto da te.
- **Ascoltare Florì**, che commenta lo stato delle tue piante.

---

## Tecnologie

| Cosa | Con cosa |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) 16 (App Router) |
| Interfaccia | React 19 |
| Stile | Tailwind CSS 4, componenti [shadcn/ui](https://ui.shadcn.com/) |
| Font | Fredoka (titoli) e Nunito (testo) |
| Linguaggio | JavaScript |

---

## Come si avvia in locale

### Cosa serve

- **Node.js 20.9 o più recente** e **npm**
- Il **backend** acceso: segui il README di [greenplan-backend](https://github.com/GessicaCalcagno/greenplan-backend), poi torna qui.

### 1. Scarica il progetto

```bash
git clone https://github.com/GessicaCalcagno/greenplan-frontend.git
cd greenplan-frontend
```

### 2. Installa le dipendenze

```bash
npm install
```

### 3. Dì al frontend dov'è il backend

Crea un file `.env.local` nella cartella del progetto:

```bash
echo 'NEXT_PUBLIC_API_URL=http://localhost:8000' > .env.local
```

Se il backend gira su `http://localhost:8000` puoi anche saltare questo passo: è il valore predefinito.

### 4. Avvia

```bash
npm run dev
```

Apri **http://localhost:3000** nel browser.

---

## Mettere in funzione tutto insieme

Servono tre terminali, in quest'ordine:

```bash
# 1. Database (WSL/Linux)
sudo service postgresql start

# 2. Backend
cd greenplan-backend
source .venv/bin/activate
uvicorn app.main:app --reload        # http://localhost:8000  (documentazione su /docs)

# 3. Frontend
cd greenplan-frontend
npm run dev                          # http://localhost:3000
```

Alla prima esecuzione il backend ha bisogno anche di `alembic upgrade head` (crea le tabelle) e di `python -m scripts.seed_plants` (carica le 50 piante): i dettagli sono nel suo README.

### Recupero password in modalità demo

Il progetto non manda email vere. Quando chiedi il recupero della password, **il link compare nel terminale del backend**, dentro un riquadro di `=`. Copialo e aprilo nel browser. Per usare email vere basta collegare un servizio di invio nella funzione `send_reset_email` del backend.

---

## Altri comandi

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | Avvia il sito in sviluppo (si aggiorna da solo quando salvi) |
| `npm run build` | Prepara la versione di produzione |
| `npm start` | Avvia la versione di produzione (dopo `npm run build`) |
| `npm run lint` | Controlla il codice con ESLint |

Se dopo una modifica la pagina non cambia, ferma il server e riavvia da zero:

```bash
rm -rf .next && npm run dev
```

---

## Come è organizzato il codice

```
src/
├── app/                      Ogni cartella è un indirizzo del sito
│   ├── (app)/                Pagine che richiedono il login
│   │   ├── page.js           I tuoi progetti
│   │   ├── account/          Il mio account (cambio password, elimina account)
│   │   └── progetti/         Nuovo, dettaglio, modifica, ricerca piante, schede, esemplari
│   ├── accedi/  registrati/  Accesso e registrazione
│   ├── password-dimenticata/ reimposta-password/
│   ├── benvenuto/            Onboarding con Florì
│   ├── globals.css           Colori e stile generale
│   └── layout.js             Font e sfondo con le foglie
├── components/
│   ├── auth/                 Modulo di accesso, controllo della password, protezione delle pagine
│   ├── flori/                Florì e il suo messaggio
│   ├── layout/               Intestazione con il menu utente, sfondo con le foglie
│   ├── plants/               Icone dei tipi di pianta, elenco delle piante del progetto
│   └── ui/                   Componenti base (shadcn) e i bottoni colorati (action-button)
└── lib/                      api.js, password.js, email.js, labels.js, plants.js, care.js
public/sfondi/                I disegni dello sfondo con le foglie
```

### Come parla con il backend

Tutte le richieste passano da `src/lib/api.js`: aggiunge il token di accesso, trasforma gli errori in messaggi in italiano e, se la sessione scade (60 minuti), riporta alla pagina di accesso.

### I colori dei bottoni

| Colore | Significato |
| --- | --- |
| Verde scuro | Azione principale (Cerca piante, Avanti) |
| Verde acceso | Salva, aggiungi, imposta |
| Rosa | Modifica, registra |
| Rosso | Elimina, rimuovi |

Si cambiano in `src/components/ui/action-button.jsx`.

---

## I dati delle piante

Le 50 specie sono nel backend. La tossicità per cani e gatti è segnata come **verificata** quando ha una fonte [ASPCA](https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants) (35 specie su 50). Luce, acqua e temperature sono **indicazioni di massima**. Il giudizio di compatibilità è un'indicazione, non una garanzia.

---

## Licenza

[MIT](LICENSE): puoi usare, copiare e modificare il progetto liberamente.