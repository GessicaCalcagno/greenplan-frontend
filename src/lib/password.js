// Regole di sicurezza della password. Le stesse sono controllate dal backend
// (app/core/password_policy.py): se ne cambi una, cambiala in entrambi i posti.

export const MIN_LENGTH = 10;
export const MAX_LENGTH = 128;

const COMMON_WORDS = new Set([
  "admin", "administrator", "agosto", "amore", "ancona", "aprile", "arkemis",
  "autunno", "azerty", "balcone", "baseball", "batman", "ciao", "ciaobello",
  "ciaociao", "ciaocomestai", "dicembre", "dragon", "estate", "febbraio", "fiore",
  "fiorentina", "fiori", "flori", "florì", "football", "gennaio", "giardino",
  "giugno", "greenplan", "iloveyou", "inter", "inverno", "italia", "juventus",
  "lazio", "letmein", "login", "luglio", "maggio", "marche", "marzo", "master",
  "milan", "monkey", "napoli", "novembre", "ottobre", "parola", "parolachiave",
  "passw0rd", "passwd", "password", "perugia", "pianta", "piante", "primavera",
  "princess", "qwerty", "qwertyuiop", "roma", "root", "segreta", "segreto",
  "settembre", "shadow", "sunshine", "superman", "terrazzo", "tiamo", "trustno",
  "tvb", "umbria", "welcome",
]);

const LEET = { "@": "a", "4": "a", "0": "o", "1": "i", "!": "i", "3": "e", $: "s", 5: "s", 7: "t" };
const KEYBOARD_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm", "1234567890"];
const ALPHABET = "abcdefghijklmnopqrstuvwxyz";

const reverse = (s) => [...s].reverse().join("");

function hasSequence(text, run = 4) {
  const t = text.toLowerCase();
  for (const source of [...KEYBOARD_ROWS, ALPHABET]) {
    for (const line of [source, reverse(source)]) {
      for (let i = 0; i <= line.length - run; i++) {
        if (t.includes(line.slice(i, i + run))) return true;
      }
    }
  }
  return false;
}

function hasRepetition(text, run = 4) {
  return new RegExp(`(.)\\1{${run - 1},}`, "u").test(text);
}

function isCommon(password) {
  const lowered = password.toLowerCase();
  const leet = [...lowered].map((c) => LEET[c] ?? c).join("");
  for (const text of [lowered, leet]) {
    const base = text.replace(/[^a-zàèéìòù]/g, "");
    if (base.length < 4) continue;
    if (COMMON_WORDS.has(base)) return true;
    for (const w of COMMON_WORDS) {
      if (w.length >= 4 && base.includes(w) && base.length - w.length <= 4) return true;
    }
  }
  return false;
}

function containsEmail(password, email) {
  const local = (email ?? "").split("@")[0].toLowerCase();
  return local.length >= 3 && password.toLowerCase().includes(local);
}

// Ogni regola: { id, testo, ok(password, email) }
export const REGOLE_PASSWORD = [
  { id: "lunghezza", testo: `Almeno ${MIN_LENGTH} caratteri`, ok: (p) => p.length >= MIN_LENGTH && p.length <= MAX_LENGTH },
  { id: "minuscola", testo: "Una lettera minuscola", ok: (p) => /\p{Ll}/u.test(p) },
  { id: "maiuscola", testo: "Una lettera maiuscola", ok: (p) => /\p{Lu}/u.test(p) },
  { id: "numero", testo: "Un numero", ok: (p) => /\d/.test(p) },
  { id: "simbolo", testo: "Un simbolo (! ? % & * ...)", ok: (p) => /[^\p{L}\p{N}\s]/u.test(p) },
  { id: "sequenze", testo: "Niente sequenze (1234, abcd, qwerty) né ripetizioni (aaaa)", ok: (p) => !hasSequence(p) && !hasRepetition(p) },
  { id: "comune", testo: "Non è una password comune", ok: (p) => !isCommon(p) },
  { id: "email", testo: "Non contiene la tua email", ok: (p, email) => !containsEmail(p, email) },
];

export function passwordValida(password, email) {
  return REGOLE_PASSWORD.every((r) => r.ok(password, email));
}

// 0-4: quante regole "di base" sono soddisfatte, per la barra di robustezza
export function robustezza(password, email) {
  if (!password) return 0;
  const ok = REGOLE_PASSWORD.filter((r) => r.ok(password, email)).length;
  if (ok === REGOLE_PASSWORD.length) return password.length >= 14 ? 4 : 3;
  return ok >= 6 ? 2 : 1;
}