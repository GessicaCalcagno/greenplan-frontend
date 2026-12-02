// Controlli sull'indirizzo email. Gli stessi sono nel backend (app/core/email_policy.py):
// se ne cambi uno, cambialo in entrambi i posti.

export const MAX_EMAIL_LENGTH = 254;

const DISPOSABLE_DOMAINS = [
  "10minutemail.com",
  "10minutemail.net",
  "burnermail.io",
  "discard.email",
  "dispostable.com",
  "emailondeck.com",
  "fakeinbox.com",
  "getnada.com",
  "grr.la",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamail.org",
  "maildrop.cc",
  "mailinator.com",
  "mailnesia.com",
  "mintemail.com",
  "moakt.com",
  "mohmal.com",
  "mytemp.email",
  "nada.email",
  "sharklasers.com",
  "spambox.us",
  "temp-mail.io",
  "temp-mail.org",
  "tempail.com",
  "tempmail.com",
  "tempmail.net",
  "throwawaymail.com",
  "trashmail.com",
  "trashmail.net",
  "yopmail.com",
  "yopmail.fr",
];

export function normalizzaEmail(email) {
  return (email ?? "").trim().toLowerCase();
}

// Ritorna "" se l'email va bene, altrimenti il messaggio da mostrare.
export function controllaEmail(valore) {
  const email = normalizzaEmail(valore);
  if (!email) return "Scrivi la tua email";
  if (email.length > MAX_EMAIL_LENGTH) return "L'email è troppo lunga";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "Controlla l'email: sembra scritta male";
  const dominio = email.split("@")[1];
  if (DISPOSABLE_DOMAINS.some((d) => dominio === d || dominio.endsWith("." + d))) {
    return "Usa un indirizzo email vero: quelli usa e getta non sono accettati";
  }
  return "";
}
