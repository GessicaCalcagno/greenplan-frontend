# GreenPlan, frontend 🌸

Interfaccia web di **GreenPlan**, l'app per chi ha il "pollice nero": scegli le piante giuste per i tuoi spazi, dai un nome a ogni pianta e segna quando l'annaffi. **Florì**, il fiorellino rosa, ti ricorda cosa fare.

Backend: [greenplan-backend](https://github.com/gessicacalcagno/greenplan-backend)

## Tecnologie

- Next.js 16 (App Router), React 19, JavaScript
- Tailwind CSS 4, shadcn/ui (Radix)
- Font Fredoka e Nunito

## Requisiti

- Node.js 20 o superiore
- Il backend acceso su `http://localhost:8000` (vedi il README del backend)

## Installazione

```bash
git clone https://github.com/gessicacalcagno/greenplan-frontend.git
cd greenplan-frontend
npm install
cp .env.example .env.local
```

## Variabili d'ambiente

| Variabile | Descrizione | Valore in locale |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Indirizzo del backend | `http://localhost:8000` |

## Comandi

Il frontend si usa insieme al backend: servono due terminali.

**Terminale 1, backend** (dalla cartella `greenplan-backend`):

```bash
sudo service postgresql start
source .venv/bin/activate
uvicorn app.main:app --reload
```

**Terminale 2, frontend** (dalla cartella `greenplan-frontend`):

```bash
npm run dev
```

Poi apri http://localhost:3000.

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Avvia il server di sviluppo |
| `npm run build` | Crea la versione di produzione |
| `npm run start` | Avvia la versione di produzione (dopo `build`) |
| `npm run lint` | Controlla il codice con ESLint |
| `npx shadcn@latest add NOME` | Aggiunge un componente shadcn/ui |

## Struttura

```
src/
├── app/              pagine (App Router)
├── components/
│   ├── ui/           componenti shadcn/ui
│   ├── flori/        la mascotte Florì
│   ├── plants/       componenti delle piante
│   └── projects/     componenti dei progetti
├── hooks/            hook React
└── lib/              client API e utilità
```

## Licenza

MIT