<div align="center">

<img src="docs/img/banner.svg" alt="GreenPlan, con Florì" width="100%">

# 🌱 GreenPlan · Frontend 🌸

**Scegli le piante giuste per la tua casa e il tuo balcone, e non dimenticarti più di annaffiarle.**

![Next.js](https://img.shields.io/badge/Next.js-16-2f6b2f?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-ff8fab?style=for-the-badge&logo=react&logoColor=4a3b36)
![Tailwind](https://img.shields.io/badge/Tailwind-4-e3f2d3?style=for-the-badge&logo=tailwindcss&logoColor=2f6b2f)
![Licenza](https://img.shields.io/badge/licenza-MIT-ffd8a8?style=for-the-badge)

</div>

---

## 🌼 Cos'è

GreenPlan è pensata per chi dice *"a me le piante muoiono sempre"*. Racconti il tuo spazio (luce, clima, animali in casa), l'app ti suggerisce le piante adatte, e poi ti ricorda quando annaffiarle.

Questo repository è il **frontend** (la parte che vedi). Il cervello è nel [backend](https://github.com/GessicaCalcagno/greenplan-backend).

## 🌸 Conosci Florì

Florì è la mascotte: un fiorellino rosa che ti parla e cambia umore in base a come stanno le tue piante.

<div align="center">

| 😊 Contenta | 🥺 Ha sete | 😟 Ignorata |
|:---:|:---:|:---:|
| <img src="docs/img/flori-happy.svg" width="120" alt="Florì contenta"> | <img src="docs/img/flori-thirsty.svg" width="120" alt="Florì ha sete"> | <img src="docs/img/flori-ignored.svg" width="120" alt="Florì ignorata"> |
| Le piante stanno bene | È ora di annaffiare | Non ci vediamo da un po' |

</div>

## ✨ Cosa si può fare

- 🏡 **Progetti**: uno per ogni spazio (soggiorno, balcone…), con luce e clima.
- 🔎 **Cerca piante**: 50 specie, con il badge di compatibilità con il tuo spazio.
- 🟢🟡🔴 **Compatibilità**: alta, parziale o bassa, spiegata in parole semplici.
- 🪴 **Esemplari con soprannome**: ogni pianta che hai è tua, con il suo nome.
- 💧 **Annaffiata oggi**, **diario** di cura e **promemoria** scelti da te.
- 🔐 **Account sicuro**: password forti, recupero password, cambio password, eliminazione account.

## 🎨 I colori dei bottoni

| Colore | Cosa fa |
|---|---|
| 🟥 **Rosso** | elimina e rimuove |
| 🟩 **Verde acceso** | salva |
| 🌸 **Rosa** | modifica e registrati |
| 🌲 **Verde scuro** | azioni principali |

## 🚀 Come si avvia

Ti servono **Node.js 20+** e il [backend](https://github.com/GessicaCalcagno/greenplan-backend) acceso.

```bash
# 1. Scarica il progetto
git clone https://github.com/GessicaCalcagno/greenplan-frontend.git
cd greenplan-frontend

# 2. Installa
npm install

# 3. Dì al frontend dov'è il backend
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local

# 4. Avvia
npm run dev
```

Apri 👉 **http://localhost:3000**

> 💡 Se stai su WSL con il progetto in `/mnt/d` e le modifiche non si vedono:
> `rm -rf .next && npm run dev`

## 🧰 Comandi utili

| Comando | A cosa serve |
|---|---|
| `npm run dev` | avvia in sviluppo |
| `npm run build` | crea la versione finale |
| `npm run start` | avvia la versione finale |
| `npm run lint` | controlla il codice |

## 🗂️ Dove si trova cosa

```text
src/
├─ app/                 pagine (Next.js App Router)
│  ├─ (app)/            pagine con login: progetti, piante, account
│  ├─ password-dimenticata/
│  └─ reimposta-password/
├─ components/
│  ├─ ui/               bottoni e pezzi base (shadcn/ui)
│  ├─ auth/             form di accesso, controllo password
│  ├─ layout/           header, sfondo con le foglie
│  └─ plants/           schede e aggiunta piante
└─ lib/                 api.js, password.js, email.js
public/                 icone, Florì, sfondi
docs/img/               immagini di questo README
```

## 🎀 Il look

| | |
|---|---|
| 🍃 Sfondo | `#fff8f1` crema, con foglie |
| 🌲 Primario | `#2f6b2f` |
| 🌿 Secondario | `#e3f2d3` |
| 🌸 Florì | `#ff8fab` con inchiostro `#4a3b36` |
| ✏️ Font | Fredoka (titoli) e Nunito (testo) |

## 🔒 Un po' di sicurezza

- Password: almeno 10 caratteri, maiuscole, minuscole, numero e simbolo, niente sequenze o parole comuni. Le stesse regole valgono anche nel backend.
- Il recupero password, in modalità demo, stampa il link nel terminale del backend (niente email vere).
- Il token di accesso resta nel browser (`localStorage`).

## 🗓️ Cosa verrà dopo

- 📷 foto delle piante
- ☁️ messa online
- ✉️ vere email per il recupero password

## 📸 Schermate

> *Qui puoi aggiungere le tue schermate: salvale in `docs/img/` e inseriscile con*
> `![Cerca piante](docs/img/cerca-piante.png)`

## 💚 Licenza

MIT © 2026 Gessica Calcagno. Progetto per il corso **arkemis**.

<div align="center">

<img src="docs/img/flori-happy.svg" width="70" alt="">

*Fatto con amore (e un po' di terra sulle mani)*

</div>
